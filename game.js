(()=>{var lu=0,Mc=1,hu=2;var Ql=1,Jo=2,On=3,Qn=0,Fe=1,We=2,Jn=0,ts=1,bc=2,Sc=3,wc=4,uu=5,_i=100,du=101,fu=102,Ec=103,Tc=104,pu=200,mu=201,gu=202,xu=203,io=204,so=205,_u=206,yu=207,vu=208,Mu=209,bu=210,Su=211,wu=212,Eu=213,Tu=214,Au=0,Ru=1,Cu=2,_r=3,Pu=4,Iu=5,Lu=6,Du=7,Ko=0,Nu=1,Uu=2,Kn=0,Ou=1,Fu=2,ku=3,Qr=4,zu=5,Bu=6,Hu=7;var th=300,is=301,ss=302,ro=303,ao=304,ta=306,As=1e3,fn=1001,oo=1002,Te=1003,Ac=1004;var ms=1005;var Ge=1006,va=1007;var vi=1008;var jn=1009,Vu=1010,Gu=1011,jo=1012,eh=1013,Zn=1014,wn=1015,Rs=1016,nh=1017,ih=1018,Mi=1020,Wu=1021,pn=1023,Xu=1024,qu=1025,bi=1026,rs=1027,sh=1028,rh=1029,Yu=1030,ah=1031,oh=1033,Ma=33776,ba=33777,Sa=33778,wa=33779,Rc=35840,Cc=35841,Pc=35842,Ic=35843,ch=36196,Lc=37492,Dc=37496,Nc=37808,Uc=37809,Oc=37810,Fc=37811,kc=37812,zc=37813,Bc=37814,Hc=37815,Vc=37816,Gc=37817,Wc=37818,Xc=37819,qc=37820,Yc=37821,Ea=36492,$c=36494,Zc=36495,$u=36283,Jc=36284,Kc=36285,jc=36286;var yr=2300,vr=2301,Ta=2302,Qc=2400,tl=2401,el=2402;var Zu=3200,Ju=3201,lh=0,Ku=1,$n="",Oe="srgb",ii="srgb-linear",Qo="display-p3",ea="display-p3-linear",Mr="linear",re="srgb",br="rec709",Sr="p3";var Di=7680;var nl=519,ju=512,Qu=513,td=514,hh=515,ed=516,nd=517,id=518,sd=519,il=35044;var sl="300 es",co=1035,kn=2e3,wr=2001,ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Aa=Math.PI/180,lo=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function rd(i,t){return(i%t+t)%t}function Ra(i,t,e){return(1-e)*i+e*t}function rl(i){return(i&i-1)===0&&i!==0}function ho(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],y=s[1],x=s[4],v=s[7],C=s[2],w=s[5],R=s[8];return r[0]=a*_+o*y+c*C,r[3]=a*m+o*x+c*w,r[6]=a*f+o*v+c*R,r[1]=l*_+h*y+u*C,r[4]=l*m+h*x+u*w,r[7]=l*f+h*v+u*R,r[2]=d*_+p*y+g*C,r[5]=d*m+p*x+g*w,r[8]=d*f+p*v+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ca.makeScale(t,e)),this}rotate(t){return this.premultiply(Ca.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ca.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ca=new Ut;function uh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ad(){let i=Er("canvas");return i.style.display="block",i}var al={};function od(i){i in al||(al[i]=!0,console.warn(i))}var ol=new Ut().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),cl=new Ut().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),qs={[ii]:{transfer:Mr,primaries:br,toReference:i=>i,fromReference:i=>i},[Oe]:{transfer:re,primaries:br,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ea]:{transfer:Mr,primaries:Sr,toReference:i=>i.applyMatrix3(cl),fromReference:i=>i.applyMatrix3(ol)},[Qo]:{transfer:re,primaries:Sr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(cl),fromReference:i=>i.applyMatrix3(ol).convertLinearToSRGB()}},cd=new Set([ii,ea]),te={enabled:!0,_workingColorSpace:ii,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!cd.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=qs[t].toReference,s=qs[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return qs[i].primaries},getTransfer:function(i){return i===$n?Mr:qs[i].transfer}};function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ni,Tr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ni===void 0&&(Ni=Er("canvas")),Ni.width=t.width,Ni.height=t.height;let n=Ni.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ni}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(es(e[n]/255)*255):e[n]=es(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ld=0,Ar=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ia(s[a].image)):r.push(Ia(s[a]))}else r=Ia(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ia(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Tr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hd=0,Xe=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fn,s=fn,r=Ge,a=vi,o=pn,c=jn,l=i.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=hs(),this.name="",this.source=new Ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case fn:t.x=t.x<0?0:1;break;case oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case fn:t.y=t.y<0?0:1;break;case oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=th;Xe.DEFAULT_ANISOTROPY=1;var be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,v=(p+1)/2,C=(f+1)/2,w=(h+d)/4,R=(u+_)/4,O=(g+m)/4;return x>v&&x>C?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=w/n,r=R/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=O/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=R/r,s=O/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+p+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uo=class extends ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new Xe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ar(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends uo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rr=class extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fo=class extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==p||h!==g){let m=1-o,f=c*d+l*p+h*g+u*_,y=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let C=Math.sqrt(x),w=Math.atan2(C,f*y);m=Math.sin(m*w)/C,o=Math.sin(o*w)/C}let v=o*y;if(c=c*m+d*v,l=l*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-o){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-o*p,t[e+2]=l*g+h*p+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ll.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ll.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return La.copy(this).projectOnVector(t),this.sub(La)}reflect(t){return this.sub(La.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},La=new N,ll=new ei,Bn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hn):hn.fromBufferAttribute(r,a),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(t.matrixWorld),this.union(Ys)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),$s.subVectors(this.max,xs),Ui.subVectors(t.a,xs),Oi.subVectors(t.b,xs),Fi.subVectors(t.c,xs),Vn.subVectors(Oi,Ui),Gn.subVectors(Fi,Oi),ui.subVectors(Ui,Fi);let e=[0,-Vn.z,Vn.y,0,-Gn.z,Gn.y,0,-ui.z,ui.y,Vn.z,0,-Vn.x,Gn.z,0,-Gn.x,ui.z,0,-ui.x,-Vn.y,Vn.x,0,-Gn.y,Gn.x,0,-ui.y,ui.x,0];return!Da(e,Ui,Oi,Fi,$s)||(e=[1,0,0,0,1,0,0,0,1],!Da(e,Ui,Oi,Fi,$s))?!1:(Zs.crossVectors(Vn,Gn),e=[Zs.x,Zs.y,Zs.z],Da(e,Ui,Oi,Fi,$s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},In=[new N,new N,new N,new N,new N,new N,new N,new N],hn=new N,Ys=new Bn,Ui=new N,Oi=new N,Fi=new N,Vn=new N,Gn=new N,ui=new N,xs=new N,$s=new N,Zs=new N,di=new N;function Da(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){di.fromArray(i,r);let o=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),c=t.dot(di),l=e.dot(di),h=n.dot(di);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ud=new Bn,_s=new N,Na=new N,Si=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ud.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_s.subVectors(t,this.center);let e=_s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Na.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_s.copy(t.center).add(Na)),this.expandByPoint(_s.copy(t.center).sub(Na))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ln=new N,Ua=new N,Js=new N,Wn=new N,Oa=new N,Ks=new N,Fa=new N,po=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ua.copy(t).add(e).multiplyScalar(.5),Js.copy(e).sub(t).normalize(),Wn.copy(this.origin).sub(Ua);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Js),o=Wn.dot(this.direction),c=-Wn.dot(Js),l=Wn.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ua).addScaledVector(Js,d),p}intersectSphere(t,e){Ln.subVectors(t.center,this.origin);let n=Ln.dot(this.direction),s=Ln.dot(Ln)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,s,r){Oa.subVectors(e,t),Ks.subVectors(n,t),Fa.crossVectors(Oa,Ks);let a=this.direction.dot(Fa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wn.subVectors(this.origin,t);let c=o*this.direction.dot(Ks.crossVectors(Wn,Ks));if(c<0)return null;let l=o*this.direction.dot(Oa.cross(Wn));if(l<0||c+l>a)return null;let h=-o*Wn.dot(Fa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ee=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,d,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,p,g,_,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,p,g,_,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ki.setFromMatrixColumn(t,0).length(),r=1/ki.setFromMatrixColumn(t,1).length(),a=1/ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,g=l*h,_=l*u;e[0]=d+_*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,g=l*h,_=l*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,p=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*c,p=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dd,t,fd)}lookAt(t,e,n){let s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Xn.crossVectors(n,Je),Xn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Xn.crossVectors(n,Je)),Xn.normalize(),js.crossVectors(Je,Xn),s[0]=Xn.x,s[4]=js.x,s[8]=Je.x,s[1]=Xn.y,s[5]=js.y,s[9]=Je.y,s[2]=Xn.z,s[6]=js.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],y=n[3],x=n[7],v=n[11],C=n[15],w=s[0],R=s[4],O=s[8],j=s[12],M=s[1],I=s[5],E=s[9],X=s[13],L=s[2],G=s[6],H=s[10],A=s[14],T=s[3],D=s[7],U=s[11],W=s[15];return r[0]=a*w+o*M+c*L+l*T,r[4]=a*R+o*I+c*G+l*D,r[8]=a*O+o*E+c*H+l*U,r[12]=a*j+o*X+c*A+l*W,r[1]=h*w+u*M+d*L+p*T,r[5]=h*R+u*I+d*G+p*D,r[9]=h*O+u*E+d*H+p*U,r[13]=h*j+u*X+d*A+p*W,r[2]=g*w+_*M+m*L+f*T,r[6]=g*R+_*I+m*G+f*D,r[10]=g*O+_*E+m*H+f*U,r[14]=g*j+_*X+m*A+f*W,r[3]=y*w+x*M+v*L+C*T,r[7]=y*R+x*I+v*G+C*D,r[11]=y*O+x*E+v*H+C*U,r[15]=y*j+x*X+v*A+C*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*p-n*c*p)+_*(+e*c*p-e*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+e*l*u-e*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-e*c*u+e*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],y=u*m*l-_*d*l+_*c*p-o*m*p-u*c*f+o*d*f,x=g*d*l-h*m*l-g*c*p+a*m*p+h*c*f-a*d*f,v=h*_*l-g*u*l+g*o*p-a*_*p-h*o*f+a*u*f,C=g*u*c-h*_*c-g*o*d+a*_*d+h*o*m-a*u*m,w=e*y+n*x+s*v+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return t[0]=y*R,t[1]=(_*d*r-u*m*r-_*s*p+n*m*p+u*s*f-n*d*f)*R,t[2]=(o*m*r-_*c*r+_*s*l-n*m*l-o*s*f+n*c*f)*R,t[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*p-n*c*p)*R,t[4]=x*R,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*R,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*f-e*c*f)*R,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*p+e*c*p)*R,t[8]=v*R,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*f-e*u*f)*R,t[10]=(a*_*r-g*o*r+g*n*l-e*_*l-a*n*f+e*o*f)*R,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*p-e*o*p)*R,t[12]=C*R,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*R,t[14]=(g*o*s-a*_*s-g*n*c+e*_*c+a*n*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*d+e*o*d)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,g=r*u,_=a*h,m=a*u,f=o*u,y=c*l,x=c*h,v=c*u,C=n.x,w=n.y,R=n.z;return s[0]=(1-(_+f))*C,s[1]=(p+v)*C,s[2]=(g-x)*C,s[3]=0,s[4]=(p-v)*w,s[5]=(1-(d+f))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+x)*R,s[9]=(m-y)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ki.set(s[0],s[1],s[2]).length(),a=ki.set(s[4],s[5],s[6]).length(),o=ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],un.copy(this);let l=1/r,h=1/a,u=1/o;return un.elements[0]*=l,un.elements[1]*=l,un.elements[2]*=l,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,e.setFromRotationMatrix(un),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=kn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,g;if(o===kn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===wr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=kn){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*l,p=(n+s)*h,g,_;if(o===kn)g=(a+r)*u,_=-2*u;else if(o===wr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ki=new N,un=new ee,dd=new N(0,0,0),fd=new N(1,1,1),Xn=new N,js=new N,Je=new N,hl=new ee,ul=new ei,En=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ul.setFromEuler(this),this.setFromQuaternion(ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pd=0,dl=new N,zi=new ei,Dn=new ee,Qs=new N,ys=new N,md=new N,gd=new ei,fl=new N(1,0,0),pl=new N(0,1,0),ml=new N(0,0,1),xd={type:"added"},_d={type:"removed"},ka={type:"childadded",child:null},za={type:"childremoved",child:null},Re=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new En,n=new ei,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Ut}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(fl,t)}rotateY(t){return this.rotateOnAxis(pl,t)}rotateZ(t){return this.rotateOnAxis(ml,t)}translateOnAxis(t,e){return dl.copy(t).applyQuaternion(this.quaternion),this.position.add(dl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fl,t)}translateY(t){return this.translateOnAxis(pl,t)}translateZ(t){return this.translateOnAxis(ml,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(ys,Qs,this.up):Dn.lookAt(Qs,ys,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(Dn),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(xd),ka.child=t,this.dispatchEvent(ka),ka.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_d),za.child=t,this.dispatchEvent(za),za.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Re.DEFAULT_UP=new N(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=new N,Nn=new N,Ba=new N,Un=new N,Bi=new N,Hi=new N,gl=new N,Ha=new N,Va=new N,Ga=new N,Ji=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),dn.subVectors(t,e),s.cross(dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){dn.subVectors(s,e),Nn.subVectors(n,e),Ba.subVectors(t,e);let a=dn.dot(dn),o=dn.dot(Nn),c=dn.dot(Ba),l=Nn.dot(Nn),h=Nn.dot(Ba),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Un.x),c.addScaledVector(a,Un.y),c.addScaledVector(o,Un.z),c)}static isFrontFacing(t,e,n,s){return dn.subVectors(n,e),Nn.subVectors(t,e),dn.cross(Nn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),dn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Bi.subVectors(s,n),Hi.subVectors(r,n),Ha.subVectors(t,n);let c=Bi.dot(Ha),l=Hi.dot(Ha);if(c<=0&&l<=0)return e.copy(n);Va.subVectors(t,s);let h=Bi.dot(Va),u=Hi.dot(Va);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Bi,a);Ga.subVectors(t,r);let p=Bi.dot(Ga),g=Hi.dot(Ga);if(g>=0&&p<=g)return e.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Hi,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return gl.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(gl,o);let f=1/(m+_+d);return a=_*f,o=d*f,e.copy(n).addScaledVector(Bi,a).addScaledVector(Hi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function Wa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=rd(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Wa(a,r,t+1/3),this.g=Wa(a,r,t),this.b=Wa(a,r,t-1/3)}return te.toWorkingColorSpace(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=dh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=Pa(t.r),this.g=Pa(t.g),this.b=Pa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return te.fromWorkingColorSpace(Ue.copy(this),t),Math.round(Ae(Ue.r*255,0,255))*65536+Math.round(Ae(Ue.g*255,0,255))*256+Math.round(Ae(Ue.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Ue.copy(this),e);let n=Ue.r,s=Ue.g,r=Ue.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=Oe){te.fromWorkingColorSpace(Ue.copy(this),t);let e=Ue.r,n=Ue.g,s=Ue.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(tr);let n=Ra(qn.h,tr.h,e),s=Ra(qn.s,tr.s,e),r=Ra(qn.l,tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ue=new Pt;Pt.NAMES=dh;var yd=0,wi=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=ts,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=io,this.blendDst=so,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==io&&(n.blendSrc=this.blendSrc),this.blendDst!==so&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qe=class extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var me=new N,er=new pt,je=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=il,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return od("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)er.fromBufferAttribute(this,e),er.applyMatrix3(t),this.setXY(e,er.x,er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),r=Ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==il&&(t.usage=this.usage),t}};var Pr=class extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ir=class extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Lt=class extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}},vd=0,nn=new ee,Xa=new Re,Vi=new N,Ke=new Bn,vs=new Bn,Me=new N,xe=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uh(t)?Ir:Pr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return Xa.lookAt(t),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Lt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vs.setFromBufferAttribute(o),this.morphTargetsRelative?(Me.addVectors(Ke.min,vs.min),Ke.expandByPoint(Me),Me.addVectors(Ke.max,vs.max),Ke.expandByPoint(Me)):(Ke.expandByPoint(vs.min),Ke.expandByPoint(vs.max))}Ke.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Me.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Me));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Me.fromBufferAttribute(o,l),c&&(Vi.fromBufferAttribute(t,l),Me.add(Vi)),s=Math.max(s,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let O=0;O<n.count;O++)o[O]=new N,c[O]=new N;let l=new N,h=new N,u=new N,d=new pt,p=new pt,g=new pt,_=new N,m=new N;function f(O,j,M){l.fromBufferAttribute(n,O),h.fromBufferAttribute(n,j),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,O),p.fromBufferAttribute(r,j),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),o[O].add(_),o[j].add(_),o[M].add(_),c[O].add(m),c[j].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let O=0,j=y.length;O<j;++O){let M=y[O],I=M.start,E=M.count;for(let X=I,L=I+E;X<L;X+=3)f(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let x=new N,v=new N,C=new N,w=new N;function R(O){C.fromBufferAttribute(s,O),w.copy(C);let j=o[O];x.copy(j),x.sub(C.multiplyScalar(C.dot(j))).normalize(),v.crossVectors(w,j);let I=v.dot(c[O])<0?-1:1;a.setXYZW(O,x.x,x.y,x.z,I)}for(let O=0,j=y.length;O<j;++O){let M=y[O],I=M.start,E=M.count;for(let X=I,L=I+E;X<L;X+=3)R(t.getX(X+0)),R(t.getX(X+1)),R(t.getX(X+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new je(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xl=new ee,fi=new po,nr=new Si,_l=new N,Gi=new N,Wi=new N,Xi=new N,qa=new N,ir=new N,sr=new pt,rr=new pt,ar=new pt,yl=new N,vl=new N,Ml=new N,or=new N,cr=new N,It=class extends Re{constructor(t=new xe,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ir.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(qa.fromBufferAttribute(u,t),a?ir.addScaledVector(qa,h):ir.addScaledVector(qa.sub(e),h))}e.add(ir)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(r),fi.copy(t.ray).recast(t.near),!(nr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(nr,_l)===null||fi.origin.distanceToSquared(_l)>(t.far-t.near)**2))&&(xl.copy(r).invert(),fi.copy(t.ray).applyMatrix4(xl),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,C=x;v<C;v+=3){let w=o.getX(v),R=o.getX(v+1),O=o.getX(v+2);s=lr(this,f,t,n,l,h,u,w,R,O),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let y=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);s=lr(this,a,t,n,l,h,u,y,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,C=x;v<C;v+=3){let w=v,R=v+1,O=v+2;s=lr(this,f,t,n,l,h,u,w,R,O),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let y=m,x=m+1,v=m+2;s=lr(this,a,t,n,l,h,u,y,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Md(i,t,e,n,s,r,a,o){let c;if(t.side===Fe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Qn,o),c===null)return null;cr.copy(o),cr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(cr);return l<e.near||l>e.far?null:{distance:l,point:cr.clone(),object:i}}function lr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Gi),i.getVertexPosition(c,Wi),i.getVertexPosition(l,Xi);let h=Md(i,t,e,n,Gi,Wi,Xi,or);if(h){s&&(sr.fromBufferAttribute(s,o),rr.fromBufferAttribute(s,c),ar.fromBufferAttribute(s,l),h.uv=Ji.getInterpolation(or,Gi,Wi,Xi,sr,rr,ar,new pt)),r&&(sr.fromBufferAttribute(r,o),rr.fromBufferAttribute(r,c),ar.fromBufferAttribute(r,l),h.uv1=Ji.getInterpolation(or,Gi,Wi,Xi,sr,rr,ar,new pt)),a&&(yl.fromBufferAttribute(a,o),vl.fromBufferAttribute(a,c),Ml.fromBufferAttribute(a,l),h.normal=Ji.getInterpolation(or,Gi,Wi,Xi,yl,vl,Ml,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new N,materialIndex:0};Ji.getNormal(Gi,Wi,Xi,u.normal),h.face=u}return h}var mn=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(u,2));function g(_,m,f,y,x,v,C,w,R,O,j){let M=v/R,I=C/O,E=v/2,X=C/2,L=w/2,G=R+1,H=O+1,A=0,T=0,D=new N;for(let U=0;U<H;U++){let W=U*I-X;for(let K=0;K<G;K++){let st=K*M-E;D[_]=st*y,D[m]=W*x,D[f]=L,l.push(D.x,D.y,D.z),D[_]=0,D[m]=0,D[f]=w>0?1:-1,h.push(D.x,D.y,D.z),u.push(K/R),u.push(1-U/O),A+=1}}for(let U=0;U<O;U++)for(let W=0;W<R;W++){let K=d+W+G*U,st=d+W+G*(U+1),k=d+(W+1)+G*(U+1),V=d+(W+1)+G*U;c.push(K,st,V),c.push(st,k,V),T+=6}o.addGroup(p,T,j),p+=T,d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function as(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ze(i){let t={};for(let e=0;e<i.length;e++){let n=as(i[e]);for(let s in n)t[s]=n[s]}return t}function bd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fh(i){return i.getRenderTarget()===null?i.outputColorSpace:te.workingColorSpace}var Sd={clone:as,merge:ze},wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Lr=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yn=new N,bl=new pt,Sl=new pt,Be=class extends Lr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,bl,Sl),e.subVectors(Sl,bl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Aa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qi=-90,Yi=1,mo=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(qi,Yi,t,e);s.layers=this.layers,this.add(s);let r=new Be(qi,Yi,t,e);r.layers=this.layers,this.add(r);let a=new Be(qi,Yi,t,e);a.layers=this.layers,this.add(a);let o=new Be(qi,Yi,t,e);o.layers=this.layers,this.add(o);let c=new Be(qi,Yi,t,e);c.layers=this.layers,this.add(c);let l=new Be(qi,Yi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Dr=class extends Xe{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:is,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},go=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Dr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ge}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mn(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Jn});r.uniforms.tEquirect.value=e;let a=new It(s,r),o=e.minFilter;return e.minFilter===vi&&(e.minFilter=Ge),new mo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ya=new N,Td=new N,Ad=new Ut,Fn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ya.subVectors(n,e).cross(Td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ya),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ad.getNormalMatrix(t),s=this.coplanarPoint(Ya).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},pi=new Si,hr=new N,Cs=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],y=s[13],x=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,m-p,v-f).normalize(),n[1].setComponents(c+r,d+l,m+p,v+f).normalize(),n[2].setComponents(c+a,d+h,m+g,v+y).normalize(),n[3].setComponents(c-a,d-h,m-g,v-y).normalize(),n[4].setComponents(c-o,d-u,m-_,v-x).normalize(),e===kn)n[5].setComponents(c+o,d+u,m+_,v+x).normalize();else if(e===wr)n[5].setComponents(o,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(hr.x=s.normal.x>0?t.max.x:t.min.x,hr.y=s.normal.y>0?t.max.y:t.min.y,hr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ph(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rd(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,d=l.usage,p=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,d),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,h,u){let d=h.array,p=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,l),p.count===-1&&g.length===0&&i.bufferSubData(u,0,d),g.length!==0){for(let _=0,m=g.length;_<m;_++){let f=g[_];e?i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}p.count!==-1&&(e?i.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):i.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}var Hn=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let y=f*d-a;for(let x=0;x<l;x++){let v=x*u-r;g.push(v,-y,0),_.push(0,0,1),m.push(x/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<o;y++){let x=y+l*f,v=y+l*(f+1),C=y+1+l*(f+1),w=y+1+l*f;p.push(x,v,w),p.push(v,C,w)}this.setIndex(p),this.setAttribute("position",new Lt(g,3)),this.setAttribute("normal",new Lt(_,3)),this.setAttribute("uv",new Lt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Cd=`#ifdef USE_ALPHAHASH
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
#endif`,Ud=`#ifdef USE_AOMAP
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
#endif`,Od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fd=`#ifdef USE_BATCHING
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
#endif`,kd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vd=`#ifdef USE_IRIDESCENCE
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
#endif`,Gd=`#ifdef USE_BUMPMAP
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
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,jd=`#define PI 3.141592653589793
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
} // validated`,Qd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tf=`vec3 transformedNormal = objectNormal;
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
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,af="gl_FragColor = linearToOutputTexel( gl_FragColor );",of=`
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
}`,cf=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,df=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xf=`#ifdef USE_GRADIENTMAP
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
}`,_f=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bf=`uniform bool receiveShadow;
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
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rf=`PhysicalMaterial material;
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
#endif`,Cf=`struct PhysicalMaterial {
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
}`,Pf=`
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
#endif`,If=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Df=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Of=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kf=`#ifdef USE_MAP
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
#endif`,Bf=`#if defined( USE_POINTS_UV )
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
#endif`,Hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xf=`#ifdef USE_MORPHNORMALS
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
#endif`,qf=`#ifdef USE_MORPHTARGETS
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
#endif`,Yf=`#ifdef USE_MORPHTARGETS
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
#endif`,$f=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jf=`#ifndef FLAT_SHADED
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
#endif`,jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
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
#endif`,tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ep=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,np=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mp=`float getShadowMask() {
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
}`,gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,_p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bp=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ip=`uniform sampler2D t2D;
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`#include <common>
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
}`,Fp=`#if DEPTH_PACKING == 3200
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
}`,kp=`#define DISTANCE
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hp=`uniform sampler2D tEquirect;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,Yp=`#define LAMBERT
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
}`,$p=`#define MATCAP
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
}`,Zp=`#define MATCAP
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
}`,Jp=`#define NORMAL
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
}`,jp=`#define PHONG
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
}`,tm=`#define STANDARD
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
}`,nm=`#define TOON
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
}`,im=`#define TOON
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
}`,sm=`uniform float size;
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
}`,rm=`uniform vec3 diffuse;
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
}`,am=`#include <common>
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
}`,om=`uniform vec3 color;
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
}`,cm=`uniform float rotation;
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
}`,lm=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Cd,alphahash_pars_fragment:Pd,alphamap_fragment:Id,alphamap_pars_fragment:Ld,alphatest_fragment:Dd,alphatest_pars_fragment:Nd,aomap_fragment:Ud,aomap_pars_fragment:Od,batching_pars_vertex:Fd,batching_vertex:kd,begin_vertex:zd,beginnormal_vertex:Bd,bsdfs:Hd,iridescence_fragment:Vd,bumpmap_pars_fragment:Gd,clipping_planes_fragment:Wd,clipping_planes_pars_fragment:Xd,clipping_planes_pars_vertex:qd,clipping_planes_vertex:Yd,color_fragment:$d,color_pars_fragment:Zd,color_pars_vertex:Jd,color_vertex:Kd,common:jd,cube_uv_reflection_fragment:Qd,defaultnormal_vertex:tf,displacementmap_pars_vertex:ef,displacementmap_vertex:nf,emissivemap_fragment:sf,emissivemap_pars_fragment:rf,colorspace_fragment:af,colorspace_pars_fragment:of,envmap_fragment:cf,envmap_common_pars_fragment:lf,envmap_pars_fragment:hf,envmap_pars_vertex:uf,envmap_physical_pars_fragment:Sf,envmap_vertex:df,fog_vertex:ff,fog_pars_vertex:pf,fog_fragment:mf,fog_pars_fragment:gf,gradientmap_pars_fragment:xf,lightmap_fragment:_f,lightmap_pars_fragment:yf,lights_lambert_fragment:vf,lights_lambert_pars_fragment:Mf,lights_pars_begin:bf,lights_toon_fragment:wf,lights_toon_pars_fragment:Ef,lights_phong_fragment:Tf,lights_phong_pars_fragment:Af,lights_physical_fragment:Rf,lights_physical_pars_fragment:Cf,lights_fragment_begin:Pf,lights_fragment_maps:If,lights_fragment_end:Lf,logdepthbuf_fragment:Df,logdepthbuf_pars_fragment:Nf,logdepthbuf_pars_vertex:Uf,logdepthbuf_vertex:Of,map_fragment:Ff,map_pars_fragment:kf,map_particle_fragment:zf,map_particle_pars_fragment:Bf,metalnessmap_fragment:Hf,metalnessmap_pars_fragment:Vf,morphinstance_vertex:Gf,morphcolor_vertex:Wf,morphnormal_vertex:Xf,morphtarget_pars_vertex:qf,morphtarget_vertex:Yf,normal_fragment_begin:$f,normal_fragment_maps:Zf,normal_pars_fragment:Jf,normal_pars_vertex:Kf,normal_vertex:jf,normalmap_pars_fragment:Qf,clearcoat_normal_fragment_begin:tp,clearcoat_normal_fragment_maps:ep,clearcoat_pars_fragment:np,iridescence_pars_fragment:ip,opaque_fragment:sp,packing:rp,premultiplied_alpha_fragment:ap,project_vertex:op,dithering_fragment:cp,dithering_pars_fragment:lp,roughnessmap_fragment:hp,roughnessmap_pars_fragment:up,shadowmap_pars_fragment:dp,shadowmap_pars_vertex:fp,shadowmap_vertex:pp,shadowmask_pars_fragment:mp,skinbase_vertex:gp,skinning_pars_vertex:xp,skinning_vertex:_p,skinnormal_vertex:yp,specularmap_fragment:vp,specularmap_pars_fragment:Mp,tonemapping_fragment:bp,tonemapping_pars_fragment:Sp,transmission_fragment:wp,transmission_pars_fragment:Ep,uv_pars_fragment:Tp,uv_pars_vertex:Ap,uv_vertex:Rp,worldpos_vertex:Cp,background_vert:Pp,background_frag:Ip,backgroundCube_vert:Lp,backgroundCube_frag:Dp,cube_vert:Np,cube_frag:Up,depth_vert:Op,depth_frag:Fp,distanceRGBA_vert:kp,distanceRGBA_frag:zp,equirect_vert:Bp,equirect_frag:Hp,linedashed_vert:Vp,linedashed_frag:Gp,meshbasic_vert:Wp,meshbasic_frag:Xp,meshlambert_vert:qp,meshlambert_frag:Yp,meshmatcap_vert:$p,meshmatcap_frag:Zp,meshnormal_vert:Jp,meshnormal_frag:Kp,meshphong_vert:jp,meshphong_frag:Qp,meshphysical_vert:tm,meshphysical_frag:em,meshtoon_vert:nm,meshtoon_frag:im,points_vert:sm,points_frag:rm,shadow_vert:am,shadow_frag:om,sprite_vert:cm,sprite_frag:lm},ut={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Sn={basic:{uniforms:ze([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:ze([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:ze([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:ze([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:ze([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:ze([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:ze([ut.points,ut.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:ze([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:ze([ut.common,ut.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:ze([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:ze([ut.sprite,ut.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:ze([ut.common,ut.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:ze([ut.lights,ut.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Sn.physical={uniforms:ze([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var ur={r:0,b:0,g:0},mi=new En,hm=new ee;function um(i,t,e,n,s,r,a){let o=new Pt(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(m,f){let y=!1,x=f.isScene===!0?f.background:null;x&&x.isTexture&&(x=(f.backgroundBlurriness>0?e:t).get(x)),x===null?_(o,c):x&&x.isColor&&(_(x,1),y=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===ta)?(h===void 0&&(h=new It(new mn(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:as(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),mi.copy(f.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hm.makeRotationFromEuler(mi)),h.material.toneMapped=te.getTransfer(x.colorSpace)!==re,(u!==x||d!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new It(new Hn(2,2),new sn({name:"BackgroundMaterial",uniforms:as(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=te.getTransfer(x.colorSpace)!==re,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,f){m.getRGB(ur,fh(i)),n.buffers.color.setClear(ur.r,ur.g,ur.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(m,f=1){o.set(m),c=f,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,_(o,c)},render:g}}function dm(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=m(null),l=c,h=!1;function u(L,G,H,A,T){let D=!1;if(a){let U=_(A,H,G);l!==U&&(l=U,p(l.object)),D=f(L,A,H,T),D&&y(L,A,H,T)}else{let U=G.wireframe===!0;(l.geometry!==A.id||l.program!==H.id||l.wireframe!==U)&&(l.geometry=A.id,l.program=H.id,l.wireframe=U,D=!0)}T!==null&&e.update(T,i.ELEMENT_ARRAY_BUFFER),(D||h)&&(h=!1,O(L,G,H,A),T!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(L){return n.isWebGL2?i.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return n.isWebGL2?i.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function _(L,G,H){let A=H.wireframe===!0,T=o[L.id];T===void 0&&(T={},o[L.id]=T);let D=T[G.id];D===void 0&&(D={},T[G.id]=D);let U=D[A];return U===void 0&&(U=m(d()),D[A]=U),U}function m(L){let G=[],H=[],A=[];for(let T=0;T<s;T++)G[T]=0,H[T]=0,A[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:H,attributeDivisors:A,object:L,attributes:{},index:null}}function f(L,G,H,A){let T=l.attributes,D=G.attributes,U=0,W=H.getAttributes();for(let K in W)if(W[K].location>=0){let k=T[K],V=D[K];if(V===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(V=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(V=L.instanceColor)),k===void 0||k.attribute!==V||V&&k.data!==V.data)return!0;U++}return l.attributesNum!==U||l.index!==A}function y(L,G,H,A){let T={},D=G.attributes,U=0,W=H.getAttributes();for(let K in W)if(W[K].location>=0){let k=D[K];k===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(k=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(k=L.instanceColor));let V={};V.attribute=k,k&&k.data&&(V.data=k.data),T[K]=V,U++}l.attributes=T,l.attributesNum=U,l.index=A}function x(){let L=l.newAttributes;for(let G=0,H=L.length;G<H;G++)L[G]=0}function v(L){C(L,0)}function C(L,G){let H=l.newAttributes,A=l.enabledAttributes,T=l.attributeDivisors;H[L]=1,A[L]===0&&(i.enableVertexAttribArray(L),A[L]=1),T[L]!==G&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,G),T[L]=G)}function w(){let L=l.newAttributes,G=l.enabledAttributes;for(let H=0,A=G.length;H<A;H++)G[H]!==L[H]&&(i.disableVertexAttribArray(H),G[H]=0)}function R(L,G,H,A,T,D,U){U===!0?i.vertexAttribIPointer(L,G,H,T,D):i.vertexAttribPointer(L,G,H,A,T,D)}function O(L,G,H,A){if(n.isWebGL2===!1&&(L.isInstancedMesh||A.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let T=A.attributes,D=H.getAttributes(),U=G.defaultAttributeValues;for(let W in D){let K=D[W];if(K.location>=0){let st=T[W];if(st===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(st=L.instanceColor)),st!==void 0){let k=st.normalized,V=st.itemSize,$=e.get(st);if($===void 0)continue;let Z=$.buffer,q=$.type,at=$.bytesPerElement,ft=n.isWebGL2===!0&&(q===i.INT||q===i.UNSIGNED_INT||st.gpuType===eh);if(st.isInterleavedBufferAttribute){let yt=st.data,z=yt.stride,se=st.offset;if(yt.isInstancedInterleavedBuffer){for(let St=0;St<K.locationSize;St++)C(K.location+St,yt.meshPerAttribute);L.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let St=0;St<K.locationSize;St++)v(K.location+St);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let St=0;St<K.locationSize;St++)R(K.location+St,V/K.locationSize,q,k,z*at,(se+V/K.locationSize*St)*at,ft)}else{if(st.isInstancedBufferAttribute){for(let yt=0;yt<K.locationSize;yt++)C(K.location+yt,st.meshPerAttribute);L.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let yt=0;yt<K.locationSize;yt++)v(K.location+yt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let yt=0;yt<K.locationSize;yt++)R(K.location+yt,V/K.locationSize,q,k,V*at,V/K.locationSize*yt*at,ft)}}else if(U!==void 0){let k=U[W];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(K.location,k);break;case 3:i.vertexAttrib3fv(K.location,k);break;case 4:i.vertexAttrib4fv(K.location,k);break;default:i.vertexAttrib1fv(K.location,k)}}}}w()}function j(){E();for(let L in o){let G=o[L];for(let H in G){let A=G[H];for(let T in A)g(A[T].object),delete A[T];delete G[H]}delete o[L]}}function M(L){if(o[L.id]===void 0)return;let G=o[L.id];for(let H in G){let A=G[H];for(let T in A)g(A[T].object),delete A[T];delete G[H]}delete o[L.id]}function I(L){for(let G in o){let H=o[G];if(H[L.id]===void 0)continue;let A=H[L.id];for(let T in A)g(A[T].object),delete A[T];delete H[L.id]}}function E(){X(),h=!0,l!==c&&(l=c,p(l.object))}function X(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:E,resetDefaultState:X,dispose:j,releaseStatesOfGeometry:M,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:v,disableUnusedAttributes:w}}function fm(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,d){if(d===0)return;let p,g;if(s)p=i,g="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,h,u,d),e.update(u,r,d)}function l(h,u,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function pm(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,v=a||t.has("OES_texture_float"),C=x&&v,w=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:v,floatVertexTextures:C,maxSamples:w}}function mm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Fn,o=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,x=y*4,v=f.clippingState||null;c.value=v,v=h(g,d,x,p);for(let C=0;C!==x;++C)v[C]=e[C];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let f=p+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,v=p;x!==_;++x,v+=4)a.copy(u[x]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function gm(i){let t=new WeakMap;function e(a,o){return o===ro?a.mapping=is:o===ao&&(a.mapping=ss),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ro||o===ao)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new go(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Nr=class extends Lr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ki=4,wl=[.125,.215,.35,.446,.526,.582],yi=20,$a=new Nr,El=new Pt,Za=null,Ja=0,Ka=0,xi=(1+Math.sqrt(5))/2,$i=1/xi,Tl=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,xi,$i),new N(0,xi,-$i),new N($i,0,xi),new N(-$i,0,xi),new N(xi,$i,0),new N(-xi,$i,0)],Ur=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Za,Ja,Ka),t.scissorTest=!1,dr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===is||t.mapping===ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:Rs,format:pn,colorSpace:ii,depthBuffer:!1},s=Al(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Al(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xm(r)),this._blurMaterial=_m(r,t,e)}return s}_compileMaterial(t){let e=new It(this._lodPlanes[0],t);this._renderer.compile(e,$a)}_sceneToCubeUV(t,e,n,s){let o=new Be(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(El),h.toneMapping=Kn,h.autoClear=!1;let p=new qe({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),g=new It(new mn,p),_=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(El),_=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):y===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let x=this._cubeSize;dr(s,y*x,f>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===is||t.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rl());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new It(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;dr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,$a)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Tl[(s-1)%Tl.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new It(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*yi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):yi;m>yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yi}`);let f=[],y=0;for(let R=0;R<yi;++R){let O=R/_,j=Math.exp(-O*O/2);f.push(j),R===0?y+=j:R<m&&(y+=2*j)}for(let R=0;R<f.length;R++)f[R]=f[R]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let v=this._sizeLods[s],C=3*v*(s>x-Ki?s-x+Ki:0),w=4*(this._cubeSize-v);dr(e,C,w,3*v,2*v),c.setRenderTarget(e),c.render(u,$a)}};function xm(i){let t=[],e=[],n=[],s=i,r=i-Ki+1+wl.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ki?c=wl[a-i+Ki-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,y=new Float32Array(_*g*p),x=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let w=0;w<p;w++){let R=w%3*2/3-1,O=w>2?0:-1,j=[R,O,0,R+2/3,O,0,R+2/3,O+1,0,R,O,0,R+2/3,O+1,0,R,O+1,0];y.set(j,_*g*w),x.set(d,m*g*w);let M=[w,w,w,w,w,w];v.set(M,f*g*w)}let C=new xe;C.setAttribute("position",new je(y,_)),C.setAttribute("uv",new je(x,m)),C.setAttribute("faceIndex",new je(v,f)),t.push(C),s>Ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Al(i,t,e){let n=new zn(i,t,e);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function _m(i,t,e){let n=new Float32Array(yi),s=new N(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tc(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Rl(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tc(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Cl(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function tc(){return`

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
	`}function ym(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===ro||c===ao,h=c===is||c===ss;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Ur(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Ur(i));let d=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function vm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mm(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)t.remove(_[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let _=p[g];for(let m=0,f=_.length;m<f;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let y=p.array;_=p.version;for(let x=0,v=y.length;x<v;x+=3){let C=y[x+0],w=y[x+1],R=y[x+2];d.push(C,w,w,R,R,C)}}else if(g!==void 0){let y=g.array;_=g.version;for(let x=0,v=y.length/3-1;x<v;x+=3){let C=x+0,w=x+1,R=x+2;d.push(C,w,w,R,R,C)}}else return;let m=new(uh(d)?Ir:Pr)(d,1);m.version=_;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function bm(i,t,e,n){let s=n.isWebGL2,r;function a(p){r=p}let o,c;function l(p){o=p.type,c=p.bytesPerElement}function h(p,g){i.drawElements(r,g,o,p*c),e.update(g,r,1)}function u(p,g,_){if(_===0)return;let m,f;if(s)m=i,f="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](r,g,o,p*c,_),e.update(g,r,_)}function d(p,g,_){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<_;f++)this.render(p[f]/c,g[f]);else{m.multiDrawElementsWEBGL(r,g,0,o,p,0,_);let f=0;for(let y=0;y<_;y++)f+=g[y];e.update(f,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Sm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function wm(i,t){return i[0]-t[0]}function Em(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Tm(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new be,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,_=r.get(h);if(_===void 0||_.count!==g){let E=function(){M.dispose(),r.delete(h),h.removeEventListener("dispose",E)};_!==void 0&&_.texture.dispose();let m=h.morphAttributes.position!==void 0,f=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],v=h.morphAttributes.normal||[],C=h.morphAttributes.color||[],w=0;m===!0&&(w=1),f===!0&&(w=2),y===!0&&(w=3);let R=h.attributes.position.count*w,O=1;R>t.maxTextureSize&&(O=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let j=new Float32Array(R*O*4*g),M=new Rr(j,R,O,g);M.type=wn,M.needsUpdate=!0;let I=w*4;for(let X=0;X<g;X++){let L=x[X],G=v[X],H=C[X],A=R*O*4*X;for(let T=0;T<L.count;T++){let D=T*I;m===!0&&(a.fromBufferAttribute(L,T),j[A+D+0]=a.x,j[A+D+1]=a.y,j[A+D+2]=a.z,j[A+D+3]=0),f===!0&&(a.fromBufferAttribute(G,T),j[A+D+4]=a.x,j[A+D+5]=a.y,j[A+D+6]=a.z,j[A+D+7]=0),y===!0&&(a.fromBufferAttribute(H,T),j[A+D+8]=a.x,j[A+D+9]=a.y,j[A+D+10]=a.z,j[A+D+11]=H.itemSize===4?a.w:1)}}_={count:g,texture:M,size:new pt(R,O)},r.set(h,_),h.addEventListener("dispose",E)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",l.morphTexture,e);else{let m=0;for(let y=0;y<d.length;y++)m+=d[y];let f=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",f),u.getUniforms().setValue(i,"morphTargetInfluences",d)}u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let p=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==p){g=[];for(let x=0;x<p;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<p;x++){let v=g[x];v[0]=x,v[1]=d[x]}g.sort(Em);for(let x=0;x<8;x++)x<p&&g[x][1]?(o[x][0]=g[x][0],o[x][1]=g[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(wm);let _=h.morphAttributes.position,m=h.morphAttributes.normal,f=0;for(let x=0;x<8;x++){let v=o[x],C=v[0],w=v[1];C!==Number.MAX_SAFE_INTEGER&&w?(_&&h.getAttribute("morphTarget"+x)!==_[C]&&h.setAttribute("morphTarget"+x,_[C]),m&&h.getAttribute("morphNormal"+x)!==m[C]&&h.setAttribute("morphNormal"+x,m[C]),s[x]=w,f+=w):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let y=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(i,"morphTargetBaseInfluence",y),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function Am(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Or=class extends Xe{constructor(t,e,n,s,r,a,o,c,l,h){if(h=h!==void 0?h:bi,h!==bi&&h!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===bi&&(n=Zn),n===void 0&&h===rs&&(n=Mi),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Te,this.minFilter=c!==void 0?c:Te,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mh=new Xe,gh=new Or(1,1);gh.compareFunction=hh;var xh=new Rr,_h=new fo,yh=new Dr,Pl=[],Il=[],Ll=new Float32Array(16),Dl=new Float32Array(9),Nl=new Float32Array(4);function us(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Pl[s];if(r===void 0&&(r=new Float32Array(s),Pl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function _e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function na(i,t){let e=Il[t];e===void 0&&(e=new Int32Array(t),Il[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Rm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function Lm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(_e(e,n))return;Nl.set(n),i.uniformMatrix2fv(this.addr,!1,Nl),ye(e,n)}}function Dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(_e(e,n))return;Dl.set(n),i.uniformMatrix3fv(this.addr,!1,Dl),ye(e,n)}}function Nm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(_e(e,n))return;Ll.set(n),i.uniformMatrix4fv(this.addr,!1,Ll),ye(e,n)}}function Um(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function Gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?gh:mh;e.setTexture2D(t||r,s)}function Wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_h,s)}function Xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||yh,s)}function qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xh,s)}function Ym(i){switch(i){case 5126:return Rm;case 35664:return Cm;case 35665:return Pm;case 35666:return Im;case 35674:return Lm;case 35675:return Dm;case 35676:return Nm;case 5124:case 35670:return Um;case 35667:case 35671:return Om;case 35668:case 35672:return Fm;case 35669:case 35673:return km;case 5125:return zm;case 36294:return Bm;case 36295:return Hm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}function $m(i,t){i.uniform1fv(this.addr,t)}function Zm(i,t){let e=us(t,this.size,2);i.uniform2fv(this.addr,e)}function Jm(i,t){let e=us(t,this.size,3);i.uniform3fv(this.addr,e)}function Km(i,t){let e=us(t,this.size,4);i.uniform4fv(this.addr,e)}function jm(i,t){let e=us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Qm(i,t){let e=us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function t0(i,t){let e=us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function e0(i,t){i.uniform1iv(this.addr,t)}function n0(i,t){i.uniform2iv(this.addr,t)}function i0(i,t){i.uniform3iv(this.addr,t)}function s0(i,t){i.uniform4iv(this.addr,t)}function r0(i,t){i.uniform1uiv(this.addr,t)}function a0(i,t){i.uniform2uiv(this.addr,t)}function o0(i,t){i.uniform3uiv(this.addr,t)}function c0(i,t){i.uniform4uiv(this.addr,t)}function l0(i,t,e){let n=this.cache,s=t.length,r=na(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||mh,r[a])}function h0(i,t,e){let n=this.cache,s=t.length,r=na(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_h,r[a])}function u0(i,t,e){let n=this.cache,s=t.length,r=na(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||yh,r[a])}function d0(i,t,e){let n=this.cache,s=t.length,r=na(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xh,r[a])}function f0(i){switch(i){case 5126:return $m;case 35664:return Zm;case 35665:return Jm;case 35666:return Km;case 35674:return jm;case 35675:return Qm;case 35676:return t0;case 5124:case 35670:return e0;case 35667:case 35671:return n0;case 35668:case 35672:return i0;case 35669:case 35673:return s0;case 5125:return r0;case 36294:return a0;case 36295:return o0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return h0;case 35680:case 36300:case 36308:case 36293:return u0;case 36289:case 36303:case 36311:case 36292:return d0}}var xo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ym(e.type)}},_o=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f0(e.type)}},yo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ja=/(\w+)(\])?(\[|\.)?/g;function Ul(i,t){i.seq.push(t),i.map[t.id]=t}function p0(i,t,e){let n=i.name,s=n.length;for(ja.lastIndex=0;;){let r=ja.exec(n),a=ja.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ul(e,l===void 0?new xo(o,i,t):new _o(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new yo(o),Ul(e,u)),e=u}}}var ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);p0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ol(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var m0=37297,g0=0;function x0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function _0(i){let t=te.getPrimaries(te.workingColorSpace),e=te.getPrimaries(i),n;switch(t===e?n="":t===Sr&&e===br?n="LinearDisplayP3ToLinearSRGB":t===br&&e===Sr&&(n="LinearSRGBToLinearDisplayP3"),i){case ii:case ea:return[n,"LinearTransferOETF"];case Oe:case Qo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Fl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+x0(i.getShaderSource(t),a)}else return s}function y0(i,t){let e=_0(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function v0(i,t){let e;switch(t){case Ou:e="Linear";break;case Fu:e="Reinhard";break;case ku:e="OptimizedCineon";break;case Qr:e="ACESFilmic";break;case Bu:e="AgX";break;case Hu:e="Neutral";break;case zu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function M0(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.alphaToCoverage||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ji).join(`
`)}function b0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ji).join(`
`)}function S0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function w0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ji(i){return i!==""}function kl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E0=/^[ \t]*#include +<([\w\d./]+)>/gm;function vo(i){return i.replace(E0,A0)}var T0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function A0(i,t){let e=Vt[t];if(e===void 0){let n=T0.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return vo(e)}var R0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bl(i){return i.replace(R0,C0)}function C0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function P0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ql?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Jo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function I0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case is:case ss:t="ENVMAP_TYPE_CUBE";break;case ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function L0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ss&&(t="ENVMAP_MODE_REFRACTION"),t}function D0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ko:t="ENVMAP_BLENDING_MULTIPLY";break;case Nu:t="ENVMAP_BLENDING_MIX";break;case Uu:t="ENVMAP_BLENDING_ADD";break}return t}function N0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function U0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=P0(e),l=I0(e),h=L0(e),u=D0(e),d=N0(e),p=e.isWebGL2?"":M0(e),g=b0(e),_=S0(r),m=s.createProgram(),f,y,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ji).join(`
`),f.length>0&&(f+=`
`),y=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ji).join(`
`),y.length>0&&(y+=`
`)):(f=[Hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ji).join(`
`),y=[p,Hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?v0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,y0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ji).join(`
`)),a=vo(a),a=kl(a,e),a=zl(a,e),o=vo(o),o=kl(o,e),o=zl(o,e),a=Bl(a),o=Bl(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let v=x+f+a,C=x+y+o,w=Ol(s,s.VERTEX_SHADER,v),R=Ol(s,s.FRAGMENT_SHADER,C);s.attachShader(m,w),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function O(E){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(m).trim(),L=s.getShaderInfoLog(w).trim(),G=s.getShaderInfoLog(R).trim(),H=!0,A=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,R);else{let T=Fl(s,w,"vertex"),D=Fl(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+X+`
`+T+`
`+D)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(L===""||G==="")&&(A=!1);A&&(E.diagnostics={runnable:H,programLog:X,vertexShader:{log:L,prefix:f},fragmentShader:{log:G,prefix:y}})}s.deleteShader(w),s.deleteShader(R),j=new ns(s,m),M=w0(s,m)}let j;this.getUniforms=function(){return j===void 0&&O(this),j};let M;this.getAttributes=function(){return M===void 0&&O(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,m0)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=R,this}var O0=0,Mo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bo(t),e.set(t,n)),n}},bo=class{constructor(t){this.id=O0++,this.code=t,this.usedTimes=0}};function F0(i,t,e,n,s,r,a){let o=new Cr,c=new Mo,l=new Set,h=[],u=s.isWebGL2,d=s.logarithmicDepthBuffer,p=s.vertexTextures,g=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function f(M,I,E,X,L){let G=X.fog,H=L.geometry,A=M.isMeshStandardMaterial?X.environment:null,T=(M.isMeshStandardMaterial?e:t).get(M.envMap||A),D=T&&T.mapping===ta?T.image.height:null,U=_[M.type];M.precision!==null&&(g=s.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));let W=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,K=W!==void 0?W.length:0,st=0;H.morphAttributes.position!==void 0&&(st=1),H.morphAttributes.normal!==void 0&&(st=2),H.morphAttributes.color!==void 0&&(st=3);let k,V,$,Z;if(U){let ne=Sn[U];k=ne.vertexShader,V=ne.fragmentShader}else k=M.vertexShader,V=M.fragmentShader,c.update(M),$=c.getVertexShaderID(M),Z=c.getFragmentShaderID(M);let q=i.getRenderTarget(),at=L.isInstancedMesh===!0,ft=L.isBatchedMesh===!0,yt=!!M.map,z=!!M.matcap,se=!!T,St=!!M.aoMap,Dt=!!M.lightMap,wt=!!M.bumpMap,Xt=!!M.normalMap,Gt=!!M.displacementMap,qt=!!M.emissiveMap,de=!!M.metalnessMap,P=!!M.roughnessMap,b=M.anisotropy>0,it=M.clearcoat>0,rt=M.iridescence>0,ct=M.sheen>0,ot=M.transmission>0,zt=b&&!!M.anisotropyMap,Rt=it&&!!M.clearcoatMap,dt=it&&!!M.clearcoatNormalMap,gt=it&&!!M.clearcoatRoughnessMap,Bt=rt&&!!M.iridescenceMap,lt=rt&&!!M.iridescenceThicknessMap,pe=ct&&!!M.sheenColorMap,Yt=ct&&!!M.sheenRoughnessMap,Tt=!!M.specularMap,vt=!!M.specularColorMap,Mt=!!M.specularIntensityMap,Jt=ot&&!!M.transmissionMap,Ft=ot&&!!M.thicknessMap,ae=!!M.gradientMap,F=!!M.alphaMap,mt=M.alphaTest>0,Q=!!M.alphaHash,ht=!!M.extensions,xt=Kn;M.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(xt=i.toneMapping);let Zt={isWebGL2:u,shaderID:U,shaderType:M.type,shaderName:M.name,vertexShader:k,fragmentShader:V,defines:M.defines,customVertexShaderID:$,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:ft,instancing:at,instancingColor:at&&L.instanceColor!==null,instancingMorph:at&&L.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ii,alphaToCoverage:!!M.alphaToCoverage,map:yt,matcap:z,envMap:se,envMapMode:se&&T.mapping,envMapCubeUVHeight:D,aoMap:St,lightMap:Dt,bumpMap:wt,normalMap:Xt,displacementMap:p&&Gt,emissiveMap:qt,normalMapObjectSpace:Xt&&M.normalMapType===Ku,normalMapTangentSpace:Xt&&M.normalMapType===lh,metalnessMap:de,roughnessMap:P,anisotropy:b,anisotropyMap:zt,clearcoat:it,clearcoatMap:Rt,clearcoatNormalMap:dt,clearcoatRoughnessMap:gt,iridescence:rt,iridescenceMap:Bt,iridescenceThicknessMap:lt,sheen:ct,sheenColorMap:pe,sheenRoughnessMap:Yt,specularMap:Tt,specularColorMap:vt,specularIntensityMap:Mt,transmission:ot,transmissionMap:Jt,thicknessMap:Ft,gradientMap:ae,opaque:M.transparent===!1&&M.blending===ts&&M.alphaToCoverage===!1,alphaMap:F,alphaTest:mt,alphaHash:Q,combine:M.combine,mapUv:yt&&m(M.map.channel),aoMapUv:St&&m(M.aoMap.channel),lightMapUv:Dt&&m(M.lightMap.channel),bumpMapUv:wt&&m(M.bumpMap.channel),normalMapUv:Xt&&m(M.normalMap.channel),displacementMapUv:Gt&&m(M.displacementMap.channel),emissiveMapUv:qt&&m(M.emissiveMap.channel),metalnessMapUv:de&&m(M.metalnessMap.channel),roughnessMapUv:P&&m(M.roughnessMap.channel),anisotropyMapUv:zt&&m(M.anisotropyMap.channel),clearcoatMapUv:Rt&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:dt&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&m(M.sheenRoughnessMap.channel),specularMapUv:Tt&&m(M.specularMap.channel),specularColorMapUv:vt&&m(M.specularColorMap.channel),specularIntensityMapUv:Mt&&m(M.specularIntensityMap.channel),transmissionMapUv:Jt&&m(M.transmissionMap.channel),thicknessMapUv:Ft&&m(M.thicknessMap.channel),alphaMapUv:F&&m(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Xt||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!H.attributes.uv&&(yt||F),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:L.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:st,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:yt&&M.map.isVideoTexture===!0&&te.getTransfer(M.map.colorSpace)===re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===We,flipSided:M.side===Fe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:ht&&M.extensions.derivatives===!0,extensionFragDepth:ht&&M.extensions.fragDepth===!0,extensionDrawBuffers:ht&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:ht&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ht&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:ht&&M.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function y(M){let I=[];if(M.shaderID?I.push(M.shaderID):(I.push(M.customVertexShaderID),I.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)I.push(E),I.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(x(I,M),v(I,M),I.push(i.outputColorSpace)),I.push(M.customProgramCacheKey),I.join()}function x(M,I){M.push(I.precision),M.push(I.outputColorSpace),M.push(I.envMapMode),M.push(I.envMapCubeUVHeight),M.push(I.mapUv),M.push(I.alphaMapUv),M.push(I.lightMapUv),M.push(I.aoMapUv),M.push(I.bumpMapUv),M.push(I.normalMapUv),M.push(I.displacementMapUv),M.push(I.emissiveMapUv),M.push(I.metalnessMapUv),M.push(I.roughnessMapUv),M.push(I.anisotropyMapUv),M.push(I.clearcoatMapUv),M.push(I.clearcoatNormalMapUv),M.push(I.clearcoatRoughnessMapUv),M.push(I.iridescenceMapUv),M.push(I.iridescenceThicknessMapUv),M.push(I.sheenColorMapUv),M.push(I.sheenRoughnessMapUv),M.push(I.specularMapUv),M.push(I.specularColorMapUv),M.push(I.specularIntensityMapUv),M.push(I.transmissionMapUv),M.push(I.thicknessMapUv),M.push(I.combine),M.push(I.fogExp2),M.push(I.sizeAttenuation),M.push(I.morphTargetsCount),M.push(I.morphAttributeCount),M.push(I.numDirLights),M.push(I.numPointLights),M.push(I.numSpotLights),M.push(I.numSpotLightMaps),M.push(I.numHemiLights),M.push(I.numRectAreaLights),M.push(I.numDirLightShadows),M.push(I.numPointLightShadows),M.push(I.numSpotLightShadows),M.push(I.numSpotLightShadowsWithMaps),M.push(I.numLightProbes),M.push(I.shadowMapType),M.push(I.toneMapping),M.push(I.numClippingPlanes),M.push(I.numClipIntersection),M.push(I.depthPacking)}function v(M,I){o.disableAll(),I.isWebGL2&&o.enable(0),I.supportsVertexTextures&&o.enable(1),I.instancing&&o.enable(2),I.instancingColor&&o.enable(3),I.instancingMorph&&o.enable(4),I.matcap&&o.enable(5),I.envMap&&o.enable(6),I.normalMapObjectSpace&&o.enable(7),I.normalMapTangentSpace&&o.enable(8),I.clearcoat&&o.enable(9),I.iridescence&&o.enable(10),I.alphaTest&&o.enable(11),I.vertexColors&&o.enable(12),I.vertexAlphas&&o.enable(13),I.vertexUv1s&&o.enable(14),I.vertexUv2s&&o.enable(15),I.vertexUv3s&&o.enable(16),I.vertexTangents&&o.enable(17),I.anisotropy&&o.enable(18),I.alphaHash&&o.enable(19),I.batching&&o.enable(20),M.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.skinning&&o.enable(4),I.morphTargets&&o.enable(5),I.morphNormals&&o.enable(6),I.morphColors&&o.enable(7),I.premultipliedAlpha&&o.enable(8),I.shadowMapEnabled&&o.enable(9),I.useLegacyLights&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),I.alphaToCoverage&&o.enable(20),M.push(o.mask)}function C(M){let I=_[M.type],E;if(I){let X=Sn[I];E=Sd.clone(X.uniforms)}else E=M.uniforms;return E}function w(M,I){let E;for(let X=0,L=h.length;X<L;X++){let G=h[X];if(G.cacheKey===I){E=G,++E.usedTimes;break}}return E===void 0&&(E=new U0(i,I,M,r),h.push(E)),E}function R(M){if(--M.usedTimes===0){let I=h.indexOf(M);h[I]=h[h.length-1],h.pop(),M.destroy()}}function O(M){c.remove(M)}function j(){c.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:C,acquireProgram:w,releaseProgram:R,releaseShaderCache:O,programs:h,dispose:j}}function k0(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function z0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Vl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,g,_,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function o(u,d,p,g,_,m){let f=a(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,g,_,m){let f=a(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||z0),n.length>1&&n.sort(d||Vl),s.length>1&&s.sort(d||Vl)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function B0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Gl,i.set(n,[a])):s>=r.length?(a=new Gl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function H0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Pt};break;case"SpotLight":e={position:new N,direction:new N,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function V0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var G0=0;function W0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function X0(i,t){let e=new H0,n=V0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new N);let r=new N,a=new ee,o=new ee;function c(h,u){let d=0,p=0,g=0;for(let E=0;E<9;E++)s.probe[E].set(0,0,0);let _=0,m=0,f=0,y=0,x=0,v=0,C=0,w=0,R=0,O=0,j=0;h.sort(W0);let M=u===!0?Math.PI:1;for(let E=0,X=h.length;E<X;E++){let L=h[E],G=L.color,H=L.intensity,A=L.distance,T=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=G.r*H*M,p+=G.g*H*M,g+=G.b*H*M;else if(L.isLightProbe){for(let D=0;D<9;D++)s.probe[D].addScaledVector(L.sh.coefficients[D],H);j++}else if(L.isDirectionalLight){let D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity*M),L.castShadow){let U=L.shadow,W=n.get(L);W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,s.directionalShadow[_]=W,s.directionalShadowMap[_]=T,s.directionalShadowMatrix[_]=L.shadow.matrix,v++}s.directional[_]=D,_++}else if(L.isSpotLight){let D=e.get(L);D.position.setFromMatrixPosition(L.matrixWorld),D.color.copy(G).multiplyScalar(H*M),D.distance=A,D.coneCos=Math.cos(L.angle),D.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),D.decay=L.decay,s.spot[f]=D;let U=L.shadow;if(L.map&&(s.spotLightMap[R]=L.map,R++,U.updateMatrices(L),L.castShadow&&O++),s.spotLightMatrix[f]=U.matrix,L.castShadow){let W=n.get(L);W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,s.spotShadow[f]=W,s.spotShadowMap[f]=T,w++}f++}else if(L.isRectAreaLight){let D=e.get(L);D.color.copy(G).multiplyScalar(H),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),s.rectArea[y]=D,y++}else if(L.isPointLight){let D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity*M),D.distance=L.distance,D.decay=L.decay,L.castShadow){let U=L.shadow,W=n.get(L);W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,W.shadowCameraNear=U.camera.near,W.shadowCameraFar=U.camera.far,s.pointShadow[m]=W,s.pointShadowMap[m]=T,s.pointShadowMatrix[m]=L.shadow.matrix,C++}s.point[m]=D,m++}else if(L.isHemisphereLight){let D=e.get(L);D.skyColor.copy(L.color).multiplyScalar(H*M),D.groundColor.copy(L.groundColor).multiplyScalar(H*M),s.hemi[x]=D,x++}}y>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ut.LTC_FLOAT_1,s.rectAreaLTC2=ut.LTC_FLOAT_2):(s.rectAreaLTC1=ut.LTC_HALF_1,s.rectAreaLTC2=ut.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ut.LTC_FLOAT_1,s.rectAreaLTC2=ut.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ut.LTC_HALF_1,s.rectAreaLTC2=ut.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=p,s.ambient[2]=g;let I=s.hash;(I.directionalLength!==_||I.pointLength!==m||I.spotLength!==f||I.rectAreaLength!==y||I.hemiLength!==x||I.numDirectionalShadows!==v||I.numPointShadows!==C||I.numSpotShadows!==w||I.numSpotMaps!==R||I.numLightProbes!==j)&&(s.directional.length=_,s.spot.length=f,s.rectArea.length=y,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=w+R-O,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=j,I.directionalLength=_,I.pointLength=m,I.spotLength=f,I.rectAreaLength=y,I.hemiLength=x,I.numDirectionalShadows=v,I.numPointShadows=C,I.numSpotShadows=w,I.numSpotMaps=R,I.numLightProbes=j,s.version=G0++)}function l(h,u){let d=0,p=0,g=0,_=0,m=0,f=u.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let v=h[y];if(v.isDirectionalLight){let C=s.directional[d];C.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(f),d++}else if(v.isSpotLight){let C=s.spot[g];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(f),g++}else if(v.isRectAreaLight){let C=s.rectArea[_];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(f),o.identity(),a.copy(v.matrixWorld),a.premultiply(f),o.extractRotation(a),C.halfWidth.set(v.width*.5,0,0),C.halfHeight.set(0,v.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let C=s.point[p];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(f),p++}else if(v.isHemisphereLight){let C=s.hemi[m];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(f),m++}}}return{setup:c,setupView:l,state:s}}function Wl(i,t){let e=new X0(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function q0(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),c;return o===void 0?(c=new Wl(i,t),e.set(r,[c])):a>=o.length?(c=new Wl(i,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var So=class extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wo=class extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Y0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$0=`uniform sampler2D shadow_pass;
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
}`;function Z0(i,t,e){let n=new Cs,s=new pt,r=new pt,a=new be,o=new So({depthPacking:Ju}),c=new wo,l={},h=e.maxTextureSize,u={[Qn]:Fe,[Fe]:Qn,[We]:We},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Y0,fragmentShader:$0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new It(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ql;let f=this.type;this.render=function(w,R,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let j=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),E=i.state;E.setBlending(Jn),E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let X=f!==On&&this.type===On,L=f===On&&this.type!==On;for(let G=0,H=w.length;G<H;G++){let A=w[G],T=A.shadow;if(T===void 0){console.warn("THREE.WebGLShadowMap:",A,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);let D=T.getFrameExtents();if(s.multiply(D),r.copy(T.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/D.x),s.x=r.x*D.x,T.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/D.y),s.y=r.y*D.y,T.mapSize.y=r.y)),T.map===null||X===!0||L===!0){let W=this.type!==On?{minFilter:Te,magFilter:Te}:{};T.map!==null&&T.map.dispose(),T.map=new zn(s.x,s.y,W),T.map.texture.name=A.name+".shadowMap",T.camera.updateProjectionMatrix()}i.setRenderTarget(T.map),i.clear();let U=T.getViewportCount();for(let W=0;W<U;W++){let K=T.getViewport(W);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),E.viewport(a),T.updateMatrices(A,W),n=T.getFrustum(),v(R,O,T.camera,A,this.type)}T.isPointLightShadow!==!0&&this.type===On&&y(T,O),T.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(j,M,I)};function y(w,R){let O=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new zn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,O,d,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,O,p,_,null)}function x(w,R,O,j){let M=null,I=O.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)M=I;else if(M=O.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let E=M.uuid,X=R.uuid,L=l[E];L===void 0&&(L={},l[E]=L);let G=L[X];G===void 0&&(G=M.clone(),L[X]=G,R.addEventListener("dispose",C)),M=G}if(M.visible=R.visible,M.wireframe=R.wireframe,j===On?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,O.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let E=i.properties.get(M);E.light=O}return M}function v(w,R,O,j,M){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===On)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,w.matrixWorld);let X=t.update(w),L=w.material;if(Array.isArray(L)){let G=X.groups;for(let H=0,A=G.length;H<A;H++){let T=G[H],D=L[T.materialIndex];if(D&&D.visible){let U=x(w,D,j,M);w.onBeforeShadow(i,w,R,O,X,U,T),i.renderBufferDirect(O,null,X,U,w,T),w.onAfterShadow(i,w,R,O,X,U,T)}}}else if(L.visible){let G=x(w,L,j,M);w.onBeforeShadow(i,w,R,O,X,G,null),i.renderBufferDirect(O,null,X,G,w,null),w.onAfterShadow(i,w,R,O,X,G,null)}}let E=w.children;for(let X=0,L=E.length;X<L;X++)v(E[X],R,O,j,M)}function C(w){w.target.removeEventListener("dispose",C);for(let O in l){let j=l[O],M=w.target.uuid;M in j&&(j[M].dispose(),delete j[M])}}}function J0(i,t,e){let n=e.isWebGL2;function s(){let F=!1,mt=new be,Q=null,ht=new be(0,0,0,0);return{setMask:function(xt){Q!==xt&&!F&&(i.colorMask(xt,xt,xt,xt),Q=xt)},setLocked:function(xt){F=xt},setClear:function(xt,Zt,ne,Ee,tn){tn===!0&&(xt*=Ee,Zt*=Ee,ne*=Ee),mt.set(xt,Zt,ne,Ee),ht.equals(mt)===!1&&(i.clearColor(xt,Zt,ne,Ee),ht.copy(mt))},reset:function(){F=!1,Q=null,ht.set(-1,0,0,0)}}}function r(){let F=!1,mt=null,Q=null,ht=null;return{setTest:function(xt){xt?at(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(xt){mt!==xt&&!F&&(i.depthMask(xt),mt=xt)},setFunc:function(xt){if(Q!==xt){switch(xt){case Au:i.depthFunc(i.NEVER);break;case Ru:i.depthFunc(i.ALWAYS);break;case Cu:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case Pu:i.depthFunc(i.EQUAL);break;case Iu:i.depthFunc(i.GEQUAL);break;case Lu:i.depthFunc(i.GREATER);break;case Du:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=xt}},setLocked:function(xt){F=xt},setClear:function(xt){ht!==xt&&(i.clearDepth(xt),ht=xt)},reset:function(){F=!1,mt=null,Q=null,ht=null}}}function a(){let F=!1,mt=null,Q=null,ht=null,xt=null,Zt=null,ne=null,Ee=null,tn=null;return{setTest:function(ie){F||(ie?at(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(ie){mt!==ie&&!F&&(i.stencilMask(ie),mt=ie)},setFunc:function(ie,ke,bn){(Q!==ie||ht!==ke||xt!==bn)&&(i.stencilFunc(ie,ke,bn),Q=ie,ht=ke,xt=bn)},setOp:function(ie,ke,bn){(Zt!==ie||ne!==ke||Ee!==bn)&&(i.stencilOp(ie,ke,bn),Zt=ie,ne=ke,Ee=bn)},setLocked:function(ie){F=ie},setClear:function(ie){tn!==ie&&(i.clearStencil(ie),tn=ie)},reset:function(){F=!1,mt=null,Q=null,ht=null,xt=null,Zt=null,ne=null,Ee=null,tn=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,u=new WeakMap,d={},p={},g=new WeakMap,_=[],m=null,f=!1,y=null,x=null,v=null,C=null,w=null,R=null,O=null,j=new Pt(0,0,0),M=0,I=!1,E=null,X=null,L=null,G=null,H=null,A=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,D=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(U)[1]),T=D>=1):U.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),T=D>=2);let W=null,K={},st=i.getParameter(i.SCISSOR_BOX),k=i.getParameter(i.VIEWPORT),V=new be().fromArray(st),$=new be().fromArray(k);function Z(F,mt,Q,ht){let xt=new Uint8Array(4),Zt=i.createTexture();i.bindTexture(F,Zt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<Q;ne++)n&&(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)?i.texImage3D(mt,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(mt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return Zt}let q={};q[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(q[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),at(i.DEPTH_TEST),c.setFunc(_r),Gt(!1),qt(Mc),at(i.CULL_FACE),wt(Jn);function at(F){d[F]!==!0&&(i.enable(F),d[F]=!0)}function ft(F){d[F]!==!1&&(i.disable(F),d[F]=!1)}function yt(F,mt){return p[F]!==mt?(i.bindFramebuffer(F,mt),p[F]=mt,n&&(F===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=mt),F===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=mt)),!0):!1}function z(F,mt){let Q=_,ht=!1;if(F){Q=g.get(mt),Q===void 0&&(Q=[],g.set(mt,Q));let xt=F.textures;if(Q.length!==xt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Zt=0,ne=xt.length;Zt<ne;Zt++)Q[Zt]=i.COLOR_ATTACHMENT0+Zt;Q.length=xt.length,ht=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ht=!0);if(ht)if(e.isWebGL2)i.drawBuffers(Q);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Q);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function se(F){return m!==F?(i.useProgram(F),m=F,!0):!1}let St={[_i]:i.FUNC_ADD,[du]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};if(n)St[Ec]=i.MIN,St[Tc]=i.MAX;else{let F=t.get("EXT_blend_minmax");F!==null&&(St[Ec]=F.MIN_EXT,St[Tc]=F.MAX_EXT)}let Dt={[pu]:i.ZERO,[mu]:i.ONE,[gu]:i.SRC_COLOR,[io]:i.SRC_ALPHA,[bu]:i.SRC_ALPHA_SATURATE,[vu]:i.DST_COLOR,[_u]:i.DST_ALPHA,[xu]:i.ONE_MINUS_SRC_COLOR,[so]:i.ONE_MINUS_SRC_ALPHA,[Mu]:i.ONE_MINUS_DST_COLOR,[yu]:i.ONE_MINUS_DST_ALPHA,[Su]:i.CONSTANT_COLOR,[wu]:i.ONE_MINUS_CONSTANT_COLOR,[Eu]:i.CONSTANT_ALPHA,[Tu]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(F,mt,Q,ht,xt,Zt,ne,Ee,tn,ie){if(F===Jn){f===!0&&(ft(i.BLEND),f=!1);return}if(f===!1&&(at(i.BLEND),f=!0),F!==uu){if(F!==y||ie!==I){if((x!==_i||w!==_i)&&(i.blendEquation(i.FUNC_ADD),x=_i,w=_i),ie)switch(F){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bc:i.blendFunc(i.ONE,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,C=null,R=null,O=null,j.set(0,0,0),M=0,y=F,I=ie}return}xt=xt||mt,Zt=Zt||Q,ne=ne||ht,(mt!==x||xt!==w)&&(i.blendEquationSeparate(St[mt],St[xt]),x=mt,w=xt),(Q!==v||ht!==C||Zt!==R||ne!==O)&&(i.blendFuncSeparate(Dt[Q],Dt[ht],Dt[Zt],Dt[ne]),v=Q,C=ht,R=Zt,O=ne),(Ee.equals(j)===!1||tn!==M)&&(i.blendColor(Ee.r,Ee.g,Ee.b,tn),j.copy(Ee),M=tn),y=F,I=!1}function Xt(F,mt){F.side===We?ft(i.CULL_FACE):at(i.CULL_FACE);let Q=F.side===Fe;mt&&(Q=!Q),Gt(Q),F.blending===ts&&F.transparent===!1?wt(Jn):wt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),c.setFunc(F.depthFunc),c.setTest(F.depthTest),c.setMask(F.depthWrite),o.setMask(F.colorWrite);let ht=F.stencilWrite;l.setTest(ht),ht&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),P(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(F){E!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),E=F)}function qt(F){F!==lu?(at(i.CULL_FACE),F!==X&&(F===Mc?i.cullFace(i.BACK):F===hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),X=F}function de(F){F!==L&&(T&&i.lineWidth(F),L=F)}function P(F,mt,Q){F?(at(i.POLYGON_OFFSET_FILL),(G!==mt||H!==Q)&&(i.polygonOffset(mt,Q),G=mt,H=Q)):ft(i.POLYGON_OFFSET_FILL)}function b(F){F?at(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function it(F){F===void 0&&(F=i.TEXTURE0+A-1),W!==F&&(i.activeTexture(F),W=F)}function rt(F,mt,Q){Q===void 0&&(W===null?Q=i.TEXTURE0+A-1:Q=W);let ht=K[Q];ht===void 0&&(ht={type:void 0,texture:void 0},K[Q]=ht),(ht.type!==F||ht.texture!==mt)&&(W!==Q&&(i.activeTexture(Q),W=Q),i.bindTexture(F,mt||q[F]),ht.type=F,ht.texture=mt)}function ct(){let F=K[W];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ot(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function zt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pe(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Yt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(F){V.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),V.copy(F))}function Mt(F){$.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),$.copy(F))}function Jt(F,mt){let Q=u.get(mt);Q===void 0&&(Q=new WeakMap,u.set(mt,Q));let ht=Q.get(F);ht===void 0&&(ht=i.getUniformBlockIndex(mt,F.name),Q.set(F,ht))}function Ft(F,mt){let ht=u.get(mt).get(F);h.get(mt)!==ht&&(i.uniformBlockBinding(mt,ht,F.__bindingPointIndex),h.set(mt,ht))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},W=null,K={},p={},g=new WeakMap,_=[],m=null,f=!1,y=null,x=null,v=null,C=null,w=null,R=null,O=null,j=new Pt(0,0,0),M=0,I=!1,E=null,X=null,L=null,G=null,H=null,V.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:at,disable:ft,bindFramebuffer:yt,drawBuffers:z,useProgram:se,setBlending:wt,setMaterial:Xt,setFlipSided:Gt,setCullFace:qt,setLineWidth:de,setPolygonOffset:P,setScissorTest:b,activeTexture:it,bindTexture:rt,unbindTexture:ct,compressedTexImage2D:ot,compressedTexImage3D:zt,texImage2D:Yt,texImage3D:Tt,updateUBOMapping:Jt,uniformBlockBinding:Ft,texStorage2D:lt,texStorage3D:pe,texSubImage2D:Rt,texSubImage3D:dt,compressedTexSubImage2D:gt,compressedTexSubImage3D:Bt,scissor:vt,viewport:Mt,reset:ae}}function K0(i,t,e,n,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new pt,u=new WeakMap,d,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(P){}function _(P,b){return g?new OffscreenCanvas(P,b):Er("canvas")}function m(P,b,it,rt){let ct=1,ot=de(P);if((ot.width>rt||ot.height>rt)&&(ct=rt/Math.max(ot.width,ot.height)),ct<1||b===!0)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let zt=b?ho:Math.floor,Rt=zt(ct*ot.width),dt=zt(ct*ot.height);d===void 0&&(d=_(Rt,dt));let gt=it?_(Rt,dt):d;return gt.width=Rt,gt.height=dt,gt.getContext("2d").drawImage(P,0,0,Rt,dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Rt+"x"+dt+")."),gt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),P;return P}function f(P){let b=de(P);return rl(b.width)&&rl(b.height)}function y(P){return o?!1:P.wrapS!==fn||P.wrapT!==fn||P.minFilter!==Te&&P.minFilter!==Ge}function x(P,b){return P.generateMipmaps&&b&&P.minFilter!==Te&&P.minFilter!==Ge}function v(P){i.generateMipmap(P)}function C(P,b,it,rt,ct=!1){if(o===!1)return b;if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ot=b;if(b===i.RED&&(it===i.FLOAT&&(ot=i.R32F),it===i.HALF_FLOAT&&(ot=i.R16F),it===i.UNSIGNED_BYTE&&(ot=i.R8)),b===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(ot=i.R8UI),it===i.UNSIGNED_SHORT&&(ot=i.R16UI),it===i.UNSIGNED_INT&&(ot=i.R32UI),it===i.BYTE&&(ot=i.R8I),it===i.SHORT&&(ot=i.R16I),it===i.INT&&(ot=i.R32I)),b===i.RG&&(it===i.FLOAT&&(ot=i.RG32F),it===i.HALF_FLOAT&&(ot=i.RG16F),it===i.UNSIGNED_BYTE&&(ot=i.RG8)),b===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(ot=i.RG8UI),it===i.UNSIGNED_SHORT&&(ot=i.RG16UI),it===i.UNSIGNED_INT&&(ot=i.RG32UI),it===i.BYTE&&(ot=i.RG8I),it===i.SHORT&&(ot=i.RG16I),it===i.INT&&(ot=i.RG32I)),b===i.RGBA){let zt=ct?Mr:te.getTransfer(rt);it===i.FLOAT&&(ot=i.RGBA32F),it===i.HALF_FLOAT&&(ot=i.RGBA16F),it===i.UNSIGNED_BYTE&&(ot=zt===re?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function w(P,b,it){return x(P,it)===!0||P.isFramebufferTexture&&P.minFilter!==Te&&P.minFilter!==Ge?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function R(P){return P===Te||P===Ac||P===ms?i.NEAREST:i.LINEAR}function O(P){let b=P.target;b.removeEventListener("dispose",O),M(b),b.isVideoTexture&&u.delete(b)}function j(P){let b=P.target;b.removeEventListener("dispose",j),E(b)}function M(P){let b=n.get(P);if(b.__webglInit===void 0)return;let it=P.source,rt=p.get(it);if(rt){let ct=rt[b.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&I(P),Object.keys(rt).length===0&&p.delete(it)}n.remove(P)}function I(P){let b=n.get(P);i.deleteTexture(b.__webglTexture);let it=P.source,rt=p.get(it);delete rt[b.__cacheKey],a.memory.textures--}function E(P){let b=n.get(P);if(P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(b.__webglFramebuffer[rt]))for(let ct=0;ct<b.__webglFramebuffer[rt].length;ct++)i.deleteFramebuffer(b.__webglFramebuffer[rt][ct]);else i.deleteFramebuffer(b.__webglFramebuffer[rt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[rt])}else{if(Array.isArray(b.__webglFramebuffer))for(let rt=0;rt<b.__webglFramebuffer.length;rt++)i.deleteFramebuffer(b.__webglFramebuffer[rt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let rt=0;rt<b.__webglColorRenderbuffer.length;rt++)b.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[rt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let it=P.textures;for(let rt=0,ct=it.length;rt<ct;rt++){let ot=n.get(it[rt]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),a.memory.textures--),n.remove(it[rt])}n.remove(P)}let X=0;function L(){X=0}function G(){let P=X;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),X+=1,P}function H(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function A(P,b){let it=n.get(P);if(P.isVideoTexture&&Gt(P),P.isRenderTargetTexture===!1&&P.version>0&&it.__version!==P.version){let rt=P.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(it,P,b);return}}e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+b)}function T(P,b){let it=n.get(P);if(P.version>0&&it.__version!==P.version){$(it,P,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+b)}function D(P,b){let it=n.get(P);if(P.version>0&&it.__version!==P.version){$(it,P,b);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+b)}function U(P,b){let it=n.get(P);if(P.version>0&&it.__version!==P.version){Z(it,P,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+b)}let W={[As]:i.REPEAT,[fn]:i.CLAMP_TO_EDGE,[oo]:i.MIRRORED_REPEAT},K={[Te]:i.NEAREST,[Ac]:i.NEAREST_MIPMAP_NEAREST,[ms]:i.NEAREST_MIPMAP_LINEAR,[Ge]:i.LINEAR,[va]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},st={[ju]:i.NEVER,[sd]:i.ALWAYS,[Qu]:i.LESS,[hh]:i.LEQUAL,[td]:i.EQUAL,[id]:i.GEQUAL,[ed]:i.GREATER,[nd]:i.NOTEQUAL};function k(P,b,it){if(b.type===wn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ge||b.magFilter===va||b.magFilter===ms||b.magFilter===vi||b.minFilter===Ge||b.minFilter===va||b.minFilter===ms||b.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),it?(i.texParameteri(P,i.TEXTURE_WRAP_S,W[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,W[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,W[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,K[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,K[b.minFilter])):(i.texParameteri(P,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(P,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(b.wrapS!==fn||b.wrapT!==fn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(P,i.TEXTURE_MAG_FILTER,R(b.magFilter)),i.texParameteri(P,i.TEXTURE_MIN_FILTER,R(b.minFilter)),b.minFilter!==Te&&b.minFilter!==Ge&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,st[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Te||b.minFilter!==ms&&b.minFilter!==vi||b.type===wn&&t.has("OES_texture_float_linear")===!1||o===!1&&b.type===Rs&&t.has("OES_texture_half_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function V(P,b){let it=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",O));let rt=b.source,ct=p.get(rt);ct===void 0&&(ct={},p.set(rt,ct));let ot=H(b);if(ot!==P.__cacheKey){ct[ot]===void 0&&(ct[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,it=!0),ct[ot].usedTimes++;let zt=ct[P.__cacheKey];zt!==void 0&&(ct[P.__cacheKey].usedTimes--,zt.usedTimes===0&&I(b)),P.__cacheKey=ot,P.__webglTexture=ct[ot].texture}return it}function $(P,b,it){let rt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(rt=i.TEXTURE_3D);let ct=V(P,b),ot=b.source;e.bindTexture(rt,P.__webglTexture,i.TEXTURE0+it);let zt=n.get(ot);if(ot.version!==zt.__version||ct===!0){e.activeTexture(i.TEXTURE0+it);let Rt=te.getPrimaries(te.workingColorSpace),dt=b.colorSpace===$n?null:te.getPrimaries(b.colorSpace),gt=b.colorSpace===$n||Rt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Bt=y(b)&&f(b.image)===!1,lt=m(b.image,Bt,!1,s.maxTextureSize);lt=qt(b,lt);let pe=f(lt)||o,Yt=r.convert(b.format,b.colorSpace),Tt=r.convert(b.type),vt=C(b.internalFormat,Yt,Tt,b.colorSpace,b.isVideoTexture);k(rt,b,pe);let Mt,Jt=b.mipmaps,Ft=o&&b.isVideoTexture!==!0&&vt!==ch,ae=zt.__version===void 0||ct===!0,F=ot.dataReady,mt=w(b,lt,pe);if(b.isDepthTexture)vt=i.DEPTH_COMPONENT,o?b.type===wn?vt=i.DEPTH_COMPONENT32F:b.type===Zn?vt=i.DEPTH_COMPONENT24:b.type===Mi?vt=i.DEPTH24_STENCIL8:vt=i.DEPTH_COMPONENT16:b.type===wn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===bi&&vt===i.DEPTH_COMPONENT&&b.type!==jo&&b.type!==Zn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=Zn,Tt=r.convert(b.type)),b.format===rs&&vt===i.DEPTH_COMPONENT&&(vt=i.DEPTH_STENCIL,b.type!==Mi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Mi,Tt=r.convert(b.type))),ae&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,vt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,vt,lt.width,lt.height,0,Yt,Tt,null));else if(b.isDataTexture)if(Jt.length>0&&pe){Ft&&ae&&e.texStorage2D(i.TEXTURE_2D,mt,vt,Jt[0].width,Jt[0].height);for(let Q=0,ht=Jt.length;Q<ht;Q++)Mt=Jt[Q],Ft?F&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Mt.width,Mt.height,Yt,Tt,Mt.data):e.texImage2D(i.TEXTURE_2D,Q,vt,Mt.width,Mt.height,0,Yt,Tt,Mt.data);b.generateMipmaps=!1}else Ft?(ae&&e.texStorage2D(i.TEXTURE_2D,mt,vt,lt.width,lt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,Yt,Tt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,vt,lt.width,lt.height,0,Yt,Tt,lt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ft&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,vt,Jt[0].width,Jt[0].height,lt.depth);for(let Q=0,ht=Jt.length;Q<ht;Q++)Mt=Jt[Q],b.format!==pn?Yt!==null?Ft?F&&e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Mt.width,Mt.height,lt.depth,Yt,Mt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,vt,Mt.width,Mt.height,lt.depth,0,Mt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Mt.width,Mt.height,lt.depth,Yt,Tt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,vt,Mt.width,Mt.height,lt.depth,0,Yt,Tt,Mt.data)}else{Ft&&ae&&e.texStorage2D(i.TEXTURE_2D,mt,vt,Jt[0].width,Jt[0].height);for(let Q=0,ht=Jt.length;Q<ht;Q++)Mt=Jt[Q],b.format!==pn?Yt!==null?Ft?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Mt.width,Mt.height,Yt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,vt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?F&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Mt.width,Mt.height,Yt,Tt,Mt.data):e.texImage2D(i.TEXTURE_2D,Q,vt,Mt.width,Mt.height,0,Yt,Tt,Mt.data)}else if(b.isDataArrayTexture)Ft?(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,vt,lt.width,lt.height,lt.depth),F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Yt,Tt,lt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,lt.width,lt.height,lt.depth,0,Yt,Tt,lt.data);else if(b.isData3DTexture)Ft?(ae&&e.texStorage3D(i.TEXTURE_3D,mt,vt,lt.width,lt.height,lt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Yt,Tt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,vt,lt.width,lt.height,lt.depth,0,Yt,Tt,lt.data);else if(b.isFramebufferTexture){if(ae)if(Ft)e.texStorage2D(i.TEXTURE_2D,mt,vt,lt.width,lt.height);else{let Q=lt.width,ht=lt.height;for(let xt=0;xt<mt;xt++)e.texImage2D(i.TEXTURE_2D,xt,vt,Q,ht,0,Yt,Tt,null),Q>>=1,ht>>=1}}else if(Jt.length>0&&pe){if(Ft&&ae){let Q=de(Jt[0]);e.texStorage2D(i.TEXTURE_2D,mt,vt,Q.width,Q.height)}for(let Q=0,ht=Jt.length;Q<ht;Q++)Mt=Jt[Q],Ft?F&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Yt,Tt,Mt):e.texImage2D(i.TEXTURE_2D,Q,vt,Yt,Tt,Mt);b.generateMipmaps=!1}else if(Ft){if(ae){let Q=de(lt);e.texStorage2D(i.TEXTURE_2D,mt,vt,Q.width,Q.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Yt,Tt,lt)}else e.texImage2D(i.TEXTURE_2D,0,vt,Yt,Tt,lt);x(b,pe)&&v(rt),zt.__version=ot.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Z(P,b,it){if(b.image.length!==6)return;let rt=V(P,b),ct=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+it);let ot=n.get(ct);if(ct.version!==ot.__version||rt===!0){e.activeTexture(i.TEXTURE0+it);let zt=te.getPrimaries(te.workingColorSpace),Rt=b.colorSpace===$n?null:te.getPrimaries(b.colorSpace),dt=b.colorSpace===$n||zt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let gt=b.isCompressedTexture||b.image[0].isCompressedTexture,Bt=b.image[0]&&b.image[0].isDataTexture,lt=[];for(let Q=0;Q<6;Q++)!gt&&!Bt?lt[Q]=m(b.image[Q],!1,!0,s.maxCubemapSize):lt[Q]=Bt?b.image[Q].image:b.image[Q],lt[Q]=qt(b,lt[Q]);let pe=lt[0],Yt=f(pe)||o,Tt=r.convert(b.format,b.colorSpace),vt=r.convert(b.type),Mt=C(b.internalFormat,Tt,vt,b.colorSpace),Jt=o&&b.isVideoTexture!==!0,Ft=ot.__version===void 0||rt===!0,ae=ct.dataReady,F=w(b,pe,Yt);k(i.TEXTURE_CUBE_MAP,b,Yt);let mt;if(gt){Jt&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,F,Mt,pe.width,pe.height);for(let Q=0;Q<6;Q++){mt=lt[Q].mipmaps;for(let ht=0;ht<mt.length;ht++){let xt=mt[ht];b.format!==pn?Tt!==null?Jt?ae&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ht,0,0,xt.width,xt.height,Tt,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ht,Mt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ht,0,0,xt.width,xt.height,Tt,vt,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ht,Mt,xt.width,xt.height,0,Tt,vt,xt.data)}}}else{if(mt=b.mipmaps,Jt&&Ft){mt.length>0&&F++;let Q=de(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,F,Mt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(Bt){Jt?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,lt[Q].width,lt[Q].height,Tt,vt,lt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Mt,lt[Q].width,lt[Q].height,0,Tt,vt,lt[Q].data);for(let ht=0;ht<mt.length;ht++){let Zt=mt[ht].image[Q].image;Jt?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ht+1,0,0,Zt.width,Zt.height,Tt,vt,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ht+1,Mt,Zt.width,Zt.height,0,Tt,vt,Zt.data)}}else{Jt?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Tt,vt,lt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Mt,Tt,vt,lt[Q]);for(let ht=0;ht<mt.length;ht++){let xt=mt[ht];Jt?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ht+1,0,0,Tt,vt,xt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ht+1,Mt,Tt,vt,xt.image[Q])}}}x(b,Yt)&&v(i.TEXTURE_CUBE_MAP),ot.__version=ct.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function q(P,b,it,rt,ct,ot){let zt=r.convert(it.format,it.colorSpace),Rt=r.convert(it.type),dt=C(it.internalFormat,zt,Rt,it.colorSpace);if(!n.get(b).__hasExternalTextures){let Bt=Math.max(1,b.width>>ot),lt=Math.max(1,b.height>>ot);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,ot,dt,Bt,lt,b.depth,0,zt,Rt,null):e.texImage2D(ct,ot,dt,Bt,lt,0,zt,Rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Xt(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,ct,n.get(it).__webglTexture,0,wt(b)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,ct,n.get(it).__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(P,b,it){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer&&!b.stencilBuffer){let rt=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(it||Xt(b)){let ct=b.depthTexture;ct&&ct.isDepthTexture&&(ct.type===wn?rt=i.DEPTH_COMPONENT32F:ct.type===Zn&&(rt=i.DEPTH_COMPONENT24));let ot=wt(b);Xt(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,rt,b.width,b.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,rt,b.width,b.height)}else i.renderbufferStorage(i.RENDERBUFFER,rt,b.width,b.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,P)}else if(b.depthBuffer&&b.stencilBuffer){let rt=wt(b);it&&Xt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,i.DEPTH24_STENCIL8,b.width,b.height):Xt(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,i.DEPTH24_STENCIL8,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,P)}else{let rt=b.textures;for(let ct=0;ct<rt.length;ct++){let ot=rt[ct],zt=r.convert(ot.format,ot.colorSpace),Rt=r.convert(ot.type),dt=C(ot.internalFormat,zt,Rt,ot.colorSpace),gt=wt(b);it&&Xt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,dt,b.width,b.height):Xt(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,dt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,dt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),A(b.depthTexture,0);let rt=n.get(b.depthTexture).__webglTexture,ct=wt(b);if(b.depthTexture.format===bi)Xt(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(b.depthTexture.format===rs)Xt(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function yt(P){let b=n.get(P),it=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");ft(b.__webglFramebuffer,P)}else if(it){b.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[rt]),b.__webglDepthbuffer[rt]=i.createRenderbuffer(),at(b.__webglDepthbuffer[rt],P,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=i.createRenderbuffer(),at(b.__webglDepthbuffer,P,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function z(P,b,it){let rt=n.get(P);b!==void 0&&q(rt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&yt(P)}function se(P){let b=P.texture,it=n.get(P),rt=n.get(b);P.addEventListener("dispose",j);let ct=P.textures,ot=P.isWebGLCubeRenderTarget===!0,zt=ct.length>1,Rt=f(P)||o;if(zt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=b.version,a.memory.textures++),ot){it.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(o&&b.mipmaps&&b.mipmaps.length>0){it.__webglFramebuffer[dt]=[];for(let gt=0;gt<b.mipmaps.length;gt++)it.__webglFramebuffer[dt][gt]=i.createFramebuffer()}else it.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(o&&b.mipmaps&&b.mipmaps.length>0){it.__webglFramebuffer=[];for(let dt=0;dt<b.mipmaps.length;dt++)it.__webglFramebuffer[dt]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(zt)if(s.drawBuffers)for(let dt=0,gt=ct.length;dt<gt;dt++){let Bt=n.get(ct[dt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&P.samples>0&&Xt(P)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let dt=0;dt<ct.length;dt++){let gt=ct[dt];it.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[dt]);let Bt=r.convert(gt.format,gt.colorSpace),lt=r.convert(gt.type),pe=C(gt.internalFormat,Bt,lt,gt.colorSpace,P.isXRRenderTarget===!0),Yt=wt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,pe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,it.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),at(it.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),k(i.TEXTURE_CUBE_MAP,b,Rt);for(let dt=0;dt<6;dt++)if(o&&b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)q(it.__webglFramebuffer[dt][gt],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,gt);else q(it.__webglFramebuffer[dt],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);x(b,Rt)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let dt=0,gt=ct.length;dt<gt;dt++){let Bt=ct[dt],lt=n.get(Bt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),k(i.TEXTURE_2D,Bt,Rt),q(it.__webglFramebuffer,P,Bt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),x(Bt,Rt)&&v(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(o?dt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(dt,rt.__webglTexture),k(dt,b,Rt),o&&b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)q(it.__webglFramebuffer[gt],P,b,i.COLOR_ATTACHMENT0,dt,gt);else q(it.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,dt,0);x(b,Rt)&&v(dt),e.unbindTexture()}P.depthBuffer&&yt(P)}function St(P){let b=f(P)||o,it=P.textures;for(let rt=0,ct=it.length;rt<ct;rt++){let ot=it[rt];if(x(ot,b)){let zt=P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Rt=n.get(ot).__webglTexture;e.bindTexture(zt,Rt),v(zt),e.unbindTexture()}}}function Dt(P){if(o&&P.samples>0&&Xt(P)===!1){let b=P.textures,it=P.width,rt=P.height,ct=i.COLOR_BUFFER_BIT,ot=[],zt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(P),dt=b.length>1;if(dt)for(let gt=0;gt<b.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let gt=0;gt<b.length;gt++){ot.push(i.COLOR_ATTACHMENT0+gt),P.depthBuffer&&ot.push(zt);let Bt=Rt.__ignoreDepthValues!==void 0?Rt.__ignoreDepthValues:!1;if(Bt===!1&&(P.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),dt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[gt]),Bt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[zt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[zt])),dt){let lt=n.get(b[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,it,rt,0,0,it,rt,ct,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let gt=0;gt<b.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[gt]);let Bt=n.get(b[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}}function wt(P){return Math.min(s.maxSamples,P.samples)}function Xt(P){let b=n.get(P);return o&&P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Gt(P){let b=a.render.frame;u.get(P)!==b&&(u.set(P,b),P.update())}function qt(P,b){let it=P.colorSpace,rt=P.format,ct=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===co||it!==ii&&it!==$n&&(te.getTransfer(it)===re?o===!1?t.has("EXT_sRGB")===!0&&rt===pn?(P.format=co,P.minFilter=Ge,P.generateMipmaps=!1):b=Tr.sRGBToLinear(b):(rt!==pn||ct!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),b}function de(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=G,this.resetTextureUnits=L,this.setTexture2D=A,this.setTexture2DArray=T,this.setTexture3D=D,this.setTextureCube=U,this.rebindTextures=z,this.setupRenderTarget=se,this.updateRenderTargetMipmap=St,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Xt}function j0(i,t,e){let n=e.isWebGL2;function s(r,a=$n){let o,c=te.getTransfer(a);if(r===jn)return i.UNSIGNED_BYTE;if(r===nh)return i.UNSIGNED_SHORT_4_4_4_4;if(r===ih)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Vu)return i.BYTE;if(r===Gu)return i.SHORT;if(r===jo)return i.UNSIGNED_SHORT;if(r===eh)return i.INT;if(r===Zn)return i.UNSIGNED_INT;if(r===wn)return i.FLOAT;if(r===Rs)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Wu)return i.ALPHA;if(r===pn)return i.RGBA;if(r===Xu)return i.LUMINANCE;if(r===qu)return i.LUMINANCE_ALPHA;if(r===bi)return i.DEPTH_COMPONENT;if(r===rs)return i.DEPTH_STENCIL;if(r===co)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===sh)return i.RED;if(r===rh)return i.RED_INTEGER;if(r===Yu)return i.RG;if(r===ah)return i.RG_INTEGER;if(r===oh)return i.RGBA_INTEGER;if(r===Ma||r===ba||r===Sa||r===wa)if(c===re)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Ma)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ba)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Sa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===wa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Ma)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ba)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Sa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===wa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Rc||r===Cc||r===Pc||r===Ic)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Rc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Cc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Pc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ic)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ch)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Lc||r===Dc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Lc)return c===re?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Dc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Nc||r===Uc||r===Oc||r===Fc||r===kc||r===zc||r===Bc||r===Hc||r===Vc||r===Gc||r===Wc||r===Xc||r===qc||r===Yc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Nc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Uc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Oc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Fc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===kc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===zc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Bc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Hc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Vc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Gc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Wc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Xc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===qc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Yc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ea||r===$c||r===Zc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Ea)return c===re?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===$c)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Zc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===$u||r===Jc||r===Kc||r===jc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Ea)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Jc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Kc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===jc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Mi?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Eo=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ot=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q0={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Q0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eg=`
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

}`,To=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Xe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,s=new sn({extensions:{fragDepth:!0},vertexShader:tg,fragmentShader:eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new It(new Hn(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},Ao=class extends ti{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,_=new To,m=e.getContextAttributes(),f=null,y=null,x=[],v=[],C=new pt,w=null,R=new Be;R.layers.enable(1),R.viewport=new be;let O=new Be;O.layers.enable(2),O.viewport=new be;let j=[R,O],M=new Eo;M.layers.enable(1),M.layers.enable(2);let I=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let V=x[k];return V===void 0&&(V=new Ss,x[k]=V),V.getTargetRaySpace()},this.getControllerGrip=function(k){let V=x[k];return V===void 0&&(V=new Ss,x[k]=V),V.getGripSpace()},this.getHand=function(k){let V=x[k];return V===void 0&&(V=new Ss,x[k]=V),V.getHandSpace()};function X(k){let V=v.indexOf(k.inputSource);if(V===-1)return;let $=x[V];$!==void 0&&($.update(k.inputSource,k.frame,l||a),$.dispatchEvent({type:k.type,data:k.inputSource}))}function L(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",G);for(let k=0;k<x.length;k++){let V=v[k];V!==null&&(v[k]=null,x[k].disconnect(V))}I=null,E=null,_.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,y=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",L),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let V={antialias:s.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new zn(p.framebufferWidth,p.framebufferHeight,{format:pn,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let V=null,$=null,Z=null;m.depth&&(Z=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=m.stencil?rs:bi,$=m.stencil?Mi:Zn);let q={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(q),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new zn(d.textureWidth,d.textureHeight,{format:pn,type:jn,depthTexture:new Or(d.textureWidth,d.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let at=t.properties.get(y);at.__ignoreDepthValues=d.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function G(k){for(let V=0;V<k.removed.length;V++){let $=k.removed[V],Z=v.indexOf($);Z>=0&&(v[Z]=null,x[Z].disconnect($))}for(let V=0;V<k.added.length;V++){let $=k.added[V],Z=v.indexOf($);if(Z===-1){for(let at=0;at<x.length;at++)if(at>=v.length){v.push($),Z=at;break}else if(v[at]===null){v[at]=$,Z=at;break}if(Z===-1)break}let q=x[Z];q&&q.connect($)}}let H=new N,A=new N;function T(k,V,$){H.setFromMatrixPosition(V.matrixWorld),A.setFromMatrixPosition($.matrixWorld);let Z=H.distanceTo(A),q=V.projectionMatrix.elements,at=$.projectionMatrix.elements,ft=q[14]/(q[10]-1),yt=q[14]/(q[10]+1),z=(q[9]+1)/q[5],se=(q[9]-1)/q[5],St=(q[8]-1)/q[0],Dt=(at[8]+1)/at[0],wt=ft*St,Xt=ft*Dt,Gt=Z/(-St+Dt),qt=Gt*-St;V.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(qt),k.translateZ(Gt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert();let de=ft+Gt,P=yt+Gt,b=wt-qt,it=Xt+(Z-qt),rt=z*yt/P*de,ct=se*yt/P*de;k.projectionMatrix.makePerspective(b,it,rt,ct,de,P),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}function D(k,V){V===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(V.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;_.texture!==null&&(k.near=_.depthNear,k.far=_.depthFar),M.near=O.near=R.near=k.near,M.far=O.far=R.far=k.far,(I!==M.near||E!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,E=M.far,R.near=I,R.far=E,O.near=I,O.far=E,R.updateProjectionMatrix(),O.updateProjectionMatrix(),k.updateProjectionMatrix());let V=k.parent,$=M.cameras;D(M,V);for(let Z=0;Z<$.length;Z++)D($[Z],V);$.length===2?T(M,R,O):M.projectionMatrix.copy(R.projectionMatrix),U(k,M,V)};function U(k,V,$){$===null?k.matrix.copy(V.matrixWorld):(k.matrix.copy($.matrixWorld),k.matrix.invert(),k.matrix.multiply(V.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(V.projectionMatrix),k.projectionMatrixInverse.copy(V.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=lo*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(k){c=k,d!==null&&(d.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return _.texture!==null};let W=null;function K(k,V){if(h=V.getViewerPose(l||a),g=V,h!==null){let $=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Z=!1;$.length!==M.cameras.length&&(M.cameras.length=0,Z=!0);for(let at=0;at<$.length;at++){let ft=$[at],yt=null;if(p!==null)yt=p.getViewport(ft);else{let se=u.getViewSubImage(d,ft);yt=se.viewport,at===0&&(t.setRenderTargetTextures(y,se.colorTexture,d.ignoreDepthValues?void 0:se.depthStencilTexture),t.setRenderTarget(y))}let z=j[at];z===void 0&&(z=new Be,z.layers.enable(at),z.viewport=new be,j[at]=z),z.matrix.fromArray(ft.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(ft.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(yt.x,yt.y,yt.width,yt.height),at===0&&(M.matrix.copy(z.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Z===!0&&M.cameras.push(z)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")){let at=u.getDepthInformation($[0]);at&&at.isValid&&at.texture&&_.init(t,at,s.renderState)}}for(let $=0;$<x.length;$++){let Z=v[$],q=x[$];Z!==null&&q!==void 0&&q.update(Z,V,l||a)}_.render(t,M),W&&W(k,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),g=null}let st=new ph;st.setAnimationLoop(K),this.setAnimationLoop=function(k){W=k},this.dispose=function(){}}},gi=new En,ng=new ee;function ig(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,fh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,x,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,y,x):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Fe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Fe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=t.get(f),x=y.envMap,v=y.envMapRotation;if(x&&(m.envMap.value=x,gi.copy(v),gi.x*=-1,gi.y*=-1,gi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),m.envMapRotation.value.setFromMatrix4(ng.makeRotationFromEuler(gi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;let C=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*C,e(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,y,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=x*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),t.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Fe&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sg(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,x){let v=x.program;n.uniformBlockBinding(y,v)}function l(y,x){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let C=x.program;n.updateUBOMapping(y,C);let w=t.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){let x=u();y.__bindingPointIndex=x;let v=i.createBuffer(),C=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=s[y.id],v=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,R=v.length;w<R;w++){let O=Array.isArray(v[w])?v[w]:[v[w]];for(let j=0,M=O.length;j<M;j++){let I=O[j];if(p(I,w,j,C)===!0){let E=I.__offset,X=Array.isArray(I.value)?I.value:[I.value],L=0;for(let G=0;G<X.length;G++){let H=X[G],A=_(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,E+L,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,L),L+=A.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,E,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,x,v,C){let w=y.value,R=x+"_"+v;if(C[R]===void 0)return typeof w=="number"||typeof w=="boolean"?C[R]=w:C[R]=w.clone(),!0;{let O=C[R];if(typeof w=="number"||typeof w=="boolean"){if(O!==w)return C[R]=w,!0}else if(O.equals(w)===!1)return O.copy(w),!0}return!1}function g(y){let x=y.uniforms,v=0,C=16;for(let R=0,O=x.length;R<O;R++){let j=Array.isArray(x[R])?x[R]:[x[R]];for(let M=0,I=j.length;M<I;M++){let E=j[M],X=Array.isArray(E.value)?E.value:[E.value];for(let L=0,G=X.length;L<G;L++){let H=X[L],A=_(H),T=v%C;T!==0&&C-T<A.boundary&&(v+=C-T),E.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=v,v+=A.storage}}}let w=v%C;return w>0&&(v+=C-w),y.__size=v,y.__cache={},this}function _(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Ps=class{constructor(t={}){let{canvas:e=ad(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let p=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,f=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Oe,this._useLegacyLights=!1,this.toneMapping=Kn,this.toneMappingExposure=1;let x=this,v=!1,C=0,w=0,R=null,O=-1,j=null,M=new be,I=new be,E=null,X=new Pt(0),L=0,G=e.width,H=e.height,A=1,T=null,D=null,U=new be(0,0,G,H),W=new be(0,0,G,H),K=!1,st=new Cs,k=!1,V=!1,$=null,Z=new ee,q=new pt,at=new N,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function yt(){return R===null?A:1}let z=n;function se(S,B){for(let tt=0;tt<S.length;tt++){let et=S[tt],J=e.getContext(et,B);if(J!==null)return J}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",F,!1),e.addEventListener("webglcontextcreationerror",mt,!1),z===null){let B=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&B.shift(),z=se(B,S),z===null)throw se(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let St,Dt,wt,Xt,Gt,qt,de,P,b,it,rt,ct,ot,zt,Rt,dt,gt,Bt,lt,pe,Yt,Tt,vt,Mt;function Jt(){St=new vm(z),Dt=new pm(z,St,t),St.init(Dt),Tt=new j0(z,St,Dt),wt=new J0(z,St,Dt),Xt=new Sm(z),Gt=new k0,qt=new K0(z,St,wt,Gt,Dt,Tt,Xt),de=new gm(x),P=new ym(x),b=new Rd(z,Dt),vt=new dm(z,St,b,Dt),it=new Mm(z,b,Xt,vt),rt=new Am(z,it,b,Xt),lt=new Tm(z,Dt,qt),dt=new mm(Gt),ct=new F0(x,de,P,St,Dt,vt,dt),ot=new ig(x,Gt),zt=new B0,Rt=new q0(St,Dt),Bt=new um(x,de,P,wt,rt,d,c),gt=new Z0(x,rt,Dt),Mt=new sg(z,Xt,Dt,wt),pe=new fm(z,St,Xt,Dt),Yt=new bm(z,St,Xt,Dt),Xt.programs=ct.programs,x.capabilities=Dt,x.extensions=St,x.properties=Gt,x.renderLists=zt,x.shadowMap=gt,x.state=wt,x.info=Xt}Jt();let Ft=new Ao(x,z);this.xr=Ft,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let S=St.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=St.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(S){S!==void 0&&(A=S,this.setSize(G,H,!1))},this.getSize=function(S){return S.set(G,H)},this.setSize=function(S,B,tt=!0){if(Ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,H=B,e.width=Math.floor(S*A),e.height=Math.floor(B*A),tt===!0&&(e.style.width=S+"px",e.style.height=B+"px"),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(G*A,H*A).floor()},this.setDrawingBufferSize=function(S,B,tt){G=S,H=B,A=tt,e.width=Math.floor(S*tt),e.height=Math.floor(B*tt),this.setViewport(0,0,S,B)},this.getCurrentViewport=function(S){return S.copy(M)},this.getViewport=function(S){return S.copy(U)},this.setViewport=function(S,B,tt,et){S.isVector4?U.set(S.x,S.y,S.z,S.w):U.set(S,B,tt,et),wt.viewport(M.copy(U).multiplyScalar(A).round())},this.getScissor=function(S){return S.copy(W)},this.setScissor=function(S,B,tt,et){S.isVector4?W.set(S.x,S.y,S.z,S.w):W.set(S,B,tt,et),wt.scissor(I.copy(W).multiplyScalar(A).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(S){wt.setScissorTest(K=S)},this.setOpaqueSort=function(S){T=S},this.setTransparentSort=function(S){D=S},this.getClearColor=function(S){return S.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(S=!0,B=!0,tt=!0){let et=0;if(S){let J=!1;if(R!==null){let _t=R.texture.format;J=_t===oh||_t===ah||_t===rh}if(J){let _t=R.texture.type,bt=_t===jn||_t===Zn||_t===jo||_t===Mi||_t===nh||_t===ih,At=Bt.getClearColor(),Ct=Bt.getClearAlpha(),Wt=At.r,Nt=At.g,kt=At.b;bt?(p[0]=Wt,p[1]=Nt,p[2]=kt,p[3]=Ct,z.clearBufferuiv(z.COLOR,0,p)):(g[0]=Wt,g[1]=Nt,g[2]=kt,g[3]=Ct,z.clearBufferiv(z.COLOR,0,g))}else et|=z.COLOR_BUFFER_BIT}B&&(et|=z.DEPTH_BUFFER_BIT),tt&&(et|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",F,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),zt.dispose(),Rt.dispose(),Gt.dispose(),de.dispose(),P.dispose(),rt.dispose(),vt.dispose(),Mt.dispose(),ct.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",tn),Ft.removeEventListener("sessionend",ie),$&&($.dispose(),$=null),ke.stop()};function ae(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let S=Xt.autoReset,B=gt.enabled,tt=gt.autoUpdate,et=gt.needsUpdate,J=gt.type;Jt(),Xt.autoReset=S,gt.enabled=B,gt.autoUpdate=tt,gt.needsUpdate=et,gt.type=J}function mt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Q(S){let B=S.target;B.removeEventListener("dispose",Q),ht(B)}function ht(S){xt(S),Gt.remove(S)}function xt(S){let B=Gt.get(S).programs;B!==void 0&&(B.forEach(function(tt){ct.releaseProgram(tt)}),S.isShaderMaterial&&ct.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,tt,et,J,_t){B===null&&(B=ft);let bt=J.isMesh&&J.matrixWorld.determinant()<0,At=ru(S,B,tt,et,J);wt.setMaterial(et,bt);let Ct=tt.index,Wt=1;if(et.wireframe===!0){if(Ct=it.getWireframeAttribute(tt),Ct===void 0)return;Wt=2}let Nt=tt.drawRange,kt=tt.attributes.position,fe=Nt.start*Wt,Ze=(Nt.start+Nt.count)*Wt;_t!==null&&(fe=Math.max(fe,_t.start*Wt),Ze=Math.min(Ze,(_t.start+_t.count)*Wt)),Ct!==null?(fe=Math.max(fe,0),Ze=Math.min(Ze,Ct.count)):kt!=null&&(fe=Math.max(fe,0),Ze=Math.min(Ze,kt.count));let ve=Ze-fe;if(ve<0||ve===1/0)return;vt.setup(J,et,At,tt,Ct);let Pn,le=pe;if(Ct!==null&&(Pn=b.get(Ct),le=Yt,le.setIndex(Pn)),J.isMesh)et.wireframe===!0?(wt.setLineWidth(et.wireframeLinewidth*yt()),le.setMode(z.LINES)):le.setMode(z.TRIANGLES);else if(J.isLine){let Ht=et.linewidth;Ht===void 0&&(Ht=1),wt.setLineWidth(Ht*yt()),J.isLineSegments?le.setMode(z.LINES):J.isLineLoop?le.setMode(z.LINE_LOOP):le.setMode(z.LINE_STRIP)}else J.isPoints?le.setMode(z.POINTS):J.isSprite&&le.setMode(z.TRIANGLES);if(J.isBatchedMesh)le.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else if(J.isInstancedMesh)le.renderInstances(fe,ve,J.count);else if(tt.isInstancedBufferGeometry){let Ht=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,ga=Math.min(tt.instanceCount,Ht);le.renderInstances(fe,ve,ga)}else le.render(fe,ve)};function Zt(S,B,tt){S.transparent===!0&&S.side===We&&S.forceSinglePass===!1?(S.side=Fe,S.needsUpdate=!0,Xs(S,B,tt),S.side=Qn,S.needsUpdate=!0,Xs(S,B,tt),S.side=We):Xs(S,B,tt)}this.compile=function(S,B,tt=null){tt===null&&(tt=S),m=Rt.get(tt),m.init(),y.push(m),tt.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),S!==tt&&S.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),m.setupLights(x._useLegacyLights);let et=new Set;return S.traverse(function(J){let _t=J.material;if(_t)if(Array.isArray(_t))for(let bt=0;bt<_t.length;bt++){let At=_t[bt];Zt(At,tt,J),et.add(At)}else Zt(_t,tt,J),et.add(_t)}),y.pop(),m=null,et},this.compileAsync=function(S,B,tt=null){let et=this.compile(S,B,tt);return new Promise(J=>{function _t(){if(et.forEach(function(bt){Gt.get(bt).currentProgram.isReady()&&et.delete(bt)}),et.size===0){J(S);return}setTimeout(_t,10)}St.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let ne=null;function Ee(S){ne&&ne(S)}function tn(){ke.stop()}function ie(){ke.start()}let ke=new ph;ke.setAnimationLoop(Ee),typeof self!="undefined"&&ke.setContext(self),this.setAnimationLoop=function(S){ne=S,Ft.setAnimationLoop(S),S===null?ke.stop():ke.start()},Ft.addEventListener("sessionstart",tn),Ft.addEventListener("sessionend",ie),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Ft.enabled===!0&&Ft.isPresenting===!0&&(Ft.cameraAutoUpdate===!0&&Ft.updateCamera(B),B=Ft.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,B,R),m=Rt.get(S,y.length),m.init(),y.push(m),Z.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),st.setFromProjectionMatrix(Z),V=this.localClippingEnabled,k=dt.init(this.clippingPlanes,V),_=zt.get(S,f.length),_.init(),f.push(_),bn(S,B,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(T,D),this.info.render.frame++,k===!0&&dt.beginShadows();let tt=m.state.shadowsArray;if(gt.render(tt,S,B),k===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Ft.enabled===!1||Ft.isPresenting===!1||Ft.hasDepthSensing()===!1)&&Bt.render(_,S),m.setupLights(x._useLegacyLights),B.isArrayCamera){let et=B.cameras;for(let J=0,_t=et.length;J<_t;J++){let bt=et[J];mc(_,S,bt,bt.viewport)}}else mc(_,S,B);R!==null&&(qt.updateMultisampleRenderTarget(R),qt.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(x,S,B),vt.resetDefaultState(),O=-1,j=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,f.pop(),f.length>0?_=f[f.length-1]:_=null};function bn(S,B,tt,et){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)tt=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||st.intersectsSprite(S)){et&&at.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Z);let bt=rt.update(S),At=S.material;At.visible&&_.push(S,bt,At,tt,at.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||st.intersectsObject(S))){let bt=rt.update(S),At=S.material;if(et&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),at.copy(S.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),at.copy(bt.boundingSphere.center)),at.applyMatrix4(S.matrixWorld).applyMatrix4(Z)),Array.isArray(At)){let Ct=bt.groups;for(let Wt=0,Nt=Ct.length;Wt<Nt;Wt++){let kt=Ct[Wt],fe=At[kt.materialIndex];fe&&fe.visible&&_.push(S,bt,fe,tt,at.z,kt)}}else At.visible&&_.push(S,bt,At,tt,at.z,null)}}let _t=S.children;for(let bt=0,At=_t.length;bt<At;bt++)bn(_t[bt],B,tt,et)}function mc(S,B,tt,et){let J=S.opaque,_t=S.transmissive,bt=S.transparent;m.setupLightsView(tt),k===!0&&dt.setGlobalState(x.clippingPlanes,tt),_t.length>0&&su(J,_t,B,tt),et&&wt.viewport(M.copy(et)),J.length>0&&Ws(J,B,tt),_t.length>0&&Ws(_t,B,tt),bt.length>0&&Ws(bt,B,tt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function su(S,B,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;let _t=Dt.isWebGL2;$===null&&($=new zn(1,1,{generateMipmaps:!0,type:St.has("EXT_color_buffer_half_float")?Rs:jn,minFilter:vi,samples:_t?4:0})),x.getDrawingBufferSize(q),_t?$.setSize(q.x,q.y):$.setSize(ho(q.x),ho(q.y));let bt=x.getRenderTarget();x.setRenderTarget($),x.getClearColor(X),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear();let At=x.toneMapping;x.toneMapping=Kn,Ws(S,tt,et),qt.updateMultisampleRenderTarget($),qt.updateRenderTargetMipmap($);let Ct=!1;for(let Wt=0,Nt=B.length;Wt<Nt;Wt++){let kt=B[Wt],fe=kt.object,Ze=kt.geometry,ve=kt.material,Pn=kt.group;if(ve.side===We&&fe.layers.test(et.layers)){let le=ve.side;ve.side=Fe,ve.needsUpdate=!0,gc(fe,tt,et,Ze,ve,Pn),ve.side=le,ve.needsUpdate=!0,Ct=!0}}Ct===!0&&(qt.updateMultisampleRenderTarget($),qt.updateRenderTargetMipmap($)),x.setRenderTarget(bt),x.setClearColor(X,L),x.toneMapping=At}function Ws(S,B,tt){let et=B.isScene===!0?B.overrideMaterial:null;for(let J=0,_t=S.length;J<_t;J++){let bt=S[J],At=bt.object,Ct=bt.geometry,Wt=et===null?bt.material:et,Nt=bt.group;At.layers.test(tt.layers)&&gc(At,B,tt,Ct,Wt,Nt)}}function gc(S,B,tt,et,J,_t){S.onBeforeRender(x,B,tt,et,J,_t),S.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),J.onBeforeRender(x,B,tt,et,S,_t),J.transparent===!0&&J.side===We&&J.forceSinglePass===!1?(J.side=Fe,J.needsUpdate=!0,x.renderBufferDirect(tt,B,et,J,S,_t),J.side=Qn,J.needsUpdate=!0,x.renderBufferDirect(tt,B,et,J,S,_t),J.side=We):x.renderBufferDirect(tt,B,et,J,S,_t),S.onAfterRender(x,B,tt,et,J,_t)}function Xs(S,B,tt){B.isScene!==!0&&(B=ft);let et=Gt.get(S),J=m.state.lights,_t=m.state.shadowsArray,bt=J.state.version,At=ct.getParameters(S,J.state,_t,B,tt),Ct=ct.getProgramCacheKey(At),Wt=et.programs;et.environment=S.isMeshStandardMaterial?B.environment:null,et.fog=B.fog,et.envMap=(S.isMeshStandardMaterial?P:de).get(S.envMap||et.environment),et.envMapRotation=et.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,Wt===void 0&&(S.addEventListener("dispose",Q),Wt=new Map,et.programs=Wt);let Nt=Wt.get(Ct);if(Nt!==void 0){if(et.currentProgram===Nt&&et.lightsStateVersion===bt)return _c(S,At),Nt}else At.uniforms=ct.getUniforms(S),S.onBuild(tt,At,x),S.onBeforeCompile(At,x),Nt=ct.acquireProgram(At,Ct),Wt.set(Ct,Nt),et.uniforms=At.uniforms;let kt=et.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(kt.clippingPlanes=dt.uniform),_c(S,At),et.needsLights=ou(S),et.lightsStateVersion=bt,et.needsLights&&(kt.ambientLightColor.value=J.state.ambient,kt.lightProbe.value=J.state.probe,kt.directionalLights.value=J.state.directional,kt.directionalLightShadows.value=J.state.directionalShadow,kt.spotLights.value=J.state.spot,kt.spotLightShadows.value=J.state.spotShadow,kt.rectAreaLights.value=J.state.rectArea,kt.ltc_1.value=J.state.rectAreaLTC1,kt.ltc_2.value=J.state.rectAreaLTC2,kt.pointLights.value=J.state.point,kt.pointLightShadows.value=J.state.pointShadow,kt.hemisphereLights.value=J.state.hemi,kt.directionalShadowMap.value=J.state.directionalShadowMap,kt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,kt.spotShadowMap.value=J.state.spotShadowMap,kt.spotLightMatrix.value=J.state.spotLightMatrix,kt.spotLightMap.value=J.state.spotLightMap,kt.pointShadowMap.value=J.state.pointShadowMap,kt.pointShadowMatrix.value=J.state.pointShadowMatrix),et.currentProgram=Nt,et.uniformsList=null,Nt}function xc(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=ns.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function _c(S,B){let tt=Gt.get(S);tt.outputColorSpace=B.outputColorSpace,tt.batching=B.batching,tt.instancing=B.instancing,tt.instancingColor=B.instancingColor,tt.instancingMorph=B.instancingMorph,tt.skinning=B.skinning,tt.morphTargets=B.morphTargets,tt.morphNormals=B.morphNormals,tt.morphColors=B.morphColors,tt.morphTargetsCount=B.morphTargetsCount,tt.numClippingPlanes=B.numClippingPlanes,tt.numIntersection=B.numClipIntersection,tt.vertexAlphas=B.vertexAlphas,tt.vertexTangents=B.vertexTangents,tt.toneMapping=B.toneMapping}function ru(S,B,tt,et,J){B.isScene!==!0&&(B=ft),qt.resetTextureUnits();let _t=B.fog,bt=et.isMeshStandardMaterial?B.environment:null,At=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ii,Ct=(et.isMeshStandardMaterial?P:de).get(et.envMap||bt),Wt=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Nt=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),kt=!!tt.morphAttributes.position,fe=!!tt.morphAttributes.normal,Ze=!!tt.morphAttributes.color,ve=Kn;et.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ve=x.toneMapping);let Pn=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,le=Pn!==void 0?Pn.length:0,Ht=Gt.get(et),ga=m.state.lights;if(k===!0&&(V===!0||S!==j)){let en=S===j&&et.id===O;dt.setState(et,S,en)}let oe=!1;et.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==ga.state.version||Ht.outputColorSpace!==At||J.isBatchedMesh&&Ht.batching===!1||!J.isBatchedMesh&&Ht.batching===!0||J.isInstancedMesh&&Ht.instancing===!1||!J.isInstancedMesh&&Ht.instancing===!0||J.isSkinnedMesh&&Ht.skinning===!1||!J.isSkinnedMesh&&Ht.skinning===!0||J.isInstancedMesh&&Ht.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ht.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ht.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ht.instancingMorph===!1&&J.morphTexture!==null||Ht.envMap!==Ct||et.fog===!0&&Ht.fog!==_t||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==dt.numPlanes||Ht.numIntersection!==dt.numIntersection)||Ht.vertexAlphas!==Wt||Ht.vertexTangents!==Nt||Ht.morphTargets!==kt||Ht.morphNormals!==fe||Ht.morphColors!==Ze||Ht.toneMapping!==ve||Dt.isWebGL2===!0&&Ht.morphTargetsCount!==le)&&(oe=!0):(oe=!0,Ht.__version=et.version);let li=Ht.currentProgram;oe===!0&&(li=Xs(et,B,J));let yc=!1,ps=!1,xa=!1,De=li.getUniforms(),hi=Ht.uniforms;if(wt.useProgram(li.program)&&(yc=!0,ps=!0,xa=!0),et.id!==O&&(O=et.id,ps=!0),yc||j!==S){De.setValue(z,"projectionMatrix",S.projectionMatrix),De.setValue(z,"viewMatrix",S.matrixWorldInverse);let en=De.map.cameraPosition;en!==void 0&&en.setValue(z,at.setFromMatrixPosition(S.matrixWorld)),Dt.logarithmicDepthBuffer&&De.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&De.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),j!==S&&(j=S,ps=!0,xa=!0)}if(J.isSkinnedMesh){De.setOptional(z,J,"bindMatrix"),De.setOptional(z,J,"bindMatrixInverse");let en=J.skeleton;en&&(Dt.floatVertexTextures?(en.boneTexture===null&&en.computeBoneTexture(),De.setValue(z,"boneTexture",en.boneTexture,qt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}J.isBatchedMesh&&(De.setOptional(z,J,"batchingTexture"),De.setValue(z,"batchingTexture",J._matricesTexture,qt));let _a=tt.morphAttributes;if((_a.position!==void 0||_a.normal!==void 0||_a.color!==void 0&&Dt.isWebGL2===!0)&&lt.update(J,tt,li),(ps||Ht.receiveShadow!==J.receiveShadow)&&(Ht.receiveShadow=J.receiveShadow,De.setValue(z,"receiveShadow",J.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(hi.envMap.value=Ct,hi.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),ps&&(De.setValue(z,"toneMappingExposure",x.toneMappingExposure),Ht.needsLights&&au(hi,xa),_t&&et.fog===!0&&ot.refreshFogUniforms(hi,_t),ot.refreshMaterialUniforms(hi,et,A,H,$),ns.upload(z,xc(Ht),hi,qt)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(ns.upload(z,xc(Ht),hi,qt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&De.setValue(z,"center",J.center),De.setValue(z,"modelViewMatrix",J.modelViewMatrix),De.setValue(z,"normalMatrix",J.normalMatrix),De.setValue(z,"modelMatrix",J.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let en=et.uniformsGroups;for(let ya=0,cu=en.length;ya<cu;ya++)if(Dt.isWebGL2){let vc=en[ya];Mt.update(vc,li),Mt.bind(vc,li)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return li}function au(S,B){S.ambientLightColor.needsUpdate=B,S.lightProbe.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function ou(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,B,tt){Gt.get(S.texture).__webglTexture=B,Gt.get(S.depthTexture).__webglTexture=tt;let et=Gt.get(S);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=tt===void 0,et.__autoAllocateDepthBuffer||St.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,B){let tt=Gt.get(S);tt.__webglFramebuffer=B,tt.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,tt=0){R=S,C=B,w=tt;let et=!0,J=null,_t=!1,bt=!1;if(S){let Ct=Gt.get(S);Ct.__useDefaultFramebuffer!==void 0?(wt.bindFramebuffer(z.FRAMEBUFFER,null),et=!1):Ct.__webglFramebuffer===void 0?qt.setupRenderTarget(S):Ct.__hasExternalTextures&&qt.rebindTextures(S,Gt.get(S.texture).__webglTexture,Gt.get(S.depthTexture).__webglTexture);let Wt=S.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(bt=!0);let Nt=Gt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Nt[B])?J=Nt[B][tt]:J=Nt[B],_t=!0):Dt.isWebGL2&&S.samples>0&&qt.useMultisampledRTT(S)===!1?J=Gt.get(S).__webglMultisampledFramebuffer:Array.isArray(Nt)?J=Nt[tt]:J=Nt,M.copy(S.viewport),I.copy(S.scissor),E=S.scissorTest}else M.copy(U).multiplyScalar(A).floor(),I.copy(W).multiplyScalar(A).floor(),E=K;if(wt.bindFramebuffer(z.FRAMEBUFFER,J)&&Dt.drawBuffers&&et&&wt.drawBuffers(S,J),wt.viewport(M),wt.scissor(I),wt.setScissorTest(E),_t){let Ct=Gt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ct.__webglTexture,tt)}else if(bt){let Ct=Gt.get(S.texture),Wt=B||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ct.__webglTexture,tt||0,Wt)}O=-1},this.readRenderTargetPixels=function(S,B,tt,et,J,_t,bt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Gt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&bt!==void 0&&(At=At[bt]),At){wt.bindFramebuffer(z.FRAMEBUFFER,At);try{let Ct=S.texture,Wt=Ct.format,Nt=Ct.type;if(Wt!==pn&&Tt.convert(Wt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let kt=Nt===Rs&&(St.has("EXT_color_buffer_half_float")||Dt.isWebGL2&&St.has("EXT_color_buffer_float"));if(Nt!==jn&&Tt.convert(Nt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Nt===wn&&(Dt.isWebGL2||St.has("OES_texture_float")||St.has("WEBGL_color_buffer_float")))&&!kt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-et&&tt>=0&&tt<=S.height-J&&z.readPixels(B,tt,et,J,Tt.convert(Wt),Tt.convert(Nt),_t)}finally{let Ct=R!==null?Gt.get(R).__webglFramebuffer:null;wt.bindFramebuffer(z.FRAMEBUFFER,Ct)}}},this.copyFramebufferToTexture=function(S,B,tt=0){let et=Math.pow(2,-tt),J=Math.floor(B.image.width*et),_t=Math.floor(B.image.height*et);qt.setTexture2D(B,0),z.copyTexSubImage2D(z.TEXTURE_2D,tt,0,0,S.x,S.y,J,_t),wt.unbindTexture()},this.copyTextureToTexture=function(S,B,tt,et=0){let J=B.image.width,_t=B.image.height,bt=Tt.convert(tt.format),At=Tt.convert(tt.type);qt.setTexture2D(tt,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,tt.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,tt.unpackAlignment),B.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,et,S.x,S.y,J,_t,bt,At,B.image.data):B.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,et,S.x,S.y,B.mipmaps[0].width,B.mipmaps[0].height,bt,B.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,et,S.x,S.y,bt,At,B.image),et===0&&tt.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),wt.unbindTexture()},this.copyTextureToTexture3D=function(S,B,tt,et,J=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let _t=Math.round(S.max.x-S.min.x),bt=Math.round(S.max.y-S.min.y),At=S.max.z-S.min.z+1,Ct=Tt.convert(et.format),Wt=Tt.convert(et.type),Nt;if(et.isData3DTexture)qt.setTexture3D(et,0),Nt=z.TEXTURE_3D;else if(et.isDataArrayTexture||et.isCompressedArrayTexture)qt.setTexture2DArray(et,0),Nt=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,et.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,et.unpackAlignment);let kt=z.getParameter(z.UNPACK_ROW_LENGTH),fe=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Ze=z.getParameter(z.UNPACK_SKIP_PIXELS),ve=z.getParameter(z.UNPACK_SKIP_ROWS),Pn=z.getParameter(z.UNPACK_SKIP_IMAGES),le=tt.isCompressedTexture?tt.mipmaps[J]:tt.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,le.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,le.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,S.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,S.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,S.min.z),tt.isDataTexture||tt.isData3DTexture?z.texSubImage3D(Nt,J,B.x,B.y,B.z,_t,bt,At,Ct,Wt,le.data):et.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,J,B.x,B.y,B.z,_t,bt,At,Ct,le.data):z.texSubImage3D(Nt,J,B.x,B.y,B.z,_t,bt,At,Ct,Wt,le),z.pixelStorei(z.UNPACK_ROW_LENGTH,kt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,fe),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ze),z.pixelStorei(z.UNPACK_SKIP_ROWS,ve),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Pn),J===0&&et.generateMipmaps&&z.generateMipmap(Nt),wt.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?qt.setTextureCube(S,0):S.isData3DTexture?qt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?qt.setTexture2DArray(S,0):qt.setTexture2D(S,0),wt.unbindTexture()},this.resetState=function(){C=0,w=0,R=null,wt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Qo?"display-p3":"srgb",e.unpackColorSpace=te.workingColorSpace===ea?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Ro=class extends Ps{};Ro.prototype.isWebGL1Renderer=!0;var Fr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kr=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Co=class extends Xe{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Te,h=Te,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zr=class extends je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zi=new ee,Xl=new ee,fr=[],ql=new Bn,rg=new ee,Ms=new It,bs=new Si,Br=class extends It{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),ql.copy(t.boundingBox).applyMatrix4(Zi),this.boundingBox.union(ql)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),bs.copy(t.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),t.ray.intersectsSphere(bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zi),Xl.multiplyMatrices(n,Zi),Ms.matrixWorld=Xl,Ms.raycast(t,fr);for(let a=0,o=fr.length;a<o;a++){let c=fr[a];c.instanceId=r,c.object=this,e.push(c)}fr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Co(new Float32Array(s*this.count),s,this.count,sh,wn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ni=class extends Xe{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new pt:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new N,s=[],r=[],a=[],o=new N,c=new ee;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ae(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ae(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Is=class extends rn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Po=class extends Is{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ec(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var pr=new N,Qa=new ec,to=new ec,eo=new ec,Ls=class extends rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(pr.subVectors(s[0],s[1]).add(s[0]),l=pr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(pr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Qa.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),to.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),eo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Qa.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),to.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),eo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Qa.calc(c),to.calc(c),eo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yl(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function ag(i,t){let e=1-i;return e*e*t}function og(i,t){return 2*(1-i)*i*t}function cg(i,t){return i*i*t}function ws(i,t,e,n){return ag(i,t)+og(i,e)+cg(i,n)}function lg(i,t){let e=1-i;return e*e*e*t}function hg(i,t){let e=1-i;return 3*e*e*i*t}function ug(i,t){return 3*(1-i)*i*i*t}function dg(i,t){return i*i*i*t}function Es(i,t,e,n,s){return lg(i,t)+hg(i,e)+ug(i,n)+dg(i,s)}var Hr=class extends rn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,s.x,r.x,a.x,o.x),Es(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Io=class extends rn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,s.x,r.x,a.x,o.x),Es(t,s.y,r.y,a.y,o.y),Es(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vr=class extends rn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends rn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends rn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ws(t,s.x,r.x,a.x),ws(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends rn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ws(t,s.x,r.x,a.x),ws(t,s.y,r.y,a.y),ws(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Yl(o,c.x,l.x,h.x,u.x),Yl(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Do=Object.freeze({__proto__:null,ArcCurve:Po,CatmullRomCurve3:Ls,CubicBezierCurve:Hr,CubicBezierCurve3:Io,EllipseCurve:Is,LineCurve:Vr,LineCurve3:Lo,QuadraticBezierCurve:Gr,QuadraticBezierCurve3:Wr,SplineCurve:Xr}),No=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Do[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Do[s.type]().fromJSON(s))}return this}},Ds=class extends No{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Vr(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Gr(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Hr(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Xr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Is(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ns=class i extends xe{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ae(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new N,d=new pt,p=new N,g=new N,_=new N,m=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(g)}for(let y=0;y<=e;y++){let x=n+y*h*s,v=Math.sin(x),C=Math.cos(x);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*v,u.y=t[w].y,u.z=t[w].x*C,a.push(u.x,u.y,u.z),d.x=y/e,d.y=w/(t.length-1),o.push(d.x,d.y);let R=c[3*w+0]*v,O=c[3*w+1],j=c[3*w+0]*C;l.push(R,O,j)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){let v=x+y*t.length,C=v,w=v+t.length,R=v+t.length+1,O=v+1;r.push(C,w,O),r.push(R,O,w)}this.setIndex(r),this.setAttribute("position",new Lt(a,3)),this.setAttribute("uv",new Lt(o,2)),this.setAttribute("normal",new Lt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},qr=class i extends Ns{constructor(t=1,e=1,n=4,s=8){let r=new Ds;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},os=class i extends xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new N,h=new pt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(o,3)),this.setAttribute("uv",new Lt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tn=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,_=[],m=n/2,f=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(p,2));function y(){let v=new N,C=new N,w=0,R=(e-t)/n;for(let O=0;O<=r;O++){let j=[],M=O/r,I=M*(e-t)+t;for(let E=0;E<=s;E++){let X=E/s,L=X*c+o,G=Math.sin(L),H=Math.cos(L);C.x=I*G,C.y=-M*n+m,C.z=I*H,u.push(C.x,C.y,C.z),v.set(G,R,H).normalize(),d.push(v.x,v.y,v.z),p.push(X,1-M),j.push(g++)}_.push(j)}for(let O=0;O<s;O++)for(let j=0;j<r;j++){let M=_[j][O],I=_[j+1][O],E=_[j+1][O+1],X=_[j][O+1];h.push(M,I,X),h.push(I,E,X),w+=6}l.addGroup(f,w,0),f+=w}function x(v){let C=g,w=new pt,R=new N,O=0,j=v===!0?t:e,M=v===!0?1:-1;for(let E=1;E<=s;E++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;let I=g;for(let E=0;E<=s;E++){let L=E/s*c+o,G=Math.cos(L),H=Math.sin(L);R.x=j*H,R.y=m*M,R.z=j*G,u.push(R.x,R.y,R.z),d.push(0,M,0),w.x=G*.5+.5,w.y=H*.5*M+.5,p.push(w.x,w.y),g++}for(let E=0;E<s;E++){let X=C+E,L=I+E;v===!0?h.push(L,L+1,X):h.push(L+1,L,X),O+=3}l.addGroup(f,O,v===!0?1:2),f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ei=class i extends Tn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Uo=class i extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Lt(r,3)),this.setAttribute("normal",new Lt(r.slice(),3)),this.setAttribute("uv",new Lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let x=new N,v=new N,C=new N;for(let w=0;w<e.length;w+=3)p(e[w+0],x),p(e[w+1],v),p(e[w+2],C),c(x,v,C,y)}function c(y,x,v,C){let w=C+1,R=[];for(let O=0;O<=w;O++){R[O]=[];let j=y.clone().lerp(v,O/w),M=x.clone().lerp(v,O/w),I=w-O;for(let E=0;E<=I;E++)E===0&&O===w?R[O][E]=j:R[O][E]=j.clone().lerp(M,E/I)}for(let O=0;O<w;O++)for(let j=0;j<2*(w-O)-1;j++){let M=Math.floor(j/2);j%2===0?(d(R[O][M+1]),d(R[O+1][M]),d(R[O][M])):(d(R[O][M+1]),d(R[O+1][M+1]),d(R[O+1][M]))}}function l(y){let x=new N;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(y),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){let y=new N;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let v=m(y)/2/Math.PI+.5,C=f(y)/Math.PI+.5;a.push(v,1-C)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let x=a[y+0],v=a[y+2],C=a[y+4],w=Math.max(x,v,C),R=Math.min(x,v,C);w>.9&&R<.1&&(x<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,x){let v=y*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){let y=new N,x=new N,v=new N,C=new N,w=new pt,R=new pt,O=new pt;for(let j=0,M=0;j<r.length;j+=9,M+=6){y.set(r[j+0],r[j+1],r[j+2]),x.set(r[j+3],r[j+4],r[j+5]),v.set(r[j+6],r[j+7],r[j+8]),w.set(a[M+0],a[M+1]),R.set(a[M+2],a[M+3]),O.set(a[M+4],a[M+5]),C.copy(y).add(x).add(v).divideScalar(3);let I=m(C);_(w,M+0,y,I),_(R,M+2,x,I),_(O,M+4,v,I)}}function _(y,x,v,C){C<0&&y.x===1&&(a[x]=y.x-1),v.x===0&&v.z===0&&(a[x]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Us=class extends Ds{constructor(t){super(t),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ds().fromJSON(s))}return this}},fg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=vh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,p;if(n&&(r=_g(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return Os(r,a,e,o,c,p,0),a}};function vh(i,t,e,n,s){let r,a;if(s===Cg(i,t,e,n)>0)for(r=t;r<e;r+=n)a=$l(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=$l(r,i[r],i[r+1],a);return a&&ia(a,a.next)&&(ks(a),a=a.next),a}function Ti(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ia(e,e.next)||he(e.prev,e,e.next)===0)){if(ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Os(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Sg(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?mg(i,n,s,r):pg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),ks(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=gg(Ti(i),t,e),Os(i,t,e,n,s,r,2)):a===2&&xg(i,t,e,n,s,r):Os(Ti(i),t,e,n,s,r,1);break}}}function pg(i){let t=i.prev,e=i,n=i.next;if(he(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Qi(s,o,r,c,a,l,g.x,g.y)&&he(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(he(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,p=o<c?o<l?o:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,_=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=Oo(p,g,t,e,n),y=Oo(_,m,t,e,n),x=i.prevZ,v=i.nextZ;for(;x&&x.z>=f&&v&&v.z<=y;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Qi(o,h,c,u,l,d,x.x,x.y)&&he(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Qi(o,h,c,u,l,d,v.x,v.y)&&he(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Qi(o,h,c,u,l,d,x.x,x.y)&&he(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Qi(o,h,c,u,l,d,v.x,v.y)&&he(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function gg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ia(s,r)&&Mh(s,n,n.next,r)&&Fs(s,r)&&Fs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ks(n),ks(n.next),n=i=r),n=n.next}while(n!==i);return Ti(n)}function xg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Tg(a,o)){let c=bh(a,o);a=Ti(a,a.next),c=Ti(c,c.next),Os(a,t,e,n,s,r,0),Os(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function _g(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=vh(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Eg(l));for(s.sort(yg),r=0;r<s.length;r++)e=vg(s[r],e);return e}function yg(i,t){return i.x-t.x}function vg(i,t){let e=Mg(i,t);if(!e)return t;let n=bh(e,i);return Ti(n,n.next),Ti(e,e.next)}function Mg(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Qi(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Fs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&bg(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function bg(i,t){return he(i.prev,i,t.prev)<0&&he(t.next,i,i.next)<0}function Sg(i,t,e,n){let s=i;do s.z===0&&(s.z=Oo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wg(s)}function wg(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function Oo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Eg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qi(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Tg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ag(i,t)&&(Fs(i,t)&&Fs(t,i)&&Rg(i,t)&&(he(i.prev,i,t.prev)||he(i,t.prev,t))||ia(i,t)&&he(i.prev,i,i.next)>0&&he(t.prev,t,t.next)>0)}function he(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ia(i,t){return i.x===t.x&&i.y===t.y}function Mh(i,t,e,n){let s=gr(he(i,t,e)),r=gr(he(i,t,n)),a=gr(he(e,n,i)),o=gr(he(e,n,t));return!!(s!==r&&a!==o||s===0&&mr(i,e,t)||r===0&&mr(i,n,t)||a===0&&mr(e,i,n)||o===0&&mr(e,t,n))}function mr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function gr(i){return i>0?1:i<0?-1:0}function Ag(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Mh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fs(i,t){return he(i.prev,i,i.next)<0?he(i,t,i.next)>=0&&he(i,i.prev,t)>=0:he(i,t,i.prev)<0||he(i,i.next,t)<0}function Rg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function bh(i,t){let e=new Fo(i.i,i.x,i.y),n=new Fo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $l(i,t,e,n){let s=new Fo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fo(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ts=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Zl(t),Jl(n,t);let a=t.length;e.forEach(Zl);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Jl(n,e[c]);let o=fg.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Zl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Jl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var cs=class i extends Uo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Yr=class i extends xe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/s,p=new N,g=new pt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let f=r+m/n*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let f=0;f<n;f++){let y=f+m,x=y,v=y+n+1,C=y+n+2,w=y+1;o.push(x,v,w),o.push(v,C,w)}}this.setIndex(o),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(l,3)),this.setAttribute("uv",new Lt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},$r=class i extends xe{constructor(t=new Us([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Lt(s,3)),this.setAttribute("normal",new Lt(r,3)),this.setAttribute("uv",new Lt(a,2));function l(h){let u=s.length/3,d=h.extractPoints(e),p=d.shape,g=d.holes;Ts.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let y=g[m];Ts.isClockWise(y)===!0&&(g[m]=y.reverse())}let _=Ts.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let y=g[m];p=p.concat(y)}for(let m=0,f=p.length;m<f;m++){let y=p[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,f=_.length;m<f;m++){let y=_[m],x=y[0]+u,v=y[1]+u,C=y[2]+u;n.push(x,v,C),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Pg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Pg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var gn=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new N,d=new N,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let y=[],x=f/n,v=0;f===0&&a===0?v=.5/e:f===n&&c===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){let w=C/e;u.x=-t*Math.cos(s+w*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(s+w*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(w+v,1-x),y.push(l++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let x=h[f][y+1],v=h[f][y],C=h[f+1][y],w=h[f+1][y+1];(f!==0||a>0)&&p.push(x,v,w),(f!==n-1||c<Math.PI)&&p.push(v,C,w)}this.setIndex(p),this.setAttribute("position",new Lt(g,3)),this.setAttribute("normal",new Lt(_,3)),this.setAttribute("uv",new Lt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ai=class i extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new N,u=new N,d=new N;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let _=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,y=(s+1)*p+g;a.push(_,m,y),a.push(m,f,y)}this.setIndex(a),this.setAttribute("position",new Lt(o,3)),this.setAttribute("normal",new Lt(c,3)),this.setAttribute("uv",new Lt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Zr=class i extends xe{constructor(t=new Wr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,c=new N,l=new pt,h=new N,u=[],d=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(p,2));function _(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),y(),f()}function m(x){h=t.getPointAt(x/e,h);let v=a.normals[x],C=a.binormals[x];for(let w=0;w<=s;w++){let R=w/s*Math.PI*2,O=Math.sin(R),j=-Math.cos(R);c.x=j*v.x+O*C.x,c.y=j*v.y+O*C.y,c.z=j*v.z+O*C.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function f(){for(let x=1;x<=e;x++)for(let v=1;v<=s;v++){let C=(s+1)*(x-1)+(v-1),w=(s+1)*x+(v-1),R=(s+1)*x+v,O=(s+1)*(x-1)+v;g.push(C,w,O),g.push(w,R,O)}}function y(){for(let x=0;x<=e;x++)for(let v=0;v<=s;v++)l.x=x/e,l.y=v/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Do[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ri=class extends wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lh,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function xr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ig(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ko=class extends ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case tl:r=t,o=2*e-n;break;case el:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case tl:a=t,c=2*n-e;break;case el:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,f=-d*m+2*d*_-d*g,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-p)*m+(1.5+p)*_+.5*g,v=p*m-p*_;for(let C=0;C!==o;++C)r[C]=f*a[h+C]+y*a[l+C]+x*a[c+C]+v*a[u+C];return r}},zo=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Bo=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xr(e,this.TimeBufferType),this.values=xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xr(t.times,Array),values:xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ko(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case yr:e=this.InterpolantFactoryMethodDiscrete;break;case vr:e=this.InterpolantFactoryMethodLinear;break;case Ta:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return vr;case this.InterpolantFactoryMethodSmooth:return Ta}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Ig(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ta,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=vr;var Ci=class extends xn{};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=yr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends xn{};Ho.prototype.ValueTypeName="color";var Vo=class extends xn{};Vo.prototype.ValueTypeName="number";var Go=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)ei.slerpFlat(r,0,a,l-o,a,l,c);return r}},zs=class extends xn{InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}};zs.prototype.ValueTypeName="quaternion";zs.prototype.DefaultInterpolation=vr;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends xn{};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=yr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends xn{};Wo.prototype.ValueTypeName="vector";var Xo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Lg=new Xo,qo=class{constructor(t){this.manager=t!==void 0?t:Lg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jr=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Kr=class extends Jr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},no=new ee,Kl=new N,jl=new N,Yo=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Kl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kl),jl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jl),e.updateMatrixWorld(),no.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(no),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(no)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $o=class extends Yo{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends Jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new $o}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var nc="\\[\\]\\.:\\/",Dg=new RegExp("["+nc+"]","g"),ic="[^"+nc+"]",Ng="[^"+nc.replace("\\.","")+"]",Ug=/((?:WC+[\/:])*)/.source.replace("WC",ic),Og=/(WCOD+)?/.source.replace("WCOD",Ng),Fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ic),kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ic),zg=new RegExp("^"+Ug+Og+Fg+kg+"$"),Bg=["material","materials","bones","map"],Zo=class{constructor(t,e,n){let s=n||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dg,"")}static parseTrackName(t){let e=zg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ce.Composite=Zo;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vx=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var sc=new Map,Hg={speck:7,grass:9,blocks:3.2,tile:1.5,grain:2.2,straw:2.4,plaster:5,slab:3.4};function Vg(i){if(sc.has(i))return sc.get(i);let t=null;try{if(typeof document!="undefined"&&document.createElement){let e=document.createElement("canvas"),n=e.getContext&&e.getContext("2d");if(n){e.width=e.height=256;let r=vn(i.length*977+5),a=c=>{let l=Math.round(c*255);return"rgb("+l+","+l+","+l+")"};n.fillStyle=a(.9),n.fillRect(0,0,256,256);let o=(c,l,h,u,d)=>{for(let p=0;p<c;p++){n.fillStyle=a(l+r()*(h-l));let g=u+r()*(d-u),_=r()*256,m=r()*256;for(let f of[0,256,-256])for(let y of[0,256,-256])n.beginPath(),n.arc(_+f,m+y,g,0,7),n.fill()}};if(i==="speck")o(900,.78,1,.6,2.2),o(60,.72,.85,3,9);else if(i==="grass"){o(500,.8,1,2,7),n.lineWidth=1.2;for(let c=0;c<2600;c++){n.strokeStyle=a(.68+r()*.32);let l=r()*256,h=r()*256,u=-1.57+(r()-.5)*1.2,d=3+r()*6;n.beginPath(),n.moveTo(l,h),n.lineTo(l+Math.cos(u)*d,h+Math.sin(u)*d),n.stroke()}}else if(i==="blocks"){o(500,.82,.98,.6,2),n.strokeStyle=a(.55),n.lineWidth=3;for(let c=0;c<4;c++){let l=c*64;n.beginPath(),n.moveTo(0,l),n.lineTo(256,l),n.stroke();for(let h=0;h<3;h++){let u=(h*86+c%2*43+r()*12)%256;n.beginPath(),n.moveTo(u,l),n.lineTo(u,l+64),n.stroke()}}}else if(i==="tile"){for(let c=0;c<256;c+=32){let l=n.createLinearGradient(c,0,c+32,0);l.addColorStop(0,a(.55)),l.addColorStop(.5,a(1)),l.addColorStop(1,a(.55)),n.fillStyle=l,n.fillRect(c,0,32,256)}n.strokeStyle=a(.5),n.lineWidth=2;for(let c=0;c<256;c+=42)n.beginPath(),n.moveTo(0,c),n.lineTo(256,c),n.stroke()}else if(i==="grain"){n.lineWidth=1.4;for(let c=0;c<150;c++){n.strokeStyle=a(.7+r()*.3);let l=r()*256;n.beginPath(),n.moveTo(l,0),n.bezierCurveTo(l+r()*8-4,80,l+r()*8-4,170,l,256),n.stroke()}}else if(i==="straw"){n.lineWidth=2;for(let c=0;c<700;c++){n.strokeStyle=a(.62+r()*.38);let l=r()*256,h=r()*256,u=20+r()*40;n.beginPath(),n.moveTo(l,h),n.lineTo(l+r()*6-3,h+u),n.stroke()}}else if(i==="plaster")o(260,.86,1,3,16),o(500,.84,.98,.5,1.5);else if(i==="slab"){o(600,.84,1,.6,2),n.strokeStyle=a(.6),n.lineWidth=3;for(let c=0;c<=2;c++)n.beginPath(),n.moveTo(c*128,0),n.lineTo(c*128,256),n.stroke(),n.beginPath(),n.moveTo(0,c*128),n.lineTo(256,c*128),n.stroke()}t=new ni(e),t.wrapS=t.wrapT=As,t.colorSpace=Oe,t.anisotropy=4}}}catch(e){t=null}return sc.set(i,t),t}var Sh=new Map;function Se(i,t){if(i&&i.isMaterial)return i;let e=i+(t?JSON.stringify(t):""),n=Sh.get(e);if(!n){let s=Object.assign({color:i},t||{}),r=s.tex;if(delete s.tex,n=new Ri(s),r){let a=Vg(r);a&&(n.map=a),n.userData.tile=Hg[r]||4}Sh.set(e,n)}return n}var Kt=(i,t)=>Se(i,{tex:t}),wh=new Map;function Ce(i,t){let e=wh.get(i);return e||(e=t(),wh.set(i,e)),e}function nt(i,t,e,n,s=0,r=0,a=0){let o=new It(Ce("b",()=>new mn(1,1,1)),Se(n));return o.scale.set(i,t,e),o.position.set(s,r+t/2,a),o}function Et(i,t,e,n,s=0,r=0,a=0,o=8){let c=new It(Ce("c"+i/(t||1e-6)+"_"+o+(t?"":"z"),()=>new Tn(t?i/t:1,t?1:0,1,o)),Se(n)),l=t||i;return c.scale.set(l,e,l),c.position.set(s,r+e/2,a),c}function sa(i,t,e,n=0,s=0,r=0,a=6){let o=new It(Ce("k"+a,()=>new Ei(1,1,a)),Se(e));return o.scale.set(i,t,i),o.position.set(n,s+t/2,r),o}function Pe(i,t,e=0,n=0,s=0,r=8,a=6){let o=new It(Ce("s"+r+"_"+a,()=>new gn(1,r,a)),Se(t));return o.scale.set(i,i,i),o.position.set(e,n,s),o}function Ie(i,t,e,n,s=0,r=0,a=12){a=Math.max(a,28);let o=new It(Ce("d"+a,()=>new gn(1,a,10,0,Math.PI*2,0,Math.PI/2)),Se(n));return o.scale.set(i,t,e),o.position.set(s,0,r),o}function ue(i,t,e,n=0,s=0,r=.02,a=0){let o=new It(Ce("p",()=>{let c=new Hn(1,1);return c.rotateX(-Math.PI/2),c}),Se(e));return o.scale.set(i,1,t),o.position.set(n,r,s),o.rotation.y=a,o}function yn(i,t,e=0,n=0,s=.03,r=1,a=1,o=16){let c=new It(Ce("o"+o,()=>{let l=new os(1,o);return l.rotateX(-Math.PI/2),l}),Se(t));return c.scale.set(i*r,1,i*a),c.position.set(e,s,n),c}function $t(...i){let t=new Ot;for(let e of i)e&&t.add(e);return t}function Y(i,t,e,n,s=0,r=1){return i.position.set(t,e,n),i.rotation.y=s,r!==1&&i.scale.multiplyScalar(r),i}function Hs(i,t,e,n,s,r,a=.03){let o=e-i,c=n-t,l=Math.hypot(o,c);return ue(s,l+s*.9,r,(i+e)/2,(t+n)/2,a,Math.atan2(o,c))}function _n(i,t,e,n){let s=new Br(Ce(i,t),Se(e),n.length),r=new Re;return n.forEach((a,o)=>{r.position.set(a[0],a[1],a[2]),r.scale.set(a[3],a[4],a[5]),r.rotation.set(0,a[6]||0,0),r.updateMatrix(),s.setMatrixAt(o,r.matrix)}),s.instanceMatrix.needsUpdate=!0,s.frustumCulled=!1,s}function vn(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Le(i,t="pine"){let e=new Ot,n=[],s=[],r=[];for(let[o,c,l]of i){let h=l||1;if(t==="pine"){let u=((o*7+c*3)%5-2)*.12*h;n.push([o,2.6*h,c,.17*h,5.2*h,.17*h,0]),s.push([o+u,5.6*h,c,2.3*h,.75*h,2.1*h,o]),s.push([o-u*2-.9*h,4.7*h,c+.5*h,1.4*h,.5*h,1.3*h,c]),r.push([o+.7*h+u,6.3*h,c-.4*h,1.5*h,.6*h,1.5*h,c])}else t==="poplar"?(n.push([o,1*h,c,.2*h,2*h,.2*h,0]),s.push([o,3.6*h,c,.9*h,2.6*h,.9*h,o])):(n.push([o,1.1*h,c,.25*h,2.2*h,.25*h,0]),s.push([o,3.2*h,c,1.6*h,1.5*h,1.6*h,o]),r.push([o-.6*h,2.7*h,c+.5*h,1*h,.9*h,1*h,c]))}let a=()=>new gn(1,9,7);return e.add(_n("tt",()=>new Tn(.7,1,1,8),t==="pine"?9064244:7031346,n)),e.add(_n("tb",a,t==="pine"?3104570:t==="poplar"?7313978:5212735,s)),r.length&&e.add(_n("tb",a,t==="pine"?3964229:6529098,r)),e}var rc=new Map;function Gg(i,t,e){let n=i+"_"+(t||0)+"_"+(e||0);if(rc.has(n))return rc.get(n);let s=null;try{if(typeof document!="undefined"&&document.createElement){let r=document.createElement("canvas"),a=r.getContext&&r.getContext("2d");if(a){r.width=256,r.height=128;let o=l=>"#"+l.toString(16).padStart(6,"0");a.fillStyle=o(i),a.fillRect(0,0,256,128);let c=64;for(let l of[-1,1]){let h=a.createRadialGradient(c+l*19,76,1,c+l*19,76,11);h.addColorStop(0,"rgba(214,110,90,.30)"),h.addColorStop(1,"rgba(214,110,90,0)"),a.fillStyle=h,a.fillRect(c+l*19-12,64,24,24)}t&&(a.fillStyle=o(t),a.beginPath(),a.ellipse(c,97,21,17,0,0,7),a.fill(),a.fillStyle=o(i),a.beginPath(),a.ellipse(c,86,7,3.4,0,0,7),a.fill(),a.fillStyle=o(t),a.fillRect(c-10,79,20,3));for(let l of[-1,1]){let h=c+l*13.5,u=59;a.fillStyle="#fbf8f2",a.beginPath(),a.ellipse(h,u,5.2,2.9,0,0,7),a.fill(),a.fillStyle="#2a1c14",a.beginPath(),a.arc(h,u,2.7,0,7),a.fill(),a.fillStyle="#fff",a.beginPath(),a.arc(h+.9,u-.9,.7,0,7),a.fill(),a.strokeStyle="#1c1410",a.lineWidth=1.5,a.beginPath(),a.moveTo(h-5.6,u-.6),a.quadraticCurveTo(h,u-4.4,h+5.6,u-.6),a.stroke(),a.strokeStyle=o(e||2759700),a.lineWidth=2.4,a.beginPath(),a.moveTo(h-6.5,u-8),a.quadraticCurveTo(h,u-10.5,h+6.5,u-7.5),a.stroke()}a.strokeStyle="rgba(120,70,50,.5)",a.lineWidth=1.4,a.beginPath(),a.moveTo(c-1.5,64),a.lineTo(c-2.6,74),a.lineTo(c+2.4,75),a.stroke(),a.strokeStyle="#8a3a34",a.lineWidth=2,a.beginPath(),a.moveTo(c-6,85),a.quadraticCurveTo(c,88.5,c+6,85),a.stroke(),s=new ni(r),s.colorSpace=Oe,s.anisotropy=4}}}catch(r){s=null}return rc.set(n,s),s}var si=(i,t)=>Se(i,t),Eh=new Map;function Wg(i){let t=Eh.get(i);return t||(t=new Ri({map:i}),Eh.set(i,t)),t}function Ah(i,t,e){return new It(Ce("cap"+(t/i).toFixed(2),()=>new qr(1,t/i,3,10)),si(e))}function ds(i,t,e,n){let s=n?new It(Ce("lim"+(n/i).toFixed(2)+"_"+(t/i).toFixed(1),()=>new Tn(1,n/i,t/i,10)),si(e)):Ah(i,Math.max(.01,t-i*2),e);return s.scale.setScalar(i),s.position.y=-t/2,s}function Ye(i,t,e,n,s,r,a,o="hs"){let c=new It(Ce(o,()=>new gn(1,12,9)),si(n));return c.scale.set(i,t,e),c.position.set(s,r,a),c}function Th(i,t,e){return new It(Ce(e,()=>new Ns(i.map(s=>new pt(s[0],s[1])),14)),si(t))}function Vs(i={}){let t=i.skin||14857356,e=i.top||3829413,n=i.bottom||3357770,s=i.hair||1841688,r=new Ot,a=new Ot;r.add(a);let o={},c=!!i.robe,l=i.robe===!0||!i.robe?e:i.robe,h=c||i.sash||i.topknot||i.wide;for(let x of[-1,1]){let v=new Ot;v.position.set(.092*x,.93,0);let C=h&&!c;v.add(ds(C?.098:.078,.47,n));let w=new Ot;w.position.y=-.45,w.add(ds(C?.082:.06,.44,n,C?.062:.048));let R=Ye(.055,.042,.125,i.shoe||(h?4863270:2763306),0,-.445,.05);w.add(R),v.add(w),a.add(v),o[x<0?"legL":"legR"]=v,o[x<0?"shinL":"shinR"]=w}let u=Ah(.158,.3,e);if(u.scale.set(.158*1.2,.158,.158*.78),u.position.y=1.19,a.add(u),!c){let x=Ye(.175,.12,.125,h?e:n,0,.96,0);a.add(x)}if(c||i.skirt){let x=Th([[.165,.9],[.2,.6],[.27,.2],[.31,0],[0,0]],i.skirt||l,"skirt");x.position.y=.14,x.scale.set(1,1,.86),a.add(x),o.skirt=x}else if(h){let x=Th([[.17,.3],[.2,.08],[.225,0],[0,0]],e,"jacket");x.position.y=.78,x.scale.set(1.08,1,.82),a.add(x)}if(h){let x=new It(Ce("collar",()=>new Ai(1,.22,6,14,Math.PI*1.1)),si(i.collar||16052194));x.scale.set(.075,.11,.06),x.rotation.set(-.5,0,-Math.PI*1.05),x.position.set(0,1.4,.075),a.add(x)}if(i.sash){let x=new It(Ce("sash",()=>new Tn(1,1,1,18)),si(i.sash));x.scale.set(.2,.06,.142),x.position.y=1.05,a.add(x)}if(i.pack){let x=Ye(.15,.2,.085,i.pack,0,1.22,-.17);a.add(x)}for(let x of[-1,1]){let v=new Ot;v.position.set(.222*x,1.43,0),v.rotation.z=.1*x;let C=i.sleeve||(c?l:e);v.add(ds(c?.058:.05,.3,C));let w=new Ot;w.position.y=-.285,c?w.add(ds(.055,.25,C,.092)):h?w.add(ds(.048,.25,C,.058)):w.add(ds(.04,.25,i.long===!1||!h&&!i.longSleeve?t:C)),w.add(Ye(.04,.05,.03,t,0,-.285,0)),v.add(w),a.add(v),o[x<0?"armL":"armR"]=v,o[x<0?"foreL":"foreR"]=w}let d=new It(Ce("neck",()=>new Tn(1,1.1,1,12)),si(t));d.scale.set(.047,.1,.047),d.position.y=1.5,a.add(d);let p=new Ot;p.position.set(0,1.64,0);let g=Gg(t,i.beard,s),_=new It(Ce("head",()=>new gn(1,20,14)),g?Wg(g):si(t));if(_.scale.set(.099,.123,.109),p.add(_),!g){for(let x of[-1,1])p.add(Ye(.013,.016,.008,1710618,.036*x,.014,.1));i.beard&&p.add(Ye(.07,.06,.05,i.beard,0,-.07,.06))}p.add(Ye(.013,.02,.016,t,0,-.012,.108));for(let x of[-1,1])p.add(Ye(.012,.028,.02,t,.098*x,-.005,0));if(i.bald||p.add(Ye(.105,.119,.113,s,0,.024,-.02)),i.topknot&&p.add(Ye(.036,.042,.036,s,0,.158,-.02)),i.bun&&p.add(Ye(.055,.05,.05,s,0,.03,-.13)),i.beard&&g){let x=Ye(.058,.05,.036,i.beard,0,-.118,.066);p.add(x)}let m=Ye(.017,.012,.006,4856858,0,-.058,.102);m.scale.y=1e-4,p.add(m),o.mouth=m;let f=new Ot;f.scale.setScalar(.42),f.position.y=.03,p.add(f),i.hat==="cap"&&(f.add(Et(.26,.27,.14,i.hatColor||13650490,0,.1,0,16)),f.add(Ye(.26,.12,.26,i.hatColor||13650490,0,.24,0)),f.add(nt(.3,.03,.22,i.hatColor||13650490,0,.11,.28))),i.hat==="silla"&&(f.add(Et(.11,.2,.3,i.hatColor||2763317,0,.2,0,14)),f.add(Et(.21,.21,.05,i.hatColor||2763317,0,.18,0,14))),i.hat==="band"&&f.add(Et(.262,.262,.08,i.hatColor||15327951,0,.1,0,16)),i.hat==="straw"&&f.add(sa(.56,.24,i.hatColor||14270586,0,.16,0,18)),i.hat==="tang"&&(f.add(Et(.2,.25,.18,i.hatColor||1908002,0,.19,0,14)),f.add(nt(.18,.16,.1,i.hatColor||1908002,0,.3,-.14))),a.add(p),o.head=p;let y=yn(.34,0,0,0,.04);return y.material=Se(0,{transparent:!0,opacity:.2,depthWrite:!1}),y.userData.noShadow=!0,r.add(y),a.scale.setScalar((i.h||1.7)/1.76),r.userData.person={parts:o,body:a,t:Math.random()*6,mode:"idle",talk:!1,robe:c},r}function Rh(i,t){let e=i.userData.person;if(!e)return;e.t+=t;let n=e.parts,s=e.t,r=e.mode==="walk",a=s*8.6,o=r?Math.sin(a):0,c=e.robe?.3:.62;n.legL.rotation.x=-o*c,n.legR.rotation.x=o*c,n.shinL&&(n.shinL.rotation.x=r?Math.max(0,Math.sin(a+1.9))*(e.robe?.4:.95):0,n.shinR.rotation.x=r?Math.max(0,Math.sin(a+1.9+Math.PI))*(e.robe?.4:.95):0);let l=o*.5,h=-o*.5,u=r?-.35:-.08,d=r?-.35:-.08;e.mode==="work"&&(l=-.9+Math.sin(s*5)*.45,h=-.9+Math.sin(s*5+.6)*.45,u=d=-.9),e.talk&&(h=-.55+Math.sin(s*3.6)*.22,d=-1.25+Math.sin(s*4.3)*.3,l=-.08+Math.sin(s*2.3)*.06,u=-.25),!r&&!e.talk&&e.mode!=="work"&&(l+=Math.sin(s*1.3)*.03,h-=Math.sin(s*1.3)*.03),n.armL.rotation.x=l,n.armR.rotation.x=h,n.foreL&&(n.foreL.rotation.x=u,n.foreR.rotation.x=d),e.body.position.y=r?Math.abs(Math.cos(a))*.035:Math.sin(s*1.8)*.006,e.body.rotation.z=r?Math.sin(a)*.025:0,n.head.rotation.x=e.talk?Math.sin(s*3.1)*.07:0,n.head.rotation.y=e.talk?Math.sin(s*1.7)*.08:Math.sin(s*.6)*.05,n.mouth.scale.y=e.talk?.004+Math.abs(Math.sin(s*11))*.012:1e-4}function Xg(i,t,e,n,s,r=.5){let c=[],l=[],h=[],u=[],d=[];for(let m=0;m<4;m++)for(let f=0;f<6;f++){let y=f/6;d.push(m===0?[-1+2*y,1]:m===1?[1,1-2*y]:m===2?[1-2*y,-1]:[-1,-1+2*y])}let p=d.length;for(let m=0;m<=7;m++){let f=m/7,y=Math.pow(1-f,1.7),x=n/2+(i/2-n/2)*y,v=.12+(t/2-.12)*y;for(let C=0;C<=p;C++){let w=d[C%p],R=Math.min(Math.abs(w[0]),Math.abs(w[1]));c.push(w[0]*x,e*f+r*Math.pow(1-f,3)*R*R*R,w[1]*v),l.push(0,1,0),h.push(C/p*8,f*3)}}for(let m=0;m<7;m++)for(let f=0;f<p;f++){let y=m*(p+1)+f,x=y+1,v=y+p+1,C=v+1;u.push(y,x,v,x,C,v)}let g=new xe;g.setAttribute("position",new Lt(c,3)),g.setAttribute("normal",new Lt(l,3)),g.setAttribute("uv",new Lt(h,2)),g.setIndex(u),g.computeVertexNormals();let _=new It(g,s);return _.userData.keepUv=!0,_}function jt(i,t,e,n={}){let s=new Ot,r=n.wall||15722194,a=n.roof||4869976,o=n.post||9059114;s.add(nt(i+1.6,.6,t+1.6,Kt(n.base||12170150,"blocks"),0,0,0)),s.add(nt(i+.9,.12,t+.9,n.base||13222838,0,.6,0)),s.add(nt(i-.2,e,t-.2,Kt(r,"plaster"),0,.7,0));let c=Math.max(2,Math.round(i/2.4)),l=Math.max(1,Math.round(t/2.6));for(let u=0;u<=c;u++)for(let d of[-1,1])s.add(Et(.16,.18,e,o,-i/2+i*u/c,.7,t/2*d,12));for(let u=1;u<l;u++)for(let d of[-1,1])s.add(Et(.16,.18,e,o,i/2*d,.7,-t/2+t*u/l,12));s.add(nt(i+.2,.22,t+.2,n.beam||4156250,0,.7+e-.22,0)),s.add(nt(i+.5,.2,t+.5,n.beam2||o,0,.7+e,0));for(let u=0;u<c;u++){let d=-i/2+i*(u+.5)/c,p=i/c*.62;s.add(nt(p,e*.72,.08,Kt(n.door||6964528,"grain"),d,.7,t/2-.08)),s.add(nt(p*.86,e*.3,.1,15919830,d,.7+e*.36,t/2-.07))}let h=Xg(i+3,t+3,e*.85,i*.5,Kt(a,"tile"),Math.min(.9,e*.22));return h.position.y=.7+e+.15,s.add(h),s.add(nt(i*.52,.26,.34,n.ridge||3027771,0,.7+e+.15+e*.85-.06,0)),s}function ri(i=4,t=3.4,e={}){let n=new Ot;n.add(nt(i,1.9,t,Kt(e.wall||13482382,"plaster"),0,0,0)),n.add(nt(i+.3,.25,t+.3,Kt(10130828,"blocks"),0,0,0));for(let r of[-1,1])for(let a of[-1,1])n.add(Et(.11,.12,1.9,7031346,i/2*r,0,t/2*a,8));n.add(nt(.85,1.4,.1,Kt(5914672,"grain"),0,.2,t/2+.03));let s=new It(Ce("thatch",()=>new gn(1,16,8,0,Math.PI*2,0,Math.PI/2)),Kt(e.roof||13084764,"straw"));return s.scale.set((i+1.5)*.62,1.45,(t+1.5)*.62),s.position.set(0,1.85,0),n.add(s),n}function Ii(i,t,e,n=14275784,s=8362931){let r=new Ot;r.add(nt(i,t,e,Kt(n,"plaster"))),r.add(nt(i+.3,.25,e+.3,9407104,0,t,0));let a=Math.max(1,Math.floor(t/2.8)),o=Math.max(2,Math.floor(i/2.2));for(let c=0;c<a;c++)for(let l=0;l<o;l++){let h=-i/2+i*(l+.5)/o;r.add(nt(i/o*.62,1.25,e+.06,s,h,1+c*2.8,0))}return r.add(nt(i*.3,2.1,e+.1,4869976,0,0,0)),r}function ac(i,t,e={}){let n=new Ot,s=0,r=t;n.add(nt(t*1.5,1.2,t*1.5,e.base||12036495)),s=1.2;for(let a=0;a<i;a++){let o=t*(a===0?.62:.42);n.add(nt(r,o,r,e.wall||13215864,0,s,0)),n.add(nt(r*.14,o*.5,r+.1,4863268,0,s+o*.1,0)),n.add(nt(r+.1,o*.5,r*.14,4863268,0,s+o*.1,0)),s+=o,n.add(nt(r+1,.28,r+1,e.eave||9402972,0,s,0)),s+=.28,r*=.87}return n.add(sa(r*.5,t*.5,e.eave||9402972,0,s,0,4)),n}function Ch(i,t,e,n={}){if(typeof document=="undefined"||!document.createElement)return null;try{let s=document.createElement("canvas"),r=s.getContext&&s.getContext("2d");if(!r)return null;s.width=512,s.height=Math.max(64,Math.round(512*e/t)),r.fillStyle=n.bg||"#f4ecd8",r.fillRect(0,0,s.width,s.height),n.border&&(r.strokeStyle=n.border,r.lineWidth=14,r.strokeRect(7,7,s.width-14,s.height-14)),r.fillStyle=n.ink||"#2b2620",r.textAlign="center",r.textBaseline="middle";let a=n.vertical?[...i]:String(i).split(`
`),o=a.length,c=n.size||Math.min(s.height/(o*1.25),s.width/(Math.max(...a.map(u=>u.length))*(n.vertical?1.2:1.05)));r.font=(n.weight||"800")+" "+c+"px "+(n.font||'"Nanum Myeongjo","Jua","Malgun Gothic",serif'),a.forEach((u,d)=>r.fillText(u,s.width/2,s.height/2+(d-(o-1)/2)*c*1.2));let l=new ni(s);l.colorSpace=Oe,l.anisotropy=4;let h=new It(new Hn(t,e),new qe({map:l}));return h.userData.keep=!0,h}catch(s){return null}}function oc(i,t=1.7,e=3.6){let n=$t(Et(.07,.09,e+1.2,5914672,-t/2-.25,0,0,6),Et(.07,.09,e+1.2,5914672,t/2+.25,0,0,6),nt(t+.7,.14,.14,5914672,0,e+1.05,0),nt(t,e,.06,16051416,0,.95,0),nt(t+.2,.16,.16,9059114,0,.85,0)),s=Ch(i,t,e,{vertical:!0,bg:"#f4ecd8",border:"#8a3b2a"});return s&&(s.position.set(0,.95+e/2,.05),n.add(s)),n}function an(i,t=7031340){if(typeof i=="string"){let e=$t(nt(.16,1.5,.16,t,-1.3,0,0),nt(.16,1.5,.16,t,1.3,0,0),nt(3,1.3,.12,15854296,0,.95,0),nt(3.2,.14,.3,4015184,0,2.25,0)),n=Ch(i,2.8,1.1,{border:"#6b4a2c"});return n&&(n.position.set(0,1.6,.07),e.add(n)),e}return t=typeof i=="number"?i:t,$t(nt(.15,1.3,.15,t,-.8,0,0),nt(.15,1.3,.15,t,.8,0,0),nt(2,1,.12,15854296,0,.9,0),nt(1.6,.12,.14,4473924,0,1.55,0),nt(1.3,.1,.14,7829367,0,1.3,0))}function An(){return $t(Et(.07,.09,4,3816770,0,0,0,6),nt(.9,.1,.25,3816770,.35,4,0),nt(.4,.08,.2,16773808,.6,3.92,0))}function on(){return $t(nt(1.8,.12,.5,10119999,0,.45,0),nt(.12,.45,.45,1092,-.7,0,0),nt(.12,.45,.45,1092,.7,0,0))}function cc(i=3843669){let t=$t(nt(2.4,2.3,6.4,i,0,.5,0),nt(2.44,.9,5.6,12575730,0,1.6,0),nt(2.1,.9,.1,12575730,0,1.6,3.2),nt(2.44,.25,6.44,16053492,0,2.8,0));for(let e of[-1.2,1.2])for(let n of[-2,2]){let s=Et(.5,.5,.3,2236962,e,0,n,10);s.rotation.z=Math.PI/2,s.position.y=.5,t.add(s)}return t}function ge(i=11875628,t=4){return $t(Et(.06,.06,t,5914672,0,0,0,5),nt(.9,1.4,.05,i,.5,t-1.5,0))}function Rn(i,t,e,n=1,s=1){let r=vn(n),a=[];for(let o=0;o<i;o++){let c=r()*6.28,l=Math.sqrt(r())*s,h=t*(.6+r()*.8);a.push([Math.cos(c)*l,h*.45,Math.sin(c)*l,h,h*.75,h,r()*3])}return _n("rk2",()=>new cs(1,1),e,a)}function Ph(i=16765773){let t=new Ot,e=new It(new Tn(1.1,1.1,60,10,1,!0),new qe({color:i,transparent:!0,opacity:.28,depthWrite:!1,side:We}));e.position.y=30,t.add(e);let n=new It(new Ai(3.2,.18,6,24),new qe({color:i,transparent:!0,opacity:.9}));return n.rotation.x=Math.PI/2,n.position.y=.15,t.add(n),t.userData.ring=n,t.userData.beacon=!0,t}function He(i,t=[]){i.updateMatrixWorld(!0);let e=new ee().copy(i.matrixWorld).invert(),n=new Map,s=[],r=new ee,a=new Ut,o=new N,c=new N,l=h=>{for(let u of h.children){let d=u.userData;if(!(t.includes(u)||d.person||d.keep||d.beacon||d.axis||u.isInstancedMesh))if(u.isMesh){if(u.material.transparent||!u.material.isMeshLambertMaterial||u.children.length)continue;r.multiplyMatrices(e,u.matrixWorld),a.getNormalMatrix(r);let p=u.geometry,g=p.attributes.position,_=p.attributes.normal,m=p.attributes.uv,f=p.index,y=u.material.userData.tile||4,x=d.keepUv&&m,v=n.get(u.material);v||(v={p:[],n:[],t:[]},n.set(u.material,v));let C=f?f.count:g.count;for(let w=0;w<C;w++){let R=f?f.getX(w):w;if(o.fromBufferAttribute(g,R).applyMatrix4(r),v.p.push(o.x,o.y,o.z),_?c.fromBufferAttribute(_,R).applyMatrix3(a).normalize():c.set(0,1,0),v.n.push(c.x,c.y,c.z),x)v.t.push(m.getX(R),m.getY(R));else{let O=Math.abs(c.x),j=Math.abs(c.y),M=Math.abs(c.z);j>=O&&j>=M?v.t.push(o.x/y,o.z/y):O>=M?v.t.push(o.z/y,o.y/y):v.t.push(o.x/y,o.y/y)}}s.push(u)}else l(u)}};l(i);for(let h of s)h.parent.remove(h);for(let[h,u]of n){let d=new xe;d.setAttribute("position",new Lt(u.p,3)),d.setAttribute("normal",new Lt(u.n,3)),d.setAttribute("uv",new Lt(u.t,2));let p=new It(d,h);p.frustumCulled=!1,i.add(p)}return i}function ai(i,t,e=10130828){return $t(nt(i*1.3,t*.25,i*1.3,e),nt(i,t*.75,i,e,0,t*.25,0))}var ra=(i,t,e)=>Math.max(t,Math.min(e,i)),lc=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,qg=i=>1+(1.6+1)*Math.pow(i-1,3)+1.6*Math.pow(i-1,2),aa=class{constructor(t){this.opt=t,this.renderer=t.renderer,this.scene=new kr,this.camera=new Be(52,16/9,.3,1500),this.camera.position.set(0,14,18),this.hemi=new Kr(16777215,8030822,1.25),this.scene.add(this.hemi),this.sun=new jr(16777215,2.2),this.sun.position.set(40,80,50),this.scene.add(this.sun),this.scene.add(this.sun.target),this.shadows=!1;try{let e=this.renderer;if(e.shadowMap&&!t.noShadow){e.shadowMap.enabled=!0,e.shadowMap.type=Jo,this.shadows=!0;let n=this.sun.shadow;this.sun.castShadow=!0,n.mapSize.set(1024,1024);let s=n.camera;s.left=-34,s.right=34,s.top=34,s.bottom=-34,s.near=10,s.far=220,n.bias=-6e-4,n.normalBias=.05}}catch(e){this.shadows=!1}try{this.renderer.outputColorSpace!==void 0&&Qr&&(this.renderer.toneMapping=Qr,this.renderer.toneMappingExposure=1.2)}catch(e){}this.sky=new It(new gn(700,24,12),new sn({side:Fe,depthWrite:!1,fog:!1,uniforms:{top:{value:new Pt(5214160)},bot:{value:new Pt(12574965)}},vertexShader:"varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 bot; varying float h; void main(){ float k = pow(clamp(h*1.25,0.0,1.0),0.55); gl_FragColor = vec4(mix(bot, top, k),1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.sky.userData.sky=!0,this.sky.renderOrder=-10,this.sky.frustumCulled=!1,this.scene.add(this.sky),this.scene.fog=new Fr(12574965,90,330),this.scene.background=new Pt(12574965),this.env={sky:new Pt(12574965),sun:new Pt(16777215),hemi:new Pt(16777215)},this.envTo=null,this.world=null,this.player={obj:null,x:0,z:0,yaw:0,mode:"walk",speed:11,frozen:!0,moving:!1,y:0},this.keys={},this.joy={x:0,y:0},this.cam={mode:"follow",bias:null,yaw:Math.PI,pitch:0,pos:new N(0,14,18),look:new N,fpos:new N,flook:new N,snap:!0},this.tweens=[],this.labels=[],this.people=new Set,this.beacons=[],this.items=[],this.spin=[],this.zonesIn={},this.onZone=null,this.onItem=null,this.time=0,this.aspect=16/9,this.w=800,this.h=450,this._v=new N}resize(t,e,n=1){this.w=t,this.h=e,this.aspect=t/e,this.camera.aspect=this.aspect,this.camera.fov=this.aspect<1?66:52,this.camera.updateProjectionMatrix(),this.dpr=n,this.renderer.setPixelRatio(Math.min(n,this.lowQ?1:1.5)),this.renderer.setSize(t,e,!1)}setWorld(t,e){this.world&&this.scene.remove(this.world.root),this.player.obj&&this.scene.remove(this.player.obj),this.clearLabels(),this.clearItems(),this.clearBeacons(),this.world=t,this.scene.add(t.root),this.people=new Set(t.people||[]),this.spin=t.spin||[];let n=this.player;n.obj=e,n.mode=t.mode||"walk",n.speed=t.speed||(n.mode==="fly"?26:11),n.x=t.start.x,n.z=t.start.z,n.yaw=t.start.yaw||0,n.y=n.mode==="fly"?t.alt||7:0,this.scene.add(e),e.position.set(n.x,n.y,n.z),e.rotation.y=n.yaw,e.userData.person&&this.people.add(e),this.zonesIn={},this.cam.mode="follow",this.cam.snap=!0,this.cam.yaw=n.yaw,this.cam.pitch=0,this.markShadows(t.root),this.markShadows(e),this.setEnv(t.env,0),this.updateSectors(!0)}markShadows(t){this.shadows&&t.traverse(e=>{if(!e.isMesh||e.userData.noShadow)return;let n=e.material;!n||n.transparent||n.isMeshBasicMaterial||(e.castShadow=!0,e.receiveShadow=!0)})}lowQuality(){if(!this.lowQ){this.lowQ=!0;try{this.renderer.shadowMap.enabled=!1,this.sun.castShadow=!1,this.shadows=!1,this.renderer.setPixelRatio(1),this.scene.traverse(t=>{t.material&&t.material.isMeshLambertMaterial&&(t.material.needsUpdate=!0)})}catch(t){}}}setEnv(t,e=2.2){if(!t)return;let n={sky:new Pt(t.sky),sun:new Pt(t.sun||16777215),hemi:new Pt(t.hemi||16777215),near:t.near||90,far:t.far||330};if(!e){this.env.sky.copy(n.sky),this.env.sun.copy(n.sun),this.env.hemi.copy(n.hemi),this.scene.fog.near=n.near,this.scene.fog.far=n.far,this.applyEnv();return}let s={sky:this.env.sky.clone(),sun:this.env.sun.clone(),hemi:this.env.hemi.clone(),near:this.scene.fog.near,far:this.scene.fog.far};this.tween(e,r=>{let a=lc(r);this.env.sky.copy(s.sky).lerp(n.sky,a),this.env.sun.copy(s.sun).lerp(n.sun,a),this.env.hemi.copy(s.hemi).lerp(n.hemi,a),this.scene.fog.near=s.near+(n.near-s.near)*a,this.scene.fog.far=s.far+(n.far-s.far)*a,this.applyEnv()})}applyEnv(){this.scene.background.copy(this.env.sky),this.scene.fog.color.copy(this.env.sky),this.sun.color.copy(this.env.sun),this.hemi.color.copy(this.env.hemi);let t=this.sky.material.uniforms;t.bot.value.copy(this.env.sky),t.top.value.copy(this.env.sky).multiplyScalar(.62),t.top.value.b=Math.min(1,t.top.value.b*1.25)}tween(t,e){return new Promise(n=>{if(t<=0){e(1),n();return}this.tweens.push({t:0,dur:t,fn:e,res:n})})}wait(t){return this.tween(t,()=>{})}rise(t,e,n=1.4){return t?e?(t.visible=!0,t.userData.on=!0,t.scale.y=.001,this.tween(n,s=>{t.scale.y=Math.max(.001,qg(s))})):(t.userData.on=!1,this.tween(n*.6,s=>{t.scale.y=Math.max(.001,1-lc(s))}).then(()=>{t.visible=!1,t.scale.y=1})):Promise.resolve()}ringBurst(t,e,n=16765773){let s=new It(new Ai(1,.12,6,40),new qe({color:n,transparent:!0,opacity:.95}));return s.rotation.x=Math.PI/2,s.position.set(t,.4,e),this.scene.add(s),this.tween(2.4,r=>{let a=1+lc(r)*70;s.scale.set(a,a,1+r*6),s.material.opacity=.95*(1-r)}).then(()=>{this.scene.remove(s),s.geometry.dispose(),s.material.dispose()})}addLabel(t,e,n="",s=0){let r=this.opt.labelsEl.ownerDocument,a=r.createElement("div");a.className="lab "+n,a.textContent=t,this.opt.labelsEl.appendChild(a);let o={el:a,target:e,yoff:s,max:9999};return this.labels.push(o),o}removeLabel(t){let e=this.labels.indexOf(t);e>=0&&(this.labels.splice(e,1),t.el.remove())}clearLabels(){for(let t of this.labels)t.el.remove();this.labels=[]}updateLabels(){for(let t of this.labels){let e=this._v;t.target.isObject3D?t.target.getWorldPosition(e):e.set(t.target.x,t.target.y||0,t.target.z),e.y+=t.yoff;let n=Math.hypot(e.x-this.player.x,e.z-this.player.z);e.project(this.camera);let s=e.z<1&&e.z>-1&&n<t.max&&Math.abs(e.x)<1.15&&Math.abs(e.y)<1.15;t.el.style.display=s?"":"none",s&&(t.el.style.transform="translate(-50%,-100%) translate("+((e.x*.5+.5)*this.w).toFixed(1)+"px,"+((-e.y*.5+.5)*this.h).toFixed(1)+"px)")}}setBeacons(t){this.clearBeacons();for(let e of t){let n=Ph(e.color||16765773);n.position.set(e.x,e.y||0,e.z),e.s&&n.scale.set(e.s,1,e.s),this.scene.add(n),this.beacons.push(n)}}clearBeacons(){for(let t of this.beacons)this.scene.remove(t),t.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())});this.beacons=[]}setItems(t){this.clearItems();let e=this.player;this.items=t.map(n=>{let s=n.r||2.4,r=null,a=null;try{r=new It(new Yr(s*.86,s,40),new qe({color:16769658,transparent:!0,opacity:.85,side:We,depthWrite:!1})),r.rotation.x=-Math.PI/2,r.position.set(n.x,.09,n.z),a=new It(new os(s*.86,40),new qe({color:16777215,transparent:!0,opacity:.55,side:We,depthWrite:!1})),a.rotation.x=-Math.PI/2,a.position.set(n.x,.08,n.z),a.scale.set(.001,.001,1),this.scene.add(r,a)}catch(o){r=a=null}return Object.assign({},n,{dwell:0,r:s,ring:r,fill:a,armed:Math.hypot(e.x-n.x,e.z-n.z)>=s})})}clearItems(){for(let t of this.items||[])for(let e of[t.ring,t.fill])e&&(this.scene.remove(e),e.geometry.dispose(),e.material.dispose());this.items=[]}focus(t,e,n,s,r={}){let a=(t+n)/2,o=(e+s)/2,c=n-t,l=s-e,h=Math.hypot(c,l)||1;c/=h,l/=h;let u=-l,d=c;d<0&&(u=-u,d=-d);let p=(r.dist||7.5)*(this.aspect<1?1.5:1)+h*.45;this.cam.fpos.set(a+u*p,r.h||3.4,o+d*p),this.cam.flook.set(a,r.lookY||1.15,o),this.cam.mode="focus"}focusPoint(t,e,n,s,r){this.cam.fpos.set(t,e+r,n+s),this.cam.flook.set(t,e,n),this.cam.mode="focus"}follow(){this.cam.mode="follow"}updateCamera(t){let e=this.player,n=this.cam,s=this._tp||(this._tp=new N),r=this._tl||(this._tl=new N);if(n.mode==="follow"){let o=e.mode==="fly",c=this.aspect<1?1.35:1;if(!o){let g=n.bias&&n.bias.zoom||1,_=6.4*(this.aspect<1?1.2:1)*g,m=2.5+1.2*g+n.pitch*4,f=Math.sin(n.yaw),y=Math.cos(n.yaw);s.set(e.x-f*_,e.y+m,e.z-y*_),r.set(e.x+f*4,e.y+1.5-n.pitch*2,e.z+y*4),n.snap&&(n.pos.copy(s),n.look.copy(r));let x=1-Math.exp(-t*9);n.snap=!1,n.pos.lerp(s,x),n.look.lerp(r,x),this.camera.position.copy(n.pos),this.camera.lookAt(n.look);return}let l=(o?34:10.5)*c,h=(o?24:13.5)*c,u=e.x,d=e.z,p=1;if(n.bias){let g=n.bias,_=g.wx==null?.5:g.wx;if(u=e.x*(1-_)+g.x*_,d=(e.z+g.z)/2,p=g.zoom||1.35,g.halfW){let m=g.halfW*1.15/(Math.tan((this.camera.fov||50)*Math.PI/360)*Math.max(.3,this.aspect||1));p=Math.min(2.4,Math.max(p,m/Math.hypot(l,h)))}}r.set(u,e.y+(o?0:1.4),d-(o?4:1.5)),s.set(u,e.y+l*p,d+h*p)}else s.copy(n.fpos),r.copy(n.flook);let a=n.snap?1:1-Math.exp(-t*(n.mode==="follow"?5:2.6));n.snap=!1,n.pos.lerp(s,a),n.look.lerp(r,a),this.camera.position.copy(n.pos),this.camera.lookAt(n.look)}inputVec(){let t=this.joy.x,e=this.joy.y,n=this.keys;(n.ArrowLeft||n.KeyA)&&(t-=1),(n.ArrowRight||n.KeyD)&&(t+=1),(n.ArrowUp||n.KeyW)&&(e-=1),(n.ArrowDown||n.KeyS)&&(e+=1);let s=Math.hypot(t,e);return s>1&&(t/=s,e/=s),[t,e,Math.min(1,s)]}movePlayer(t){let e=this.player,n=this.world;if(!e.obj||!n)return;let[s,r,a]=e.frozen||this.hold?[0,0,0]:this.inputVec();if(e.mode==="walk"&&a>0){let c=this.cam,l=Math.sin(c.yaw),h=Math.cos(c.yaw),u=s,d=r;s=-h*u+l*-d,r=l*u+h*-d}if(e.mode==="walk"&&!(e.frozen||this.hold)&&(this.keys.KeyQ&&(this.cam.yaw+=t*1.8),this.keys.KeyE&&(this.cam.yaw-=t*1.8)),this.autoDir&&!(e.frozen||this.hold)&&(s=this.autoDir.x,r=this.autoDir.z,a=Math.hypot(s,r)),e.moving=a>.12,e.moving){e.x+=s*e.speed*t,e.z+=r*e.speed*t;let l=Math.atan2(s,r)-e.yaw;for(;l>Math.PI;)l-=2*Math.PI;for(;l<-Math.PI;)l+=2*Math.PI;if(e.yaw+=l*Math.min(1,t*(e.mode==="fly"?4:12)),e.bank=ra(-l*1.2,-.6,.6),e.mode==="walk"){let u=e.yaw-this.cam.yaw;for(;u>Math.PI;)u-=2*Math.PI;for(;u<-Math.PI;)u+=2*Math.PI;Math.abs(u)<2.5&&(this.cam.yaw+=u*Math.min(1,t*1.5))}if(e.mode==="walk")for(let u of n.colliders||[]){if(u.off)continue;let d=e.x-u.x,p=e.z-u.z,g=u.r+.5,_=d*d+p*p;if(_<g*g&&_>1e-6){let m=Math.sqrt(_);e.x=u.x+d/m*g,e.z=u.z+p/m*g}}let h=n.bounds;e.x=ra(e.x,h.minx,h.maxx),e.z=ra(e.z,h.minz,h.maxz)}else e.bank=0;let o=e.obj;o.position.set(e.x,e.y+(e.mode==="fly"?Math.sin(this.time*2)*.25:0),e.z),o.rotation.y=e.yaw,e.mode==="fly"&&(o.rotation.z=(o.rotation.z||0)+((e.bank||0)-(o.rotation.z||0))*Math.min(1,t*5)),o.userData.person&&(o.userData.person.mode=e.moving?"walk":"idle")}look(t,e){this.cam.yaw-=t*.006,this.cam.pitch=ra(this.cam.pitch+e*.003,-.35,.6)}teleport(t,e,n){let s=this.player;s.x=t,s.z=e,n!=null&&(s.yaw=n,this.cam.yaw=n),this.cam.snap=!0,this.zonesIn={},this.updateSectors(!0)}checkZones(){let t=this.player,e=this.world;if(!(!e||t.frozen))for(let n of e.zones||[]){if(n.off)continue;let s=Math.hypot(t.x-n.x,t.z-n.z)<n.r;if(s&&!this.zonesIn[n.id]){if(this.zonesIn[n.id]=!0,this.onZone&&this.onZone(n.id),t.frozen)return}else s||(this.zonesIn[n.id]=!1)}}checkItems(t){let e=this.player;if(!(e.frozen||!this.items.length))for(let n of this.items){let s=Math.hypot(e.x-n.x,e.z-n.z)<n.r;if(s||(n.armed=!0),n.dwell=s&&n.armed?n.dwell+t:0,n.ring){let r=1+Math.sin(this.time*4)*.05;n.ring.scale.set(r,r,1);let a=Math.max(.001,Math.min(1,n.dwell/.55));n.fill.scale.set(a,a,1)}if(n.dwell>.55){n.dwell=0;let r=this.onItem;r&&r(n.id);return}}}updateSectors(t){let e=this.world;if(!e||!e.sectors)return;let n=this.player;for(let s of e.sectors){let r=Math.hypot(n.x-s.x,n.z-s.z)<s.r;(r!==s.near||t)&&(s.near=r,s.group.visible=r)}}step(t){t=Math.min(t,.05),this.time+=t;for(let n=this.tweens.length-1;n>=0;n--){let s=this.tweens[n];s.t+=t;let r=Math.min(1,s.t/s.dur);s.fn(r),r>=1&&(this.tweens.splice(n,1),s.res())}this.movePlayer(t),this.updateSectors(!1),this.checkZones(),this.checkItems(t);for(let n of this.people)Rh(n,t);for(let n of this.spin)n.rotation[n.userData.axis||"y"]+=t*(n.userData.rate||1);for(let n of this.beacons){let s=n.userData.ring,r=1+Math.sin(this.time*3)*.15;s.scale.set(r,r,1),n.rotation.y+=t}this.updateCamera(t);let e=this.player;this.sun.position.set(e.x+40,80,e.z+50),this.sun.target.position.set(e.x,0,e.z),this.sky.position.copy(this.camera.position)}render(){this.camera.updateMatrixWorld(),this.renderer.render(this.scene,this.camera),this.updateLabels()}};function hc(i){if(i.beats)return i.beats;if(!i._beats){let t=i.quest;i._beats=[{t:"say",lines:i.greet,aid:"g"},Object.assign({t:t.type,aid:"q"},t,{opts:t.opts.map(e=>Object.assign({},e,{no:e.no?[{text:e.no}]:null}))}),{t:"solved"},{t:"say",lines:i.yes,aid:"y"}]}return i._beats}var Yg=(i,t)=>i.aid||"b"+t+"_";async function $g(i,t){let e=3,n=hc(i);await t.shift(i,!0);for(let s=0;s<n.length;s++){let r=n[s],a=Yg(r,s);if(r.t==="say")await t.say(i,r.who,a,r.lines);else if(r.t==="hear")await t.hear(i,r,a);else if(r.t==="look")await t.look(i,r,a);else if(r.t==="solved")await t.solved(i);else for(;;){let o=await t[r.t](i,r),c=r.opts.find(l=>l.id===o);if(c&&c.ok)break;e=Math.max(1,e-1),await t.wrong(i,r,c,e,r.aid==="q"?"n_"+c.id+"_":a+"n_"+c.id+"_")}}return await t.card(i,e),await t.shift(i,!1),e}function Zg(i,t){return i.sites.filter(e=>!t.done[e.id]&&e.after.every(n=>t.done[n]))}async function Ih(i,t,e){for(e.intro||(await t.intro(i),e.intro=1,t.save(e));;){let n=Zg(i,e);if(!n.length)break;let s=await t.goto(n,e),r=await $g(s,t);e.done[s.id]=1,e.stars[s.id]=r,t.save(e),await t.leave(s,e)}e.sent||(e.sent=await t.final(i,e),t.save(e)),e.end=1,t.save(e),await t.result(i,e)}function oa(){return{intro:0,done:{},stars:{},sent:"",end:0}}function Lh(i,t){let e=(i||"").replace(/\s+/g,""),n=[];for(let s of t){let[r,a]=s.split("|");e.includes(r)&&n.push(a||r)}return n}var Jg={glass:'<path d="M22 10h10v6l5 8v22a6 6 0 0 1-6 6h-8a6 6 0 0 1-6-6V24l5-8z" fill="#9fdcc8" stroke="#3f8f7c" stroke-width="2"/><path d="M36 18c8 0 9 14 1 16" fill="none" stroke="#3f6fb5" stroke-width="3"/><path d="M44 34h12l-2 16a3 3 0 0 1-3 2h-2a3 3 0 0 1-3-2z" fill="#b9e8d8" stroke="#3f8f7c" stroke-width="2"/>',sword:'<rect x="27" y="6" width="10" height="12" rx="4" fill="#e2b93b" stroke="#8a6a12" stroke-width="2"/><rect x="18" y="18" width="28" height="7" rx="2" fill="#e2b93b" stroke="#8a6a12" stroke-width="2"/><path d="M25 25h14l-2 32h-10z" fill="#f0cf5a" stroke="#8a6a12" stroke-width="2"/><circle cx="32" cy="32" r="3" fill="#c22b2b"/><circle cx="32" cy="42" r="3" fill="#c22b2b"/><circle cx="32" cy="51" r="2.4" fill="#c22b2b"/><rect x="39" y="30" width="9" height="6" rx="2" fill="#e2b93b" stroke="#8a6a12" stroke-width="2"/>',stone:'<rect x="4" y="18" width="56" height="30" rx="5" fill="#b3ada0" stroke="#6f6a60" stroke-width="2"/><circle cx="20" cy="33" r="10" fill="#cfc9bb" stroke="#6f6a60" stroke-width="2"/><circle cx="44" cy="33" r="10" fill="#cfc9bb" stroke="#6f6a60" stroke-width="2"/><path d="M44 26v14M39 31c2-3 3-3 5 0M49 31c-2-3-3-3-5 0" stroke="#6f6a60" stroke-width="2" fill="none"/><path d="M15 36c2-5 8-5 10 0M17 30l3 3 3-3" stroke="#6f6a60" stroke-width="2" fill="none"/>',statue:'<rect x="18" y="52" width="28" height="7" fill="#9a958c"/><path d="M22 52c0-16 2-24 10-24s10 8 10 24z" fill="#c4b594" stroke="#7a6f58" stroke-width="2"/><circle cx="32" cy="18" r="9" fill="#c4b594" stroke="#7a6f58" stroke-width="2"/><path d="M25 21c2 8 12 8 14 0" fill="#9c8d70"/><rect x="23" y="9" width="18" height="4" rx="2" fill="#9c8d70"/><rect x="42" y="30" width="4" height="22" fill="#9c8d70"/>',kumara:'<circle cx="32" cy="18" r="10" fill="#d0a078" stroke="#6f4a30" stroke-width="2"/><path d="M12 58c0-16 8-26 20-26s20 10 20 26z" fill="#8a3b2a" stroke="#5a2018" stroke-width="2"/><rect x="24" y="40" width="18" height="12" rx="1" fill="#f1e6c8" stroke="#6f4a30" stroke-width="2"/><path d="M27 44h12M27 48h9" stroke="#6f4a30" stroke-width="1.6"/>',xuan:'<circle cx="24" cy="20" r="9" fill="#dcae84" stroke="#6f4a30" stroke-width="2"/><path d="M8 58c0-14 6-24 16-24s16 10 16 24z" fill="#6b5a45" stroke="#3f3428" stroke-width="2"/><path d="M48 58V26l-5 0 7-6 7 6-5 0v32z" fill="#c9a878" stroke="#7a6240" stroke-width="2"/><path d="M44 34h12M44 42h12M44 50h12" stroke="#7a6240" stroke-width="2"/>',hyecho:'<path d="M14 18l18-10 18 10z" fill="#d9c07a" stroke="#8a6a2a" stroke-width="2"/><circle cx="32" cy="24" r="8" fill="#dcae84" stroke="#6f4a30" stroke-width="2"/><path d="M14 58c0-14 7-22 18-22s18 8 18 22z" fill="#8f8a80" stroke="#55514a" stroke-width="2"/><path d="M52 30v28" stroke="#6f452a" stroke-width="3"/>',ennin:'<circle cx="22" cy="20" r="9" fill="#dcae84" stroke="#6f4a30" stroke-width="2"/><path d="M6 58c0-14 6-24 16-24s16 10 16 24z" fill="#4a4a55" stroke="#2a2a33" stroke-width="2"/><path d="M40 50h20l-4 8H44z" fill="#8a5a36" stroke="#5a3a20" stroke-width="2"/><path d="M50 50V28l9 16H50" fill="#f3ecd8" stroke="#5a3a20" stroke-width="2"/>'};function Dh(i){return'<svg viewBox="0 0 64 64" aria-hidden="true">'+(Jg[i]||"")+"</svg>"}var ca=class{constructor(t,e,n){this.doc=t,this.win=e,this.clock=n,this.$=r=>t.getElementById(r),this.skip=null,this.snd=e.SND||{},this.audio=null,this.muted=!1;let s=()=>{this.skip&&this.skip()};this.$("dlg").addEventListener("click",s)}initAudio(){try{let t=this.win.AudioContext||this.win.webkitAudioContext;if(t&&!this.ac&&(this.ac=new t),this.ac&&this.ac.state!=="running"){let e=this.ac.resume();e&&e.catch&&e.catch(()=>{})}}catch(t){}}sfx(t){let e=this.ac;if(!e||this.muted)return;let n={shift:[[392,0,.5],[523,.12,.5],[659,.24,.5],[784,.36,.6],[1047,.5,.9],[1319,.66,1.2]],back:[[1047,0,.4],[784,.12,.4],[659,.24,.5],[523,.36,.8]],ok:[[784,0,.18],[1047,.14,.18],[1319,.28,.5]],no:[[233,0,.22,"square"],[196,.2,.4,"square"]],card:[[659,0,.15],[880,.1,.15],[1175,.2,.15],[1568,.3,.6]],pick:[[880,0,.12]],land:[[330,0,.5,"sine"],[262,.2,.8,"sine"]]}[t];if(n)try{let s=e.currentTime+.02;for(let[r,a,o,c]of n){let l=e.createOscillator(),h=e.createGain();l.type=c||"triangle",l.frequency.value=r,h.gain.setValueAtTime(1e-4,s+a),h.gain.exponentialRampToValueAtTime(c==="square"?.05:.11,s+a+.02),h.gain.exponentialRampToValueAtTime(1e-4,s+a+o),l.connect(h),h.connect(e.destination),l.start(s+a),l.stop(s+a+o+.05)}}catch(s){}}show(t,e=!0){let n=this.$(t);n&&(n.hidden=!e,n.classList.toggle("on",!!e))}task(t){this.$("taskTx").textContent=t||"",this.$("task").classList.remove("pop"),this.$("task").offsetWidth,this.$("task").classList.add("pop")}async toast(t,e=2.2){let n=this.$("toast");n.textContent=t,n.classList.add("on"),await this.clock.wait(e),n.classList.remove("on")}hint(t){let e=this.$("hint");e.textContent=t||"",this.show("hint",!!t)}book(t,e){this.$("bookN").textContent=t+"/"+e}flash(){let t=this.$("flash");t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}async era(t,e,n=2.6){this.$("eraT").textContent=t,this.$("eraS").textContent=e||"";let s=this.$("era");s.classList.add("on"),await this.clock.wait(n),s.classList.remove("on")}async fade(t,e="",n=.6){let s=this.$("fade");this.$("fadeTx").textContent=e,s.classList.toggle("on",t),await this.clock.wait(n)}stopVoice(){if(this.audio){try{this.audio.pause()}catch(t){}this.audio=null}try{this.win.speechSynthesis&&this.win.speechSynthesis.cancel()}catch(t){}}speak(t,e){return new Promise(n=>{let s=!1,r=()=>{s||(s=!0,this.skip=null,this.finNow=null,this.stopVoice(),n())};this.finNow=r;let a=!1,o=()=>{if(a)return;a=!0;let h=1.4+e.length*.085;this.clock.wait(h).then(r)};this.muteNow=()=>{this.stopVoice(),o()},this.initAudio(),this.clock.wait(.35).then(()=>{s||(this.skip=r)});let c=this.win.Audio,l=this.ac;if(!this.muted&&l&&this.snd[t]&&this.win.fetch){let h=!1;this.clock.wait(5).then(()=>{!s&&!h&&o()}),this.win.fetch("snd/"+t+".mp3").then(u=>{if(!u.ok)throw 0;return u.arrayBuffer()}).then(u=>new Promise((d,p)=>l.decodeAudioData(u,d,p))).then(u=>{if(s||a)return;if(l.state!=="running"){o();return}h=!0;let d=l.createBufferSource();d.buffer=u,d.connect(l.destination),d.onended=()=>this.clock.wait(.45).then(r),d.start(),this.clock.wait(u.duration+2.5).then(r),this.audio={pause(){try{d.onended=null,d.stop()}catch(p){}}}}).catch(()=>{if(!(s||a)){h=!0;try{let u=new c("snd/"+t+".mp3");this.audio=u,u.addEventListener("ended",()=>this.clock.wait(.45).then(r)),u.addEventListener("error",o);let d=u.play();d&&d.catch&&d.catch(o)}catch(u){o()}}});return}if(!this.muted&&c&&this.snd[t])try{let h=new c("snd/"+t+".mp3");this.audio=h,h.addEventListener("ended",()=>this.clock.wait(.45).then(r)),h.addEventListener("error",o);let u=h.play();u&&u.catch&&u.catch(o);return}catch(h){}o()})}async line(t,e,n,s=""){let r=this.$("dlg");r.className=s,this.$("dlgWho").textContent=t;let a=this.$("dlgTx");a.textContent="",this.show("dlg",!0);let o=0,c=!1,l=e.length,u=(async()=>{for(;o<l&&!c;)o=Math.min(l,o+2),a.textContent=e.slice(0,o),await this.clock.wait(.045);a.textContent=e})();await this.speak(n,e),c=!0,await u,a.textContent=e}hideDlg(){this.show("dlg",!1)}pick(t,e){return new Promise(n=>{this.$("pickAsk").textContent=t;let s=this.$("pickOps");s.innerHTML="",e.forEach((r,a)=>{let o=this.doc.createElement("button");o.className="op",o.dataset.id=r.id,o.innerHTML="<i>"+"\u2460\u2461\u2462"[a]+"</i><span></span>",o.querySelector("span").textContent=r.label,o.addEventListener("click",()=>{this.sfx("pick"),this.show("pick",!1),n(r.id)}),s.appendChild(o)}),this.show("pick",!0)})}async cardPop(t,e){this.$("cpIcon").innerHTML=Dh(t.icon),this.$("cpT").textContent=t.t,this.$("cpS").textContent=t.s,this.$("cpStar").textContent="\u2605".repeat(e)+"\u2606".repeat(3-e),this.show("cardPop",!0),this.sfx("card"),await new Promise(n=>{let s=!1,r=()=>{s||(s=!0,n())};this.$("cpOk").onclick=r,this.clock.wait(25).then(r)}),this.show("cardPop",!1)}cardHTML(t,e){return'<div class="cd"><div class="ci">'+Dh(t.icon)+'</div><div class="ct"></div><div class="cs"></div>'+(e?'<div class="cst">'+"\u2605".repeat(e)+"\u2606".repeat(3-e)+"</div>":"")+"</div>"}fillCards(t,e,n,s){t.innerHTML="";for(let r of e.sites){let a=this.doc.createElement("div"),o=!!n.done[r.id];a.innerHTML=this.cardHTML(o?r.card:{icon:"",t:"?",s:""},o?n.stars[r.id]:0);let c=a.firstChild;o||c.classList.add("no"),c.querySelector(".ct").textContent=o?r.card.t:"\uC544\uC9C1 \uBABB \uCC3E\uC74C",c.querySelector(".cs").textContent=o?s?r.card.s:r.card.kw:r.name,t.appendChild(c)}}openBook(t,e){this.$("bookTitle").textContent=t.title,this.fillCards(this.$("bookCards"),t,e,!0);let n=this.$("bookBoard");n&&(n.hidden=!t.board,t.board&&this.drawBoard(n,t.board,e.lines||{},null)),this.show("book",!0)}drawBoard(t,e,n,s){let r=this.doc,a="http://www.w3.org/2000/svg";t.innerHTML="";let o=r.createElementNS(a,"svg");o.setAttribute("viewBox","0 0 100 100"),o.setAttribute("preserveAspectRatio","none"),o.setAttribute("class","bdSvg"),t.appendChild(o);let c=e.home,l=(p,g)=>{let _=r.createElementNS(a,"line");return _.setAttribute("x1",c.x),_.setAttribute("y1",c.y),_.setAttribute("x2",g.x),_.setAttribute("y2",g.y),_.setAttribute("class",p),_.setAttribute("vector-effect","non-scaling-stroke"),o.appendChild(_),_},h={},u={};for(let p of e.nodes)n[p.id]&&(u[p.id]=l("bdLine",p));let d=(p,g)=>{let _=r.createElement("button");_.type="button",_.className="bdNode "+g,_.style.left=p.x+"%",_.style.top=p.y+"%",_.dataset.id=p.id;let m=r.createElement("span");if(m.textContent=p.label,_.appendChild(m),n[p.id]&&e.lineName[p.id]){let f=r.createElement("small");f.textContent=e.lineName[p.id],_.appendChild(f)}return t.appendChild(_),h[p.id]=_,_};d(c,"home");for(let p of e.nodes){let g=s&&s.opts.some(m=>m.id===p.id);if(p.soft&&!n[p.id]&&!g)continue;let _=d(p,(g?"cand":"off")+(n[p.id]?" got":"")+(p.soft?" soft":""));_.disabled=!g}return{svg:o,btns:h,mk:l,lineEls:u}}boardPick(t,e,n){return new Promise(s=>{this.$("bdAsk").textContent=n.ask,this.$("bdX").hidden=!0;let r=this.drawBoard(this.$("bdMap"),t,e,n);for(let a of n.opts){let o=r.btns[a.id],c=t.nodes.find(l=>l.id===a.id);o.addEventListener("click",async()=>{for(let l in r.btns)r.btns[l].disabled=!0;this.sfx("pick"),r.mk(a.ok?"bdLine new":"bdLine bad",c),o.classList.add(a.ok?"yes":"no"),await this.clock.wait(1.1),this.show("board",!1),s(a.id)})}this.show("board",!0)})}async boardShow(t,e,n){let s=Object.assign({},e);delete s[n],this.$("bdAsk").textContent="\uC218\uC0AC\uD310\uC5D0 \uC120\uC774 \uD558\uB098 \uB354 \uADF8\uC5B4\uC84C\uC5B4\uC694: "+(t.lineName[n]||""),this.$("bdX").hidden=!1;let r=this.drawBoard(this.$("bdMap"),t,e,null),a=r.lineEls[n];a&&a.setAttribute("class","bdLine new"),this.show("board",!0),this.sfx("card"),await new Promise(o=>{let c=!1,l=()=>{c||(c=!0,this.boardClose=null,o())};this.boardClose=l,this.clock.wait(6).then(l)}),this.show("board",!1)}final(t,e){let n=t.final;return new Promise(s=>{this.$("fnTitle").textContent=n.title,this.$("fnLead").textContent=n.lead,this.$("fnAsk").textContent=n.ask,this.$("fnStem").textContent=n.stem,this.fillCards(this.$("fnCards"),t,e,!1);let r=this.$("wtx"),a=this.$("fnMsg"),o=this.$("fnOk");r.value="",r.placeholder=n.placeholder,a.textContent="";let c=0,l=()=>{let h=r.value.trim();if(h.length<4){a.textContent="\uD55C \uBB38\uC7A5\uC73C\uB85C \uC368 \uC8FC\uC138\uC694.",a.className="warn";return}let u=Lh(h,n.kws);if(c++,u.length<n.need&&c<2){a.className="warn",a.textContent=(u.length?"\u2018"+u.join("\u2019, \u2018")+"\u2019\uC774(\uAC00) \uB4E4\uC5B4\uAC14\uC5B4\uC694. ":"")+"\uCE74\uB4DC\uC5D0 \uC801\uD78C \uB0B1\uB9D0\uC744 "+n.need+"\uAC1C \uC774\uC0C1 \uB123\uC5B4 \uB2E4\uC2DC \uC368 \uBCFC\uAE4C\uC694? \uC774\uB300\uB85C \uB0B4\uB824\uBA74 \uD55C \uBC88 \uB354 \uB204\uB974\uC138\uC694.";return}this.show("final",!1),s({text:n.stem+" "+h,hit:u})};o.onclick=l,r.onkeydown=h=>{h.key==="Enter"&&!h.isComposing&&(h.preventDefault(),l()),h.stopPropagation()},this.show("final",!0)})}result(t,e){return new Promise(n=>{let s=t.sites.reduce((o,c)=>o+(e.stars[c.id]||0),0),r=t.sites.length*3;this.$("rsTitle").textContent=t.title,this.$("rsStar").textContent="\uBCC4 "+s+" / "+r,this.$("rsSent").textContent=e.sent&&e.sent.text?e.sent.text:"",this.$("rsNote").textContent=t.final.note;let a=e.sent&&e.sent.hit||[];this.$("rsHit").textContent=a.length?"\uB0B4 \uBB38\uC7A5\uC5D0 \uB4E4\uC5B4\uAC04 \uB0B1\uB9D0: "+a.join(", "):"",this.fillCards(this.$("rsCards"),t,e,!0),this.$("rsHome").onclick=()=>n("home"),this.$("rsAgain").onclick=()=>n("again"),this.show("result",!0)})}drawMini(t,e,n,s){let r=this.$("mini"),a=t&&t.mini;if(!r||!r.getContext||!a)return;let o=r.getContext("2d");if(!o)return;let c=r.width,l=r.height,h=a.bounds,u=c/(h.maxx-h.minx),d=l/(h.maxz-h.minz),p=Math.min(u,d),g=(c-(h.maxx-h.minx)*p)/2,_=(l-(h.maxz-h.minz)*p)/2,m=x=>g+(x-h.minx)*p,f=x=>_+(x-h.minz)*p;if(o.clearRect(0,0,c,l),a.land){o.fillStyle="#7fbfdc",o.fillRect(0,0,c,l),o.fillStyle="#efe6cc";for(let x of a.land)o.beginPath(),x.forEach((v,C)=>C?o.lineTo(m(v[0]),f(v[1])):o.moveTo(m(v[0]),f(v[1]))),o.closePath(),o.fill();for(let x in a.routePts)!s||!s[x]||(o.strokeStyle=s[x],o.lineWidth=2,o.beginPath(),a.routePts[x].forEach((v,C)=>C?o.lineTo(m(v[0]),f(v[1])):o.moveTo(m(v[0]),f(v[1]))),o.stroke());for(let[,x,v]of a.cities)o.fillStyle="#d9483b",o.beginPath(),o.arc(m(x),f(v),3,0,7),o.fill()}else{o.fillStyle="#a9d488",o.fillRect(0,0,c,l),o.fillStyle="#7fb85e";for(let x of a.hills||[])o.beginPath(),o.arc(m(x[0]),f(x[1]),x[2]*p,0,7),o.fill();o.fillStyle="#6bb4d6";for(let x of a.water||[])o.beginPath(),o.ellipse(m(x[0]),f(x[1]),x[2]*p,x[3]*p,0,0,7),o.fill();o.strokeStyle="#f4efe2",o.lineCap="round";for(let x of a.roads)o.lineWidth=Math.max(2,x[4]*p*.9),o.beginPath(),o.moveTo(m(x[0]),f(x[1])),o.lineTo(m(x[2]),f(x[3])),o.stroke();o.fillStyle="#4a4338",o.font="700 11px sans-serif",o.textAlign="center";for(let x of a.spots)o.fillText(x[0],m(x[1]),f(x[2])-5)}let y=Date.now()/300;for(let x of n||[])o.fillStyle="rgba(255,196,0,.35)",o.beginPath(),o.arc(m(x.x),f(x.z),7+Math.sin(y)*2.5,0,7),o.fill(),o.fillStyle="#f2a900",o.beginPath(),o.arc(m(x.x),f(x.z),4,0,7),o.fill();if(e.x>=h.minx&&e.x<=h.maxx){let x=m(e.x),v=f(e.z);o.save(),o.translate(x,v),o.rotate(-e.yaw+Math.PI),o.fillStyle="#d9483b",o.strokeStyle="#fff",o.lineWidth=1.5,o.beginPath(),o.moveTo(0,-7),o.lineTo(5,6),o.lineTo(0,3),o.lineTo(-5,6),o.closePath(),o.fill(),o.stroke(),o.restore()}}arrow(t,e,n){let s=this.$("arrow");if(!e){s.hidden=!0;return}let r=e.x-t.x,a=e.z-t.z;if(Math.hypot(r,a)<(e.near||14)){s.hidden=!0;return}let c=Math.atan2(r,-a);if(n!=null){let l=Math.sin(n),h=Math.cos(n);c=Math.atan2(-h*r+l*a,l*r+h*a)}s.hidden=!1,this.$("arrowI").style.transform="rotate("+(c*180/Math.PI).toFixed(0)+"deg)"}};var $e=i=>i*Math.PI/180;function Nh(i,t){let n=$e(t.lat-i.lat),s=$e(t.lng-i.lng),r=Math.sin(n/2)**2+Math.cos($e(i.lat))*Math.cos($e(t.lat))*Math.sin(s/2)**2;return 2*6371e3*Math.asin(Math.sqrt(r))}function Kg(i,t){let e=Math.sin($e(t.lng-i.lng))*Math.cos($e(t.lat)),n=Math.cos($e(i.lat))*Math.sin($e(t.lat))-Math.sin($e(i.lat))*Math.cos($e(t.lat))*Math.cos($e(t.lng-i.lng));return(Math.atan2(e,n)*180/Math.PI+360)%360}function jg(i,t,e){let s=e/6371e3,r=$e(t),a=$e(i.lat),o=$e(i.lng),c=Math.asin(Math.sin(a)*Math.cos(s)+Math.cos(a)*Math.sin(s)*Math.cos(r)),l=o+Math.atan2(Math.sin(r)*Math.sin(s)*Math.cos(a),Math.cos(s)-Math.sin(a)*Math.sin(c));return{lat:c*180/Math.PI,lng:l*180/Math.PI}}function Uh(i,t,e=7e3){return new Promise(n=>{if(!t||!i.document||!i.document.createElement)return n(null);let s=!1,r=a=>{s||(s=!0,n(a))};try{let a=i.document.createElement("script");a.src="https://dapi.kakao.com/v2/maps/sdk.js?appkey="+encodeURIComponent(t)+"&autoload=false&libraries=services",a.onload=()=>{try{i.kakao.maps.load(()=>r(i.kakao&&i.kakao.maps&&i.kakao.maps.Roadview?i.kakao:null))}catch(o){r(null)}},a.onerror=()=>r(null),i.document.head.appendChild(a),i.setTimeout(()=>r(null),e)}catch(a){r(null)}})}var la=class{constructor(t,e,n){this.win=t,this.K=e.maps,this.ui=n,this.$=s=>t.document.getElementById(s),this.rv=null}nearest(t,e){return new Promise(n=>{let s=!1,r=a=>{s||(s=!0,n(a))};try{this.client.getNearestPanoId(new this.K.LatLng(t.lat,t.lng),e,a=>r(a||null))}catch(a){r(null)}this.win.setTimeout(()=>r(null),4e3)})}find(t){return new Promise(e=>{let n=!1,s=r=>{n||(n=!0,e(r))};try{let r=this.K.services;new r.Places().keywordSearch(t,(a,o)=>{o===r.Status.OK&&a&&a[0]?s({lat:+a[0].y,lng:+a[0].x}):s(null)})}catch(r){s(null)}this.win.setTimeout(()=>s(null),3e3)})}async walk(t,e){let n=this.K,s=this.$,r={lat:t.lat,lng:t.lng};if(t.kw&&n.services){let a=await this.find(t.kw);a&&Nh(a,r)<1500&&(r=a)}s("rv").hidden=!1,this.win.document.body.classList.add("rvOn");try{if(this.rv)this.rv.relayout(),this.map.relayout();else{this.rv=new n.Roadview(s("rvPano")),this.client=new n.RoadviewClient,this.map=new n.Map(s("rvMap"),{center:new n.LatLng(r.lat,r.lng),level:3});try{this.map.addOverlayMapTypeId(n.MapTypeId.ROADVIEW)}catch(y){}this.me=new n.Marker({position:new n.LatLng(r.lat,r.lng)}),this.me.setMap(this.map)}let a=t.near||45,o=t.from||jg(r,t.bear==null?180:t.bear,110),c=await this.nearest(o,70)||await this.nearest(r,120)||await this.nearest(r,400)||await this.nearest(r,1200);if(!c)return this.hide(),"none";let l=new n.LatLng(r.lat,r.lng),h=new n.CustomOverlay({position:l,content:'<div class="rvPin">'+t.label+"</div>",yAnchor:1});h.setMap(this.rv);let u=new n.CustomOverlay({position:l,content:'<div class="rvDot"></div>'});u.setMap(this.map);let d=s("rvGo"),p=s("rvInfo");d.hidden=!0;let g=!1,_=()=>{let y=this.rv.getPosition();if(!y)return;let x={lat:y.getLat(),lng:y.getLng()},v=Nh(x,r);p.textContent=t.label+"\uAE4C\uC9C0 \uC57D "+Math.round(v)+"m \xB7 \uAE38 \uC704\uC758 \uD654\uC0B4\uD45C\uB97C \uB20C\uB7EC \uAC78\uC5B4\uAC00\uC138\uC694";try{this.map.setCenter(y),this.me.setPosition(y)}catch(C){}v<a&&!g&&(g=!0,d.textContent="\uB3C4\uCC29! \uC5EC\uAE30\uC11C \uC2DC\uAC04\uC758 \uBB38 \uC5F4\uAE30",d.hidden=!1)},m=()=>{try{let y=this.rv.getPosition();this.rv.setViewpoint({pan:Kg({lat:y.getLat(),lng:y.getLng()},r),tilt:0,zoom:0})}catch(y){}_()};n.event.addListener(this.rv,"init",m),n.event.addListener(this.rv,"position_changed",_),this.rv.setPanoId(c,new n.LatLng(o.lat,o.lng)),e&&this.ui.task(e);let f=this.win.setTimeout(()=>{g||(d.textContent="\uB354 \uBABB \uAC00\uACA0\uC73C\uBA74 \uC5EC\uAE30\uC11C \uC2DC\uAC04\uC758 \uBB38 \uC5F4\uAE30",d.hidden=!1)},4e4);return await new Promise(y=>{d.onclick=y}),this.win.clearTimeout(f),n.event.removeListener(this.rv,"init",m),n.event.removeListener(this.rv,"position_changed",_),h.setMap(null),u.setMap(null),this.hide(),"ok"}catch(a){return this.hide(),"none"}}hide(){this.$("rv").hidden=!0,this.win.document.body.classList.remove("rvOn")}};var we="\uD558\uB78C",Li={id:"gj",title:"\uC655\uB989\uC744 \uC9C0\uD0A4\uB294 \uB0AF\uC120 \uC5BC\uAD74",kind:"\uB3C4\uC2DC \uD0D0\uBC29 \xB7 \uACBD\uC8FC",page:"\uAD50\uACFC\uC11C 36~37\uCABD",blurb:"\uC218\uD559\uC5EC\uD589 \uB9C8\uC9C0\uB9C9 \uB0A0, \uBAA8\uB460 \uBC1C\uD45C\uB97C \uAC74 \uB0B4\uAE30. \uC6D0\uC131\uC655\uB989 \uC55E \uB3CC\uC0AC\uB78C\uC740 \uC65C \uC2E0\uB77C \uC0AC\uB78C \uC5BC\uAD74\uC774 \uC544\uB2D0\uAE4C? \uD574 \uC9C0\uAE30 \uC804\uC5D0 \uC99D\uAC70 \uC14B\uC744 \uCC3E\uC544\uB77C.",goal:"\uC99D\uAC70 \uCE74\uB4DC 4\uC7A5\uC744 \uBAA8\uC544 \uB0B4\uAE30\uC5D0\uC11C \uC774\uAE30\uAE30",cast:{haram:we},intro:[{who:we,text:"\uC57C, \uC774\uB9AC \uC640 \uBD10. \uC218\uD559\uC5EC\uD589 \uC640\uC11C \uBCF8 \uAC83 \uC911\uC5D0 \uC774 \uB3CC\uC0AC\uB78C\uC774 \uC81C\uC77C \uC774\uC0C1\uD574!"},{who:we,text:"\uB208\uC740 \uBD80\uB9AC\uBD80\uB9AC, \uC218\uC5FC\uC740 \uACF1\uC2AC\uACF1\uC2AC. \uC2E0\uB77C \uC784\uAE08\uC758 \uBB34\uB364\uC744 \uC9C0\uD0A4\uB294\uB370 \uC5BC\uAD74\uC740 \uC601 \uC2E0\uB77C \uC0AC\uB78C\uC774 \uC544\uB2C8\uC796\uC544."},{who:we,text:"\uC6D0\uC131\uC655\uC740 798\uB144\uC5D0 \uC138\uC0C1\uC744 \uB5A0\uB0AC\uB300. \uCC9C\uC774\uBC31 \uB144\uB3C4 \uB354 \uC804\uC5D0, \uC2E0\uB77C \uC0AC\uB78C\uC774 \uC774\uB7F0 \uC5BC\uAD74\uC744 \uC5B4\uB514\uC11C \uBD24\uACA0\uC5B4?"},{who:we,text:"\uB09C \uC870\uAC01\uD55C \uC0AC\uB78C\uC774 \uC0C1\uC0C1\uC73C\uB85C \uC9C0\uC5B4\uB0C8\uB2E4\uACE0 \uBCF8\uB2E4. \uC624\uB298 \uC800\uB141 \uBAA8\uB460 \uBC1C\uD45C \uB9AC\uD50C\uB9BF\uB3C4 \uADF8 \uC81C\uBAA9\uC73C\uB85C \uAC00\uC790."},{who:we,text:"\uC2EB\uC5B4? \uADF8\uB7FC \uB0B4\uAE30\uD574. \uC2E0\uB77C\uAC00 \uBA3C \uC11C\uCABD \uC138\uC0C1\uACFC \uC815\uB9D0 \uB2FF\uC544 \uC788\uC5C8\uB2E4\uB294 \uC99D\uAC70 \uC14B, \uD574 \uC9C0\uAE30 \uC804\uAE4C\uC9C0 \uCC3E\uC544 \uC624\uBA74 \uC81C\uBAA9\uC740 \uB124 \uB73B\uB300\uB85C \uD558\uACE0 \uC2ED\uC6D0\uBE75\uB3C4 \uB0B4\uAC00 \uC0B0\uB2E4."},{who:we,text:"\uC544, \uC774\uAC74 \uBC15\uBB3C\uAD00 \uAE30\uB150\uD488 \uAC00\uAC8C\uC5D0\uC11C \uC0B0 \uAC74\uB370 \uB108 \uAC00\uC838. \uBBF8\uCD94\uC655\uB989\uC5D0\uC11C \uB098\uC628 \uC720\uB9AC\uAD6C\uC2AC\uC744 \uBCF8\uB72C \uAC70\uB798. \uAD6C\uC2AC \uC18D \uC5BC\uAD74\uB3C4 \uC11C\uC5ED \uC0AC\uB78C\uC774\uB77C\uB358\uB370\u2026, \uADF8\uAC83\uB3C4 \uB204\uAC00 \uC9C0\uC5B4\uB0B8 \uADF8\uB9BC\uC774\uACA0\uC9C0, \uBB50."},{who:we,text:"\uC790, \uC2DC\uB0B4 \uB300\uB989\uC6D0\uBD80\uD130 \uB4A4\uC838 \uBCF4\uC790. \uBC84\uC2A4 \uC628\uB2E4!"}],sites:[{id:"dr",name:"\uB300\uB989\uC6D0 \uD669\uB0A8 \uB300\uCD1D",go:"\uB300\uB989\uC6D0\uC758 \uAC00\uC7A5 \uD070 \uBB34\uB364, \uD669\uB0A8 \uB300\uCD1D \uC55E \uBE5B\uAE30\uB465\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",era:"\uC2E0\uB77C",eraSub:"5\uC138\uAE30, \uD669\uB0A8 \uB300\uCD1D\uC744 \uC313\uB358 \uB54C",lead:"guard",after:[],cast:{guard:"\uACF3\uAC04\uC9C0\uAE30 \uAD00\uB9AC",worker:"\uB3CC \uB098\uB974\uB294 \uC77C\uAFBC",potter:"\uD1A0\uAE30\uC7A5\uC774",merchant:"\uB5A0\uB3CC\uC774 \uC7A5\uC218"},beats:[{t:"say",who:"guard",lines:["\uD070\uC77C \uB0AC\uB2E4, \uD070\uC77C \uB0AC\uC5B4! \uC784\uAE08\uC774\uC2E0 \uB9C8\uB9BD\uAC04\uC758 \uBB34\uB364\uC5D0 \uB123\uC744 \uC720\uB9AC\uC794\uC774 \uC0AC\uB77C\uC84C\uB2E4!","\uC2E0\uB77C\uC5D0\uC11C \uB9CC\uB4E0 \uAC83\uC774 \uC544\uB2C8\uC57C. \uBA3C \uC11C\uC5ED\uC5D0\uC11C \uC218\uB9CE\uC740 \uC0AC\uB78C\uC758 \uC190\uC744 \uAC70\uCCD0 \uC11C\uB77C\uBC8C\uAE4C\uC9C0 \uC628, \uC18D\uC774 \uD6E4\uD788 \uBE44\uCE58\uB294 \uD478\uB978 \uC720\uB9AC\uB780 \uB9D0\uC774\uB2E4.","\uD574\uAC00 \uC9C0\uBA74 \uB098\uBB34 \uB367\uB110\uC744 \uB2EB\uACE0 \uADF8 \uC704\uC5D0 \uB3CC\uC744 \uC0B0\uCC98\uB7FC \uC313\uB294\uB2E4. \uD55C\uBC88 \uC313\uC73C\uBA74 \uB2E4\uC2DC\uB294 \uC5F4 \uC218 \uC5C6\uB294 \uBB34\uB364\uC774\uC57C. \uADF8 \uC804\uC5D0 \uCC3E\uC544\uC57C \uD574!","\uC5B4\uB77C, \uB108! \uCC98\uC74C \uBCF4\uB294 \uC637\uCC28\uB9BC\uC5D0\u2026, \uBAA9\uC5D0 \uAC74 \uADF8 \uAD6C\uC2AC\uB3C4 \uC11C\uC5ED \uBB3C\uAC74\uC774\uB85C\uAD6C\uB098. \uC720\uB9AC\uC5D0 \uB208\uB3C5 \uB4E4\uC778 \uB188\uC774 \uBC14\uB85C \uB108\uC9C0?","\uC544\uB2C8\uB77C\uACE0? \uADF8\uB7FC \uC9C4\uC9DC \uB3C4\uB451\uC744 \uC7A1\uC544 \uC640. \uC544\uAE4C \uACF3\uAC04 \uC55E\uC744 \uC5BC\uCA61\uAC70\uB9B0 \uAC74 \uC800\uAE30 \uC14B\uC774\uC57C. \uD55C \uC0AC\uB78C\uC529 \uCE90\uBB3C\uC5B4 \uBD10."]},{t:"hear",hint:"\uC138 \uC0AC\uB78C\uC5D0\uAC8C \uCC28\uB840\uB85C \uB2E4\uAC00\uAC00 \uB9D0\uC744 \uB4E4\uC5B4 \uBCF4\uC138\uC694",spots:[{id:"worker",who:"worker",lines:["\uC800\uC694? \uC800\uB294 \uC544\uCE68\uBD80\uD130 \uB367\uB110 \uC704\uC5D0 \uC313\uC744 \uB0C7\uB3CC\uB9CC \uB0A0\uB790\uC2B5\uB2C8\uB2E4\uC694. \uC720\uB9AC\uAC00 \uBB54\uC9C0\uB3C4 \uBAB0\uB77C\uC694. \uC544\uC774\uACE0, \uD5C8\uB9AC\uC57C."]},{id:"potter",who:"potter",lines:["\uB098\uB294 \uAC00\uB9C8\uC5D0\uC11C \uAD6C\uC6B4 \uD1A0\uAE30\uB97C \uBC14\uCE58\uB7EC \uC654\uC18C. \uD759\uC73C\uB85C \uBE5A\uC740 \uB0B4 \uADF8\uB987\uC740 \uC18D\uC774 \uC548 \uBE44\uCE58\uC9C0. \uBE44\uCE58\uB294 \uADF8\uB987\uC774\uB77C\uB2C8, \uAD6C\uACBD\uC774\uB098 \uD55C\uBC88 \uD574 \uBD24\uC73C\uBA74 \uC88B\uACA0\uAD6C\uB824."]},{id:"merchant",who:"merchant",lines:["\uC720\uB9AC\uC794? \uB0B4\uAC00 \uADF8\uB987 \uC7A5\uC0AC\uB9CC \uC2A4\uBB34 \uD574\uC694. \uADF8\uAE5F \uAC83, \uC11C\uB77C\uBC8C \uB4B7\uACE8\uBAA9 \uAC00\uB9C8\uC5D0\uC11C \uC5BC\uB9C8\uB4E0\uC9C0 \uAD6C\uC6CC \uB0B4\uB294 \uD754\uD55C \uADF8\uB987\uC774\uC624. \uADF8\uB7F0 \uAC78 \uB204\uAC00 \uD6D4\uCE58\uACA0\uC18C? \uD5C8\uD5C8."]}]},{t:"fetch",hint:"\uAD00\uB9AC\uC758 \uB9D0\uACFC \uC5B4\uAE0B\uB098\uB294 \uB9D0\uC744 \uD55C \uC0AC\uB78C\uC740? \uADF8 \uC0AC\uB78C \uC55E\uC73C\uB85C \uAC00\uC138\uC694",opts:[{id:"worker",label:"\uB3CC \uB098\uB974\uB294 \uC77C\uAFBC",no:[{who:"worker",text:"\uC544\uC774\uACE0, \uC5B5\uC6B8\uD569\uB2C8\uB2E4\uC694! \uC81C \uC190\uC740 \uB3CC\uAC00\uB8E8\uD22C\uC131\uC774\uC608\uC694."},{who:"guard",text:"\uC77C\uAFBC\uC758 \uB9D0\uC5D0\uB294 \uD2C0\uB9B0 \uB370\uAC00 \uC5C6\uB2E4. \uC720\uB9AC\uAC00 \uC5B4\uB514\uC11C \uC628 \uBB3C\uAC74\uC774\uB77C\uACE0 \uD588\uB294\uC9C0 \uB2E4\uC2DC \uB5A0\uC62C\uB824 \uBD10\uB77C."}]},{id:"potter",label:"\uD1A0\uAE30\uC7A5\uC774",no:[{who:"potter",text:"\uB0B4 \uBCF4\uB530\uB9AC\uC5D0\uB294 \uD1A0\uAE30\uBFD0\uC774\uC624. \uC5F4\uC5B4 \uBCF4\uC2DC\uC624!"},{who:"guard",text:"\uD1A0\uAE30\uC7A5\uC774\uC758 \uB9D0\uC5D0\uB294 \uD2C0\uB9B0 \uB370\uAC00 \uC5C6\uB2E4. \uC720\uB9AC\uAC00 \uC5B4\uB514\uC11C \uC628 \uBB3C\uAC74\uC774\uB77C\uACE0 \uD588\uB354\uB77C?"}]},{id:"merchant",label:"\uB5A0\uB3CC\uC774 \uC7A5\uC218",ok:!0}]},{t:"say",who:"guard",lines:["\uBA48\uCDB0\uB77C! \uC2A4\uBB34 \uD574 \uADF8\uB987\uC744 \uD310 \uC790\uAC00, \uBA3C \uC11C\uC5ED\uC5D0\uC11C \uC628 \uADC0\uD55C \uC720\uB9AC\uB97C \uD754\uD55C \uADF8\uB987\uC774\uB77C \uB458\uB7EC\uB300\uB2E4\uB2C8. \uADF8 \uBCF4\uB530\uB9AC \uB2F9\uC7A5 \uD480\uC5B4 \uBD10\uB77C!"]},{t:"say",who:"merchant",lines:["\uD06C\uC73D\u2026. \uAC12\uC744 \uC544\uB2C8\uAE4C \uADF8\uB7AC\uC18C. \uC11C\uC5ED\uC5D0\uC11C \uC628 \uC720\uB9AC\uC794 \uD558\uB098\uAC00 \uAE08\uB369\uC774\uBCF4\uB2E4 \uADC0\uD558\uB2E8 \uB9D0\uC774\uC624! \uC5EC\uAE30 \uC788\uC18C, \uAD00\uC544\uC5D0\uB9CC \uB118\uAE30\uC9C0 \uB9C8\uC2DC\uC624."]},{t:"solved"},{t:"say",who:"guard",lines:["\uCC3E\uC558\uB2E4! \uC774 \uC720\uB9AC\uBCD1\uACFC \uC720\uB9AC\uC794\uC740 \uB9C8\uB9BD\uAC04\uACFC \uD568\uAED8 \uC774 \uD070 \uBB34\uB364\uC5D0 \uBB3B\uD790 \uAC83\uC774\uB2E4.","\uC758\uC2EC\uD574\uC11C \uBBF8\uC548\uD558\uAD6C\uB098. \uB124 \uAD6C\uC2AC\uC774\uB098 \uC774 \uC720\uB9AC\uB098, \uBA3C \uC11C\uCABD\uC5D0\uC11C \uC628 \uAC83\uC740 \uC11C\uB77C\uBC8C\uC5D0\uC11C \uAC00\uC7A5 \uADC0\uD55C \uB300\uC811\uC744 \uBC1B\uB294\uB2E8\uB2E4."]}],card:{icon:"glass",t:"\uD669\uB0A8 \uB300\uCD1D \uC720\uB9AC\uBCD1\uACFC \uC794",s:"\uD669\uB0A8 \uB300\uCD1D\uC5D0\uC11C \uBC1C\uACAC\uB418\uC5C8\uB2E4. \uC11C\uC5ED\uC5D0\uC11C \uC218\uC785\uB41C \uAC83\uC73C\uB85C \uCD94\uC815\uB41C\uB2E4. (\uAD6D\uB9BD \uC911\uC559 \uBC15\uBB3C\uAD00)",kw:"\uC11C\uC5ED\uC5D0\uC11C \uC628 \uC720\uB9AC"},line:"seoyeok",back:[{who:we,text:"\uC57C, \uAC11\uC790\uAE30 \uBA4D\uD558\uB2C8 \uC11C\uC11C \uBB50 \uD574? \uAD6C\uC2AC\uC740 \uC65C \uADF8\uB807\uAC8C \uAF2D \uC950\uACE0 \uC788\uC5B4. \u2026\uC11C\uC5ED\uC5D0\uC11C \uC628 \uC720\uB9AC? \uC5D0\uC774, \uBB3C\uAC74 \uD558\uB098\uCBE4\uC740 \uC5B4\uCA4C\uB2E4 \uD758\uB7EC\uB4E4 \uC218\uB3C4 \uC788\uC9C0. \uD558\uB098\uB85C\uB294 \uC548 \uCCD0\uC918."}]},{id:"gr",name:"\uACC4\uB9BC\uB85C 14\uD638\uBD84 \uC790\uB9AC",go:"\uB300\uB989\uC6D0 \uB3D9\uCABD \uAE38, \uACC4\uB9BC\uB85C\uC758 \uBE5B\uAE30\uB465\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",era:"\uC2E0\uB77C",eraSub:"6\uC138\uAE30, \uACC4\uB9BC\uB85C\uC5D0 \uBB34\uB364\uC744 \uB9CC\uB4E4\uB358 \uB54C",lead:"warrior",after:["dr"],cast:{warrior:"\uC2E0\uB77C \uBB34\uC0AC",smith:"\uB300\uC7A5\uC7A5\uC774"},beats:[{t:"say",who:"smith",lines:["\uADF8 \uCE7C\uC740 \uB0B4\uAC00 \uC11C\uB77C\uBC8C \uB300\uC7A5\uAC04\uC5D0\uC11C \uB450\uB4DC\uB824 \uB9CC\uB4E0 \uAC83\uC774\uC624! \uCE7C\uAC12\uC744 \uBC1B\uAE30 \uC804\uC5D0\uB294 \uBABB \uBB3B\uC18C!"]},{t:"say",who:"warrior",lines:["\uD5DB\uC18C\uB9AC \uB9C8\uC2DC\uC624. \uC624\uB298\uC740 \uC2F8\uC6C0\uD130\uB97C \uD568\uAED8 \uB204\uBE48 \uB0B4 \uBC97\uC744 \uB5A0\uB098\uBCF4\uB0B4\uB294 \uB0A0\uC774\uC624. \uC774 \uCE7C\uC740 \uBC97\uC774 \uBAA9\uC228\uCC98\uB7FC \uC544\uB07C\uB358 \uAC83\uC774\uC624.","\uBC97\uC740 \uC774 \uCE7C\uC774 \uBA3C \uC11C\uCABD\uC5D0\uC11C \uC654\uB2E4\uACE0 \uD588\uC9C0\uB9CC, \uB098\uB294 \uADF8 \uB9D0\uC744 \uBC1D\uD790 \uAE38\uC774 \uC5C6\uC18C.","\uB9C8\uCE68 \uC798 \uC654\uB124, \uC80A\uC740\uC774. \uC11C\uC5ED \uAD6C\uC2AC\uC744 \uAC74 \uAC78 \uBCF4\uB2C8 \uBA3C \uB098\uB77C \uBB3C\uAC74\uC744 \uC880 \uC544\uB294 \uBAA8\uC591\uC774\uAD70. \uC800 \uCE7C\uC744 \uAC00\uAE4C\uC774 \uAC00\uC11C \uBCF4\uACE0 \uB204\uAD6C \uB9D0\uC774 \uB9DE\uB294\uC9C0 \uAC00\uB824 \uC8FC\uAC8C."]},{t:"look",at:"sword",hint:"\uC0C1 \uC704\uC5D0 \uB193\uC778 \uCE7C \uC55E\uC73C\uB85C \uAC78\uC5B4\uAC00 \uC0B4\uD3B4\uBCF4\uC138\uC694",who:"warrior",lines:["\uBCF4\uAC8C. \uAE08\uC73C\uB85C \uB9CC\uB4E4\uACE0 \uBD89\uC740 \uB9C8\uB178\uB97C \uBC15\uC544 \uAFB8\uBA84\uB124. \uC2E0\uB77C \uCE7C\uACFC\uB294 \uC0DD\uAE40\uC0C8\uAC00 \uC601 \uB2E4\uB974\uC9C0."]},{t:"pick",ask:"\uB300\uC7A5\uC7A5\uC774\uC758 \uAC70\uC9D3\uB9D0\uC744 \uBC1D\uD788\uB824\uBA74 \uBB34\uC5C7\uC744 \uBB3C\uC5B4\uC57C \uD560\uAE4C?",opts:[{id:"weight",label:"\u201C\uC774 \uCE7C, \uBB34\uAC8C\uAC00 \uC5BC\uB9C8\uB098 \uB098\uAC00\uC624?\u201D",no:[{who:"smith",text:"\uC5D0\uD5F4, \uBB35\uC9C1\uD558\uC9C0! \uB0B4\uAC00 \uB9CC\uB4E4\uC5C8\uC73C\uB2C8 \uC798 \uC54C\uC9C0!"},{who:"warrior",text:"\uADF8\uB7F0 \uAC74 \uC544\uBB34\uB098 \uB458\uB7EC\uB308 \uC218 \uC788\uB124. \uC774 \uCE7C\uC5D0\uB9CC \uC788\uB294 \uAC83\uC744 \uBB3C\uC5B4\uC57C\uC9C0."}]},{id:"deco",label:"\u201C\uAE08\uACFC \uBD89\uC740 \uB9C8\uB178 \uC7A5\uC2DD, \uC2E0\uB77C \uCE7C\uB3C4 \uC774\uB807\uAC8C \uAFB8\uBBF8\uC624?\u201D",ok:!0},{id:"price",label:"\u201C\uCE7C\uAC12\uC740 \uC5BC\uB9C8\uC694?\u201D",no:[{who:"smith",text:"\uAE08 \uC11C\uB978 \uB0E5! \uD55C \uD47C\uB3C4 \uBABB \uAE4E\uC18C!"},{who:"warrior",text:"\uAC12\uC744 \uBB3C\uC73C\uBA74 \uC2E0\uC774 \uB098\uC11C \uBD80\uB97C \uBFD0\uC774\uC57C. \uC774 \uCE7C\uC758 \uC0DD\uAE40\uC0C8\uB97C \uB530\uC838 \uBB3C\uC5B4\uC57C \uD558\uB124."}]}]},{t:"say",who:"smith",lines:["\uADF8, \uADF8\uC57C\u2026 \uC2E0\uB77C \uCE7C\uC740 \uC774\uB807\uAC8C \uC548 \uAFB8\uBBF8\uC9C0\u2026. \uC5D0\uC787, \uB4E4\uCF30\uB2E4! \uC0DD\uC804 \uCC98\uC74C \uBCF4\uB294 \uC19C\uC528\uB77C \uC695\uC2EC\uC774 \uB0AC\uC18C!"]},{t:"say",who:"warrior",lines:["\uC774 \uC19C\uC528\uB294 \uC2E0\uB77C\uBCF4\uB2E4 \uD6E8\uC52C \uC11C\uCABD, \uC0AC\uB9C9\uACFC \uC624\uC544\uC2DC\uC2A4\uAC00 \uC774\uC5B4\uC9C4 \uB300\uB959 \uD55C\uAC00\uC6B4\uB370 \uCABD \uAC83\uC73C\uB85C \uBCF4\uC774\uB124. \uC790\uB124\uB294 \uADF8\uACF3\uC744 \uBB50\uB77C \uBD80\uB974\uB294\uC9C0 \uC544\uB294\uAC00?"]},{t:"map",ask:"\uC0AC\uB9C9\uACFC \uC624\uC544\uC2DC\uC2A4\uAC00 \uC774\uC5B4\uC9C4 \uB300\uB959 \uD55C\uAC00\uC6B4\uB370. \uBCF4\uAC80\uC740 \uC5B4\uB290 \uCABD \uC19C\uC528\uC77C\uAE4C?",opts:[{id:"wa",no:[{who:"warrior",text:"\uC65C\uB294 \uB3D9\uCABD \uBC14\uB2E4 \uAC74\uB108\uC758 \uC12C\uB098\uB77C\uC77C\uC138. \uB098\uB294 \uC11C\uCABD, \uB300\uB959 \uD55C\uAC00\uC6B4\uB370\uB77C\uACE0 \uD588\uB124."}]},{id:"ca",ok:!0},{id:"goguryeo",no:[{who:"warrior",text:"\uACE0\uAD6C\uB824\uB294 \uBC14\uB85C \uBD81\uCABD \uC774\uC6C3\uC774\uC9C0. \uC0AC\uB9C9\uACFC \uC624\uC544\uC2DC\uC2A4\uAC00 \uC774\uC5B4\uC9C4 \uACF3\uC740 \uD6E8\uC52C \uC11C\uCABD\uC774\uB77C\uB124."}]}]},{t:"solved"},{t:"say",who:"warrior",lines:["\uADF8\uB807\uC9C0, \uC911\uC559\uC544\uC2DC\uC544 \uCABD \uC19C\uC528\uC77C\uC138. \uBC97\uC758 \uB9D0\uC774 \uB9DE\uC558\uC5B4. \uAE08\uACFC \uB9C8\uB178\uB85C \uAFB8\uBBFC \uC774 \uBCF4\uAC80\uC774 \uBC97\uC758 \uBB34\uB364\uC5D0 \uD568\uAED8 \uBB3B\uD788\uB124.","\uC790\uB124 \uAD6C\uC2AC\uACFC \uAF2D \uB2EE\uC740 \uAC83\uB3C4 \uAC00\uAE4C\uC6B4 \uBBF8\uCD94\uC655\uB989\uC5D0 \uBB3B\uD614\uB2E4\uB124. \uC11C\uC5ED \uC0AC\uB78C \uAC19\uC740 \uC5BC\uAD74\uACFC \uC0C8\uAC00 \uADF8\uB824\uC9C4 \uC720\uB9AC\uAD6C\uC2AC\uC774\uC9C0."]}],card:{icon:"sword",t:"\uACBD\uC8FC \uACC4\uB9BC\uB85C \uBCF4\uAC80",s:"\uBBF8\uCD94\uC655\uB989 \uC9C0\uAD6C \uACC4\uB9BC\uB85C 14\uD638\uBD84\uC5D0\uC11C \uCD9C\uD1A0\uB418\uC5C8\uB2E4. \uAE08\uACFC \uB9C8\uB178\uB85C \uC7A5\uC2DD\uB41C \uC774 \uBCF4\uAC80\uC740 \uC911\uC559\uC544\uC2DC\uC544 \uACC4\uD1B5\uC758 \uC720\uBB3C\uB85C \uC5EC\uACA8\uC9C4\uB2E4.",kw:"\uC911\uC559\uC544\uC2DC\uC544 \uACC4\uD1B5\uC758 \uBCF4\uAC80"},line:"ca",back:[{who:we,text:"\uC720\uB9AC\uC5D0 \uC774\uC5B4 \uCE7C\uAE4C\uC9C0? \u2026\uC6B0\uC5F0\uC774 \uB450 \uBC88 \uACB9\uCE60 \uC218\uB3C4 \uC788\uC796\uC544. \uD558\uB098\uB9CC \uB354 \uB098\uC624\uBA74 \uADF8\uB54C \uC778\uC815\uD55C\uB2E4."}]},{id:"wj",name:"\uB3D9\uAD81\uACFC \uC6D4\uC9C0",go:"\uCCA8\uC131\uB300\uB97C \uC9C0\uB098 \uB3D9\uCABD \uC5F0\uBABB, \uB3D9\uAD81\uACFC \uC6D4\uC9C0\uC758 \uBE5B\uAE30\uB465\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",era:"\uC2E0\uB77C",eraSub:"\uC0BC\uAD6D \uD1B5\uC77C \uB4A4, \uB3D9\uAD81\uACFC \uC6D4\uC9C0\uB97C \uAFB8\uBBF8\uB358 \uB54C",lead:"mason",after:["gr"],cast:{mason:"\uC2E0\uB77C \uC11D\uACF5",boss:"\uAD81\uAD90 \uAC10\uB3C5\uAD00"},beats:[{t:"say",who:"boss",lines:["\uC774\uAC8C \uBB34\uC2A8 \uBB34\uB2AC\uB0D0! \uB2F9\uB098\uB77C \uBE44\uB2E8\uC5D0\uC11C\uB098 \uBCF4\uB358 \uC0C8\uB97C \uAD81\uAD90\uC5D0 \uB193\uC744 \uB3CC\uC5D0 \uC0C8\uACA8 \uB193\uB2E4\uB2C8.","\uB2F9\uC758 \uAD70\uC0AC\uB97C \uBAB0\uC544\uB0B8 \uAC83\uC774 \uC5CA\uADF8\uC81C\uB2E4. \uC0C8\uB85C \uAFB8\uBBF8\uB294 \uAD81\uAD90\uC5D0 \uB2F9\uB098\uB77C \uBB34\uB2AC\uAC00 \uC6EC \uB9D0\uC774\uB0D0. \uB2F9\uC7A5 \uAC08\uC544 \uC5C6\uC560\uB77C!"]},{t:"say",who:"mason",lines:["\uB098\uB9AC, \uB2F9\uB098\uB77C \uBB34\uB2AC\uAC00 \uC544\uB2D9\uB2C8\uB2E4! \uB2F9\uC758 \uBE44\uB2E8\uC5D0 \uC2E4\uB824 \uC624\uAE34 \uD588\uC9C0\uB9CC \uBCF8\uACE0\uC7A5\uC740 \uD6E8\uC52C \uB354 \uBA3C \uB098\uB77C\uC785\uB2C8\uB2E4.","\uC80A\uC740\uC774, \uC790\uB124\uAC00 \uC880 \uBD10 \uC8FC\uAC8C. \uC800 \uB3CC \uC55E\uC73C\uB85C \uAC00 \uBCF4\uAC8C\uB098."]},{t:"look",at:"stone",hint:"\uBB34\uB2AC\uB97C \uC0C8\uAE34 \uB3CC \uC55E\uC73C\uB85C \uAC78\uC5B4\uAC00 \uC0B4\uD3B4\uBCF4\uC138\uC694",who:"mason",lines:["\uB465\uADFC \uD14C\uB450\uB9AC \uC548\uC5D0, \uB098\uBB34 \uD55C \uADF8\uB8E8\uB97C \uC0AC\uC774\uC5D0 \uB450\uACE0 \uACF5\uC791 \uAC19\uC740 \uC0C8 \uB450 \uB9C8\uB9AC\uAC00 \uB9C8\uC8FC \uBCF4\uACE0 \uC788\uC9C0.","\uC774 \uBB34\uB2AC\uB294 \uBE44\uB2E8\uAE38\uC758 \uC11C\uCABD \uB05D, \uC11C\uC544\uC2DC\uC544\uC758 \uD070 \uB098\uB77C\uC5D0\uC11C \uC720\uD589\uD558\uB358 \uAC83\uC774\uB77C\uB124. \uB2F9\uC740 \uADF8\uAC83\uC744 \uBC1B\uC544 \uC804\uD588\uC744 \uBFD0\uC774\uC57C. \uC5B4\uB290 \uB098\uB77C \uBB34\uB2AC\uC778\uC9C0 \uC790\uB124\uAC00 \uB098\uB9AC\uAED8 \uB9D0\uC500\uB4DC\uB824 \uC8FC\uAC8C!"]},{t:"map",ask:"\uB2F9\uC758 \uBE44\uB2E8\uC5D0 \uC2E4\uB824 \uC654\uC9C0\uB9CC \uBCF8\uACE0\uC7A5\uC740 \uBE44\uB2E8\uAE38\uC758 \uC11C\uCABD \uB05D, \uC11C\uC544\uC2DC\uC544\uC758 \uD070 \uB098\uB77C. \uC774 \uBB34\uB2AC\uB294 \uC5B4\uB514\uC5D0\uC11C \uC720\uD589\uD588\uC744\uAE4C?",opts:[{id:"persia",ok:!0},{id:"tang",no:[{who:"mason",text:"\uB098\uB9AC\uC640 \uB611\uAC19\uC740 \uB9D0\uC744 \uD558\uBA74 \uC5B4\uCA4C\uB098! \uB2F9\uC740 \uC774 \uBB34\uB2AC\uB97C \uC804\uD574 \uC900 \uAE38\uBAA9\uC77C \uBFD0\uC774\uC57C. \uBCF8\uACE0\uC7A5\uC740 \uBE44\uB2E8\uAE38\uC744 \uB530\uB77C \uD6E8\uC52C \uB354 \uC11C\uCABD, \uC11C\uC544\uC2DC\uC544\uC5D0 \uC788\uB124."}]},{id:"wa",no:[{who:"mason",text:"\uC65C\uB294 \uB3D9\uCABD \uBC14\uB2E4 \uAC74\uB108\uC57C. \uB098\uB294 \uBE44\uB2E8\uAE38\uC758 \uC11C\uCABD \uB05D\uC774\uB77C\uACE0 \uD588\uB124."}]}]},{t:"say",who:"boss",lines:["\uBB50\uB77C, \uC0AC\uC0B0 \uC655\uC870 \uD398\uB974\uC2DC\uC544? \uB2F9\uC774 \uC544\uB2C8\uB77C \uADF8 \uB108\uBA38, \uBE44\uB2E8\uAE38 \uB05D\uC758 \uB098\uB77C\uB780 \uB9D0\uC774\uB0D0.","\u2026\uD760. \uADF8\uB807\uAC8C \uBA3C \uB098\uB77C\uC758 \uBB34\uB2AC\uAE4C\uC9C0 \uD488\uC5C8\uB2E4\uBA74 \uC0C8 \uAD81\uAD90\uC758 \uC790\uB791\uAC70\uB9AC\uAC00 \uB418\uACA0\uAD6C\uB098. \uC88B\uB2E4, \uADF8\uB300\uB85C \uB450\uC5B4\uB77C!"]},{t:"solved"},{t:"say",who:"mason",lines:["\uC0B4\uC558\uB2E4! \uACE0\uB9D9\uB124, \uC80A\uC740\uC774. \uC0AC\uC790\uC640 \uACF5\uC791\uC744 \uC0C8\uAE34 \uC774 \uB3CC\uC740 \uC774\uACF3 \uB3D9\uAD81\uACFC \uC6D4\uC9C0\uC5D0 \uB193\uC77C \uAC78\uC138."]}],card:{icon:"stone",t:"\uC0AC\uC790\xB7\uACF5\uC791\uBB34\uB2AC \uB3CC",s:"\uACBD\uC8FC \uB3D9\uAD81\uACFC \uC6D4\uC9C0\uC5D0\uC11C \uCD9C\uD1A0\uB418\uC5C8\uB2E4. \uACF5\uC791\uC73C\uB85C \uBCF4\uC774\uB294 \uB450 \uB9C8\uB9AC \uC0C8\uAC00 \uB098\uBB34\uB97C \uC0AC\uC774\uC5D0 \uB450\uACE0 \uB9C8\uC8FC \uBCF4\uB294 \uBB34\uB2AC\uB294 \uC0AC\uC0B0 \uC655\uC870 \uD398\uB974\uC2DC\uC544\uC5D0\uC11C \uC720\uD589\uD558\uC600\uB2E4. (\uAD6D\uB9BD \uACBD\uC8FC \uBC15\uBB3C\uAD00)",kw:"\uD398\uB974\uC2DC\uC544\uC5D0\uC11C \uC720\uD589\uD55C \uBB34\uB2AC"},line:"persia",back:[{who:we,text:"\uC720\uB9AC, \uBCF4\uAC80, \uBB34\uB2AC\u2026. \uC218\uC0AC\uD310 \uC880 \uBD10, \uC120\uC774 \uC804\uBD80 \uC11C\uCABD\uC73C\uB85C \uBED7\uC5C8\uC5B4."},{who:we,text:"\uADFC\uB370 \uBB3C\uAC74\uC774\uB791 \uC0AC\uB78C \uC5BC\uAD74\uC740 \uB2E4\uB978 \uBB38\uC81C \uC544\uB2C8\uB0D0? \uC6D0\uC131\uC655\uB989\uC73C\uB85C \uB2E4\uC2DC \uAC00\uC11C \uB530\uC838 \uBCF4\uC790. \uBC84\uC2A4 \uC815\uB958\uC7A5\uC740 \uC800\uCABD!"}]},{id:"kr",name:"\uC6D0\uC131\uC655\uB989(\uAD18\uB989)",go:"\uBC84\uC2A4 \uC815\uB958\uC7A5\uC758 \uBE5B\uAE30\uB465\uC73C\uB85C \uAC00\uC11C \uC6D0\uC131\uC655\uB989\uD589 \uBC84\uC2A4\uB97C \uD0C0\uC138\uC694",bus:!0,era:"\uC2E0\uB77C",eraSub:"8\uC138\uAE30 \uB9D0, \uC6D0\uC131\uC655\uC758 \uB2A5\uC744 \uAFB8\uBBF8\uB358 \uB54C",lead:"carver",after:["wj"],cast:{carver:"\uC2E0\uB77C \uC7A5\uC778"},beats:[{t:"say",who:"carver",lines:["\uC601\uCC28, \uC601\uCC28! \uB3CC\uC544\uAC00\uC2E0 \uC6D0\uC131\uC655\uC758 \uB2A5\uC744 \uC9C0\uD0AC \uB3CC\uC0AC\uB78C\uACFC \uB3CC\uC9D0\uC2B9\uC744 \uC138\uC6B0\uB294 \uC911\uC77C\uC138.","\uC784\uAE08\uC758 \uB2A5\uC740 \uAC00\uC7A5 \uAD73\uC13C \uC774\uB4E4\uC774 \uC9C0\uCF1C\uC57C \uD558\uC9C0. \uADF8\uB798\uC11C \uC0AC\uC790\uC640, \uBA3C \uC11C\uC5ED \uBB34\uC0AC\uC758 \uBAA8\uC2B5\uC744 \uB3CC\uC5D0 \uC0C8\uACBC\uB2E4\uB124.","\uADF8\uB7F0\uB370 \uC138\uC6B8 \uCC28\uB840\uAC00 \uB41C \uADF8 \uC11D\uC0C1\uC744 \uBABB \uCC3E\uACA0\uC5B4. \uACF1\uC2AC\uACF1\uC2AC\uD55C \uC218\uC5FC\uC5D0 \uBD80\uB9AC\uBD80\uB9AC\uD55C \uB208, \uC11C\uC5ED \uC0AC\uB78C\uC758 \uBAA8\uC2B5\uC744 \uD55C \uBB34\uC778\uC0C1 \uB9D0\uC774\uC57C. \uC800\uAE30 \uB215\uD600 \uB454 \uC11D\uC0C1 \uC14B \uAC00\uC6B4\uB370 \uCC3E\uC544 \uC8FC\uAC8C."]},{t:"fetch",hint:"\u201C\uC11C\uC5ED \uC0AC\uB78C\uC758 \uBAA8\uC2B5\uC744 \uD55C \uBB34\uC778\uC0C1\u201D \uC55E\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",opts:[{id:"lion",label:"\uB124 \uBC1C \uC9D0\uC2B9 \uC11D\uC0C1",no:[{who:"carver",text:"\uADF8\uAC74 \uC0AC\uC790\uC0C1\uC77C\uC138. \uADF8\uAC83\uB3C4 \uB2A5\uC744 \uC9C0\uD0A4\uC9C0\uB9CC, \uB0B4\uAC00 \uCC3E\uB294 \uAC74 \uC0AC\uB78C\uC758 \uBAA8\uC2B5\uC774\uC57C."}]},{id:"civil",label:"\uAE34 \uAD00\uC744 \uC4F4 \uC11D\uC0C1",no:[{who:"carver",text:"\uADF8\uAC74 \uBB38\uC778\uC0C1\uC774\uC57C. \uC218\uC5FC\uC774 \uACF1\uC2AC\uACF1\uC2AC\uD55C \uC11C\uC5ED \uC0AC\uB78C\uC758 \uC5BC\uAD74\uC744 \uCC3E\uC544 \uC8FC\uAC8C."}]},{id:"warrior",label:"\uCE7C\uC744 \uC954 \uC11D\uC0C1",ok:!0}]},{t:"solved"},{t:"say",who:"carver",lines:["\uADF8\uB798, \uBC14\uB85C \uC774 \uBB34\uC778\uC0C1\uC774\uC57C! \u2026\uC5B4, \uC790\uB124 \uBAA9\uC758 \uADF8 \uAD6C\uC2AC. \uAD6C\uC2AC \uC18D \uC5BC\uAD74\uC774 \uB0B4\uAC00 \uC0C8\uAE34 \uC5BC\uAD74\uACFC \uB2EE\uC558\uAD70.","\uC0C1\uC0C1\uC73C\uB85C \uC9C0\uC5B4\uB0B8 \uC5BC\uAD74\uC774 \uC544\uB2D0\uC138. \uC5B4\uB514\uC11C \uBC30\uC6E0\uB290\uB0D0\uACE0? \uC790\uB124\uAC00 \uC11C\uB77C\uBC8C\uC5D0\uC11C \uBCF8 \uAC83\uB4E4\uC744 \uB5A0\uC62C\uB824 \uBCF4\uAC8C.","\uC774 \uBB34\uC778\uC0C1\uC740 \uC0AC\uC790\uC0C1\uACFC \uD568\uAED8 \uC6D0\uC131\uC655\uC758 \uB2A5\uC744 \uC9C0\uD0AC \uAC78\uC138."]}],card:{icon:"statue",t:"\uC6D0\uC131\uC655\uB989(\uAD18\uB989) \uBB34\uC778\uC0C1",s:"\uC2E0\uB77C \uC6D0\uC131\uC655\uC758 \uBB34\uB364\uC774\uB2E4. \uC655\uB989\uC744 \uC218\uD638\uD558\uB294 \uC11D\uC0C1 \uC911\uC5D0 \uC0AC\uC790\uC0C1\uC744 \uBE44\uB86F\uD558\uC5EC \uC11C\uC5ED\uC778\uC758 \uBAA8\uC2B5\uC744 \uD55C \uBB34\uC778\uC0C1\uC774 \uC788\uB2E4.",kw:"\uC11C\uC5ED\uC778 \uBAA8\uC2B5\uC758 \uBB34\uC778\uC0C1"},back:[]}],final:{go:"\uD558\uB78C\uC5D0\uAC8C \uC218\uC0AC \uACB0\uACFC\uB97C \uB9D0\uD574 \uC8FC\uC138\uC694",pre:[{who:we,text:"\uB610 \uBA4D\uD558\uB2C8 \uC11C \uC788\uB124. \uD574 \uB2E4 \uC84C\uB2E4! \uC790, \uC99D\uAC70\uB294 \uB2E4 \uBAA8\uC558\uC9C0? \uADF8\uB798\uC11C \uC774 \uC5BC\uAD74, \uB124 \uACB0\uB860\uC740 \uBB50\uC57C?"}],pick:{ask:"\uD558\uB78C\uC5D0\uAC8C \uBB50\uB77C\uACE0 \uB9D0\uD560\uAE4C?",opts:[{id:"dream",label:"\uC870\uAC01\uD55C \uC0AC\uB78C\uC774 \uAFC8\uC5D0\uC11C \uBCF8 \uC5BC\uAD74\uC774\uC57C.",no:[{who:we,text:"\uC57C, \uADF8\uAC74 \uB0B4 \uC8FC\uC7A5\uC774\uC796\uC544! \uB124\uAC00 \uBAA8\uC740 \uC99D\uAC70\uB294 \uB2E4 \uC5B4\uB514 \uAC14\uC5B4?"}]},{id:"west",label:"\uC2E0\uB77C\uC5D0\uB294 \uC720\uB9AC, \uBCF4\uAC80, \uBB34\uB2AC\uCC98\uB7FC \uBA3C \uC11C\uCABD\uC758 \uAC83\uB4E4\uC774 \uB4E4\uC5B4\uC654\uC5B4. \uC11C\uC5ED \uC0AC\uB78C\uC758 \uBAA8\uC2B5\uB3C4 \uADF8\uB807\uAC8C \uC804\uD574\uC84C\uC744 \uAC70\uC57C.",ok:!0},{id:"same",label:"\uC2E0\uB77C \uC0AC\uB78C\uC740 \uC6D0\uB798 \uB2E4 \uC774\uB807\uAC8C \uC0DD\uACBC\uC5B4.",no:[{who:we,text:"\uC5D0\uC774, \uADF8\uB7FC \uB0B4\uAC00 \uCC98\uC74C\uBD80\uD130 \uC774\uC0C1\uD558\uB2E4\uACE0 \uD588\uACA0\uB0D0? \uC99D\uAC70\uB97C \uAC00\uC9C0\uACE0 \uB9D0\uD574 \uBD10."}]}]},say:[{who:we,text:"\u2026\uC84C\uB2E4. \uC720\uB9AC\uB3C4, \uBCF4\uAC80\uB3C4, \uBB34\uB2AC\uB3C4, \uC774 \uC5BC\uAD74\uB3C4 \uB2E4 \uBA3C \uC11C\uCABD\uACFC \uC774\uC5B4\uC838 \uC788\uC5C8\uB124. \uAD6C\uC2AC \uC18D \uC5BC\uAD74\uB3C4 \uC9C0\uC5B4\uB0B8 \uADF8\uB9BC\uC774 \uC544\uB2C8\uC5C8\uACE0."},{who:we,text:"\uACBD\uC8FC\uAC00 \uC774\uB807\uAC8C \uC5EC\uB7EC \uB098\uB77C\uC640 \uAD50\uB958\uD55C \uAD6D\uC81C\uB3C4\uC2DC\uC600\uB2E4\uB2C8. \uC57D\uC18D\uB300\uB85C \uB9AC\uD50C\uB9BF \uC81C\uBAA9\uC740 \uB124 \uB73B\uB300\uB85C, \uC2ED\uC6D0\uBE75\uC740 \uB0B4\uAC00 \uC0B0\uB2E4! \uB300\uC2E0 \uB9AC\uD50C\uB9BF \uCCAB \uBB38\uC7A5\uC740 \uB124\uAC00 \uC368 \uC918."}],title:"\uBAA8\uB460 \uB9AC\uD50C\uB9BF",lead:"\uC2E0\uB77C\uAC00 \uAD6D\uC81C\uC801\uC73C\uB85C \uAD50\uB958\uD55C \uD754\uC801\uC774 \uB2F4\uAE34 \uBB38\uD654\uC720\uC0B0",stem:"\uC2E0\uB77C\uB294",ask:"\uBAA8\uC740 \uC99D\uAC70 \uCE74\uB4DC\uB97C \uBCF4\uACE0, \uB9AC\uD50C\uB9BF\uC758 \uCCAB \uBB38\uC7A5\uC744 \uC644\uC131\uD574 \uBCF4\uC138\uC694.",placeholder:"\uC608) \uC11C\uC5ED, \uC911\uC559\uC544\uC2DC\uC544, \uD398\uB974\uC2DC\uC544\uC640 \u2026",kws:["\uAD50\uB958|\uAD50\uB958","\uC11C\uC5ED|\uC11C\uC5ED","\uC911\uC559\uC544\uC2DC\uC544|\uC911\uC559\uC544\uC2DC\uC544","\uD398\uB974\uC2DC\uC544|\uD398\uB974\uC2DC\uC544","\uAD6D\uC81C|\uAD6D\uC81C","\uC138\uACC4|\uC138\uACC4","\uC720\uB9AC|\uC720\uB9AC","\uBCF4\uAC80|\uBCF4\uAC80","\uACF5\uC791|\uACF5\uC791\uBB34\uB2AC","\uBB34\uC778\uC0C1|\uBB34\uC778\uC0C1","\uC218\uC785|\uC218\uC785"],need:2,note:"\uC0AC\uAC74(\uB3C4\uB451, \uAC00\uC9DC \uB300\uC7A5\uC7A5\uC774, \uB2E4\uD23C)\uACFC \uAD6C\uC2AC \uC774\uC57C\uAE30\uB294 \uAFB8\uBBFC \uAC83\uC774\uACE0, \uCE74\uB4DC\uC758 \uB0B4\uC6A9\uC740 \uAD50\uACFC\uC11C \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4. \uB300\uB989\uC6D0\uC5D0\uC11C \uCD9C\uD1A0\uB41C \uC720\uBB3C\uC740 \uB300\uBD80\uBD84 \uAD6D\uB9BD \uACBD\uC8FC \uBC15\uBB3C\uAD00\uC5D0\uC11C \uBCFC \uC218 \uC788\uB2E4.",after:[{who:we,text:"\uC624, \uCCAB \uBB38\uC7A5 \uC88B\uC740\uB370? \uC790, \uBC1C\uD45C \uC804\uC5D0 \uC2ED\uC6D0\uBE75\uBD80\uD130 \uBA39\uC73C\uB7EC \uD669\uB9AC\uB2E8\uAE38\uB85C \uAC00\uC790!"}]},board:{home:{id:"silla",label:"\uC2E0\uB77C \xB7 \uACBD\uC8FC",x:86,y:52},nodes:[{id:"persia",label:"\uC0AC\uC0B0 \uC655\uC870 \uD398\uB974\uC2DC\uC544",x:12,y:50},{id:"ca",label:"\uC911\uC559\uC544\uC2DC\uC544",x:36,y:30},{id:"tang",label:"\uB2F9",x:66,y:56},{id:"goguryeo",label:"\uACE0\uAD6C\uB824",x:82,y:26},{id:"wa",label:"\uC65C",x:95,y:70},{id:"seoyeok",label:"\uC11C\uC5ED(\uBA3C \uC11C\uCABD)",x:24,y:72,soft:!0}],lineName:{seoyeok:"\uC720\uB9AC\uBCD1\uACFC \uC794",ca:"\uBCF4\uAC80",persia:"\uACF5\uC791\uBB34\uB2AC"}},geo:{dr:{kw:"\uB300\uB989\uC6D0 \uD669\uB0A8\uB300\uCD1D",lat:35.8379,lng:129.2106,label:"\uD669\uB0A8 \uB300\uCD1D",g:{lat:35.8372,lng:129.2129,head:290}},gr:{lat:35.8371,lng:129.2136,label:"\uACC4\uB9BC\uB85C 14\uD638\uBD84 \uC790\uB9AC(\uC774 \uADFC\uCC98)",g:{lat:35.8362,lng:129.2131,head:10}},wj:{kw:"\uACBD\uC8FC \uB3D9\uAD81\uACFC\uC6D4\uC9C0",lat:35.8347,lng:129.2266,label:"\uB3D9\uAD81\uACFC \uC6D4\uC9C0",g:{lat:35.8341,lng:129.2256,head:60}},kr:{kw:"\uACBD\uC8FC\uC6D0\uC131\uC655\uB989",lat:35.7604,lng:129.3206,label:"\uC6D0\uC131\uC655\uB989(\uAD18\uB989)",g:{lat:35.7596,lng:129.319,head:60}}}},Qg=8824922,tx=12888184,ex=13814974,nx=8356231,dc=11117979,Cn=14858555,Oh={sky:12902384,sun:16774886,hemi:16777215,near:140,far:1150},ix={sky:15915434,sun:16767392,hemi:16773330,near:110,far:950};function sx(){let i=new Ot,t=Se(9427138,{transparent:!0,opacity:.78}),e=Et(.26,.2,.5,0,0,0,0,10);e.material=t,i.add(e);let n=Et(.09,.14,.35,0,0,.5,0,8);n.material=t,i.add(n);let s=Et(.14,.09,.08,0,0,.85,0,8);s.material=t,i.add(s);let r=nt(.05,.5,.05,0,.3,.3,0);r.material=Se(4157365,{transparent:!0,opacity:.85}),i.add(r);let a=Et(.2,.13,.3,0,.62,0,.1,10);a.material=t,i.add(a);let o=Et(.16,.1,.22,0,-.55,0,.2,10);return o.material=t,i.add(o),i.scale.setScalar(1.7),i}function rx(){let i=$t(Et(.32,.32,.16,Cn,0,0,0,12));for(let t=0;t<3;t++){let e=(t-1)*.9,n=$t(nt(.05,.6,.04,Cn,0,.16,0),nt(.3,.05,.04,Cn,0,.3,0),nt(.24,.05,.04,Cn,0,.48,0),nt(.18,.05,.04,Cn,0,.66,0));Y(n,Math.sin(e)*.31,0,Math.cos(e)*.31,e),i.add(n)}for(let t=0;t<6;t++)i.add(Pe(.045,7323535,Math.sin(t)*.33,.08,Math.cos(t)*.33,5,4));return i.scale.setScalar(1.7),i}function zh(){let i=Pe(.36,6117976,0,.62,0,10,8);i.scale.set(.38,.33,.38);let t=$t(Et(.16,.26,.3,6117976,0,0,0,8),i,Et(.2,.15,.22,6117976,0,.9,0,8));return t.scale.setScalar(1.6),t}function uc(i){return $t(nt(1.9,.75,1.3,9067062),nt(2.1,.08,1.5,11875628,0,.75,0),Y(i,0,.83,0))}function ax(){let i=$t(nt(.5,.06,2,8003356,0,0,0));i.add(nt(.26,.1,1.3,Cn,0,.06,.25)),i.add(nt(.6,.11,.26,Cn,0,.06,-.3)),i.add(nt(.2,.1,.5,Cn,0,.06,-.7)),i.add(Et(.2,.2,.1,Cn,0,.06,-.98,8));for(let t of[-.3,.1,.5,.85])i.add(Pe(.07,12725035,0,.17,t,6,5));return i.add(nt(.36,.1,.22,Cn,.2,.06,.1)),i}var Qe=i=>Kt(i,"speck"),Qt=(i,t,e,n,s,r,a)=>{let o=Pe(1,Qe(n),s,r,a,16,12);return o.scale.set(i,t,e),o};function ha(i=12167562){let e=$t(ai(1.3,.5,Qe(10130828)),Et(.5,.64,1.25,Qe(i),0,.5,0,16),Qt(.56,.62,.44,i,0,2.05,0),Et(.57,.57,.14,Qe(10259824),0,1.66,0,16));e.add(Qt(.36,.42,.37,i,0,3,0),Et(.375,.375,.11,Qe(10259824),0,3.17,0,16),Qt(.16,.14,.16,10259824,0,3.46,-.04));for(let n of[-1,1])e.add(Qt(.085,.07,.06,13615782,.14*n,3.08,.3),Qt(.04,.04,.03,6248006,.14*n,3.08,.355),Qt(.13,.04,.06,10259824,.14*n,3.165,.3));e.add(Qt(.075,.13,.1,i,0,2.99,.37));for(let n=0;n<11;n++){let s=-1.35+n*.27,r=.31;e.add(Qt(.095,.095,.085,10259824,Math.sin(s)*r,2.8-Math.cos(s)*.08,Math.cos(s)*r*.95+.02))}for(let n=0;n<7;n++){let s=-.8+n*.27;e.add(Qt(.09,.09,.08,10259824,Math.sin(s)*.25,2.66-Math.cos(s)*.06,Math.cos(s)*.25+.08))}e.add(Qt(.1,.1,.09,10259824,0,2.55,.28));for(let n of[-1,1])e.add(Qt(.22,.22,.22,i,.56*n,2.42,0),Et(.15,.17,.72,Qe(i),.6*n,1.72,.06,12));return e.add(Qt(.16,.15,.15,i,-.5,1.78,.34),Qt(.17,.16,.16,i,.3,2,.46),Et(.055,.07,1.5,Qe(10259824),.3,.55,.5,8),Qt(.14,.05,.08,10259824,.3,1.88,.5)),e}function ua(i=11905683){let e=$t(ai(1.3,.5,Qe(10130828)),Et(.42,.64,2.2,Qe(i),0,.5,0,16),Qt(.5,.36,.36,i,0,2.66,0),Qt(.3,.36,.31,i,0,3.2,0),Et(.2,.27,.46,Qe(10129532),0,3.42,0,12));e.add(Qt(.36,.2,.22,i,0,2.12,.4),nt(.1,1.5,.06,Qe(10129532),0,.62,.52));for(let n of[-1,1])e.add(Qt(.04,.025,.03,7300694,.11*n,3.25,.27));return e.add(Qt(.05,.08,.06,i,0,3.17,.3),Qt(.1,.12,.06,10129532,0,2.98,.27)),e}function da(i=11118490){let e=$t(ai(1.3,.4,Qe(10130828)),Qt(.52,.72,.62,i,0,1.12,-.12),Qt(.4,.42,.4,i,0,1.98,.3));for(let n=0;n<12;n++){let s=n/12*6.283;e.add(Qt(.19,.19,.17,9407872,Math.sin(s)*.42,1.98+Math.cos(s)*.42,.12))}e.add(Qt(.2,.16,.2,i,0,1.86,.66),Qt(.06,.05,.05,6249812,0,1.94,.84));for(let n of[-1,1])e.add(Et(.14,.16,.95,Qe(i),.27*n,.4,.42,10),Qt(.17,.1,.22,i,.27*n,.46,.52),Qt(.055,.055,.04,5591882,.16*n,2.08,.66),Qt(.1,.1,.06,9407872,.3*n,2.36,.22),Qt(.22,.2,.3,i,.36*n,.6,-.2));return e}function ox(){let i=$t(nt(5,.5,5,dc)),t=.5,e=[2.5,2.45,2.35,2.2,2,1.8,1.62,1.5,1.45,1.45];for(let n=0;n<e.length-1;n++)i.add(Et(e[n+1],e[n],.95,n%2?11775392:11051669,0,t,0,12)),t+=.95;return i.add(nt(3.3,.3,.4,10064775,0,t,1.4)),i.add(nt(3.3,.3,.4,10064775,0,t,-1.4)),i.add(nt(.4,.3,3.3,10064775,1.4,t+.3,0)),i.add(nt(.4,.3,3.3,10064775,-1.4,t+.3,0)),i.add(nt(.9,.9,.2,3815477,0,4.6,2.05)),i}function Fh(i,t,e=dc){let n=[];for(let s=0;s<t;s++){let r=s/t*6.283;n.push([Math.cos(r)*i,.45,Math.sin(r)*i,.5,.9,.3,-r+Math.PI/2])}return _n("b",()=>new mn(1,1,1),e,n)}function fs(i,t,e,n,s,r,a=[]){let o=[],c=0;for(;o.length<t&&c++<t*30;){let l=e+(i()*2-1)*s,h=n+(i()*2-1)*r;a.some(u=>Math.hypot(l-u[0],h-u[1])<u[2])||o.push([l,h,.8+i()*.6])}return o}function cx(i=1){if(typeof document=="undefined"||!document.createElement)return null;try{let t=document.createElement("canvas"),e=t.getContext&&t.getContext("2d");if(!e)return null;t.width=t.height=256,e.fillStyle="#a9a396",e.fillRect(0,0,256,256);let n="#5f5a50",s="#c9c3b4";e.strokeStyle=n,e.lineWidth=16,e.beginPath(),e.arc(128,128,108,0,7),e.stroke(),e.fillStyle=s;for(let o=0;o<20;o++){let c=o/20*6.283;e.beginPath(),e.arc(128+Math.cos(c)*108,128+Math.sin(c)*108,5.5,0,7),e.fill()}e.strokeStyle=n,e.lineWidth=7,e.beginPath(),e.moveTo(128,214),e.lineTo(128,96),e.stroke(),e.fillStyle=n;for(let[o,c,l]of[[128,84,20],[110,104,13],[146,104,13],[128,60,12]])e.beginPath(),e.arc(o,c,l,0,7),e.fill();for(let o of[-1,1]){e.save(),e.translate(128+o*52,150),e.scale(-o,1),e.fillStyle=n,e.beginPath(),e.ellipse(0,0,26,17,-.2,0,7),e.fill(),e.beginPath(),e.moveTo(18,-8),e.quadraticCurveTo(30,-40,22,-52),e.lineTo(30,-50),e.quadraticCurveTo(40,-30,26,-2),e.fill(),e.beginPath(),e.arc(25,-54,8,0,7),e.fill(),e.beginPath(),e.moveTo(32,-56),e.lineTo(44,-52),e.lineTo(32,-49),e.fill(),e.strokeStyle=n,e.lineWidth=2.5;for(let c of[-1,0,1])e.beginPath(),e.moveTo(24,-62),e.lineTo(24+c*6,-74),e.stroke(),e.beginPath(),e.arc(24+c*6,-76,2.4,0,7),e.fill();e.beginPath(),e.moveTo(-18,-6),e.quadraticCurveTo(-58,-30,-50,26),e.quadraticCurveTo(-40,14,-18,10),e.fill(),e.strokeStyle=s,e.lineWidth=2;for(let c of[0,1,2])e.beginPath(),e.arc(-40+c*5,-4+c*8,3.5,0,7),e.stroke();e.strokeStyle=n,e.lineWidth=4,e.beginPath(),e.moveTo(-4,14),e.lineTo(-4,34),e.moveTo(8,14),e.lineTo(8,34),e.stroke(),e.restore()}let r=new ni(t);r.colorSpace=Oe,r.anisotropy=4;let a=new It(new Hn(i,i),new Ri({map:r}));return a.userData.keep=!0,a}catch(t){return null}}function lx(){let i=$t(nt(3.6,1.5,.7,Kt(11117462,"speck"))),t=cx(1.36);return t&&(t.position.set(.9,.78,.36),i.add(t)),i.add(Y(Pe(.3,9406844,0,0,0,12,8),-.9,.9,.3),Y(Pe(.2,9406844,0,0,0,12,8),-1.25,1.1,.34),Y(nt(.5,.12,.1,9406844),-.6,.6,.36)),i}function kh(i=12098150){let t=Pe(.5,i,0,.42,0,12,9);return t.scale.set(.5,.45,.42),$t(t,Et(.12,.2,.2,i,0,.8,0,8))}function hx(){let i=new Ot;for(let[t,e,n]of[[0,0,1],[.9,.3,.8],[-.8,.4,.7],[.3,.9,.6]])i.add(Y(zh(),t,0,e,0,n));return i.add(ue(3,2.4,Kt(13084764,"straw"),0,.4,.03)),i}var Mn=[{top:13195084,bottom:3885670,hat:"cap",hatColor:15921126,pack:3104666},{top:5214141,bottom:3092271,hair:3877404},{top:14925130,bottom:5925754,hat:"cap",hatColor:3108789},{top:7319150,bottom:14275263,hair:2760728,skirt:14275263},{top:13205422,bottom:4477034,bun:!0}],oi={top:15129798,bottom:9075292,sash:7031346,topknot:!0,skin:14264703},ux={top:4165483,bottom:2831426,hair:2365970,skin:15581338,h:1.66,shoe:15921906,pack:4475738};function Bh(){let i=new Ot,t=[],e=[],n=[],s=[],r={},a=[],o=vn(7),c=(E,X,L,G,H)=>{let A=Vs(E);return Y(A,X,0,L,G),H&&(A.userData.person.mode=H),t.push(A),A},l=(E,X,L)=>{let G={x:E,z:X,r:L};return e.push(G),G},h=Kt(Qg,"grass"),u=Kt(nx,"speck"),d=Kt(ex,"slab"),p=Kt(tx,"speck"),g=Kt(8234067,"grass"),_=Kt(11112286,"speck"),m=Kt(dc,"speck");i.add(ue(2200,1400,h,280,60,0));{let E=vn(91),X=[];for(let L=0;L<26;L++){let G=L/26*6.283,H=300+Math.cos(G)*(860+E()*120),A=60+Math.sin(G)*(620+E()*100);X.push([H,A,150+E()*120,40+E()*60])}for(let[L,G,H,A]of X)i.add(Ie(H,A,H*(.7+E()*.5),7639162,L,G,20))}let f=new Ot,y=new Ot;i.add(f,y),y.visible=!1;let x=[[10,48,2,30,4],[10,48,46,50,4],[44,-48,47,62,7],[47,62,88,78,6],[88,78,150,98,6],[150,98,180,102,6],[180,102,214,166,6],[180,102,180,86,5],[88,78,88,70,4],[47,62,20,110,6],[214,166,250,180,6]];for(let E of x)f.add(Hs(E[0],E[1],E[2],E[3],E[4],E[4]>5?u:d)),y.add(Hs(E[0],E[1],E[2],E[3],E[4]*.8,p));for(let E of x)E[4]>5&&f.add(Hs(E[0],E[1],E[2],E[3],.2,15328468,.05));f.add(yn(16,Kt(14270287,"grass"),120,62,.03,1.5,.7),yn(12,Kt(13994656,"grass"),140,122,.03,1.6,.6),yn(10,Kt(15328986,"grass"),70,100,.03,1.4,.7)),y.add(yn(16,Kt(10469222,"grass"),120,62,.03,1.5,.7)),i.add(Ie(62,4.5,13,Kt(7905110,"grass"),128,128,14)),l(128,128,9),l(100,128,8),l(156,128,8),i.add(Le(fs(o,26,128,128,55,8),"leaf")),i.add(Le(fs(o,14,78,100,10,10,[[88,70,9]]),"leaf")),i.add(Le(fs(o,60,100,-30,170,22,[[0,0,40],[45,-20,8]]),"pine")),i.add(Le(fs(o,40,-55,60,14,110,[]),"pine")),i.add(Le(fs(o,30,150,190,120,8,[[214,166,12]]),"pine"));{let E=vn(21);for(let X=0;X<16;X++){let G=E()<.55?jt(7+E()*4,5,2.6,{wall:15327954,roof:4146252,post:7031346,beam:7031346}):Ii(7+E()*6,5+E()*7,7,[14998992,13883871,15325123,13620932][X%4]);Y(G,60+X*13+E()*3,0,-62-E()*8),f.add(G)}}for(let E=0;E<6;E++){let X=E%2?jt(6,5,2.6,{wall:15327954,roof:4146252,post:7031346,beam:7031346}):Ii(6,4+E%3*2,8,[15787734,14472130,15129036][E%3],7311011);Y(X,57,0,-40+E*11,Math.PI/2),f.add(X),E<5&&l(57,-40+E*11,5)}for(let[E,X]of[[40,0],[40,40],[60,68],[100,84],[135,96],[170,104],[195,128],[208,152]])f.add(Y(An(),E,0,X,1.2));{let E=vn(33),X=[[70,20],[82,30],[95,14],[110,30],[125,18],[140,36],[150,70],[120,85],[100,105],[60,95],[30,80],[20,100],[200,110],[215,95],[230,120],[160,150],[190,160]];for(let[L,G]of X){let H=E()<.3?jt(6,4,2.4,{roof:4869976}):ri(4+E()*1.5,3.4);Y(H,L,0,G,E()<.5?0:Math.PI/2),y.add(H)}for(let[L,G]of[[65,55],[130,90],[200,140]])y.add(Y(ge(11875628,5),L,0,G))}{let E=Y(ox(),88,0,64);i.add(E),l(88,64,3.4)}let v=(E,X,L,G,H)=>{let A=new Ot;A.position.set(X,0,L),i.add(A);let T=new Ot,D=new Ot,U=new Ot;A.add(T,D,U),D.visible=!1,U.visible=!1,s.push({x:X,z:L,r:G+90,group:A});let W={id:E,x:X,z:L,holder:A,now:T,past:D,solved:U,zone:{id:E,x:X+H[0],z:L+H[1],r:H[2]},items:[],cast:{},spots:{},looks:{}};return W.actor=(K,st,k,V,$,Z)=>{let q=c(st,k,V,$,Z);return W.past.add(q),W.cast[K]=q,W.spots[K]={id:K,x:X+k+Math.sin($)*2.3,z:L+V+Math.cos($)*2.3,r:2,labelAt:{x:X+k,y:2.5,z:L+V},obj:q},q},n.push(W.zone),r[E]=W,W};{let E=v("dr",0,0,60,[2,29,8]);for(let[X,L,G,H]of[[-36,26,10,6],[30,-26,11,6.5],[-30,-24,9,5.5],[36,22,8,5],[-18,58,8,5],[-44,-2,7,4.5]])E.holder.add(Ie(G,H,G,g,X,L)),l(X,L,G*.86);l(-2,-8,13),l(2,8,13),E.now.add(Ie(15,9,15,g,-2,-8),Ie(15,9,15,g,2,8),Ie(11,6,9,g,0,0)),E.now.add(Y(an("\uD669\uB0A8 \uB300\uCD1D"),9,0,26,-.4),Y(An(),-9,0,30,0),Y(on(),-14,0,36,.5),Y(on(),16,0,38,-.5)),E.now.add(ue(14,3,d,2,24,.03),Hs(-30,46,34,46,3.2,d,.035)),E.now.add(Le([[-12,22],[14,22,1.2],[-20,40],[22,44,1.1],[-8,44,.9],[26,30]],"pine")),E.now.add(c(Mn[0],-12,34,2.4,"idle"),c(Mn[1],-10.6,35,-2.2,"idle"),c(Mn[2],15,33,-.6,"idle")),E.past.add(Ie(15,9,15,_,-2,-8)),E.past.add(Y(Rn(70,1.5,10196620,5,11),2,0,8),Ie(11,4.2,11,Kt(9407104,"speck"),2,8)),E.past.add(Y($t(nt(6,2.6,4,Kt(9067062,"grain")),nt(6.4,.3,4.4,7292202,0,2.6,0)),2,3.6,8)),E.past.add(Y(ri(),-24,0,34,.5),Y(ri(4.6,3.6),26,0,42,-.6),Y(ge(11875628,5),-8,0,22),Y(ge(3104666,5),12,0,22)),E.past.add(Y(Rn(14,.7,10196620,9,2.5),-13,0,30)),E.past.add(Y(jt(5,3.6,2.4,{wall:15129798,roof:4869976}),-7,0,26.5,.25));{let X=Y(uc(rx()),-1.5,0,25,.2),L=Y(uc(zh()),1.2,0,24.6,-.1);X.userData.keep=L.userData.keep=!0,E.past.add(X,L)}E.past.add(c(Object.assign({},oi),10,18,-1,"work"),c(Object.assign({},oi,{top:14272931,hat:"straw"}),-11,17,1,"work")),E.actor("worker",Object.assign({},oi,{top:13351316,hat:"band",h:1.72}),-12,35,.5,"idle"),E.past.add(Y(Rn(5,.55,10196620,3,1.1),-14.2,0,34.4)),E.actor("potter",Object.assign({},oi,{top:12166012,bottom:7035461,beard:3813416,h:1.66}),1,39,0,"idle"),E.past.add(Y(hx(),-1.6,0,38.4)),E.actor("merchant",{top:8018570,bottom:4864810,sash:14266939,hat:"straw",beard:1841688,skin:13606776,h:1.74},13,36,-.5,"idle"),E.past.add(Y(kh(),15,0,35.4),Y(kh(11045462),14.6,0,36.8,0,.8));for(let X of["worker","potter","merchant"])E.items.push(E.spots[X]);E.npc=c({top:7159686,robe:!0,sash:14266939,hat:"silla",hatColor:2763317,skin:14462596,h:1.78},-3.5,23.5,.2),E.past.add(E.npc),E.cast.guard=E.npc,E.npcAt=[.5,26.5],E.solved.add(Ie(15,9,15,_,2,8));{let X=Y(uc(sx()),3.8,0,25.2,-.3);X.userData.keep=!0,E.solved.add(X)}E.solvedLook=[3.8,1.2,25.2,5,2.2]}{let E=v("gr",52,26,30,[0,3,6.5]);E.now.add(ue(9,9,d,0,3,.035),Y(an(`\uACC4\uB9BC\uB85C
14\uD638\uBD84 \uC790\uB9AC`),4.5,0,-1,-.5),Y(on(),-1,0,-2.2,0),Y(An(),6,0,6,2)),E.now.add(Y(jt(6,5,2.6,{wall:15327954,roof:4146252,post:7031346,beam:7031346}),12,0,-6,-Math.PI/2),Y(Ii(6,5,6,14866112,8032106),12,0,4,0)),l(64,20,4.5),l(64,30,4.5),E.now.add(c(Mn[3],3,8,3,"idle"),c(Mn[4],1.6,8.6,2.6,"idle")),E.past.add(Y(Rn(40,1,10196620,12,4.2),2,0,-5),Ie(5,1.6,5,Kt(9407104,"speck"),2,-5));{let X=Y($t(nt(2.6,.8,1.4,Kt(9067062,"grain")),nt(2.8,.08,1.6,10827308,0,.8,0),Y(ax(),0,.9,0,Math.PI/2)),-2.5,0,.5,.2);X.userData.keep=!0,E.past.add(X)}E.spots.sword={id:"sword",x:52-2.5,z:26+2.9,r:1.9,labelAt:{x:52-2.5,y:2.2,z:26.5}},E.looks.sword=[-2.5,1.05,.5,2.6,1.7],E.past.add(Y(ge(15854296,5),-6,0,-4),Y(ge(15854296,5),8,0,-3)),E.past.add(c({top:15854296,robe:!0,topknot:!0},5,-1,-.8,"idle"),c({top:15854296,robe:!0,bun:!0,skin:15254432},6.4,.4,-1.2,"idle"),c({top:15327951,robe:!0,hat:"band"},7.2,-1.6,-1,"idle")),E.npc=c({top:4020864,bottom:4864810,sash:9067062,topknot:!0,beard:1841688,skin:14132860,h:1.82},-5.2,-1.2,.6),E.past.add(E.npc),E.cast.warrior=E.npc,E.npcAt=[-4.4,2.2],E.cast.smith=c({top:8014388,bottom:4864810,sash:2761760,hat:"band",hatColor:9059114,beard:2760728,skin:13211248,h:1.7},.6,2.4,-1.2,"idle"),E.past.add(E.cast.smith),E.solved.add(Ie(6,2.6,6,_,2,-5),Y(ge(11875628,5),9,0,-8))}{let E=v("wj",180,70,45,[0,14,7.5]),X=yn(1,Se(5215152),0,-10,.05,24,13,28);E.holder.add(X),l(180,60,12),l(168,60,10),l(192,60,10),E.holder.add(yn(4,h,6,-12,.07,1,.7),Le([[6,-12,.8]],"pine"),Y(Rn(26,.8,10196620,3,1),0,0,0));{let H=[];for(let A=0;A<30;A++){let T=A/30*6.283;H.push([Math.cos(T)*24.5,.3,-10+Math.sin(T)*13.5,.9,.6,.9,T])}E.holder.add(_n("rk2",()=>new cs(1,1),10722963,H))}let L={wall:14275264,roof:4869976,post:9059114};E.now.add(Y(jt(7,5,2.8,L),-18,0,4,.3),Y(jt(6,5,2.8,L),17,0,5,-.3)),l(162,74,5),l(197,75,5),E.now.add(Y(an("\uB3D9\uAD81\uACFC \uC6D4\uC9C0"),6,0,13,-.3),Y(An(),-7,0,12),ue(18,3,d,0,11,.035),Y(on(),-4,0,8.6)),E.now.add(c(Mn[1],8,8,-2.6,"idle"),c(Mn[0],9.4,8.8,-2.3,"idle"),c(Mn[2],-11,9,2.2,"idle"));let G={wall:15722194,roof:3818840,post:10827308};E.past.add(Y(jt(8,5,3,G),-18,0,4,.3),Y(jt(7,5,3,G),17,0,5,-.3),Y(jt(13,6,3.8,G),0,0,-30,0),Y(jt(6,4,2.8,G),-30,0,-12,Math.PI/2),Y(jt(6,4,2.8,G),30,0,-12,Math.PI/2)),E.past.add(Y(ge(11875628,5),-8,0,6),Y(ge(14266939,5),9,0,6),Y(Rn(10,.5,12104358,4,2),-4.5,0,12.5));{let H=Y(lx(),.5,0,8.5,0);H.userData.keep=!0,E.past.add(H)}E.spots.stone={id:"stone",x:180+.9,z:70+11.2,r:1.9,labelAt:{x:180.5,y:2.6,z:78.5}},E.looks.stone=[.9,.8,8.5,3,.9],E.past.add(c({top:10827308,robe:!0,hat:"silla"},12,7,-1.2,"idle"),c({top:3829413,robe:!0,bun:!0,skin:15254432},13.2,8.2,-1.6,"idle"),c(Object.assign({},oi),-8,9,1.4,"work")),E.npc=c({top:12167562,bottom:7035461,sash:4864810,hat:"band",hatColor:11875628,beard:3813416,skin:13606776,h:1.72},3.6,9.6,-.5,"work"),E.past.add(E.npc),E.cast.mason=E.npc,E.npcAt=[3.4,11.4],E.cast.boss=c({top:3104618,robe:!0,sash:14266939,hat:"silla",hatColor:1908002,beard:1841688,skin:14462596,h:1.8},-2.6,10.6,.7,"idle"),E.past.add(E.cast.boss),E.solved.add(Y($t(nt(5.2,.5,1.8,Kt(12036495,"blocks")),Y(ge(14266939,4),-3.2,0,0),Y(ge(14266939,4),3.2,0,0)),.5,0,6.8))}{let E=v("kr",600,0,80,[0,24,7]);E.holder.add(ue(5,60,Kt(14274478,"speck"),0,22,.03)),E.holder.add(Le(fs(o,90,0,0,50,56,[[0,-30,17],[0,20,16],[0,50,9]]),"pine")),l(600,-30,12),E.now.add(Ie(13,7.5,13,g,0,-30),Y(Fh(13.6,30),0,0,-30)),(G=>{for(let H of[-1,1])G.add(Y(da(),7*H,0,-6,H<0?1.57:-1.57)),G.add(Y(ua(),7*H,0,4,H<0?1.57:-1.57)),G.add(Y(ha(),7*H,0,14,H<0?1.57:-1.57))})(E.now);for(let G of[-1,1])for(let H of[-6,4,14])l(600+7*G,H,1.1);E.now.add(Y(an(`\uC6D0\uC131\uC655\uB989
(\uAD18\uB989)`),4,0,30,-.3),Y(on(),-5,0,34,.3),Y(cc(),9,0,54,1.57),ue(30,7,u,0,56,.03)),E.now.add(c(Mn[4],-4,31,2.8,"idle")),E.past.add(Ie(13,7.5,13,_,0,-30),Y(Fh(13.6,30,12894131),0,0,-30)),E.past.add(Y(da(),-7,0,-6,1.57),Y(da(),7,0,-6,-1.57),Y(ua(),-7,0,4,1.57)),E.past.add(Y(ri(),-18,0,36,.4),Y(ge(11875628,5),-3.5,0,30),Y(Rn(16,.6,12104358,8,3),14,0,30)),E.past.add(c(Object.assign({},oi),-9,10,1.2,"work"),c(Object.assign({},oi,{hat:"straw"}),9,8,-1.2,"work"),c(Object.assign({},oi,{top:13351316}),12,28,-2,"work"));let L=[["lion",da(),-12,36],["civil",ua(),0,40],["warrior",ha(),12,36]];for(let[G,H,A,T]of L){let D=$t(nt(2.2,.3,2.2,Kt(9067062,"grain")),Y(H,0,.3,0));Y(D,A,0,T,0),D.userData.keep=!0,E.past.add(D);let U={id:G,obj:D,x:600+A,z:T+3.2,r:2.2,labelAt:{x:600+A,y:4.6,z:T},hideOnOk:G==="warrior"};E.items.push(U),E.spots[G]=U}E.npc=c({top:7043658,bottom:5917242,sash:4864810,hat:"band",beard:2761760,skin:13606776,h:1.76},-3,18,.3,"idle"),E.past.add(E.npc),E.cast.carver=E.npc,E.npcAt=[-1.5,21.5],E.solved.add(Y(ha(),7,0,14,-1.57),Y(ha(),-7,0,14,1.57),Y(ua(),7,0,4,-1.57))}let C=new Ot;C.position.set(226,0,146),i.add(C),C.add(jt(26,12,6,{wall:14275784,roof:4015184,post:13222578,base:12433322,beam:11117462}),Y(jt(7,7,3.4,{wall:15327177,roof:4015184}),-22,0,12,0),ue(30,14,d,-4,17,.035),Y(an("\uAD6D\uB9BD \uACBD\uC8FC \uBC15\uBB3C\uAD00"),-4,0,12.5,0),Y(An(),-16,0,18)),C.add(Y(Et(1.1,1.3,2.4,5205850,0,0,0,16),-22,1.2,12)),C.add(c(Mn[3],6,14,-2.8,"idle"),c(Mn[0],-12,15,2.5,"idle")),s.push({x:226,z:146,r:150,group:C}),l(226,146,10),l(214,146,8),l(238,146,8);let w=new Ot;w.position.set(150,0,106),f.add(w),w.add(nt(5,.2,2,13617595),nt(.15,2.6,.15,3829413,-2.2,0,-.7),nt(.15,2.6,.15,3829413,2.2,0,-.7),nt(5,.15,2.2,3829413,0,2.6,0),Y(cc(),0,0,-5.5,1.57),Y(an(`\uC6D0\uC131\uC655\uB989\uD589
\uBC84\uC2A4 \uC815\uB958\uC7A5`),4.6,0,1.6,-.3));let R={id:"bus",x:150,z:107,r:4.4,off:!0};n.push(R);let O=c(ux,604,21,-1.2,"idle");O.userData.keep=!0,i.add(O);{let E=Object.values(r);He(i,[f,y,C,...E.map(X=>X.holder)]),He(f),He(y),He(C);for(let X of E)He(X.holder,[X.now,X.past,X.solved]),He(X.now),He(X.past),He(X.solved)}let j={minx:-62,maxx:262,minz:-52,maxz:186},M={minx:566,maxx:634,minz:-14,maxz:58};return{root:i,people:t,colliders:e,zones:n,sectors:s,spin:a,sites:r,modern:f,old:y,mode:"walk",speed:9,bounds:M,MAIN:j,KR:M,haram:O,start:{x:600.5,z:27,yaw:Math.PI},townAt:{x:12,z:52,yaw:Math.PI},env:Oh,ENV_NOW:Oh,ENV_PAST:ix,busStop:R,busAt:{x:150,z:109},krAt:{x:600,z:48},statueAt:{x:607,z:14},names:[["\uCCA8\uC131\uB300",88,64,10],["\uB300\uB989\uC6D0",-2,-8,11],["\uB3D9\uAD81\uACFC \uC6D4\uC9C0",180,60,5],["\uAD6D\uB9BD \uACBD\uC8FC \uBC15\uBB3C\uAD00",226,146,11],["\uBC84\uC2A4 \uC815\uB958\uC7A5",150,106,4],["\uC6D0\uC131\uC655\uB989(\uAD18\uB989)",600,-30,9],["\uC6D4\uC131",128,128,6]],mini:{bounds:j,roads:x,spots:[["\uB300\uB989\uC6D0",0,0],["\uACC4\uB9BC\uB85C",52,26],["\uCCA8\uC131\uB300",88,64],["\uC6D4\uC9C0",180,62],["\uBC15\uBB3C\uAD00",226,148],["\uBC84\uC2A4",150,106]],water:[[180,60,22,12]],hills:[[-2,-8,13],[2,8,13],[-36,26,9],[30,-26,10],[-30,-24,8],[36,22,7],[128,128,30]]}}}function fc(){return Vs({top:15315514,bottom:3756154,hat:"cap",hatColor:3108789,skin:15778972,h:1.64,shoe:16053492,pack:13189935})}var Yh={id:"mk",title:"\uAD6D\uACBD\uC744 \uCD08\uC6D4\uD55C \uC2B9\uB824\uB4E4\uC758 \uBC1C\uC790\uCDE8",kind:"\uC8FC\uC81C \uD0D0\uAD6C",page:"\uAD50\uACFC\uC11C 46~47\uCABD",blurb:"\uC5EC\uD589\uB85C \uC9C0\uB3C4 \uC704\uB97C \uBE44\uD589\uAE30\uB85C \uB0A0\uC544, \uAD6D\uACBD\uC744 \uB118\uC5B4 \uB2E4\uB2CC \uC2B9\uB824 \uB137\uC744 \uB9CC\uB09C\uB2E4.",goal:"\uC2B9\uB824 \uCE74\uB4DC 4\uC7A5\uC744 \uBAA8\uC544 \uC5EC\uD589\uB85C \uC9C0\uB3C4 \uC644\uC131\uD558\uAE30",intro:[{who:"\uAE30\uC7A5",text:"\uC2B9\uAC1D \uC5EC\uB7EC\uBD84, \uC5ED\uC0AC \uAE30\uD589 \uD56D\uACF5\uD3B8\uC5D0 \uD0C0\uC2E0 \uAC83\uC744 \uD658\uC601\uD569\uB2C8\uB2E4."},{who:"\uAE30\uC7A5",text:"\uBD88\uAD50\uB97C \uD568\uAED8 \uBBFF\uC740 \uB3D9\uC544\uC2DC\uC544\uC5D0\uC11C \uC2B9\uB824\uB294 \uAD6D\uACBD\uC744 \uB118\uB098\uB4E0 \uC5EC\uD589\uC790\uC774\uC790 \uCD5C\uACE0\uC758 \uC9C0\uC2DD\uC778\uC774\uC5C8\uC2B5\uB2C8\uB2E4."},{who:"\uAE30\uC7A5",text:"\uC624\uB298\uC740 \uADF8 \uC2B9\uB824\uB4E4\uC758 \uBC1C\uC790\uCDE8\uB97C \uB530\uB77C \uB0A9\uB2C8\uB2E4. \uCCAB \uBAA9\uC801\uC9C0\uB294 \uBE44\uB2E8\uAE38\uC758 \uAE38\uBAA9, \uCFE0\uCC98\uC785\uB2C8\uB2E4. \uBE5B\uAE30\uB465\uC744 \uD5A5\uD574 \uC870\uC885\uD574 \uC8FC\uC138\uC694!"}],sites:[{id:"kz",name:"\uCFE0\uCC98 \uD0A4\uC9C8 \uC11D\uAD74",city:"\uCFE0\uCC98",go:"\uBE44\uD589\uAE30\uB97C \uBAB0\uC544 \uBE5B\uAE30\uB465\uC774 \uC120 \uCFE0\uCC98\uB85C \uB0A0\uC544\uAC00\uC138\uC694",walk:"\uD0A4\uC9C8 \uC11D\uAD74 \uC55E \uCFE0\uB9C8\uB77C\uC9C0\uBC14 \uB3D9\uC0C1\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",era:"\uD6C4\uC9C4\uC758 \uC218\uB3C4 \uC7A5\uC548",eraSub:"\uCFE0\uB9C8\uB77C\uC9C0\uBC14\uAC00 \uBD88\uACBD\uC744 \uBC88\uC5ED\uD558\uB358 \uB54C",npc:"\uCFE0\uB9C8\uB77C\uC9C0\uBC14",after:[],greet:["\uC5B4\uC11C \uC624\uC2DC\uC624. \uB098\uB294 \uCFE0\uB9C8\uB77C\uC9C0\uBC14. \uBE44\uB2E8\uAE38\uC758 \uAE38\uBAA9\uC5D0 \uC788\uB294 \uCFE0\uCC98 \uC655\uAD6D\uC5D0\uC11C \uD0DC\uC5B4\uB0AC\uC18C.","\uC804\uC9C4\uC758 \uC5EC\uAD11\uC774 \uCFE0\uCC98\uB97C \uCE68\uACF5\uD558\uC600\uC744 \uB54C \uB098\uB294 \uD3EC\uB85C\uAC00 \uB418\uC5C8\uC18C. \uC624\uB79C \uC5B5\uB958 \uC0DD\uD65C \uB05D\uC5D0 \uD6C4\uC9C4 \uD669\uC81C\uC758 \uCD08\uCCAD\uC744 \uBC1B\uC544 \uC774\uACF3 \uC7A5\uC548\uC5D0 \uC654\uB2E4\uC624.","\uC9C0\uAE08\uC740 \uC0B0\uC2A4\uD06C\uB9AC\uD2B8\uC5B4\uB85C \uB41C \uBD88\uACBD\uC744 \uD55C\uBB38\uC73C\uB85C \uC62E\uAE30\uACE0 \uC788\uC18C. \uAD34\uB85C\uC6C0\uC774 \uB2E4\uD558\uACE0 \uC990\uAC70\uC6C0\uC774 \uB05D\uC5C6\uB294 \uC138\uC0C1. \u2018\uB2E4\uD560 \uADF9\u2019\uC5D0 \u2018\uC990\uAC70\uC6B8 \uB77D\u2019\uC744 \uBD99\uC5EC \uC62E\uAE30\uB824 \uD558\uC624. \uC5B4\uB5A4 \uB9D0\uC774 \uB418\uACA0\uC18C?"],quest:{type:"pick",ask:"\u2018\uB2E4\uD560 \uADF9\u2019 + \u2018\uC990\uAC70\uC6B8 \uB77D\u2019. \uC990\uAC70\uC6C0\uC774 \uB05D\uC5C6\uB294 \uC138\uC0C1\uC744 \uB73B\uD558\uB294 \uB9D0\uC740?",opts:[{id:"hell",label:"\uC9C0\uC625",no:"\uB545 \uC9C0, \uAC10\uC625 \uC625. \uADF8\uAC83\uC740 \uAD34\uB85C\uC6C0\uC758 \uC138\uACC4\uB97C \uC62E\uAE34 \uB9D0\uC774\uC624. \uADF8 \uB9D0\uB3C4 \uB0B4\uAC00 \uC62E\uAE30\uAE34 \uD558\uC600\uC18C\uB9CC, \uC9C0\uAE08 \uCC3E\uB294 \uAC83\uC740 \uC990\uAC70\uC6B4 \uC138\uC0C1\uC774\uC624."},{id:"india",label:"\uCC9C\uCD95",no:"\uCC9C\uCD95\uC740 \uBD80\uCC98\uAC00 \uD0DC\uC5B4\uB09C \uB545, \uC778\uB3C4\uB97C \uBD80\uB974\uB294 \uC774\uB984\uC774\uC624. \uB0B4\uAC00 \uCC3E\uB294 \uAC83\uC740 \uC990\uAC70\uC6C0\uC774 \uB2E4\uD568 \uC5C6\uB294 \uC138\uC0C1\uC744 \uB73B\uD558\uB294 \uB9D0\uC774\uC624."},{id:"paradise",label:"\uADF9\uB77D",ok:!0}]},yes:["\uADF9\uB77D! \uB2E4\uD560 \uADF9, \uC990\uAC70\uC6B8 \uB77D. \uCC38\uC73C\uB85C \uC54C\uB9DE\uC18C.","\uB098\uB294 \uC5EC\uB7EC \uB098\uB77C \uB9D0\uC5D0 \uB2A5\uD1B5\uD558\uC5EC, \uC0B0\uC2A4\uD06C\uB9AC\uD2B8\uC5B4\uB85C \uB41C \uBD88\uACBD \uC218\uBC31 \uAD8C\uC744 \uC774\uB807\uAC8C \uD55C\uBB38\uC73C\uB85C \uBC88\uC5ED\uD558\uC600\uC18C.","\u2018\uADF9\uB77D\u2019, \u2018\uC9C0\uC625\u2019 \uAC19\uC740 \uB9D0\uC774 \uBC14\uB85C \uB0B4 \uBC88\uC5ED\uC5D0\uC11C \uB098\uC654\uB2E4\uC624. \uADF8\uB300\uB4E4\uC774 \uC9C0\uAE08\uB3C4 \uADF8 \uB9D0\uC744 \uC4F4\uB2E4\uB2C8, \uC62E\uAE34 \uBCF4\uB78C\uC774 \uC788\uAD6C\uB824."],card:{icon:"kumara",t:"\uCFE0\uB9C8\uB77C\uC9C0\uBC14",s:"\uCFE0\uCC98 \uC655\uAD6D \uCD9C\uC2E0. \uD6C4\uC9C4 \uD669\uC81C\uC758 \uCD08\uCCAD\uC73C\uB85C \uC7A5\uC548\uC5D0 \uAC00\uC11C \uC0B0\uC2A4\uD06C\uB9AC\uD2B8\uC5B4 \uBD88\uACBD \uC218\uBC31 \uAD8C\uC744 \uD55C\uBB38\uC73C\uB85C \uBC88\uC5ED\uD558\uC600\uB2E4. \u2018\uADF9\uB77D\u2019, \u2018\uC9C0\uC625\u2019 \uAC19\uC740 \uC6A9\uC5B4\uAC00 \uADF8\uC758 \uBC88\uC5ED\uC5D0\uC11C \uB098\uC654\uB2E4.",kw:"\uBD88\uACBD\uC744 \uD55C\uBB38\uC73C\uB85C \uBC88\uC5ED"},back:"\uCFE0\uB9C8\uB77C\uC9C0\uBC14\uAC00 \uD0DC\uC5B4\uB09C \uCFE0\uCC98\uC640 \uBD88\uACBD\uC744 \uBC88\uC5ED\uD55C \uC7A5\uC548\uC774 \uC9C0\uB3C4\uC5D0\uC11C \uC774\uC5B4\uC84C\uC2B5\uB2C8\uB2E4. \uB2E4\uC74C \uBAA9\uC801\uC9C0\uB294 \uBC14\uB85C \uADF8 \uC7A5\uC548, \uC624\uB298\uB0A0\uC758 \uC2DC\uC548\uC785\uB2C8\uB2E4."},{id:"xa",name:"\uC2DC\uC548 \uB300\uC548\uD0D1",city:"\uC7A5\uC548(\uC2DC\uC548)",go:"\uBE5B\uAE30\uB465\uC774 \uC120 \uC7A5\uC548(\uC624\uB298\uB0A0\uC758 \uC2DC\uC548)\uC73C\uB85C \uB0A0\uC544\uAC00\uC138\uC694",walk:"\uB300\uC548\uD0D1 \uC55E \uD604\uC7A5 \uBC95\uC0AC \uB3D9\uC0C1\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",era:"\uB2F9\uC758 \uC218\uB3C4 \uC7A5\uC548",eraSub:"\uD604\uC7A5\uC774 \uC778\uB3C4\uC5D0\uC11C \uB3CC\uC544\uC628 \uB4A4",npc:"\uD604\uC7A5",after:["kz"],greet:["\uB098\uB294 \uB2F9\uC758 \uC2B9\uB824 \uD604\uC7A5\uC774\uC624. \uC778\uB3C4 \uCD5C\uACE0\uC758 \uBD88\uAD50 \uAD50\uC721 \uAE30\uAD00\uC778 \uB0A0\uB780\uB2E4 \uC0AC\uC6D0\uC5D0\uC11C \uACF5\uBD80\uD558\uACE0 \uB3CC\uC544\uC654\uC18C.","\uBCF4\uACE0 \uB4E4\uC740 \uAC83\uC740 \u300E\uB300\uB2F9\uC11C\uC5ED\uAE30\u300F\uB77C\uB294 \uCC45\uC73C\uB85C \uB0A8\uAE38 \uAC83\uC774\uC624. \uADF8\uB9AC\uACE0 \uC778\uB3C4\uC5D0\uC11C \uAC00\uC838\uC628 \uAC83\uC744 \uBCF4\uAD00\uD560 \uD0D1\uC774 \uC774 \uBE48 \uD130\uC5D0 \uC138\uC6CC\uC9C8 \uAC83\uC774\uC624.","\uC800\uAE30 \uB0B4\uB824\uB193\uC740 \uC9D0 \uC14B \uAC00\uC6B4\uB370 \uD0D1\uC5D0 \uBAA8\uC2E4 \uAC83\uC744 \uCC3E\uC544 \uC8FC\uC2DC\uC624. \uBD80\uCC98\uC758 \uAC00\uB974\uCE68\uC744 \uC801\uC740 \uCC45\uACFC, \uBD80\uCC98\uC758 \uBAA8\uC2B5\uC744 \uC0C8\uAE34 \uC0C1\uC774\uC624."],quest:{type:"fetch",hint:"\uD0D1\uC5D0 \uBCF4\uAD00\uD560 \u201C\uBD80\uCC98\uC758 \uAC00\uB974\uCE68\uC744 \uC801\uC740 \uCC45\uACFC \uBD80\uCC98\uC758 \uC0C1\u201D \uC55E\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",opts:[{id:"silk",label:"\uBE44\uB2E8 \uAFB8\uB7EC\uBBF8",no:"\uADF8\uAC83\uC740 \uBE44\uB2E8\uC774\uC624. \uAE38\uC5D0\uC11C \uB9CC\uB09C \uC0C1\uC778\uB4E4\uC774 \uC2E3\uACE0 \uB2E4\uB2C8\uB358 \uAC83\uC774\uC9C0. \uB0B4\uAC00 \uCC3E\uB294 \uAC83\uC740 \uBD80\uCC98\uC758 \uAC00\uB974\uCE68\uC744 \uC801\uC740 \uCC45\uC774\uC624."},{id:"sutra",label:"\uBD88\uACBD\uACFC \uBD88\uC0C1",ok:!0},{id:"sack",label:"\uACE1\uC2DD \uC790\uB8E8",no:"\uADF8\uAC83\uC740 \uBA3C \uAE38\uC5D0 \uBA39\uC744 \uACE1\uC2DD\uC774\uC624. \uD0D1\uC5D0 \uBAA8\uC2E4 \uAC83\uC740 \uBD80\uCC98\uC758 \uAC00\uB974\uCE68\uC744 \uC801\uC740 \uCC45\uACFC \uBD80\uCC98\uC758 \uC0C1\uC774\uB77C\uC624."}]},yes:["\uACE0\uB9D9\uC18C. \uBC14\uB85C \uB0B4\uAC00 \uC778\uB3C4\uC5D0\uC11C \uAC00\uC838\uC628 \uBD88\uACBD\uACFC \uBD88\uC0C1\uC774\uC624.","\uBCF4\uC2DC\uC624, \uC774\uAC83\uC744 \uBCF4\uAD00\uD558\uAE30 \uC704\uD574 \uD0D1\uC774 \uC138\uC6CC\uC84C\uC18C. \uC774 \uD0D1\uC774 \uB300\uC548\uD0D1\uC774\uC624.","\uC774\uC81C \uB098\uB294 \uAC00\uC838\uC628 \uBC29\uB300\uD55C \uBD88\uACBD\uC744 \uBC88\uC5ED\uD558\uB294 \uB370 \uD798\uC4F8 \uAC83\uC774\uC624."],card:{icon:"xuan",t:"\uD604\uC7A5",s:"\uB2F9\uC758 \uACE0\uC2B9. \uC778\uB3C4 \uB0A0\uB780\uB2E4 \uC0AC\uC6D0\uC5D0\uC11C \uACF5\uBD80\uD558\uACE0 \u300E\uB300\uB2F9\uC11C\uC5ED\uAE30\u300F\uB97C \uB0A8\uACBC\uB2E4. \uC778\uB3C4\uC5D0\uC11C \uAC00\uC838\uC628 \uBD88\uACBD\uC744 \uBC88\uC5ED\uD558\uC600\uACE0, \uB300\uC548\uD0D1\uC740 \uADF8\uAC00 \uAC00\uC838\uC628 \uBD88\uACBD\uACFC \uBD88\uC0C1\uC744 \uBCF4\uAD00\uD558\uAE30 \uC704\uD574 \uAC74\uB9BD\uB418\uC5C8\uB2E4.",kw:"\u300E\uB300\uB2F9\uC11C\uC5ED\uAE30\u300F\uC640 \uB300\uC548\uD0D1"},back:"\uD604\uC7A5\uC758 \uC5EC\uD589\uB85C\uAC00 \uC9C0\uB3C4\uC5D0 \uADF8\uB824\uC84C\uC2B5\uB2C8\uB2E4. \uB2E4\uC74C\uC740 \uC0AC\uB9C9\uC758 \uC624\uC544\uC2DC\uC2A4 \uB454\uD669\uC785\uB2C8\uB2E4. \uADF8\uACF3 \uC11D\uAD74\uC5D0\uC11C \uC2E0\uB77C \uC2B9\uB824\uC758 \uCC45\uC774 \uBC1C\uACAC\uB418\uC5C8\uC2B5\uB2C8\uB2E4."},{id:"dh",name:"\uB454\uD669 \uB9C9\uACE0\uAD74",city:"\uB454\uD669",go:"\uBE5B\uAE30\uB465\uC774 \uC120 \uB454\uD669\uC73C\uB85C \uB0A0\uC544\uAC00\uC138\uC694",walk:"\uB9C9\uACE0\uAD74 \uC55E\uC5D0 \uB193\uC778 \uB450\uB8E8\uB9C8\uB9AC\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",era:"8\uC138\uAE30",eraSub:"\uB450\uB8E8\uB9C8\uB9AC \uC18D, \uD61C\uCD08\uC758 \uC5EC\uD589\uAE38",npc:"\uD61C\uCD08",after:["xa"],greet:["\uC624, \uB0B4 \uAE00\uC744 \uD3BC\uCE5C \uC774\uAC00 \uADF8\uB300\uC694? \uB098\uB294 \uC2E0\uB77C\uC758 \uC2B9\uB824 \uD61C\uCD08\uB77C \uD558\uC624.","\uB2F9\uC5D0 \uAC74\uB108\uAC00 \uBD88\uAD50\uB97C \uACF5\uBD80\uD558\uB2E4\uAC00 \uC778\uB3C4\uB85C \uC21C\uB840\uB97C \uB5A0\uB0AC\uC18C. \uADF8 \uAE38\uC5D0\uC11C \uBCF8 \uC778\uB3C4\uC640 \uC911\uC559\uC544\uC2DC\uC544\uC758 \uC815\uCE58, \uC0AC\uD68C, \uBB38\uD654\uB97C \uC801\uC740 \uAC83\uC774 \uC774 \u300E\uC655\uC624\uCC9C\uCD95\uAD6D\uC804\u300F\uC774\uC624.","\uB0B4\uAC00 \uB2E4\uB2CC \uAE38\uC744 \uB9DE\uD600 \uBCF4\uACA0\uC18C? \uAC08 \uB54C\uB294 \uBC30\uB97C \uD0D4\uACE0, \uB3CC\uC544\uC62C \uB54C\uB294 \uC911\uC559\uC544\uC2DC\uC544\uB97C \uB3CC\uC544 \uB192\uB514\uB192\uC740 \uD30C\uBBF8\uB974\uACE0\uC6D0\uC744 \uB118\uC5C8\uC18C."],quest:{type:"pick",ask:"\uD61C\uCD08\uAC00 \uB2E4\uB2CC \uAE38\uC740?",opts:[{id:"a",label:"\uBC14\uB2F7\uAE38\uB85C \uC778\uB3C4\uC5D0 \uAC00\uC11C, \uD30C\uBBF8\uB974\uACE0\uC6D0\uC744 \uB118\uC5B4 \uC7A5\uC548\uC73C\uB85C",ok:!0},{id:"b",label:"\uD30C\uBBF8\uB974\uACE0\uC6D0\uC744 \uB118\uC5B4 \uC778\uB3C4\uC5D0 \uAC00\uC11C, \uBC14\uB2F7\uAE38\uB85C \uC7A5\uC548\uC73C\uB85C",no:"\uAC70\uAFB8\uB85C \uB418\uC5C8\uC18C. \uAC08 \uB54C \uBC30\uB97C \uD0D4\uACE0, \uB3CC\uC544\uC62C \uB54C \uD30C\uBBF8\uB974\uACE0\uC6D0\uC744 \uB118\uC5C8\uB2E4\uC624."},{id:"c",label:"\uBC14\uB2F7\uAE38\uB85C \uC778\uB3C4\uC5D0 \uAC00\uC11C, \uB2E4\uC2DC \uBC14\uB2F7\uAE38\uB85C \uC7A5\uC548\uC73C\uB85C",no:"\uB3CC\uC544\uC62C \uB54C\uB294 \uBC30\uB97C \uD0C0\uC9C0 \uC54A\uC558\uC18C. \uC911\uC559\uC544\uC2DC\uC544\uB97C \uB3CC\uC544 \uD30C\uBBF8\uB974\uACE0\uC6D0\uC744 \uB118\uC5C8\uB2E4\uC624."}]},yes:["\uADF8\uB807\uC18C! \uBC14\uB2F7\uAE38\uB85C \uC778\uB3C4\uC5D0 \uAC14\uACE0, \uC911\uC559\uC544\uC2DC\uC544 \uC77C\uB300\uAE4C\uC9C0 \uB3CC\uC544\uBCF8 \uB4A4 \uD30C\uBBF8\uB974\uACE0\uC6D0\uC744 \uB118\uC5B4 \uC7A5\uC548\uC73C\uB85C \uB3CC\uC544\uC654\uC18C.","\uB0B4\uAC00 \uB0A8\uAE34 \uC774 \u300E\uC655\uC624\uCC9C\uCD95\uAD6D\uC804\u300F\uC5D0\uB294 \uC778\uB3C4\uC640 \uC911\uC559\uC544\uC2DC\uC544\uC5D0 \uB300\uD55C \uADC0\uC911\uD55C \uC815\uBCF4\uAC00 \uB2F4\uACA8 \uC788\uB2E4\uC624.","\uC2E0\uB77C \uC0AC\uB78C\uC774 \uC774\uD1A0\uB85D \uBA3C \uAE38\uC744 \uB2E4\uB154\uB2E4\uB294 \uAC83, \uADF8\uB300\uAC00 \uAF2D \uC804\uD574 \uC8FC\uC2DC\uC624."],card:{icon:"hyecho",t:"\uD61C\uCD08",s:"\uC2E0\uB77C\uC758 \uC2B9\uB824. \uBC14\uB2F7\uAE38\uB85C \uC778\uB3C4\uC5D0 \uAC14\uACE0, \uC911\uC559\uC544\uC2DC\uC544\uB97C \uB3CC\uC544 \uD30C\uBBF8\uB974\uACE0\uC6D0\uC744 \uB118\uC5B4 \uC7A5\uC548\uC73C\uB85C \uB3CC\uC544\uC654\uB2E4. \u300E\uC655\uC624\uCC9C\uCD95\uAD6D\uC804\u300F\uC740 8\uC138\uAE30 \uC778\uB3C4\uC640 \uC911\uC559\uC544\uC2DC\uC544\uC758 \uC815\uCE58, \uC0AC\uD68C, \uBB38\uD654\uC5D0 \uB300\uD55C \uADC0\uC911\uD55C \uC815\uBCF4\uB97C \uB2F4\uACE0 \uC788\uC73C\uBA70, \uB454\uD669 \uB9C9\uACE0\uAD74\uC5D0\uC11C \uBC1C\uACAC\uB418\uC5C8\uB2E4.",kw:"\u300E\uC655\uC624\uCC9C\uCD95\uAD6D\uC804\u300F"},back:"\uD61C\uCD08\uC758 \uC5EC\uD589\uB85C\uAC00 \uC9C0\uB3C4\uC5D0 \uADF8\uB824\uC84C\uC2B5\uB2C8\uB2E4. \uB9C8\uC9C0\uB9C9 \uBAA9\uC801\uC9C0\uB294 \uC0B0\uB465\uBC18\uB3C4\uC758 \uC801\uC0B0\uBC95\uD654\uC6D0\uC785\uB2C8\uB2E4. \uBC14\uB2E4 \uCABD\uC73C\uB85C \uAE30\uC218\uB97C \uB3CC\uB824 \uC8FC\uC138\uC694."},{id:"js",name:"\uC0B0\uB465 \uC801\uC0B0\uBC95\uD654\uC6D0",city:"\uC801\uC0B0",go:"\uBE5B\uAE30\uB465\uC774 \uC120 \uC0B0\uB465\uBC18\uB3C4\uC758 \uC801\uC0B0\uC73C\uB85C \uB0A0\uC544\uAC00\uC138\uC694",walk:"\uC801\uC0B0\uBC95\uD654\uC6D0 \uB9C8\uB2F9\uC758 \uBE5B\uAE30\uB465\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",era:"\uB2F9\uC758 \uC0B0\uB465\uBC18\uB3C4",eraSub:"\uC5D4\uB2CC\uC774 \uC801\uC0B0\uBC95\uD654\uC6D0\uC5D0 \uBA38\uBB3C\uB358 \uB54C",npc:"\uC5D4\uB2CC",after:["dh"],greet:["\uB098\uB294 \uC77C\uBCF8\uC758 \uC2B9\uB824 \uC5D4\uB2CC\uC774\uC624. \uACAC\uB2F9\uC0AC\uB97C \uB530\uB77C \uB2F9\uC5D0 \uAC74\uB108\uC640 \uC5F4 \uD574 \uAC00\uAE4C\uC774 \uC218\uD589\uD558\uC600\uACE0, \uC624\uB300\uC0B0\uB3C4 \uC21C\uB840\uD558\uC600\uC18C.","\uC774 \uC808\uC740 \uC2E0\uB77C \uC0AC\uB78C \uC7A5\uBCF4\uACE0\uAC00 \uC138\uC6B4 \uC801\uC0B0\uBC95\uD654\uC6D0\uC774\uC624. \uB098\uB294 \uC774\uACF3\uC5D0 \uBA38\uBB3C\uB800\uC18C.","\uC774\uC81C \uC77C\uBCF8\uC73C\uB85C \uB3CC\uC544\uAC00\uC57C \uD558\uC624. \uD3EC\uAD6C\uC5D0 \uBC30\uAC00 \uC138 \uCC99 \uC788\uAD6C\uB824. \uC774 \uC808\uC744 \uC138\uC6B4 \uC774\uAC00 \uC5B4\uB290 \uB098\uB77C \uC0AC\uB78C\uC774\uC5C8\uB294\uC9C0 \uB5A0\uC62C\uB824, \uB0B4\uAC00 \uD0C8 \uBC30\uB97C \uACE8\uB77C \uC8FC\uC2DC\uC624."],quest:{type:"fetch",hint:"\uC5D4\uB2CC\uC774 \uD0C0\uACE0 \uB3CC\uC544\uAC08 \uBC30 \uC55E\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",opts:[{id:"tang",label:"\uB2F9 \uAD00\uCCAD\uC758 \uBC30",no:"\uADF8 \uBC30\uB294 \uB2F9\uC758 \uAD00\uCCAD \uBC30\uB77C \uB098\uB97C \uC77C\uBCF8\uAE4C\uC9C0 \uD0DC\uC6CC \uC8FC\uC9C0 \uC54A\uB294\uB2E4\uC624. \uC774 \uC808\uC744 \uC138\uC6B4 \uC774\uAC00 \uB204\uAD6C\uC600\uB294\uC9C0 \uB5A0\uC62C\uB824 \uBCF4\uC2DC\uC624."},{id:"small",label:"\uACE0\uAE30\uC7A1\uC774 \uCABD\uBC30",no:"\uADF8 \uC791\uC740 \uBC30\uB85C\uB294 \uD070 \uBC14\uB2E4\uB97C \uAC74\uB110 \uC218 \uC5C6\uC18C. \uBC14\uB2E4\uB97C \uC624\uAC00\uBA70 \uB098\uB97C \uB3C4\uC640\uC900 \uC0AC\uB78C\uB4E4\uC758 \uBC30\uB97C \uCC3E\uC544 \uC8FC\uC2DC\uC624."},{id:"silla",label:"\uC2E0\uB77C\uC778\uC758 \uBC30",ok:!0}]},yes:["\uADF8\uB807\uC18C, \uC2E0\uB77C\uC778\uC758 \uBC30\uC694! \uB098\uB294 \uADC0\uAD6D\uD560 \uB54C\uC5D0\uB3C4 \uC2E0\uB77C\uC778\uC758 \uBC30\uB97C \uC774\uC6A9\uD558\uC600\uC18C.","\uC774 \uAD6C\uBC95 \uC5EC\uD589\uC740 \u300E\uC785\uB2F9\uAD6C\uBC95\uC21C\uB840\uD589\uAE30\u300F\uC5D0 \uC801\uC5B4 \uB450\uC5C8\uC18C. \uB098\uB97C \uB3C4\uC640\uC900 \uC7A5\uBCF4\uACE0 \uB4F1 \uC2E0\uB77C \uC0AC\uB78C\uB4E4 \uC774\uC57C\uAE30\uB3C4 \uB2F4\uC558\uB2E4\uC624.","\uC77C\uBCF8\uC5D0 \uB3CC\uC544\uAC00\uBA74 \uC774 \uC801\uC0B0\uBC95\uD654\uC6D0\uC758 \uC774\uB984\uC744 \uB534 \uC808\uC744 \uC138\uC6B0\uACE0 \uC2F6\uC18C. \uB0B4\uAC00 \uBABB \uC774\uB8E8\uBA74 \uC720\uC5B8\uC73C\uB85C\uB77C\uB3C4 \uB0A8\uAE38 \uAC83\uC774\uC624. \uC7A5\uBCF4\uACE0\uC640 \uB9FA\uC740 \uC778\uC5F0\uC744 \uC78A\uC9C0 \uC54A\uC73C\uB824\uB294 \uAC83\uC774\uC624."],card:{icon:"ennin",t:"\uC5D4\uB2CC",s:"\uC77C\uBCF8\uC758 \uC2B9\uB824. \uACAC\uB2F9\uC0AC\uB97C \uB530\uB77C \uB2F9\uC5D0 \uAC00\uC11C \uC57D 10\uB144\uAC04 \uC218\uD589\uD558\uACE0 \uC911\uAD6D\uC758 \uC624\uB300\uC0B0\uC744 \uC21C\uB840\uD558\uC600\uB2E4. \uC7A5\uBCF4\uACE0\uAC00 \uC138\uC6B4 \uC801\uC0B0\uBC95\uD654\uC6D0\uC5D0 \uBA38\uBB3C\uB800\uACE0 \uC2E0\uB77C\uC778\uC758 \uBC30\uB85C \uADC0\uAD6D\uD558\uC600\uB2E4. \u300E\uC785\uB2F9\uAD6C\uBC95\uC21C\uB840\uD589\uAE30\u300F\uC5D0 \uC7A5\uBCF4\uACE0 \uB4F1 \uC2E0\uB77C\uC778\uC5D0 \uB300\uD55C \uB0B4\uC6A9\uC774 \uB2F4\uACA8 \uC788\uB2E4. \uADF8\uC758 \uC720\uC5B8\uC5D0 \uB530\uB77C \uC644\uC131\uB41C \uAD50\uD1A0\uC758 \uC801\uC0B0\uC120\uC6D0\uC740 \uC801\uC0B0\uBC95\uD654\uC6D0\uC5D0\uC11C \uC774\uB984\uC774 \uC720\uB798\uD558\uC600\uB2E4.",kw:"\u300E\uC785\uB2F9\uAD6C\uBC95\uC21C\uB840\uD589\uAE30\u300F\uC640 \uC7A5\uBCF4\uACE0"},back:"\uC5D4\uB2CC\uC758 \uC5EC\uD589\uB85C\uAE4C\uC9C0, \uC2B9\uB824\uB4E4\uC758 \uAE38\uC774 \uBAA8\uB450 \uC9C0\uB3C4\uC5D0 \uADF8\uB824\uC84C\uC2B5\uB2C8\uB2E4."}],final:{go:"\uB124 \uC2B9\uB824\uC758 \uAE38\uC774 \uC9C0\uB3C4\uC5D0 \uBAA8\uB450 \uADF8\uB824\uC84C\uC5B4\uC694",title:"\uC5EC\uD589\uB85C \uC9C0\uB3C4 \uC644\uC131",lead:"\uAD6D\uACBD\uC744 \uCD08\uC6D4\uD55C \uC2B9\uB824\uB4E4\uC758 \uBC1C\uC790\uCDE8",stem:"\uC2B9\uB824\uB4E4\uC740",ask:"\uB124 \uC2B9\uB824\uAC00 \uD55C \uC77C\uC744 \uB5A0\uC62C\uB824, \uD55C \uBB38\uC7A5\uC73C\uB85C \uC815\uB9AC\uD574 \uBCF4\uC138\uC694.",placeholder:"\uC608) \uAD6D\uACBD\uC744 \uB118\uC5B4 \u2026 \uD558\uC5EC \uB3D9\uC544\uC2DC\uC544\uC758 \uBD88\uAD50\uBB38\uD654\uB97C \u2026",kws:["\uAD6D\uACBD|\uAD6D\uACBD","\uAD50\uB958|\uAD50\uB958","\uBD88\uAD50|\uBD88\uAD50","\uC5EC\uD589|\uC5EC\uD589","\uBC88\uC5ED|\uBC88\uC5ED","\uC21C\uB840|\uC21C\uB840","\uAD6C\uBC95|\uAD6C\uBC95","\uBD88\uACBD|\uBD88\uACBD","\uADF9\uB77D|\uADF9\uB77D","\uB300\uB2F9\uC11C\uC5ED\uAE30|\uB300\uB2F9\uC11C\uC5ED\uAE30","\uB300\uC548\uD0D1|\uB300\uC548\uD0D1","\uC655\uC624\uCC9C\uCD95\uAD6D\uC804|\uC655\uC624\uCC9C\uCD95\uAD6D\uC804","\uC785\uB2F9\uAD6C\uBC95\uC21C\uB840\uD589\uAE30|\uC785\uB2F9\uAD6C\uBC95\uC21C\uB840\uD589\uAE30","\uC7A5\uBCF4\uACE0|\uC7A5\uBCF4\uACE0","\uC2E0\uB77C|\uC2E0\uB77C","\uC778\uB3C4|\uC778\uB3C4"],need:2,note:"\uC2B9\uB824\uB4E4\uC774 \uBD88\uAD50 \uACF5\uBD80\uC640 \uC218\uD589\uC744 \uC704\uD574 \uAD6C\uBC95 \uC5EC\uD589\uC744 \uB5A0\uB098 \uAD50\uB958\uD558\uBA74\uC11C \uB3D9\uC544\uC2DC\uC544\uC758 \uBD88\uAD50\uBB38\uD654\uB294 \uB354\uC6B1 \uBC1C\uC804\uD560 \uC218 \uC788\uC5C8\uB2E4.",say:[{who:"\uAE30\uC7A5",text:"\uAD6D\uACBD\uC744 \uB118\uC740 \uC2B9\uB824\uB4E4\uC758 \uAE38, \uC798 \uB530\uB77C\uC624\uC168\uC2B5\uB2C8\uB2E4. \uC774\uC81C \uCC29\uB959\uD558\uACA0\uC2B5\uB2C8\uB2E4. \uD568\uAED8\uD574 \uC8FC\uC154\uC11C \uACE0\uB9D9\uC2B5\uB2C8\uB2E4."}]}},cn=(i,t)=>[(i-98)*3,-(t-28)*3.4],Hh=[[40,64],[150,64],[150,60],[141,53],[140,48],[135,43.5],[132,43],[130,42.5],[129.6,41],[127.5,39.8],[129.3,37],[129.4,35.3],[128,34.8],[126.3,34.5],[126.5,36.5],[126.7,37.7],[125,38],[125.2,39.5],[124.3,39.9],[121.6,38.9],[122,40.5],[121,40.8],[119,39.2],[117.7,38.8],[118.9,37.5],[120.8,37.8],[122.5,37.2],[120.5,36],[119.3,35],[120.8,32.6],[121.9,31.2],[121.8,29.5],[121,28],[119.6,25.5],[118,24.4],[116.5,23],[114.2,22.3],[113,22],[110.5,21.3],[110,20.3],[109.5,21.6],[108,21.6],[106.7,20.7],[105.8,19],[107.5,16.5],[109.2,13.5],[109,11.5],[107,10.4],[105,8.7],[104.8,10.2],[103,11],[102.3,12.3],[100.9,13.4],[100,12.5],[99.2,10],[100.3,8],[101.3,6.8],[103.4,4.5],[104.2,1.4],[103.4,1.4],[101.3,2.8],[100.4,5.5],[98.3,8],[98.6,11],[97.7,15],[97,16.8],[95.4,15.8],[94.3,16],[94.3,18.5],[92.3,21],[91.8,22.5],[90.5,22],[88.8,21.6],[87,21.5],[86.5,20],[85,19.5],[82.3,16.7],[80.2,15.5],[80.3,13],[79.8,10.3],[79,9.3],[77.5,8.1],[76.3,9.9],[74.8,13],[73.5,16],[72.8,19],[72.7,21.5],[70.5,20.8],[69,22.2],[70.3,23],[67.5,24],[66.7,25.3],[64,25.3],[61.5,25.1],[58,25.6],[56.5,27],[52,27.4],[48,30],[40,30]],Vh=[[[130.2,33.3],[131,34],[132.5,34.3],[135,34.6],[136.8,34.6],[138.8,35],[140.8,35.6],[141.5,38.3],[141.4,41.3],[140,40.6],[139.6,38.3],[137.2,37],[136,35.8],[133,35.5],[131.2,34.5],[130.9,32.8],[131.5,31.4],[130.3,31.3]],[[140.3,41.6],[141.8,42.5],[144.3,43.2],[145,44.2],[142,45.4],[141.4,43.3]],[[120.2,22.8],[121.5,25.2],[121.9,24.6],[120.9,22]],[[108.7,19.2],[110.6,20],[110.9,19],[109.5,18.2]],[[79.9,9.6],[81.8,7.6],[81,6.1],[80,6.3]],[[95.3,5.6],[98.5,3.6],[103.5,-1],[106,-3.5],[105.5,-5.8],[102,-4.5],[98.7,.5]],[[109,1.5],[111.5,2],[113.5,4],[116.8,7],[119,5.2],[117.8,1],[116.5,-3.6],[114.5,-4],[110.2,-2.8],[109,-.2]],[[105.5,-6.5],[108.5,-6.5],[112,-6.8],[114.5,-7.6],[114.3,-8.6],[108,-7.8],[105.5,-7]],[[120.4,18.4],[122.2,18.4],[122,14.2],[124,12.6],[126.3,8.5],[125.5,6],[122.2,7],[123.5,10.5],[120.7,13.8]],[[142,46],[143.5,49.5],[143,52],[142,52]]],Gh={kz:[83,41.7],xa:[108.9,34.3],dh:[94.7,40.1],js:[122.4,36.95],gs:[129.2,35.8],nal:[85.4,25.1],gz:[113.3,23.1],dz:[130.5,33.5],sm:[67,39.7],ks:[76,39.5],yz:[119.4,32.4],wt:[113.6,39],tp:[89.2,42.9]},fa={kz:{color:15114778,pts:[[83,41.7],[89,41.2],[94.7,40.1],[100.5,38.9],[104,36.2],[108.9,34.3]]},xa:{color:1287034,pts:[[108.9,34.3],[103,37],[94.7,40.1],[89.2,42.9],[83,41.7],[78,42.4],[71.5,42.8],[67,39.7],[66.9,36.8],[69.2,34.5],[72,34],[75.5,31.3],[77.7,27.5],[81,26.5],[85.4,25.1],[87.5,23],[85.8,20],[81,16.5],[79.5,11.5],[76,13.5],[74,18],[73,22],[69,25],[69,29.5],[70.5,33.2],[72.5,36.8],[76,39.5],[80,37.1],[86,38.2],[94.7,40.1],[102,37.5],[108.9,34.3]]},dh:{color:10178485,pts:[[129.2,35.8],[127.6,34.2],[125.2,32.2],[122.8,29.2],[120.6,25.6],[117.4,22.9],[113.3,23.1],[112.5,17],[110,10],[105.5,4.5],[104.5,1],[101,2.5],[97,6.5],[93,12],[90,18],[88.3,22],[85.4,25.1],[81.5,26.5],[77.7,27.5],[75.5,31.3],[72,34],[66.9,36.8],[60.5,36.3],[63,37.8],[67,39.7],[72,39.2],[76,39.5],[83,41.7],[89,41.8],[94.7,40.1],[102,38],[108.9,34.3]]},js:{color:3496128,pts:[[130.5,33.5],[126.5,33.2],[122.5,32.6],[119.4,32.4],[119.8,34.6],[122.4,36.95],[119,37.4],[116.5,38.2],[113.6,39],[112,37],[108.9,34.3],[112.4,34.7],[115.5,34.5],[118.5,35.5],[122.4,36.95],[125.8,35.4],[128.2,34.2],[130.5,33.5]]}},$h={kz:"\uCFE0\uCC98\uC5D0\uC11C \uC7A5\uC548\uC73C\uB85C(\uCFE0\uB9C8\uB77C\uC9C0\uBC14)",xa:"\uD604\uC7A5\uC758 \uC5EC\uD589\uB85C(7\uC138\uAE30)",dh:"\uD61C\uCD08\uC758 \uC5EC\uD589\uB85C(8\uC138\uAE30)",js:"\uC5D4\uB2CC\uC758 \uC5EC\uD589\uB85C(9\uC138\uAE30)"},Zh={kz:"#e6a21a",xa:"#13a37a",dh:"#9b4fb5",js:"#3558c0"};function Wh(i,t,e){let n=new Us;i.forEach((a,o)=>{let[c,l]=cn(a[0],a[1]);o?n.lineTo(c,-l):n.moveTo(c,-l)});let s=new $r(n);s.rotateX(-Math.PI/2);let r=new It(s,Se(t));return r.position.y=e,r}function Jh(){let i=new Ot,t=new Ot;i.add(t);let e=Et(.55,.75,5.2,16185074,0,0,0,10);e.rotation.x=Math.PI/2,e.position.set(0,0,0),t.add(e);let n=sa(.55,1.1,14239803,0,0,0,10);n.rotation.x=Math.PI/2,n.position.set(0,0,3.1),t.add(n),t.add(Y(nt(8.4,.16,1.5,16185074),0,-.2,.5),Y(nt(8.4,.17,.4,14239803),0,-.2,.2)),t.add(Y(nt(3,.14,1,16185074),0,0,-2.2),Y(nt(.16,1.3,1.1,14239803),0,0,-2.2),Y(nt(.9,.5,1.2,8369881),0,.42,1.1));let s=$t(nt(2.6,.2,.08,3355443),nt(.2,2.6,.08,3355443,0,-1.3,0));s.position.set(0,0,3.7),s.userData.axis="z",s.userData.rate=30,t.add(s);let r=yn(2.6,0,0,0,0);return r.material=Se(0,{transparent:!0,opacity:.18,depthWrite:!1}),r.position.y=-6.4,i.add(r),i.userData.prop=s,t.scale.setScalar(1.25),i}function Kh(){let i=new Ot,t=[],e=[];i.add(ue(700,500,7320790,5,30,-.4)),i.add(Wh(Hh,15129792,0));for(let g of Vh)i.add(Wh(g,15129792,0));let n=(g,_,m,f,y,x,v=.04)=>{let[C,w]=cn(g,_);i.add(yn(m,x,C,w,v,f,y,14))};n(113,29,22,1.5,1,12178586),n(104,24,14,1.3,1,11127948),n(82,23,15,1.4,.9,12178586),n(127.5,37,4.5,.8,1.5,11127948),n(100,16,9,.9,1.3,11127948),n(118,43,16,1.6,.8,13622431),n(78.5,15,7,.8,1.4,12178586),n(83,39,9,2.3,.75,15784086,.06),n(103,42.5,8,2.4,.8,15324314,.06),n(62,41,8,1.4,1,15587744,.06),n(88,33,11,2.2,.9,13945012,.06);let s=[],r=vn(5),a=(g,_,m,f,y)=>{for(let x=0;x<m;x++){let v=x/(m-1),C=g[0]+(_[0]-g[0])*v+(r()-.5)*y,w=g[1]+(_[1]-g[1])*v+(r()-.5)*y*.6,[R,O]=cn(C,w),j=f*(.6+r()*.7);s.push([R,j/2,O,j*.85,j,j*.85,r()*3])}};a([74,34.5],[95,28],26,4.2,1.6),a([72,37],[75.5,39.5],9,4.6,2.2),a([72,42],[90,43.5],16,3.4,1.2),a([78,36.2],[96,36.6],14,3,1.2),a([96,31],[103,27],8,2.6,2),i.add(_n("k5",()=>new Ei(1,1,5),10459788,s)),i.add(_n("k5",()=>new Ei(1,1,5),16777215,s.filter(g=>g[4]>3.4).map(g=>[g[0],g[4]*.86,g[2],g[3]*.3,g[4]*.3,g[5]*.3,g[6]])));let o=[],c=(g,_,m)=>{let[f,y]=cn(...Gh[g]);return i.add(Et(m?1.1:.7,m?1.1:.7,.5,m?14239803:16777215,f,0,y,10)),i.add(Et(m?.6:.4,m?.6:.4,.62,m?16777215:5592405,f,0,y,10)),o.push([_,f,y,1.6,m]),[f,y]},l={};for(let[g,_]of[["kz","\uCFE0\uCC98"],["xa","\uC7A5\uC548(\uC2DC\uC548)"],["dh","\uB454\uD669"],["js","\uC801\uC0B0"]]){let[m,f]=c(g,_,!0);l[g]={x:m,z:f},t.push({id:g,x:m,z:f,r:5.5,off:!0})}for(let[g,_]of[["gs","\uAE08\uC131(\uACBD\uC8FC)"],["nal","\uB0A0\uB780\uB2E4 \uC0AC\uC6D0"],["gz","\uAD11\uC800\uC6B0"],["dz","\uB2E4\uC790\uC774\uD6C4"],["sm","\uC0AC\uB9C8\uB974\uCE78\uD2B8"],["ks","\uCE74\uC288\uAC00\uB974"],["yz","\uC591\uC800\uC6B0"],["wt","\uC624\uB300\uC0B0"]])c(g,_,!1);let h={};for(let g in fa){let _=fa[g],m=_.pts.map(x=>{let[v,C]=cn(x[0],x[1]);return new N(v,.9,C)}),f=new Ls(m,!1,"catmullrom",.35),y=new It(new Zr(f,m.length*10,.7,5,!1),new qe({color:_.color}));y.visible=!1,y.geometry.setDrawRange(0,0),y.userData.count=y.geometry.index.count,y.userData.keep=!0,i.add(y),h[g]=y}He(i);let[u,d]=cn(...Gh.gs),p={minx:cn(57,0)[0],maxx:cn(143,0)[0],minz:cn(0,50)[1],maxz:cn(0,-6)[1]};return{root:i,zones:t,spin:e,people:[],colliders:[],mode:"fly",alt:7,bounds:p,start:{x:u,z:d,yaw:-Math.PI/2},env:{sky:13625847,sun:16777215,hemi:16777215,near:120,far:420},names:o,sitesAt:l,routes:h,mini:{bounds:p,land:[Hh,...Vh].map(g=>g.map(_=>cn(_[0],_[1]))),cities:Object.keys(l).map(g=>[g,l[g].x,l[g].z]),routePts:Object.fromEntries(Object.keys(fa).map(g=>[g,fa[g].pts.map(_=>cn(_[0],_[1]))]))}}}var jh=14468498,dx=13480058,Qh=14209732,ci={bald:!0,robe:!0,skin:14264188},ln=[{top:15231580,bottom:3885670,hat:"cap",hatColor:16777215},{top:5742803,bottom:3092271},{top:15910987,bottom:5925754,hat:"cap",hatColor:3108789},{top:8176762,bottom:15327951}];function ma(i,t,e,n){let s=new Ot,r=new Ot,a=new Ot,o=new Ot;s.add(ue(400,400,i,0,0,0),r,a,o),a.visible=!1,o.visible=!1;let c={root:s,people:[],colliders:[],zones:[],spin:[],mode:"walk",bounds:e,start:n,env:t,ENV_NOW:t,names:[],site:{now:r,past:a,solved:o,items:[]}};return c.P=(l,h,u,d,p,g)=>{let _=Vs(l);return Y(_,h,0,u,d),p&&(_.userData.person.mode=p),c.people.push(_),(g||s).add(_),_},c.col=(l,h,u)=>c.colliders.push({x:l,z:h,r:u}),c}function tu(i,t,e,n,s=!0){let r=vn(11);for(let a=-5;a<=5;a++){let o=13+r()*6,c=8+r()*4;t.add(nt(9.4,o,c,a%2?n:12887406,a*9,0,e-c/2+r()*2))}if(s)for(let a=-4;a<=4;a++)for(let o=0;o<2;o++)(a+o)%3!==0&&t.add(nt(2.2,2.6,.5,4864812,a*8+(o?2:-1),1.2+o*5.2,e+1.2));for(let a=-5;a<=5;a++)i.col(a*9,e-2,6.5)}function fx(i=3816762){let t=$t(ai(2.4,1.6,9078140),Et(1.5,1.1,.5,i,0,1.6,0,10),Et(1.2,1.5,.35,i,0,2.1,0,10));return t.add(nt(1.5,.6,1.3,i,0,2.45,.1),Et(.5,.62,1.4,i,0,3,-.1,8),Pe(.42,i,0,4.8,.05,8,6),nt(.3,.9,.3,i,.5,3.4,.4),nt(.3,1.2,.3,i,-.6,3,.1)),t}function px(i=4867392){return $t(ai(2.6,2.2,10130828),Et(.62,.9,3.4,i,0,2.2,0,8),Pe(.5,i,0,6.1,0,8,6),nt(.3,1.6,.3,i,.8,3.6,.2),nt(.3,1.6,.3,i,-.8,3.6,.2),Et(.07,.07,5,i,1,2.2,.4,5))}function Xh(i=!0){let t=$t(nt(2.2,.55,1,8014380));if(i){t.add(nt(1.4,.04,.6,15853256,0,.55,0));let e=Et(.08,.08,.7,9067062,0,0,0,6);e.rotation.x=Math.PI/2,e.position.set(.72,.62,0),t.add(e)}return t}function qh(){let i=$t(nt(3,3,.7,7292202));for(let t=0;t<3;t++)for(let e=0;e<6;e++){let n=Et(.14,.14,.6,[15853256,14864288,14268810][(e+t)%3],0,0,0,6);n.rotation.x=Math.PI/2,n.position.set(-1.2+e*.48,.55+t*.95,.15),i.add(n)}return i}function Gs(i=13214314){return $t(nt(.9,1,2.2,i,0,1.3,0),Pe(.5,i,0,2.55,-.3,6,5),Pe(.45,i,0,2.5,.5,6,5),nt(.35,1.5,.4,i,0,2,1.4),nt(.4,.4,.8,i,0,3.4,1.7),nt(.2,1.3,.2,i,-.3,0,.9),nt(.2,1.3,.2,i,.3,0,.9),nt(.2,1.3,.2,i,-.3,0,-.9),nt(.2,1.3,.2,i,.3,0,-.9),nt(1.1,.5,.9,11875628,0,2.2,.1))}function mx(i){let t=i==="tang"?10104613:i==="silla"?9067062:8022613,e=i==="small"?4.5:11,n=i==="small"?1.6:3.6,s=$t(nt(n,1.2,e,t,0,0,0),nt(n*.7,1,1.6,t,0,.5,e/2+.4),nt(n*.8,.9,1.2,t,0,.4,-e/2-.3),nt(n+.3,.2,e,5914672,0,1.2,0));return i==="silla"&&s.add(Et(.16,.2,8,5914672,0,1.2,.5,6),nt(4.6,5,.12,15985880,0,3.4,.5),nt(3.4,3.6,.12,15985880,0,2.6,-3),Et(.12,.14,5.4,5914672,0,1.2,-3,6),nt(1.2,.7,.06,3104666,.7,9.1,.5)),i==="tang"&&s.add(nt(n*.9,1.8,3.2,14266939,0,1.4,-1.5),nt(n+.4,.3,3.8,3818840,0,3.2,-1.5),Et(.14,.16,6,5914672,0,1.2,2.5,6),nt(1.6,2.4,.06,14266939,.9,5,2.5)),i==="small"&&s.add(nt(.1,.1,3.4,5914672,1.1,1.2,0)),s}function gx(){let i=ma(jh,{sky:12574965,sun:16777215,hemi:16777215,near:80,far:260},{minx:-40,maxx:40,minz:-6,maxz:42},{x:0,z:34,yaw:Math.PI}),t=i.site;i.ENV_PAST={sky:15980454,sun:16767392,hemi:16773330,near:60,far:220},tu(i,t.now,-12,dx),t.now.add(Y(fx(),0,0,0),ue(8,34,13350025,0,20,.03),Y(an(`\uD0A4\uC9C8 \uC11D\uAD74
\uCFE0\uB9C8\uB77C\uC9C0\uBC14 \uB3D9\uC0C1`),6,0,7,-.4),Y(on(),-8,0,12,.3)),t.now.add(Le([[-14,4,1.3],[-18,9,1.1],[14,3,1.2],[19,8,1.4],[-24,16],[25,18,1.2],[-10,26],[12,28,1.1],[-30,30,1.2],[30,32]],"poplar")),i.P(ln[0],7,12,-2.4,"idle",t.now),i.P(ln[1],8.4,12.8,-2.1,"idle",t.now),i.P(ln[3],-9,16,2.2,"idle",t.now),i.col(0,0,2.6),t.past.add(ue(60,46,13352870,0,16,.02),Y(jt(22,8,4.6,{wall:15327177,roof:3818840,post:11875628}),0,0,-8),Y(jt(8,6,3.2,{wall:15327177,roof:3818840,post:11875628}),-24,0,8,Math.PI/2),Y(jt(8,6,3.2,{wall:15327177,roof:3818840,post:11875628}),24,0,8,-Math.PI/2)),t.past.add(Y(qh(),-8,0,-1.5),Y(qh(),8,0,-1.5),Y(ge(14266939,6),-13,0,2),Y(ge(14266939,6),13,0,2));for(let[e,n]of[[-7,6],[7,6],[-9,12],[9,12]])t.past.add(Y(Xh(),e,0,n,e<0?.3:-.3));t.past.add(Y(Xh(),0,0,4.4)),t.past.add(Le([[-18,20,1.1],[18,22,1.2],[-26,30],[27,30]],"leaf"));for(let[e,n,s]of[[-7,4.8,8022613],[7,4.8,9067062],[-9,10.8,8022613],[9,10.8,7298890]])i.P(Object.assign({},ci,{top:s}),e,n,0,"work",t.past);return t.npc=i.P(Object.assign({},ci,{top:9059114,sash:14266939,skin:13211244,h:1.8}),0,3,0,"idle",t.past),t.npcAt=[1.4,7.6],t.solved.add(Y(oc("\u6975\u6A02"),-4.2,0,6.2,.35),Y(oc("\u5730\u7344",1.4,3),5.6,0,5.6,-.4)),t.zone={id:"kz",x:0,z:9,r:6},i.zones.push(t.zone),i.names=[["\uCFE0\uB9C8\uB77C\uC9C0\uBC14 \uB3D9\uC0C1",0,0,6.5],["\uD0A4\uC9C8 \uC11D\uAD74",-18,-10,14]],t.pastNames=[["\uBC88\uC5ED\uD558\uB294 \uBC29",0,-8,9]],i}function xx(){let i=ma(12568488,{sky:12574965,sun:16777215,hemi:16777215,near:80,far:260},{minx:-40,maxx:40,minz:-4,maxz:46},{x:0,z:38,yaw:Math.PI}),t=i.site;i.ENV_PAST={sky:16113072,sun:16768166,hemi:16773330,near:60,far:220},e(i);function e(l){l.root.add(ue(26,56,Qh,0,18,.02))}t.now.add(Y(ac(7,10),0,0,-16),Y(px(),0,0,6)),t.now.add(Y(an(`\uB300\uC548\uD0D1
\uD604\uC7A5 \uBC95\uC0AC \uB3D9\uC0C1`),7,0,14,-.4),Y(An(),-11,0,20),Y(An(),11,0,20),Y(on(),-9,0,28,.2),Y(on(),9,0,28,-.2)),t.now.add(Le([[-16,2,1.2],[16,2,1.2],[-18,14],[18,14],[-18,26,1.1],[18,26,1.1],[-18,38],[18,38]],"leaf"));for(let l=0;l<5;l++)t.now.add(Y(Ii(8,8+l%3*5,8,[14998992,13883871,15325123][l%3]),-44+l*3,0,-20+l*13)),t.now.add(Y(Ii(8,9+l%2*6,8,[13883871,14998992][l%2]),44-l*3,0,-20+l*13));i.P(ln[2],8,18,-2.5,"idle",t.now),i.P(ln[0],9.4,19,-2.2,"idle",t.now),i.P(ln[1],-8,22,2.4,"idle",t.now);let n={x:0,z:-16,r:8},s={x:0,z:6,r:2.6};i.colliders.push(n,s),t.cStatue=s,t.past.add(nt(15,1.2,15,12036495,0,0,-16),Y(ge(11875628,6),-9,0,-6),Y(ge(11875628,6),9,0,-6));let r={wall:15327177,roof:3818840,post:11875628};t.past.add(Y(jt(10,6,3.4,r),-26,0,4,Math.PI/2),Y(jt(10,6,3.4,r),26,0,4,-Math.PI/2),Y(jt(8,5,3,r),-26,0,24,Math.PI/2),Y(jt(8,5,3,r),26,0,24,-Math.PI/2)),t.past.add(Le([[-16,12,1.1],[16,12,1.1],[-17,34],[17,34]],"leaf"),Y(Gs(),-15,0,30,.8),Y(Gs(12096350),16,0,31,-.9)),i.P(Object.assign({},ci,{top:8022613}),-6,12,.6,"idle",t.past),i.P(Object.assign({},ci,{top:7298890}),6.4,12.4,-.6,"idle",t.past),i.P({top:3829413,robe:!0,hat:"tang"},13,20,-1.3,"idle",t.past);let a=$t(nt(2.2,.9,1.5,9067062),nt(1.2,.3,.8,15853256,-.35,.9,0),nt(1.1,.3,.75,14864288,-.35,1.2,0),Et(.2,.3,.5,14858555,.65,.9,0,8),Pe(.2,14858555,.65,1.6,0,6,5)),o=$t(nt(2.2,.9,1.5,9067062));for(let l=0;l<4;l++){let h=Et(.22,.22,1.3,[12725098,4165584,15114778,5809500][l],0,0,0,8);h.rotation.x=Math.PI/2,h.position.set(-.75+l*.5,1.12,0),o.add(h)}let c=$t(Pe(.7,13482378,-.5,.55,0,7,5),Pe(.75,12889466,.5,.6,.1,7,5),Pe(.6,14075031,0,1.3,0,7,5));for(let[l,h,u,d]of[["silk",o,-12,26],["sutra",a,0,30],["sack",c,12,26]])Y(h,u,0,d),h.userData.keep=!0,t.past.add(h),t.items.push({id:l,obj:h,x:u,z:d,hideOnOk:l==="sutra"});return t.npc=i.P(Object.assign({},ci,{top:7035461,sash:9059114,h:1.8}),0,10,0,"idle",t.past),t.npcAt=[1.2,15.6],t.solved.add(Y(ac(7,10),0,0,-16)),t.zone={id:"xa",x:0,z:17,r:6},i.zones.push(t.zone),i.names=[["\uB300\uC548\uD0D1",0,-16,22],["\uD604\uC7A5 \uBC95\uC0AC \uB3D9\uC0C1",0,6,8]],t.pastNames=[["\uD0D1\uC744 \uC138\uC6B8 \uBE48 \uD130",0,-16,3]],t.solvedNames=[["\uB300\uC548\uD0D1",0,-16,22]],t.offInPast=[s,n],i}function _x(){let i=ma(jh,{sky:12968691,sun:16777215,hemi:16777215,near:80,far:260},{minx:-40,maxx:40,minz:-4,maxz:44},{x:0,z:36,yaw:Math.PI}),t=i.site;i.ENV_PAST={sky:15911311,sun:16765594,hemi:16771524,near:60,far:220},tu(i,i.root,-12,13215084);for(let[n,s,r]of[[-30,30,9],[32,34,10],[-34,12,7],[36,12,8]])i.root.add(Ie(r,r*.35,r,14929048,n,s));for(let n=0;n<7;n++){let s=9-n*.75;t.now.add(nt(s,1.7,2.2,11024428,0,n*2.3,-9.6)),t.now.add(nt(s+1.4,.3,3.2,4015184,0,n*2.3+1.7,-9.4))}t.now.add(nt(2,2.6,.3,3811872,0,0,-8.4)),t.now.add(Y(an("\uB454\uD669 \uB9C9\uACE0\uAD74"),6,0,8,-.4),Y(on(),-8,0,14,.3),ue(7,36,13350025,0,20,.03)),t.now.add(Le([[-12,2,1.3],[12,2,1.3],[-20,8],[20,8],[-14,22,1.1],[15,24,1.2],[-24,34],[25,36]],"poplar")),i.P(ln[1],7,13,-2.4,"idle",t.now),i.P(ln[3],-8.4,18,2.2,"idle",t.now),i.P(ln[2],9,14,-2.6,"idle",t.now);let e=$t(nt(2.4,.9,1.2,8014380),nt(2,.05,.9,15853256,0,.9,0));for(let n of[-1.05,1.05]){let s=Et(.13,.13,1,9067062,0,0,0,6);s.rotation.x=Math.PI/2,s.position.set(n,1.02,0),e.add(s)}Y(e,0,0,3),i.root.add(e),i.col(0,3,1.6),t.past.add(ue(5,38,15853256,0,23,.04));{let n=[],s=vn(4);for(let r=0;r<60;r++)n.push([-1.8+r%5*.9,.06,6+Math.floor(r/5)*3+s(),.12,.02,1.6+s(),0]);t.past.add(_n("b",()=>new mn(1,1,1),3813416,n))}return t.past.add(Y(Gs(),-9,0,16,.5),Y(Gs(12096350),-12,0,21,.5),Y(Gs(13939322),-15,0,26,.5),Y(ge(10178485,5),6,0,6),Y(Rn(12,.6,12098154,6,3),12,0,20)),t.past.add(Le([[-18,6,1.2],[18,6,1.2],[22,26]],"poplar")),i.P({top:9067062,bottom:5917242,hat:"band",beard:2761760,skin:13211244},-7.5,18,.5,"idle",t.past),i.P({top:3829413,robe:!0,hat:"band",hatColor:11875628,skin:13211244},-10.5,23.5,.5,"idle",t.past),t.npc=i.P(Object.assign({},ci,{top:9407104,sash:5917242,hat:"straw",h:1.76}),1.5,6,0,"idle",t.past),t.npc.add(Y(Et(.05,.05,2.1,7292202,0,0,0,5),.55,0,.1)),t.npcAt=[1.6,9.5],t.zone={id:"dh",x:0,z:8.5,r:5.5},i.zones.push(t.zone),i.names=[["\uB454\uD669 \uB9C9\uACE0\uAD74",0,-9,18],["\uB450\uB8E8\uB9C8\uB9AC",0,3,2.6]],t.pastNames=[["\u300E\uC655\uC624\uCC9C\uCD95\uAD6D\uC804\u300F",0,3,2.6]],i}function yx(){let i=ma(10273399,{sky:12574965,sun:16777215,hemi:16777215,near:80,far:280},{minx:-40,maxx:40,minz:-6,maxz:38},{x:-20,z:24,yaw:2.2}),t=i.site;i.ENV_PAST={sky:16179122,sun:16768166,hemi:16773330,near:60,far:240},i.root.add(ue(400,180,5218244,0,130,.05),ue(400,5,15128488,0,38.5,.06)),i.root.add(Ie(60,14,20,8368730,0,-40),Le([[-30,-12,1.3],[-22,-14],[-12,-16,1.2],[14,-16],[24,-14,1.3],[32,-10],[-34,2],[34,4,1.1],[-36,14,1.2],[36,16]],"pine"));for(let r of[-14,0,14])i.root.add(nt(3,.5,9,9071173,r,0,39.5));let e={wall:11875628,roof:4015184,post:8006178};t.now.add(Y(jt(14,7,4,e),0,0,-8),Y(jt(7,5,3,e),-18,0,2,Math.PI/2),Y(jt(7,5,3,e),18,0,2,-Math.PI/2)),t.now.add(Y($t(ai(2,1.4,10130828),nt(1.3,4.2,.5,9407104,0,1.4,0),nt(1.7,.4,.7,7301728,0,5.6,0)),0,0,3)),t.now.add(ue(8,30,Qh,0,14,.03),Y(an("\uC801\uC0B0\uBC95\uD654\uC6D0"),5,0,9,-.4),Y(An(),-8,0,16),Y(on(),9,0,18,-.3)),i.P(ln[0],6,12,-2.4,"idle",t.now),i.P(ln[2],-7,20,2.3,"idle",t.now),i.P(ln[1],-8.4,21,2,"idle",t.now);let n=[{x:0,z:-8,r:7},{x:-18,z:2,r:4.5},{x:18,z:2,r:4.5},{x:0,z:3,r:1.8}];i.colliders.push(...n),t.offInPast=[n[3]];let s={wall:15327177,roof:4869976,post:9067062};t.past.add(Y(jt(14,7,4,s),0,0,-8),Y(jt(7,5,3,s),-18,0,2,Math.PI/2),Y(jt(7,5,3,s),18,0,2,-Math.PI/2),Y(ri(),-28,0,22,.4),Y(ri(4.4,3.6),28,0,24,-.4)),t.past.add(Y(ge(3104666,6),-7,0,4),Y(ge(3104666,6),7,0,4),ue(6,30,13350025,0,18,.03)),i.P({top:15854296,bottom:14275261,sash:3104666,topknot:!0},-6,12,.7,"idle",t.past),i.P({top:15854296,robe:!0,hat:"band"},-7.4,13.2,.9,"idle",t.past),i.P(Object.assign({},ci,{top:8022613}),7,10,-.8,"idle",t.past),i.P({top:15327951,bottom:9075292,hat:"straw"},10,30,2.4,"work",t.past);for(let[r,a,o]of[["tang","tang",-14],["small","small",0],["silla","silla",14]]){let c=Y(mx(a),o+4.2,0,44,0);c.userData.keep=!0,t.past.add(c),t.items.push({id:r,obj:c,x:o,z:36.2,r:3.2,labelAt:{x:o+4.2,y:a==="small"?3:10.5,z:44}})}return t.npc=i.P(Object.assign({},ci,{top:4868693,sash:14266939,h:1.74}),0,6,0,"idle",t.past),t.npcAt=[-1.4,9.4],t.zone={id:"js",x:0,z:11,r:6},i.zones.push(t.zone),i.names=[["\uC801\uC0B0\uBC95\uD654\uC6D0",0,-8,9],["\uD3EC\uAD6C",0,38,2]],i}var pa=i=>()=>{let t=i(),e=t.site;return He(t.root,[e.now,e.past,e.solved]),He(e.now),He(e.past),He(e.solved),t},eu={kz:pa(gx),xa:pa(xx),dh:pa(_x),js:pa(yx)};var pc={gj:Li,mk:Yh},nu="eahist2";function iu(i){let t=i.window,e=t.document,n=A=>e.getElementById(A),s=i.renderer||new Ps({canvas:n("gl"),antialias:!0,powerPreference:"high-performance"}),r=new aa({renderer:s,labelsEl:n("labels")}),a=new ca(e,t,{wait:A=>r.wait(A)}),o=i.reload||(()=>{try{t.location.reload()}catch(A){try{t.location.href=t.location.href}catch(T){}}}),c={eng:r,ui:a,save:{},stage:null,st:null,targets:[],zoneWait:null,itemWait:null,routesOn:{},running:!1},l=()=>{try{let A=t.localStorage.getItem(nu);if(A)return JSON.parse(A)}catch(A){}return{}},h=()=>{try{t.localStorage.setItem(nu,JSON.stringify(c.save))}catch(A){}};c.save=l();try{let A=t.claude&&t.claude.hot;A&&A.snapshot&&A.snapshot(()=>c.save)}catch(A){}let u=()=>{let A=t.innerWidth||800,T=t.innerHeight||450;r.resize(A,T,t.devicePixelRatio||1)};t.addEventListener("resize",u),u(),t.addEventListener("keydown",A=>{r.keys[A.code]=!0,/^Arrow/.test(A.code)&&A.preventDefault()}),t.addEventListener("keyup",A=>{r.keys[A.code]=!1}),t.addEventListener("blur",()=>{r.keys={}});{let A=n("joy"),T=n("joyK"),D=n("joyB"),U=null,W=0,K=0,st=null,k=0,V=0,$=54,Z=q=>{if(q&&q.pointerId===st){st=null;return}q&&q.pointerId!==U||(U=null,r.joy.x=0,r.joy.y=0,D.classList.remove("on"))};t.addEventListener("blur",()=>{st=null,Z()}),A.addEventListener("pointerdown",q=>{if(a.skip&&!n("dlg").hidden){a.skip();return}if(q.clientX>(t.innerWidth||800)*.56&&r.player.mode==="walk"){if(st===null){st=q.pointerId,k=q.clientX,V=q.clientY;try{A.setPointerCapture(st)}catch(ft){}}q.preventDefault();return}if(U===null){U=q.pointerId,W=q.clientX,K=q.clientY,D.style.left=W+"px",D.style.top=K+"px",T.style.transform="translate(-50%,-50%)",D.classList.add("on");try{A.setPointerCapture(U)}catch(ft){}q.preventDefault()}}),A.addEventListener("pointermove",q=>{if(q.pointerId===st){r.look(q.clientX-k,q.clientY-V),k=q.clientX,V=q.clientY;return}if(q.pointerId!==U)return;let at=q.clientX-W,ft=q.clientY-K,yt=Math.hypot(at,ft);yt>$&&(at=at/yt*$,ft=ft/yt*$),r.joy.x=at/$,r.joy.y=ft/$,T.style.transform="translate(calc(-50% + "+at+"px),calc(-50% + "+ft+"px))"}),A.addEventListener("pointerup",Z),A.addEventListener("pointercancel",Z),A.addEventListener("lostpointercapture",Z)}if(n("bookBtn").addEventListener("click",()=>{c.stage&&(r.hold=!0,a.openBook(c.stage,c.st))}),n("bdX").addEventListener("click",()=>{a.boardClose&&a.boardClose()}),n("bookX").addEventListener("click",()=>{r.hold=!1,a.show("book",!1)}),t.visualViewport){let A=t.visualViewport,T=()=>e.documentElement.style.setProperty("--vvh",A.height+"px");A.addEventListener("resize",T),T()}n("homeBtn").addEventListener("click",()=>{h(),o()}),n("muteBtn").addEventListener("click",()=>{a.muted=!a.muted,n("muteBtn").textContent=a.muted?"\uC18C\uB9AC \uCF1C\uAE30":"\uC18C\uB9AC \uB044\uAE30",a.muted&&a.muteNow&&a.finNow&&a.muteNow()}),e.addEventListener("pointerdown",()=>{c.running&&a.initAudio()},!0),e.addEventListener("visibilitychange",()=>{!e.hidden&&c.running&&a.initAudio()}),n("gl").addEventListener("webglcontextlost",A=>A.preventDefault()),r.onZone=A=>{let T=c.zoneWait;T&&T.ids.includes(A)&&(c.zoneWait=null,r.player.frozen=!0,T.res(A))},r.onItem=A=>{let T=c.itemWait;T&&(c.itemWait=null,r.player.frozen=!0,T.res(A))};let d=A=>new Promise(T=>{for(let D of r.world.zones)A.includes(D.id)&&(D.off=!1);r.zonesIn={},c.zoneWait={ids:A,res:T},r.player.frozen=!1}),p=()=>{for(let A of r.world.zones)A.off=!0},g=(A,T="place")=>(A||[]).map(D=>{let U=r.addLabel(D[0],{x:D[1],y:D[3]||4,z:D[2]},T);return U.max=r.player.mode==="fly"?9999:85,U}),_=A=>{c.targets=A,r.setBeacons(A.map(T=>({x:T.x,z:T.z,s:T.s,y:T.y})))},m=(A,T,D)=>{A.rotation.y=Math.atan2(T-A.position.x,D-A.position.z)},f=A=>{let T=new N;return A.getWorldPosition(T),T};async function y(A,T,D,U,W="npc"){let K=r.player,st=f(A);A.rotation.y=Math.atan2(K.x-st.x,K.z-st.z),K.yaw=Math.atan2(st.x-K.x,st.z-K.z);let k=Math.hypot(K.x-st.x,K.z-st.z),V=(K.x-st.x)/(k||1),$=(K.z-st.z)/(k||1);(k>9||k<.5)&&(V=0,$=1);let Z=r.aspect<1,q=(k>9?3.6:Math.min(k,4)*.55+2.6)*(Z?1.35:1),at=Z?.5:1.25;r.cam.fpos.set(st.x+V*q-$*at,1.75,st.z+$*q+V*at),r.cam.flook.set(st.x,1.42,st.z),r.cam.mode="focus";let ft=A.userData.person;ft.talk=!0;let yt=ft.mode;ft.mode="idle";for(let z=0;z<U.length;z++)await a.line(T,U[z],D+(z+1),W);ft.talk=!1,ft.mode=yt==="work"?"idle":yt,a.hideDlg()}let x=(A,T,D)=>({npc:T.cast&&T.cast[D]||T.npc,name:A.cast&&A.cast[D]||A.npc||""});async function v(A,T,D){for(let U=0;U<A.length;U++)await a.line(A[U].who,A[U].text,T+(U+1),D);a.hideDlg()}async function C(A,T,D){let U=r.world,W=r.player;if(W.frozen=!0,p(),_([]),a.hint(""),a.flash(),a.sfx(D?"shift":"back"),r.ringBurst(W.x,W.z,D?16765773:10475775),r.setEnv(D?U.ENV_PAST:U.ENV_NOW,2.2),await r.wait(.35),U.modern&&(U.modern.visible=!D,U.old.visible=D),U.haram&&(U.haram.visible=!D),r.clearLabels(),D){for(let at of T.offInPast||[])at.off=!0;r.rise(T.now,!1,1),r.rise(T.past,!0,1.5),g(T.pastNames),r.focusPoint(W.x,1.5,W.z-6,24,11),await a.era(A.era,A.eraSub,2.8);let K=T.npc,st=K.position.clone(),k=T.holder?T.holder.position:{x:0,z:0},V={x:T.npcAt[0],z:T.npcAt[1]},$=V.x,Z=V.z,q={x:W.x-k.x,z:W.z-k.z};Math.hypot(q.x-$,q.z-Z)<2.2&&($-=2.4),K.userData.person.mode="walk",K.rotation.y=Math.atan2($-st.x,Z-st.z),r.cam.fpos.set(W.x+1.5,2.6,W.z+7),r.cam.flook.set(k.x+$,1.3,k.z+Z),await r.tween(Math.min(2.2,Math.hypot($-st.x,Z-st.z)/2.6+.3),at=>{K.position.x=st.x+($-st.x)*at,K.position.z=st.z+(Z-st.z)*at}),K.userData.person.mode="idle"}else{for(let K of T.offInPast||[])K.off=!1;r.rise(T.past,!1,1),r.rise(T.solved,!1,1),r.rise(T.now,!0,1.5),r.follow(),g(U.names),await a.era("\uC624\uB298\uB0A0",A.name,2.2)}}async function w(A,T,D,U){let W=[],K=r.player;r.follow(),a.hint(D),U&&a.task(U);let st=A.filter(V=>!V.obj||V.obj.visible!==!1);for(let V of st){let $=T(V);$&&W.push(r.addLabel($,V.labelAt||{x:V.x,y:3.2,z:V.z},"item"))}for(let V of st){let $=(V.r||2.4)+.7,Z=K.x-V.x,q=K.z-V.z,at=Math.hypot(Z,q);if(at<$){let ft=at>.05?1/at:0;K.x=V.x+(ft?Z*ft:0)*$,K.z=V.z+(ft?q*ft:1)*$,r.cam.snap=!0}}r.setItems(st.map(V=>({id:V.id,x:V.x,z:V.z,r:V.r}))),_(st.map(V=>({x:V.x,z:V.z,s:.5,near:1})));{let V=st.reduce((Z,q)=>Z+q.x,0)/st.length,$=st.reduce((Z,q)=>Z+q.z,0)/st.length;Math.hypot(V-K.x,$-K.z)>1&&(r.cam.yaw=Math.atan2(V-K.x,$-K.z),K.yaw=r.cam.yaw),r.cam.bias={zoom:st.length>1?1.45:1.1}}c.noArrow=st.length>1;let k=await new Promise(V=>{c.itemWait={res:V},r.player.frozen=!1});r.cam.bias=null,c.noArrow=!1,r.clearItems(),_([]);for(let V of W)r.removeLabel(V);return a.hint(""),k}let R=(A,T)=>c.stage.id+"_"+A.id+"_"+T,O=(A,T)=>A.spots&&A.spots[T]||A.items.find(D=>D.id===T),j=(A,T,D=1)=>{let U=A.looks&&A.looks[T];if(!U)return;let W=A.holder?A.holder.position:{x:0,z:0},K=r.aspect<1?1.4:1;r.cam.fpos.set(W.x+U[0],U[1]+U[4]*.45,W.z+U[2]+U[3]*K*D),r.cam.flook.set(W.x+U[0],U[1],W.z+U[2]),r.cam.mode="focus"};function M(A){let T=(D,U,W,K)=>{let st=A(D),k=x(D,st,U);return y(k.npc,k.name,R(D,W),K)};return{save:D=>{c.save[c.stage.id]=D,h(),a.book(Object.keys(D.done).length,c.stage.sites.length)},shift:(D,U)=>C(D,A(D),U),say:T,hear:async(D,U,W)=>{c.curBeat=U;let K=A(D),st=U.spots.map(k=>k.id);for(;st.length;){let k=await w(st.map($=>O(K,$)),$=>D.cast&&D.cast[$.id]||"","\uB9D0\uC744 \uB4E4\uC744 \uC0AC\uB78C \uC55E \uB178\uB780 \uB3D9\uADF8\uB77C\uBBF8 \uC548\uC5D0 \uC7A0\uAE50 \uC11C \uC788\uC73C\uC138\uC694",U.hint+" (\uB0A8\uC740 \uC0AC\uB78C "+st.length+"\uBA85)"),V=U.spots.find($=>$.id===k);st.splice(st.indexOf(k),1),a.sfx("pick"),await T(D,V.who,W+k+"_",V.lines)}},look:async(D,U,W)=>{c.curBeat=U;let K=A(D),st=O(K,U.at);await w([st],()=>"\uC0B4\uD3B4\uBCF4\uAE30","\uB178\uB780 \uB3D9\uADF8\uB77C\uBBF8 \uC548\uC5D0 \uC7A0\uAE50 \uC11C \uC788\uC73C\uBA74 \uAC00\uAE4C\uC774\uC5D0\uC11C \uBCFC \uC218 \uC788\uC5B4\uC694",U.hint),a.sfx("pick"),r.player.obj.visible=!1,j(K,U.at),await r.wait(1.4);let k=x(D,K,U.who),V=k.npc.userData.person;V.talk=!0;for(let $=0;$<U.lines.length;$++)await a.line(k.name,U.lines[$],R(D,W)+($+1),"npc");V.talk=!1,a.hideDlg(),r.player.obj.visible=!0,r.follow()},pick:async(D,U)=>{let W=A(D);if(W.show){let K=W.holder?W.holder.position:{x:0,z:0};r.focusPoint(K.x+W.show[0],W.show[1],K.z+W.show[2],r.aspect<1?9:6,3.2)}return a.task(U.ask),a.pick(U.ask,U.opts)},map:async(D,U)=>(a.task(U.ask),a.boardPick(c.stage.board,c.st.lines||{},U)),fetch:(D,U)=>{c.curBeat=U;let W=A(D);return w(U.opts.map(K=>O(W,K.id)),K=>U.opts.find(st=>st.id===K.id).label,"\uACE0\uB97C \uAC83 \uC55E \uB178\uB780 \uB3D9\uADF8\uB77C\uBBF8 \uC548\uC5D0 \uC7A0\uAE50 \uC11C \uC788\uC73C\uBA74 \uACE8\uB77C\uC838\uC694",U.hint)},wrong:async(D,U,W,K,st)=>{a.sfx("no"),a.toast("\uC557! \uBCC4 \uD558\uB098\uAC00 \uC904\uC5C8\uC5B4\uC694  "+"\u2605".repeat(K)+"\u2606".repeat(3-K));let k=W.no||[];for(let V=0;V<k.length;V++)await T(D,k[V].who,st+(k.length>1?V+"_":""),[k[V].text])},solved:async D=>{let U=A(D);for(let W of U.items)W.hideOnOk&&(W.obj.visible=!1);if(a.flash(),a.sfx("ok"),U.solved.children.length){r.clearLabels(),g(U.solvedNames);let W=U.holder?U.holder.position:{x:0,z:0};if(U.solvedLook){let K=U.solvedLook;r.cam.fpos.set(W.x+K[0],K[1]+K[4],W.z+K[2]+K[3]),r.cam.flook.set(W.x+K[0],K[1],W.z+K[2]),r.cam.mode="focus"}else r.focusPoint(W.x,5,W.z-4,r.aspect<1?46:34,14);await r.rise(U.solved,!0,1.8),await r.wait(.9)}},card:async(D,U)=>{await a.cardPop(D.card,U)},result:async(D,U)=>{await a.result(D,U)==="again"&&(c.save[D.id]=oa()),h(),o()},final:async(D,U)=>{let W=await a.final(D,U);return D.final.say&&await v(D.final.say,D.id+"_f","guide"),W}}}function I(A){let T=Bh(),D=fc();r.setWorld(T,D),g(T.names);let U=M($=>T.sites[$.id]),W=Li.cast.haram;A.lines||(A.lines={});let K=()=>{let $=r.player,Z=r.cam.yaw,q=Math.sin(Z),at=Math.cos(Z),ft=T.haram;ft.visible=!0,ft.position.set($.x-at*1.5+q*1.3,0,$.z+q*1.5+at*1.3)},st=async($,Z)=>{!$||!$.length||(K(),await y(T.haram,W,Z,$.map(q=>q.text),"guide"),r.follow())},k=async $=>{r.player.frozen=!0,_([]),await a.fade(!0,$,.7),T.bounds=T.MAIN,r.world.bounds=T.bounds,r.teleport(T.townAt.x,T.townAt.z,T.townAt.yaw),K(),r.clearLabels(),g(T.names),await r.wait(1),await a.fade(!1,"",.6)},V=async()=>{r.player.frozen=!0,_([]),await a.fade(!0,"\uBC84\uC2A4\uB97C \uD0C0\uACE0 \uC6D0\uC131\uC655\uB989(\uAD18\uB989)\uC73C\uB85C \uAC00\uB294 \uC911\u2026",.7),T.bounds=T.KR,r.world.bounds=T.bounds,r.teleport(T.krAt.x,T.krAt.z,Math.PI),K(),r.clearLabels(),g(T.names),await r.wait(1),await a.fade(!1,"",.6)};if(A.intro){let $=Li.sites.filter(Z=>A.done[Z.id]).pop();if($&&$.id==="kr")T.bounds=T.KR,r.teleport(T.sites.kr.zone.x,T.sites.kr.zone.z+2,Math.PI);else{T.bounds=T.MAIN,r.world.bounds=T.bounds;let Z=$?T.sites[$.id].zone:T.townAt;r.teleport(Z.x,Z.z+($?3:0),Math.PI)}K()}return c.tickHook=$=>{let Z=T.haram,q=r.player;if(!Z.visible||r.world!==T)return;let at=Z.userData.person;if(at.talk)return;let ft=Math.sin(q.yaw),yt=Math.cos(q.yaw),z=q.x-yt*1.4-ft*1,se=q.z+ft*1.4-yt*1,St=z-Z.position.x,Dt=se-Z.position.z,wt=Math.hypot(St,Dt);if(wt>30){Z.position.set(z,0,se);return}if(wt>.9&&!q.frozen){let Xt=Math.min(q.speed*1.08,wt*3)*$;Z.position.x+=St/wt*Xt,Z.position.z+=Dt/wt*Xt,Z.rotation.y=Math.atan2(St,Dt),at.mode="walk"}else at.mode="idle"},U.intro=async $=>{let Z=T.statueAt;r.cam.fpos.set(Z.x-5.2,3.1,Z.z+2.2),r.cam.flook.set(Z.x,3,Z.z),r.cam.mode="focus",r.cam.snap=!0,a.task("\uC6D0\uC131\uC655\uB989 \uC55E. \uD558\uB78C\uC774 \uB3CC\uC0AC\uB78C \uC55E\uC5D0\uC11C \uBD80\uB978\uB2E4"),await r.wait(2.6),await y(T.haram,W,"gj_i",$.intro.slice(0,1).map(q=>q.text),"guide"),r.cam.fpos.set(Z.x-3.4,3.3,Z.z+.6),r.cam.flook.set(Z.x,3.1,Z.z),r.cam.mode="focus";for(let q=1;q<3;q++)await a.line(W,$.intro[q].text,"gj_i"+(q+1),"guide");a.hideDlg(),await y(T.haram,W,"gj_i3_",$.intro.slice(3).map(q=>q.text),"guide"),await k("\uBC84\uC2A4\uB97C \uD0C0\uACE0 \uC2DC\uB0B4 \uB300\uB989\uC6D0 \uC55E\uC73C\uB85C \uAC00\uB294 \uC911\u2026"),r.follow()},U.goto=async $=>{let Z=$[0],q=T.sites[Z.id];if(p(),c.rv&&Li.geo[Z.id]){r.player.frozen=!0,T.haram.visible=!1,n("hud").classList.add("rv"),Z.bus?await a.fade(!0,"\uBC84\uC2A4\uB97C \uD0C0\uACE0 \uC6D0\uC131\uC655\uB989(\uAD18\uB989)\uC73C\uB85C \uAC00\uB294 \uC911\u2026",.9):await a.fade(!0,Z.name+" \uADFC\uCC98\uB85C \uAC00\uB294 \uC911\u2026",.6);let at=c.rv.walk(Li.geo[Z.id],Z.name+" \uC55E\uAE4C\uC9C0 \uC2E4\uC81C \uAC70\uB9AC\uB97C \uAC78\uC5B4\uAC00\uC138\uC694");await r.wait(.8),await a.fade(!1,"",.5);let ft=await at;if(n("hud").classList.remove("rv"),Z.bus?(T.bounds=T.KR,r.world.bounds=T.bounds):(T.bounds=T.MAIN,r.world.bounds=T.bounds),r.teleport(q.zone.x,q.zone.z+1.5,Math.PI),r.clearLabels(),g(T.names),ft==="ok")return Z;a.toast("3D \uAC70\uB9AC\uB85C \uAC78\uC5B4\uAC00\uC694",3)}for(;;){p();let at=T.bounds===T.KR,ft,yt;if(Z.bus&&!at?(ft=[T.busStop],yt=["bus"],a.task(Z.go)):(ft=[q.zone],yt=[Z.id],a.task(Z.bus?"\uC18C\uB098\uBB34 \uC232\uAE38\uC744 \uB530\uB77C \uC6D0\uC131\uC655\uB989 \uC55E \uBE5B\uAE30\uB465\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694":Z.go)),_(ft.map(se=>({x:se.x,z:se.z}))),await d(yt)==="bus"){await V();continue}return Z}},U.leave=async($,Z)=>{$.line&&(Z.lines[$.line]=1,U.save(Z),await a.boardShow(Li.board,Z.lines,$.line)),await st($.back,"gj_"+$.id+"_k")},U.final=async($,Z)=>{let q=$.final;for(p(),_([]),r.player.frozen=!0,a.task(q.go),await st(q.pre,"gj_fp");;){let ft=await a.pick(q.pick.ask,q.pick.opts),yt=q.pick.opts.find(z=>z.id===ft);if(yt.ok)break;a.sfx("no"),await st(yt.no,"gj_fn_"+ft+"_")}a.sfx("ok"),await st(q.say,"gj_f");let at=await a.final($,Z);return await st(q.after,"gj_fa"),at},U}function E(A){let T=Kh(),D=Jh(),U=fc();T.spin.push(D.userData.prop);let W={},K=null,st=(Z,q)=>{let at=T.routes[Z];at.visible=!0,c.routesOn[Z]=Zh[Z];let ft=at.userData.count;return q?r.tween(q,yt=>at.geometry.setDrawRange(0,Math.floor(ft*yt/3)*3)):(at.geometry.setDrawRange(0,ft),Promise.resolve())};for(let Z in A.done)st(Z,0);let k=Z=>{r.setWorld(T,D),Z&&r.teleport(Z.x,Z.z+3,Math.PI/2);for(let q of T.names){let at=r.addLabel(q[0],{x:q[1],y:q[3],z:q[2]},q[4]?"city big":"city");at.max=9999}K=null};k(null);let V=M(Z=>W[Z.id].site);V.intro=async Z=>{r.focusPoint(-10,0,10,70,110),await v(Z.intro,"mk_i","guide"),r.follow()},V.goto=async Z=>{let q=Z[0],at=T.sitesAt[q.id];p(),a.task(q.go),_([{x:at.x,z:at.z,s:1.6,near:6}]),await d([q.id]),_([]);let ft=r.player,yt=ft.y;r.focusPoint(at.x,0,at.z,16,20),await r.tween(1.6,se=>{ft.y=yt*(1-se*.85),ft.x+=(at.x-ft.x)*.08,ft.z+=(at.z-ft.z)*.08}),a.sfx("land"),await a.fade(!0,q.city+"\uC5D0 \uB0B4\uB9BD\uB2C8\uB2E4",.7),ft.y=yt;let z=W[q.id]||(W[q.id]=eu[q.id]());return K=z,r.setWorld(z,U),g(z.names),await r.wait(.5),await a.fade(!1,"",.6),a.task(q.walk),_([{x:z.site.zone.x,z:z.site.zone.z}]),await d([q.id]),q},V.leave=async Z=>{r.player.frozen=!0,await a.fade(!0,"\uB2E4\uC2DC \uD558\uB298\uB85C\u2026",.7),k(T.sitesAt[Z.id]),r.player.frozen=!0,await r.wait(.4),await a.fade(!1,"",.6);let q=T.sitesAt[Z.id];r.focusPoint(q.x+(Z.id==="js"?-20:10),0,q.z+20,60,100),a.task($h[Z.id]+"\uC774(\uAC00) \uC9C0\uB3C4\uC5D0 \uADF8\uB824\uC9D1\uB2C8\uB2E4");let at=st(Z.id,3);await v([{who:"\uAE30\uC7A5",text:Z.back}],"mk_"+Z.id+"_b","guide"),await at,r.follow()};let $=V.final;return V.final=async(Z,q)=>(r.player.frozen=!0,a.task(Z.final.go),r.focusPoint(-5,0,20,80,130),await r.wait(1.6),$(Z,q)),V}async function X(A,T){if(c.running)return;c.running=!0,a.initAudio();let D=pc[A];c.stage=D;let U=!T&&c.save[A]&&!c.save[A].end?c.save[A]:oa();U.done||(U=oa()),c.st=U,c.save[A]=U,a.show("title",!1),a.show("hud",!0),e.body.classList.add("play","st-"+A),a.book(Object.keys(U.done).length,D.sites.length);let W=A==="gj"?I(U):E(U);c.api=W;try{await Ih(D,W,U)}catch(K){if(i.onError)i.onError(K);else throw K}}c.rv=null;try{let A=t.KAKAO_KEY||"";A&&!i.renderer&&Uh(t,A).then(T=>{if(T){c.rv=new la(t,T,a);let D=n("rvState");D&&(D.textContent="\uC2E4\uC81C \uAC70\uB9AC(\uB85C\uB4DC\uBDF0) \uCF1C\uC9D0")}})}catch(A){}for(let A in pc){let T=pc[A],D=c.save[A],U=D&&D.done?Object.keys(D.done).length:0,W=n("go-"+A);W.querySelector(".pg").textContent=U?D.end?"\uB05D\uAE4C\uC9C0 \uD588\uC5B4\uC694 \xB7 \uBCC4 "+Object.values(D.stars).reduce((K,st)=>K+st,0):"\uCE74\uB4DC "+U+"/"+T.sites.length+" \xB7 \uC774\uC5B4\uC11C \uD558\uAE30":"",W.addEventListener("click",()=>X(A,!1))}{let A=Object.keys(c.save).some(D=>c.save[D]&&c.save[D].intro),T=n("resetBtn");T.hidden=!A,T.addEventListener("click",()=>{c.save={},h(),o()})}let L=0,G=0,H=A=>{let T=L?(A-L)/1e3:.016;if(L=A,G++,c.tickHook&&c.tickHook(Math.min(T,.05)),r.step(T),r.render(),T>0&&G>30&&G<400&&(c.slow=(c.slow||0)*.95+(T>.045?1:0),c.slow>12&&r.lowQuality()),c.stage){let D=r.player,U=c.targets,W=null,K=1e9;for(let $ of U){let Z=Math.hypot($.x-D.x,$.z-D.z);Z<K&&(K=Z,W=$)}a.arrow(D,D.frozen||c.noArrow?null:W,D.mode==="walk"?r.cam.yaw:null),G%4===0&&a.drawMini(r.world,D,U,c.routesOn);let st=n("mini"),k=r.world&&r.world.mini&&r.world.mini.bounds,V=!!(k&&D.x>k.minx-30&&D.x<k.maxx+30);st.hidden===V&&(st.hidden=!V)}i.raf(H)};return i.raf(H),c.start=X,c.beatsOf=hc,c.waitInfo=()=>({zone:c.zoneWait&&c.zoneWait.ids,item:!!c.itemWait}),c}try{iu({window,raf:i=>requestAnimationFrame(i),onError:i=>console.error(i)})}catch(i){let t=document.createElement("div");t.id="err",t.textContent="\uC774 \uAE30\uAE30\uC5D0\uC11C\uB294 3D \uD654\uBA74\uC744 \uC5F4 \uC218 \uC5C6\uC5B4\uC694. \uB2E4\uB978 \uBE0C\uB77C\uC6B0\uC800(\uD06C\uB86C)\uB85C \uC5F4\uC5B4 \uBCF4\uC138\uC694.",document.body.appendChild(t),console.error(i)}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
