/* © 2026 CA Kunal Jhunjhunwala. All rights reserved. Unauthorised copying, modification or redistribution is prohibited. | Developed by CA Kunal Jhunjhunwala | AI Trainer and Educator */
var uy=0,Vp=1,fy=2;var v0=1,dy=2,Ss=3,Ys=0,Qn=1,jn=2;var Qi=0,yo=1,$s=2,Gp=3,Hp=4,py=5,Sr=100,my=101,gy=102,Wp=103,Xp=104,_y=200,yy=201,vy=202,xy=203,Fu=204,ku=205,by=206,My=207,Sy=208,Ty=209,wy=210,Ey=211,Ay=212,Cy=213,Ry=214,Py=0,Ly=1,Iy=2,sc=3,Dy=4,Uy=5,Ny=6,Oy=7,x0=0,Fy=1,ky=2,Ws=0,Sf=1,Tf=2,wf=3,Va=4,By=5,Ef=6;var b0=300,bo=301,Mo=302,Bu=303,zu=304,Ic=306,La=1e3,ki=1001,Vu=1002,qn=1003,qp=1004;var nu=1005;var xi=1006,zy=1007;var Ia=1008;var Xs=1009,Vy=1010,Gy=1011,Af=1012,M0=1013,Gs=1014,Hs=1015,zi=1016,S0=1017,T0=1018,Er=1020,Hy=1021,Bi=1023,Wy=1024,Xy=1025,Ar=1026,So=1027,qy=1028,w0=1029,Yy=1030,E0=1031,A0=1033,iu=33776,su=33777,ru=33778,ou=33779,Yp=35840,$p=35841,Zp=35842,Jp=35843,C0=36196,Kp=37492,jp=37496,Qp=37808,tm=37809,em=37810,nm=37811,im=37812,sm=37813,rm=37814,om=37815,am=37816,lm=37817,cm=37818,hm=37819,um=37820,fm=37821,au=36492,dm=36494,pm=36495,$y=36283,mm=36284,gm=36285,_m=36286;var rc=2300,oc=2301,lu=2302,ym=2400,vm=2401,xm=2402;var R0=3e3,Cr=3001,Zy=3200,Jy=3201,P0=0,Ky=1,bi="",bn="srgb",As="srgb-linear",Cf="display-p3",Dc="display-p3-linear",ac="linear",ke="srgb",lc="rec709",cc="p3";var Zr=7680;var bm=519,jy=512,Qy=513,tv=514,L0=515,ev=516,nv=517,iv=518,sv=519,Gu=35044;var Mm="300 es",Hu=1035,Es=2e3,hc=2001,Zs=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cu=Math.PI/180,Wu=180/Math.PI;function qs(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[e&255]+Fn[e>>8&255]+Fn[e>>16&255]+Fn[e>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[n&63|128]+Fn[n>>8&255]+"-"+Fn[n>>16&255]+Fn[n>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function Kn(e,t,n){return Math.max(t,Math.min(n,e))}function rv(e,t){return(e%t+t)%t}function hu(e,t,n){return(1-n)*e+n*t}function Sm(e){return(e&e-1)===0&&e!==0}function Xu(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function ws(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Be(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var zt=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Kn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ge=class e{constructor(t,n,i,s,r,o,a,c,u){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,u)}set(t,n,i,s,r,o,a,c,u){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=n,d[4]=r,d[5]=c,d[6]=i,d[7]=o,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],c=i[6],u=i[1],d=i[4],g=i[7],m=i[2],v=i[5],x=i[8],M=s[0],y=s[3],p=s[6],L=s[1],T=s[4],b=s[7],B=s[2],I=s[5],D=s[8];return r[0]=o*M+a*L+c*B,r[3]=o*y+a*T+c*I,r[6]=o*p+a*b+c*D,r[1]=u*M+d*L+g*B,r[4]=u*y+d*T+g*I,r[7]=u*p+d*b+g*D,r[2]=m*M+v*L+x*B,r[5]=m*y+v*T+x*I,r[8]=m*p+v*b+x*D,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],u=t[7],d=t[8];return n*o*d-n*a*u-i*r*d+i*a*c+s*r*u-s*o*c}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],u=t[7],d=t[8],g=d*o-a*u,m=a*c-d*r,v=u*r-o*c,x=n*g+i*m+s*v;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=g*M,t[1]=(s*u-d*i)*M,t[2]=(a*i-s*o)*M,t[3]=m*M,t[4]=(d*n-s*c)*M,t[5]=(s*r-a*n)*M,t[6]=v*M,t[7]=(i*c-u*n)*M,t[8]=(o*n-i*r)*M,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){let c=Math.cos(r),u=Math.sin(r);return this.set(i*c,i*u,-i*(c*o+u*a)+o+t,-s*u,s*c,-s*(-u*o+c*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(uu.makeScale(t,n)),this}rotate(t){return this.premultiply(uu.makeRotation(-t)),this}translate(t,n){return this.premultiply(uu.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uu=new ge;function I0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function uc(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function ov(){let e=uc("canvas");return e.style.display="block",e}var Tm={};function Ra(e){e in Tm||(Tm[e]=!0,console.warn(e))}var wm=new ge().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Em=new ge().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Rl={[As]:{transfer:ac,primaries:lc,toReference:e=>e,fromReference:e=>e},[bn]:{transfer:ke,primaries:lc,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[Dc]:{transfer:ac,primaries:cc,toReference:e=>e.applyMatrix3(Em),fromReference:e=>e.applyMatrix3(wm)},[Cf]:{transfer:ke,primaries:cc,toReference:e=>e.convertSRGBToLinear().applyMatrix3(Em),fromReference:e=>e.applyMatrix3(wm).convertLinearToSRGB()}},av=new Set([As,Dc]),Le={enabled:!0,_workingColorSpace:As,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!av.has(e))throw new Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;let i=Rl[t].toReference,s=Rl[n].fromReference;return s(i(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return Rl[e].primaries},getTransfer:function(e){return e===bi?ac:Rl[e].transfer}};function vo(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function fu(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Jr,fc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Jr===void 0&&(Jr=uc("canvas")),Jr.width=t.width,Jr.height=t.height;let i=Jr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Jr}return n.width>2048||n.height>2048?(console.warn("R.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=uc("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vo(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(vo(n[i]/255)*255):n[i]=vo(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("R.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lv=0,dc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=qs(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(du(s[o].image)):r.push(du(s[o]))}else r=du(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function du(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?fc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("R.Texture: Unable to serialize Texture."),{})}var cv=0,Mi=class e extends Zs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=ki,s=ki,r=xi,o=Ia,a=Bi,c=Xs,u=e.DEFAULT_ANISOTROPY,d=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=qs(),this.name="",this.source=new dc(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof d=="string"?this.colorSpace=d:(Ra("R.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=d===Cr?bn:bi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==b0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case La:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case Vu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case La:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case Vu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ra("R.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===bn?Cr:R0}set encoding(t){Ra("R.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Cr?bn:bi}};Mi.DEFAULT_IMAGE=null;Mi.DEFAULT_MAPPING=b0;Mi.DEFAULT_ANISOTROPY=1;var Ze=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,c=t.elements,u=c[0],d=c[4],g=c[8],m=c[1],v=c[5],x=c[9],M=c[2],y=c[6],p=c[10];if(Math.abs(d-m)<.01&&Math.abs(g-M)<.01&&Math.abs(x-y)<.01){if(Math.abs(d+m)<.1&&Math.abs(g+M)<.1&&Math.abs(x+y)<.1&&Math.abs(u+v+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let T=(u+1)/2,b=(v+1)/2,B=(p+1)/2,I=(d+m)/4,D=(g+M)/4,J=(x+y)/4;return T>b&&T>B?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=I/i,r=D/i):b>B?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=I/s,r=J/s):B<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),i=D/r,s=J/r),this.set(i,s,r,n),this}let L=Math.sqrt((y-x)*(y-x)+(g-M)*(g-M)+(m-d)*(m-d));return Math.abs(L)<.001&&(L=1),this.x=(y-x)/L,this.y=(g-M)/L,this.z=(m-d)/L,this.w=Math.acos((u+v+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qu=class extends Zs{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new Ze(0,0,t,n),this.scissorTest=!1,this.viewport=new Ze(0,0,t,n);let s={width:t,height:n,depth:1};i.encoding!==void 0&&(Ra("R.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Cr?bn:bi),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Mi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,n,i=1){(this.width!==t||this.height!==n||this.depth!==i)&&(this.width=t,this.height=n,this.depth=i,this.texture.image.width=t,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);return this.texture.source=new dc(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends qu{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},pc=class extends Mi{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yu=class extends Mi{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Js=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let c=i[s+0],u=i[s+1],d=i[s+2],g=i[s+3],m=r[o+0],v=r[o+1],x=r[o+2],M=r[o+3];if(a===0){t[n+0]=c,t[n+1]=u,t[n+2]=d,t[n+3]=g;return}if(a===1){t[n+0]=m,t[n+1]=v,t[n+2]=x,t[n+3]=M;return}if(g!==M||c!==m||u!==v||d!==x){let y=1-a,p=c*m+u*v+d*x+g*M,L=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let B=Math.sqrt(T),I=Math.atan2(B,p*L);y=Math.sin(y*I)/B,a=Math.sin(a*I)/B}let b=a*L;if(c=c*y+m*b,u=u*y+v*b,d=d*y+x*b,g=g*y+M*b,y===1-a){let B=1/Math.sqrt(c*c+u*u+d*d+g*g);c*=B,u*=B,d*=B,g*=B}}t[n]=c,t[n+1]=u,t[n+2]=d,t[n+3]=g}static multiplyQuaternionsFlat(t,n,i,s,r,o){let a=i[s],c=i[s+1],u=i[s+2],d=i[s+3],g=r[o],m=r[o+1],v=r[o+2],x=r[o+3];return t[n]=a*x+d*g+c*v-u*m,t[n+1]=c*x+d*m+u*g-a*v,t[n+2]=u*x+d*v+a*m-c*g,t[n+3]=d*x-a*g-c*m-u*v,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,u=a(i/2),d=a(s/2),g=a(r/2),m=c(i/2),v=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=m*d*g+u*v*x,this._y=u*v*g-m*d*x,this._z=u*d*x+m*v*g,this._w=u*d*g-m*v*x;break;case"YXZ":this._x=m*d*g+u*v*x,this._y=u*v*g-m*d*x,this._z=u*d*x-m*v*g,this._w=u*d*g+m*v*x;break;case"ZXY":this._x=m*d*g-u*v*x,this._y=u*v*g+m*d*x,this._z=u*d*x+m*v*g,this._w=u*d*g-m*v*x;break;case"ZYX":this._x=m*d*g-u*v*x,this._y=u*v*g+m*d*x,this._z=u*d*x-m*v*g,this._w=u*d*g+m*v*x;break;case"YZX":this._x=m*d*g+u*v*x,this._y=u*v*g+m*d*x,this._z=u*d*x-m*v*g,this._w=u*d*g-m*v*x;break;case"XZY":this._x=m*d*g-u*v*x,this._y=u*v*g-m*d*x,this._z=u*d*x+m*v*g,this._w=u*d*g+m*v*x;break;default:console.warn("R.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],c=n[9],u=n[2],d=n[6],g=n[10],m=i+a+g;if(m>0){let v=.5/Math.sqrt(m+1);this._w=.25/v,this._x=(d-c)*v,this._y=(r-u)*v,this._z=(o-s)*v}else if(i>a&&i>g){let v=2*Math.sqrt(1+i-a-g);this._w=(d-c)/v,this._x=.25*v,this._y=(s+o)/v,this._z=(r+u)/v}else if(a>g){let v=2*Math.sqrt(1+a-i-g);this._w=(r-u)/v,this._x=(s+o)/v,this._y=.25*v,this._z=(c+d)/v}else{let v=2*Math.sqrt(1+g-i-a);this._w=(o-s)/v,this._x=(r+u)/v,this._y=(c+d)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kn(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,c=n._y,u=n._z,d=n._w;return this._x=i*d+o*a+s*u-r*c,this._y=s*d+o*c+r*a-i*u,this._z=r*d+o*u+i*c-s*a,this._w=o*d-i*a-s*c-r*u,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let v=1-n;return this._w=v*o+n*this._w,this._x=v*i+n*this._x,this._y=v*s+n*this._y,this._z=v*r+n*this._z,this.normalize(),this}let u=Math.sqrt(c),d=Math.atan2(u,a),g=Math.sin((1-n)*d)/u,m=Math.sin(n*d)/u;return this._w=o*g+this._w*m,this._x=i*g+this._x*m,this._y=s*g+this._y*m,this._z=r*g+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=Math.random(),n=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(n*Math.cos(s),i*Math.sin(r),i*Math.cos(r),n*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Am.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Am.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,u=2*(o*s-a*i),d=2*(a*n-r*s),g=2*(r*i-o*n);return this.x=n+c*u+o*g-a*d,this.y=i+c*d+a*u-r*g,this.z=s+c*g+r*d-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,c=n.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return pu.copy(this).projectOnVector(t),this.sub(pu)}reflect(t){return this.sub(pu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Kn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pu=new F,Am=new Js,Rr=class{constructor(t=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Ni.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Ni.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Ni.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pl.copy(i.boundingBox)),Pl.applyMatrix4(t.matrixWorld),this.union(Pl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ba),Ll.subVectors(this.max,ba),Kr.subVectors(t.a,ba),jr.subVectors(t.b,ba),Qr.subVectors(t.c,ba),Fs.subVectors(jr,Kr),ks.subVectors(Qr,jr),yr.subVectors(Kr,Qr);let n=[0,-Fs.z,Fs.y,0,-ks.z,ks.y,0,-yr.z,yr.y,Fs.z,0,-Fs.x,ks.z,0,-ks.x,yr.z,0,-yr.x,-Fs.y,Fs.x,0,-ks.y,ks.x,0,-yr.y,yr.x,0];return!mu(n,Kr,jr,Qr,Ll)||(n=[1,0,0,0,1,0,0,0,1],!mu(n,Kr,jr,Qr,Ll))?!1:(Il.crossVectors(Fs,ks),n=[Il.x,Il.y,Il.z],mu(n,Kr,jr,Qr,Ll))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ys),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ys=[new F,new F,new F,new F,new F,new F,new F,new F],Ni=new F,Pl=new Rr,Kr=new F,jr=new F,Qr=new F,Fs=new F,ks=new F,yr=new F,ba=new F,Ll=new F,Il=new F,vr=new F;function mu(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){vr.fromArray(e,r);let a=s.x*Math.abs(vr.x)+s.y*Math.abs(vr.y)+s.z*Math.abs(vr.z),c=t.dot(vr),u=n.dot(vr),d=i.dot(vr);if(Math.max(-Math.max(c,u,d),Math.min(c,u,d))>a)return!1}return!0}var hv=new Rr,Ma=new F,gu=new F,Pr=class{constructor(t=new F,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):hv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ma.subVectors(t,this.center);let n=Ma.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Ma,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ma.copy(t.center).add(gu)),this.expandByPoint(Ma.copy(t.center).sub(gu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},vs=new F,_u=new F,Dl=new F,Bs=new F,yu=new F,Ul=new F,vu=new F,To=class{constructor(t=new F,n=new F(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vs)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=vs.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(vs.copy(this.origin).addScaledVector(this.direction,n),vs.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){_u.copy(t).add(n).multiplyScalar(.5),Dl.copy(n).sub(t).normalize(),Bs.copy(this.origin).sub(_u);let r=t.distanceTo(n)*.5,o=-this.direction.dot(Dl),a=Bs.dot(this.direction),c=-Bs.dot(Dl),u=Bs.lengthSq(),d=Math.abs(1-o*o),g,m,v,x;if(d>0)if(g=o*c-a,m=o*a-c,x=r*d,g>=0)if(m>=-x)if(m<=x){let M=1/d;g*=M,m*=M,v=g*(g+o*m+2*a)+m*(o*g+m+2*c)+u}else m=r,g=Math.max(0,-(o*m+a)),v=-g*g+m*(m+2*c)+u;else m=-r,g=Math.max(0,-(o*m+a)),v=-g*g+m*(m+2*c)+u;else m<=-x?(g=Math.max(0,-(-o*r+a)),m=g>0?-r:Math.min(Math.max(-r,-c),r),v=-g*g+m*(m+2*c)+u):m<=x?(g=0,m=Math.min(Math.max(-r,-c),r),v=m*(m+2*c)+u):(g=Math.max(0,-(o*r+a)),m=g>0?r:Math.min(Math.max(-r,-c),r),v=-g*g+m*(m+2*c)+u);else m=o>0?-r:r,g=Math.max(0,-(o*m+a)),v=-g*g+m*(m+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(_u).addScaledVector(Dl,m),v}intersectSphere(t,n){vs.subVectors(t.center,this.origin);let i=vs.dot(this.direction),s=vs.dot(vs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,c,u=1/this.direction.x,d=1/this.direction.y,g=1/this.direction.z,m=this.origin;return u>=0?(i=(t.min.x-m.x)*u,s=(t.max.x-m.x)*u):(i=(t.max.x-m.x)*u,s=(t.min.x-m.x)*u),d>=0?(r=(t.min.y-m.y)*d,o=(t.max.y-m.y)*d):(r=(t.max.y-m.y)*d,o=(t.min.y-m.y)*d),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),g>=0?(a=(t.min.z-m.z)*g,c=(t.max.z-m.z)*g):(a=(t.max.z-m.z)*g,c=(t.min.z-m.z)*g),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,vs)!==null}intersectTriangle(t,n,i,s,r){yu.subVectors(n,t),Ul.subVectors(i,t),vu.crossVectors(yu,Ul);let o=this.direction.dot(vu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bs.subVectors(this.origin,t);let c=a*this.direction.dot(Ul.crossVectors(Bs,Ul));if(c<0)return null;let u=a*this.direction.dot(yu.cross(Bs));if(u<0||c+u>o)return null;let d=-a*Bs.dot(vu);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class e{constructor(t,n,i,s,r,o,a,c,u,d,g,m,v,x,M,y){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,u,d,g,m,v,x,M,y)}set(t,n,i,s,r,o,a,c,u,d,g,m,v,x,M,y){let p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=u,p[6]=d,p[10]=g,p[14]=m,p[3]=v,p[7]=x,p[11]=M,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/to.setFromMatrixColumn(t,0).length(),r=1/to.setFromMatrixColumn(t,1).length(),o=1/to.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),u=Math.sin(s),d=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let m=o*d,v=o*g,x=a*d,M=a*g;n[0]=c*d,n[4]=-c*g,n[8]=u,n[1]=v+x*u,n[5]=m-M*u,n[9]=-a*c,n[2]=M-m*u,n[6]=x+v*u,n[10]=o*c}else if(t.order==="YXZ"){let m=c*d,v=c*g,x=u*d,M=u*g;n[0]=m+M*a,n[4]=x*a-v,n[8]=o*u,n[1]=o*g,n[5]=o*d,n[9]=-a,n[2]=v*a-x,n[6]=M+m*a,n[10]=o*c}else if(t.order==="ZXY"){let m=c*d,v=c*g,x=u*d,M=u*g;n[0]=m-M*a,n[4]=-o*g,n[8]=x+v*a,n[1]=v+x*a,n[5]=o*d,n[9]=M-m*a,n[2]=-o*u,n[6]=a,n[10]=o*c}else if(t.order==="ZYX"){let m=o*d,v=o*g,x=a*d,M=a*g;n[0]=c*d,n[4]=x*u-v,n[8]=m*u+M,n[1]=c*g,n[5]=M*u+m,n[9]=v*u-x,n[2]=-u,n[6]=a*c,n[10]=o*c}else if(t.order==="YZX"){let m=o*c,v=o*u,x=a*c,M=a*u;n[0]=c*d,n[4]=M-m*g,n[8]=x*g+v,n[1]=g,n[5]=o*d,n[9]=-a*d,n[2]=-u*d,n[6]=v*g+x,n[10]=m-M*g}else if(t.order==="XZY"){let m=o*c,v=o*u,x=a*c,M=a*u;n[0]=c*d,n[4]=-g,n[8]=u*d,n[1]=m*g+M,n[5]=o*d,n[9]=v*g-x,n[2]=x*g-v,n[6]=a*d,n[10]=M*g+m}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uv,t,fv)}lookAt(t,n,i){let s=this.elements;return oi.subVectors(t,n),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),zs.crossVectors(i,oi),zs.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),zs.crossVectors(i,oi)),zs.normalize(),Nl.crossVectors(oi,zs),s[0]=zs.x,s[4]=Nl.x,s[8]=oi.x,s[1]=zs.y,s[5]=Nl.y,s[9]=oi.y,s[2]=zs.z,s[6]=Nl.z,s[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],c=i[8],u=i[12],d=i[1],g=i[5],m=i[9],v=i[13],x=i[2],M=i[6],y=i[10],p=i[14],L=i[3],T=i[7],b=i[11],B=i[15],I=s[0],D=s[4],J=s[8],A=s[12],w=s[1],Y=s[5],et=s[9],gt=s[13],k=s[2],$=s[6],tt=s[10],R=s[14],nt=s[3],K=s[7],it=s[11],ct=s[15];return r[0]=o*I+a*w+c*k+u*nt,r[4]=o*D+a*Y+c*$+u*K,r[8]=o*J+a*et+c*tt+u*it,r[12]=o*A+a*gt+c*R+u*ct,r[1]=d*I+g*w+m*k+v*nt,r[5]=d*D+g*Y+m*$+v*K,r[9]=d*J+g*et+m*tt+v*it,r[13]=d*A+g*gt+m*R+v*ct,r[2]=x*I+M*w+y*k+p*nt,r[6]=x*D+M*Y+y*$+p*K,r[10]=x*J+M*et+y*tt+p*it,r[14]=x*A+M*gt+y*R+p*ct,r[3]=L*I+T*w+b*k+B*nt,r[7]=L*D+T*Y+b*$+B*K,r[11]=L*J+T*et+b*tt+B*it,r[15]=L*A+T*gt+b*R+B*ct,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],u=t[13],d=t[2],g=t[6],m=t[10],v=t[14],x=t[3],M=t[7],y=t[11],p=t[15];return x*(+r*c*g-s*u*g-r*a*m+i*u*m+s*a*v-i*c*v)+M*(+n*c*v-n*u*m+r*o*m-s*o*v+s*u*d-r*c*d)+y*(+n*u*g-n*a*v-r*o*g+i*o*v+r*a*d-i*u*d)+p*(-s*a*d-n*c*g+n*a*m+s*o*g-i*o*m+i*c*d)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],u=t[7],d=t[8],g=t[9],m=t[10],v=t[11],x=t[12],M=t[13],y=t[14],p=t[15],L=g*y*u-M*m*u+M*c*v-a*y*v-g*c*p+a*m*p,T=x*m*u-d*y*u-x*c*v+o*y*v+d*c*p-o*m*p,b=d*M*u-x*g*u+x*a*v-o*M*v-d*a*p+o*g*p,B=x*g*c-d*M*c-x*a*m+o*M*m+d*a*y-o*g*y,I=n*L+i*T+s*b+r*B;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return t[0]=L*D,t[1]=(M*m*r-g*y*r-M*s*v+i*y*v+g*s*p-i*m*p)*D,t[2]=(a*y*r-M*c*r+M*s*u-i*y*u-a*s*p+i*c*p)*D,t[3]=(g*c*r-a*m*r-g*s*u+i*m*u+a*s*v-i*c*v)*D,t[4]=T*D,t[5]=(d*y*r-x*m*r+x*s*v-n*y*v-d*s*p+n*m*p)*D,t[6]=(x*c*r-o*y*r-x*s*u+n*y*u+o*s*p-n*c*p)*D,t[7]=(o*m*r-d*c*r+d*s*u-n*m*u-o*s*v+n*c*v)*D,t[8]=b*D,t[9]=(x*g*r-d*M*r-x*i*v+n*M*v+d*i*p-n*g*p)*D,t[10]=(o*M*r-x*a*r+x*i*u-n*M*u-o*i*p+n*a*p)*D,t[11]=(d*a*r-o*g*r-d*i*u+n*g*u+o*i*v-n*a*v)*D,t[12]=B*D,t[13]=(d*M*s-x*g*s+x*i*m-n*M*m-d*i*y+n*g*y)*D,t[14]=(x*a*s-o*M*s-x*i*c+n*M*c+o*i*y-n*a*y)*D,t[15]=(o*g*s-d*a*s+d*i*c-n*g*c-o*i*m+n*a*m)*D,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,c=t.z,u=r*o,d=r*a;return this.set(u*o+i,u*a-s*c,u*c+s*a,0,u*a+s*c,d*a+i,d*c-s*o,0,u*c-s*a,d*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,o=n._y,a=n._z,c=n._w,u=r+r,d=o+o,g=a+a,m=r*u,v=r*d,x=r*g,M=o*d,y=o*g,p=a*g,L=c*u,T=c*d,b=c*g,B=i.x,I=i.y,D=i.z;return s[0]=(1-(M+p))*B,s[1]=(v+b)*B,s[2]=(x-T)*B,s[3]=0,s[4]=(v-b)*I,s[5]=(1-(m+p))*I,s[6]=(y+L)*I,s[7]=0,s[8]=(x+T)*D,s[9]=(y-L)*D,s[10]=(1-(m+M))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,r=to.set(s[0],s[1],s[2]).length(),o=to.set(s[4],s[5],s[6]).length(),a=to.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Oi.copy(this);let u=1/r,d=1/o,g=1/a;return Oi.elements[0]*=u,Oi.elements[1]*=u,Oi.elements[2]*=u,Oi.elements[4]*=d,Oi.elements[5]*=d,Oi.elements[6]*=d,Oi.elements[8]*=g,Oi.elements[9]*=g,Oi.elements[10]*=g,n.setFromRotationMatrix(Oi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,n,i,s,r,o,a=Es){let c=this.elements,u=2*r/(n-t),d=2*r/(i-s),g=(n+t)/(n-t),m=(i+s)/(i-s),v,x;if(a===Es)v=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===hc)v=-o/(o-r),x=-o*r/(o-r);else throw new Error("R.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=g,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=Es){let c=this.elements,u=1/(n-t),d=1/(i-s),g=1/(o-r),m=(n+t)*u,v=(i+s)*d,x,M;if(a===Es)x=(o+r)*g,M=-2*g;else if(a===hc)x=r*g,M=-1*g;else throw new Error("R.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-v,c[2]=0,c[6]=0,c[10]=M,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},to=new F,Oi=new on,uv=new F(0,0,0),fv=new F(1,1,1),zs=new F,Nl=new F,oi=new F,Cm=new on,Rm=new Js,mc=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],u=s[5],d=s[9],g=s[2],m=s[6],v=s[10];switch(n){case"XYZ":this._y=Math.asin(Kn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,v),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Kn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,v),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-g,v),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(m,v),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Kn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(a,v));break;case"XZY":this._z=Math.asin(-Kn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,v),this._y=0);break;default:console.warn("R.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Cm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cm,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Rm.setFromEuler(this),this.setFromQuaternion(Rm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mc.DEFAULT_ORDER="XYZ";var Da=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dv=0,Pm=new F,eo=new Js,xs=new on,Ol=new F,Sa=new F,pv=new F,mv=new Js,Lm=new F(1,0,0),Im=new F(0,1,0),Dm=new F(0,0,1),gv={type:"added"},_v={type:"removed"},Rn=class e extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new mc,i=new Js,s=new F(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new on},normalMatrix:{value:new ge}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return eo.setFromAxisAngle(t,n),this.quaternion.multiply(eo),this}rotateOnWorldAxis(t,n){return eo.setFromAxisAngle(t,n),this.quaternion.premultiply(eo),this}rotateX(t){return this.rotateOnAxis(Lm,t)}rotateY(t){return this.rotateOnAxis(Im,t)}rotateZ(t){return this.rotateOnAxis(Dm,t)}translateOnAxis(t,n){return Pm.copy(t).applyQuaternion(this.quaternion),this.position.add(Pm.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Lm,t)}translateY(t){return this.translateOnAxis(Im,t)}translateZ(t){return this.translateOnAxis(Dm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Ol.copy(t):Ol.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(Sa,Ol,this.up):xs.lookAt(Ol,Sa,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),eo.setFromRotationMatrix(xs),this.quaternion.premultiply(eo.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("R.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(gv)):console.error("R.Object3D.add: object not an instance of R.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(_v)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xs.multiply(t.parent.matrixWorld)),t.applyMatrix4(xs),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,t,pv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,mv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++){let r=n[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let u=0,d=c.length;u<d;u++){let g=c[u];r(t.shapes,g)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(n){let a=o(t.geometries),c=o(t.materials),u=o(t.textures),d=o(t.images),g=o(t.shapes),m=o(t.skeletons),v=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),d.length>0&&(i.images=d),g.length>0&&(i.shapes=g),m.length>0&&(i.skeletons=m),v.length>0&&(i.animations=v),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let u in a){let d=a[u];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Rn.DEFAULT_UP=new F(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=new F,bs=new F,xu=new F,Ms=new F,no=new F,io=new F,Um=new F,bu=new F,Mu=new F,Su=new F,Fl=!1,wr=class e{constructor(t=new F,n=new F,i=new F){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Fi.subVectors(t,n),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){Fi.subVectors(s,n),bs.subVectors(i,n),xu.subVectors(t,n);let o=Fi.dot(Fi),a=Fi.dot(bs),c=Fi.dot(xu),u=bs.dot(bs),d=bs.dot(xu),g=o*u-a*a;if(g===0)return r.set(0,0,0),null;let m=1/g,v=(u*c-a*d)*m,x=(o*d-a*c)*m;return r.set(1-v-x,x,v)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Ms)===null?!1:Ms.x>=0&&Ms.y>=0&&Ms.x+Ms.y<=1}static getUV(t,n,i,s,r,o,a,c){return Fl===!1&&(console.warn("R.Triangle.getUV() has been renamed to R.Triangle.getInterpolation()."),Fl=!0),this.getInterpolation(t,n,i,s,r,o,a,c)}static getInterpolation(t,n,i,s,r,o,a,c){return this.getBarycoord(t,n,i,s,Ms)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ms.x),c.addScaledVector(o,Ms.y),c.addScaledVector(a,Ms.z),c)}static isFrontFacing(t,n,i,s){return Fi.subVectors(i,n),bs.subVectors(t,n),Fi.cross(bs).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),Fi.cross(bs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getUV(t,n,i,s,r){return Fl===!1&&(console.warn("R.Triangle.getUV() has been renamed to R.Triangle.getInterpolation()."),Fl=!0),e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,o,a;no.subVectors(s,i),io.subVectors(r,i),bu.subVectors(t,i);let c=no.dot(bu),u=io.dot(bu);if(c<=0&&u<=0)return n.copy(i);Mu.subVectors(t,s);let d=no.dot(Mu),g=io.dot(Mu);if(d>=0&&g<=d)return n.copy(s);let m=c*g-d*u;if(m<=0&&c>=0&&d<=0)return o=c/(c-d),n.copy(i).addScaledVector(no,o);Su.subVectors(t,r);let v=no.dot(Su),x=io.dot(Su);if(x>=0&&v<=x)return n.copy(r);let M=v*u-c*x;if(M<=0&&u>=0&&x<=0)return a=u/(u-x),n.copy(i).addScaledVector(io,a);let y=d*x-v*g;if(y<=0&&g-d>=0&&v-x>=0)return Um.subVectors(r,s),a=(g-d)/(g-d+(v-x)),n.copy(s).addScaledVector(Um,a);let p=1/(y+M+m);return o=M*p,a=m*p,n.copy(i).addScaledVector(no,o).addScaledVector(io,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},D0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vs={h:0,s:0,l:0},kl={h:0,s:0,l:0};function Tu(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Qt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=Le.workingColorSpace){return this.r=t,this.g=n,this.b=i,Le.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=Le.workingColorSpace){if(t=rv(t,1),n=Kn(n,0,1),i=Kn(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Tu(o,r,t+1/3),this.g=Tu(o,r,t),this.b=Tu(o,r,t-1/3)}return Le.toWorkingColorSpace(this,s),this}setStyle(t,n=bn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("R.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("R.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("R.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=bn){let i=D0[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("R.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vo(t.r),this.g=vo(t.g),this.b=vo(t.b),this}copyLinearToSRGB(t){return this.r=fu(t.r),this.g=fu(t.g),this.b=fu(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return Le.fromWorkingColorSpace(kn.copy(this),t),Math.round(Kn(kn.r*255,0,255))*65536+Math.round(Kn(kn.g*255,0,255))*256+Math.round(Kn(kn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Le.workingColorSpace){Le.fromWorkingColorSpace(kn.copy(this),n);let i=kn.r,s=kn.g,r=kn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,u,d=(a+o)/2;if(a===o)c=0,u=0;else{let g=o-a;switch(u=d<=.5?g/(o+a):g/(2-o-a),o){case i:c=(s-r)/g+(s<r?6:0);break;case s:c=(r-i)/g+2;break;case r:c=(i-s)/g+4;break}c/=6}return t.h=c,t.s=u,t.l=d,t}getRGB(t,n=Le.workingColorSpace){return Le.fromWorkingColorSpace(kn.copy(this),n),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=bn){Le.fromWorkingColorSpace(kn.copy(this),t);let n=kn.r,i=kn.g,s=kn.b;return t!==bn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Vs),this.setHSL(Vs.h+t,Vs.s+n,Vs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Vs),t.getHSL(kl);let i=hu(Vs.h,kl.h,n),s=hu(Vs.s,kl.s,n),r=hu(Vs.l,kl.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Qt;Qt.NAMES=D0;var yv=0,ts=class extends Zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=yo,this.side=Ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fu,this.blendDst=ku,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=sc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zr,this.stencilZFail=Zr,this.stencilZPass=Zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`R.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`R.Material: '${n}' is not a property of R.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yo&&(i.blending=this.blending),this.side!==Ys&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Fu&&(i.blendSrc=this.blendSrc),this.blendDst!==ku&&(i.blendDst=this.blendDst),this.blendEquation!==Sr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==sc&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(n){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ks=class extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=x0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var gn=new F,Bl=new zt,Un=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("R.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Gu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Hs,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("R.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Bl.fromBufferAttribute(this,n),Bl.applyMatrix3(t),this.setXY(n,Bl.x,Bl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)gn.fromBufferAttribute(this,n),gn.applyMatrix3(t),this.setXYZ(n,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)gn.fromBufferAttribute(this,n),gn.applyMatrix4(t),this.setXYZ(n,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)gn.fromBufferAttribute(this,n),gn.applyNormalMatrix(t),this.setXYZ(n,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)gn.fromBufferAttribute(this,n),gn.transformDirection(t),this.setXYZ(n,gn.x,gn.y,gn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=ws(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Be(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=ws(n,this.array)),n}setX(t,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=ws(n,this.array)),n}setY(t,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=ws(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=ws(n,this.array)),n}setW(t,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Be(n,this.array),i=Be(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=Be(n,this.array),i=Be(i,this.array),s=Be(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=Be(n,this.array),i=Be(i,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gu&&(t.usage=this.usage),t}};var gc=class extends Un{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var _c=class extends Un{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Mn=class extends Un{constructor(t,n,i){super(new Float32Array(t),n,i)}};var vv=0,vi=new on,wu=new Rn,so=new F,ai=new Rr,Ta=new Rr,Cn=new F,Pn=class e extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(I0(t)?_c:gc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ge().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,n,i){return vi.makeTranslation(t,n,i),this.applyMatrix4(vi),this}scale(t,n,i){return vi.makeScale(t,n,i),this.applyMatrix4(vi),this}lookAt(t){return wu.lookAt(t),wu.updateMatrix(),this.applyMatrix4(wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(t){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Mn(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rr);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('R.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('R.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pr);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('R.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){let a=n[r];Ta.setFromBufferAttribute(a),this.morphTargetsRelative?(Cn.addVectors(ai.min,Ta.min),ai.expandByPoint(Cn),Cn.addVectors(ai.max,Ta.max),ai.expandByPoint(Cn)):(ai.expandByPoint(Ta.min),ai.expandByPoint(Ta.max))}ai.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Cn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Cn));if(n)for(let r=0,o=n.length;r<o;r++){let a=n[r],c=this.morphTargetsRelative;for(let u=0,d=a.count;u<d;u++)Cn.fromBufferAttribute(a,u),c&&(so.fromBufferAttribute(t,u),Cn.add(so)),s=Math.max(s,i.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('R.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("R.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=n.position.array,r=n.normal.array,o=n.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Un(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,u=[],d=[];for(let w=0;w<a;w++)u[w]=new F,d[w]=new F;let g=new F,m=new F,v=new F,x=new zt,M=new zt,y=new zt,p=new F,L=new F;function T(w,Y,et){g.fromArray(s,w*3),m.fromArray(s,Y*3),v.fromArray(s,et*3),x.fromArray(o,w*2),M.fromArray(o,Y*2),y.fromArray(o,et*2),m.sub(g),v.sub(g),M.sub(x),y.sub(x);let gt=1/(M.x*y.y-y.x*M.y);isFinite(gt)&&(p.copy(m).multiplyScalar(y.y).addScaledVector(v,-M.y).multiplyScalar(gt),L.copy(v).multiplyScalar(M.x).addScaledVector(m,-y.x).multiplyScalar(gt),u[w].add(p),u[Y].add(p),u[et].add(p),d[w].add(L),d[Y].add(L),d[et].add(L))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let w=0,Y=b.length;w<Y;++w){let et=b[w],gt=et.start,k=et.count;for(let $=gt,tt=gt+k;$<tt;$+=3)T(i[$+0],i[$+1],i[$+2])}let B=new F,I=new F,D=new F,J=new F;function A(w){D.fromArray(r,w*3),J.copy(D);let Y=u[w];B.copy(Y),B.sub(D.multiplyScalar(D.dot(Y))).normalize(),I.crossVectors(J,Y);let gt=I.dot(d[w])<0?-1:1;c[w*4]=B.x,c[w*4+1]=B.y,c[w*4+2]=B.z,c[w*4+3]=gt}for(let w=0,Y=b.length;w<Y;++w){let et=b[w],gt=et.start,k=et.count;for(let $=gt,tt=gt+k;$<tt;$+=3)A(i[$+0]),A(i[$+1]),A(i[$+2])}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Un(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let m=0,v=i.count;m<v;m++)i.setXYZ(m,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,u=new F,d=new F,g=new F;if(t)for(let m=0,v=t.count;m<v;m+=3){let x=t.getX(m+0),M=t.getX(m+1),y=t.getX(m+2);s.fromBufferAttribute(n,x),r.fromBufferAttribute(n,M),o.fromBufferAttribute(n,y),d.subVectors(o,r),g.subVectors(s,r),d.cross(g),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,M),u.fromBufferAttribute(i,y),a.add(d),c.add(d),u.add(d),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(M,c.x,c.y,c.z),i.setXYZ(y,u.x,u.y,u.z)}else for(let m=0,v=n.count;m<v;m+=3)s.fromBufferAttribute(n,m+0),r.fromBufferAttribute(n,m+1),o.fromBufferAttribute(n,m+2),d.subVectors(o,r),g.subVectors(s,r),d.cross(g),i.setXYZ(m+0,d.x,d.y,d.z),i.setXYZ(m+1,d.x,d.y,d.z),i.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Cn.fromBufferAttribute(t,n),Cn.normalize(),t.setXYZ(n,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(a,c){let u=a.array,d=a.itemSize,g=a.normalized,m=new u.constructor(c.length*d),v=0,x=0;for(let M=0,y=c.length;M<y;M++){a.isInterleavedBufferAttribute?v=c[M]*a.data.stride+a.offset:v=c[M]*d;for(let p=0;p<d;p++)m[x++]=u[v++]}return new Un(m,d,g)}if(this.index===null)return console.warn("R.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],u=t(c,i);n.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let c=[],u=r[a];for(let d=0,g=u.length;d<g;d++){let m=u[d],v=t(m,i);c.push(v)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let u=o[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let c in i){let u=i[c];t.data.attributes[c]=u.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],d=[];for(let g=0,m=u.length;g<m;g++){let v=u[g];d.push(v.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(n));let s=t.attributes;for(let u in s){let d=s[u];this.setAttribute(u,d.clone(n))}let r=t.morphAttributes;for(let u in r){let d=[],g=r[u];for(let m=0,v=g.length;m<v;m++)d.push(g[m].clone(n));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,d=o.length;u<d;u++){let g=o[u];this.addGroup(g.start,g.count,g.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nm=new on,xr=new To,zl=new Pr,Om=new F,ro=new F,oo=new F,ao=new F,Eu=new F,Vl=new F,Gl=new zt,Hl=new zt,Wl=new zt,Fm=new F,km=new F,Bm=new F,Xl=new F,ql=new F,tn=class extends Rn{constructor(t=new Pn,n=new Ks){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Vl.set(0,0,0);for(let c=0,u=r.length;c<u;c++){let d=a[c],g=r[c];d!==0&&(Eu.fromBufferAttribute(g,t),o?Vl.addScaledVector(Eu,d):Vl.addScaledVector(Eu.sub(n),d))}n.add(Vl)}return n}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zl.copy(i.boundingSphere),zl.applyMatrix4(r),xr.copy(t.ray).recast(t.near),!(zl.containsPoint(xr.origin)===!1&&(xr.intersectSphere(zl,Om)===null||xr.origin.distanceToSquared(Om)>(t.far-t.near)**2))&&(Nm.copy(r).invert(),xr.copy(t.ray).applyMatrix4(Nm),!(i.boundingBox!==null&&xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,xr)))}_computeIntersections(t,n,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,u=r.attributes.uv,d=r.attributes.uv1,g=r.attributes.normal,m=r.groups,v=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=m.length;x<M;x++){let y=m[x],p=o[y.materialIndex],L=Math.max(y.start,v.start),T=Math.min(a.count,Math.min(y.start+y.count,v.start+v.count));for(let b=L,B=T;b<B;b+=3){let I=a.getX(b),D=a.getX(b+1),J=a.getX(b+2);s=Yl(this,p,t,i,u,d,g,I,D,J),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=y.materialIndex,n.push(s))}}else{let x=Math.max(0,v.start),M=Math.min(a.count,v.start+v.count);for(let y=x,p=M;y<p;y+=3){let L=a.getX(y),T=a.getX(y+1),b=a.getX(y+2);s=Yl(this,o,t,i,u,d,g,L,T,b),s&&(s.faceIndex=Math.floor(y/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,M=m.length;x<M;x++){let y=m[x],p=o[y.materialIndex],L=Math.max(y.start,v.start),T=Math.min(c.count,Math.min(y.start+y.count,v.start+v.count));for(let b=L,B=T;b<B;b+=3){let I=b,D=b+1,J=b+2;s=Yl(this,p,t,i,u,d,g,I,D,J),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=y.materialIndex,n.push(s))}}else{let x=Math.max(0,v.start),M=Math.min(c.count,v.start+v.count);for(let y=x,p=M;y<p;y+=3){let L=y,T=y+1,b=y+2;s=Yl(this,o,t,i,u,d,g,L,T,b),s&&(s.faceIndex=Math.floor(y/3),n.push(s))}}}};function xv(e,t,n,i,s,r,o,a){let c;if(t.side===Qn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ys,a),c===null)return null;ql.copy(a),ql.applyMatrix4(e.matrixWorld);let u=n.ray.origin.distanceTo(ql);return u<n.near||u>n.far?null:{distance:u,point:ql.clone(),object:e}}function Yl(e,t,n,i,s,r,o,a,c,u){e.getVertexPosition(a,ro),e.getVertexPosition(c,oo),e.getVertexPosition(u,ao);let d=xv(e,t,n,i,ro,oo,ao,Xl);if(d){s&&(Gl.fromBufferAttribute(s,a),Hl.fromBufferAttribute(s,c),Wl.fromBufferAttribute(s,u),d.uv=wr.getInterpolation(Xl,ro,oo,ao,Gl,Hl,Wl,new zt)),r&&(Gl.fromBufferAttribute(r,a),Hl.fromBufferAttribute(r,c),Wl.fromBufferAttribute(r,u),d.uv1=wr.getInterpolation(Xl,ro,oo,ao,Gl,Hl,Wl,new zt),d.uv2=d.uv1),o&&(Fm.fromBufferAttribute(o,a),km.fromBufferAttribute(o,c),Bm.fromBufferAttribute(o,u),d.normal=wr.getInterpolation(Xl,ro,oo,ao,Fm,km,Bm,new F),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let g={a,b:c,c:u,normal:new F,materialIndex:0};wr.getNormal(ro,oo,ao,g.normal),d.face=g}return d}var Lr=class e extends Pn{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],u=[],d=[],g=[],m=0,v=0;x("z","y","x",-1,-1,i,n,t,o,r,0),x("z","y","x",1,-1,i,n,-t,o,r,1),x("x","z","y",1,1,t,i,n,s,o,2),x("x","z","y",1,-1,t,i,-n,s,o,3),x("x","y","z",1,-1,t,n,i,s,r,4),x("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Mn(u,3)),this.setAttribute("normal",new Mn(d,3)),this.setAttribute("uv",new Mn(g,2));function x(M,y,p,L,T,b,B,I,D,J,A){let w=b/D,Y=B/J,et=b/2,gt=B/2,k=I/2,$=D+1,tt=J+1,R=0,nt=0,K=new F;for(let it=0;it<tt;it++){let ct=it*Y-gt;for(let Et=0;Et<$;Et++){let j=Et*w-et;K[M]=j*L,K[y]=ct*T,K[p]=k,u.push(K.x,K.y,K.z),K[M]=0,K[y]=0,K[p]=I>0?1:-1,d.push(K.x,K.y,K.z),g.push(Et/D),g.push(1-it/J),R+=1}}for(let it=0;it<J;it++)for(let ct=0;ct<D;ct++){let Et=m+ct+$*it,j=m+ct+$*(it+1),lt=m+(ct+1)+$*(it+1),yt=m+(ct+1)+$*it;c.push(Et,j,yt),c.push(j,lt,yt),nt+=6}a.addGroup(v,nt,A),v+=nt,m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function wo(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function Xn(e){let t={};for(let n=0;n<e.length;n++){let i=wo(e[n]);for(let s in i)t[s]=i[s]}return t}function bv(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function U0(e){return e.getRenderTarget()===null?e.outputColorSpace:Le.workingColorSpace}var js={clone:wo,merge:Xn},Mv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mv,this.fragmentShader=Sv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wo(t.uniforms),this.uniformsGroups=bv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},yc=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=Es}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bn=class extends yc{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Wu*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wu*2*Math.atan(Math.tan(cu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(cu*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/c,n-=o.offsetY*i/u,s*=o.width/c,i*=o.height/u}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},lo=-90,co=1,$u=class extends Rn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(lo,co,t,n);s.layers=this.layers,this.add(s);let r=new Bn(lo,co,t,n);r.layers=this.layers,this.add(r);let o=new Bn(lo,co,t,n);o.layers=this.layers,this.add(o);let a=new Bn(lo,co,t,n);a.layers=this.layers,this.add(a);let c=new Bn(lo,co,t,n);c.layers=this.layers,this.add(c);let u=new Bn(lo,co,t,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,c]=n;for(let u of n)this.remove(u);if(t===Es)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===hc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("R.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of n)this.add(u),u.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,u,d]=this.children,g=t.getRenderTarget(),m=t.getActiveCubeFace(),v=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,o),t.setRenderTarget(i,2,s),t.render(n,a),t.setRenderTarget(i,3,s),t.render(n,c),t.setRenderTarget(i,4,s),t.render(n,u),i.texture.generateMipmaps=M,t.setRenderTarget(i,5,s),t.render(n,d),t.setRenderTarget(g,m,v),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},vc=class extends Mi{constructor(t,n,i,s,r,o,a,c,u,d){t=t!==void 0?t:[],n=n!==void 0?n:bo,super(t,n,i,s,r,o,a,c,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zu=class extends Yn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];n.encoding!==void 0&&(Ra("R.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Cr?bn:bi),this.texture=new vc(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:xi}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Lr(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:wo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qn,blending:Qi});r.uniforms.tEquirect.value=n;let o=new tn(s,r),a=n.minFilter;return n.minFilter===Ia&&(n.minFilter=xi),new $u(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}},Au=new F,Tv=new F,wv=new ge,Ts=class{constructor(t=new F(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Au.subVectors(i,n).cross(Tv.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(Au),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||wv.getNormalMatrix(t),s=this.coplanarPoint(Au).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},br=new Pr,$l=new F,Ua=class{constructor(t=new Ts,n=new Ts,i=new Ts,s=new Ts,r=new Ts,o=new Ts){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Es){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],u=s[4],d=s[5],g=s[6],m=s[7],v=s[8],x=s[9],M=s[10],y=s[11],p=s[12],L=s[13],T=s[14],b=s[15];if(i[0].setComponents(c-r,m-u,y-v,b-p).normalize(),i[1].setComponents(c+r,m+u,y+v,b+p).normalize(),i[2].setComponents(c+o,m+d,y+x,b+L).normalize(),i[3].setComponents(c-o,m-d,y-x,b-L).normalize(),i[4].setComponents(c-a,m-g,y-M,b-T).normalize(),n===Es)i[5].setComponents(c+a,m+g,y+M,b+T).normalize();else if(n===hc)i[5].setComponents(a,g,M,T).normalize();else throw new Error("R.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(t){return br.center.set(0,0,0),br.radius=.7071067811865476,br.applyMatrix4(t.matrixWorld),this.intersectsSphere(br)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if($l.x=s.normal.x>0?t.max.x:t.min.x,$l.y=s.normal.y>0?t.max.y:t.min.y,$l.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($l)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function N0(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Ev(e,t){let n=t.isWebGL2,i=new WeakMap;function s(u,d){let g=u.array,m=u.usage,v=g.byteLength,x=e.createBuffer();e.bindBuffer(d,x),e.bufferData(d,g,m),u.onUploadCallback();let M;if(g instanceof Float32Array)M=e.FLOAT;else if(g instanceof Uint16Array)if(u.isFloat16BufferAttribute)if(n)M=e.HALF_FLOAT;else throw new Error("R.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else M=e.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=e.SHORT;else if(g instanceof Uint32Array)M=e.UNSIGNED_INT;else if(g instanceof Int32Array)M=e.INT;else if(g instanceof Int8Array)M=e.BYTE;else if(g instanceof Uint8Array)M=e.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=e.UNSIGNED_BYTE;else throw new Error("R.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:u.version,size:v}}function r(u,d,g){let m=d.array,v=d._updateRange,x=d.updateRanges;if(e.bindBuffer(g,u),v.count===-1&&x.length===0&&e.bufferSubData(g,0,m),x.length!==0){for(let M=0,y=x.length;M<y;M++){let p=x[M];n?e.bufferSubData(g,p.start*m.BYTES_PER_ELEMENT,m,p.start,p.count):e.bufferSubData(g,p.start*m.BYTES_PER_ELEMENT,m.subarray(p.start,p.start+p.count))}d.clearUpdateRanges()}v.count!==-1&&(n?e.bufferSubData(g,v.offset*m.BYTES_PER_ELEMENT,m,v.offset,v.count):e.bufferSubData(g,v.offset*m.BYTES_PER_ELEMENT,m.subarray(v.offset,v.offset+v.count)),v.count=-1),d.onUploadCallback()}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),i.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);let d=i.get(u);d&&(e.deleteBuffer(d.buffer),i.delete(u))}function c(u,d){if(u.isGLBufferAttribute){let m=i.get(u);(!m||m.version<u.version)&&i.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}u.isInterleavedBufferAttribute&&(u=u.data);let g=i.get(u);if(g===void 0)i.set(u,s(u,d));else if(g.version<u.version){if(g.size!==u.array.byteLength)throw new Error("R.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,u,d),g.version=u.version}}return{get:o,remove:a,update:c}}var Eo=class e extends Pn{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,o=n/2,a=Math.floor(i),c=Math.floor(s),u=a+1,d=c+1,g=t/a,m=n/c,v=[],x=[],M=[],y=[];for(let p=0;p<d;p++){let L=p*m-o;for(let T=0;T<u;T++){let b=T*g-r;x.push(b,-L,0),M.push(0,0,1),y.push(T/a),y.push(1-p/c)}}for(let p=0;p<c;p++)for(let L=0;L<a;L++){let T=L+u*p,b=L+u*(p+1),B=L+1+u*(p+1),I=L+1+u*p;v.push(T,b,I),v.push(b,B,I)}this.setIndex(v),this.setAttribute("position",new Mn(x,3)),this.setAttribute("normal",new Mn(M,3)),this.setAttribute("uv",new Mn(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Av=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cv=`#ifdef USE_ALPHAHASH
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
#endif`,Rv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lv=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Iv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dv=`#ifdef USE_AOMAP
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
#endif`,Uv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nv=`#ifdef USE_BATCHING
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
#endif`,Ov=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Fv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zv=`#ifdef USE_IRIDESCENCE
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
#endif`,Vv=`#ifdef USE_BUMPMAP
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
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$v=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Zv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Jv=`#define PI 3.141592653589793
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
} // validated`,Kv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jv=`vec3 transformedNormal = objectNormal;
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
#endif`,Qv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",sx=`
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
}`,rx=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,px=`#ifdef USE_GRADIENTMAP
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
}`,mx=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vx=`uniform bool receiveShadow;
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
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wx=`PhysicalMaterial material;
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
#endif`,Ex=`struct PhysicalMaterial {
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
}`,Ax=`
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Px=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Dx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fx=`#if defined( USE_POINTS_UV )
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
#endif`,kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vx=`#ifdef USE_MORPHNORMALS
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
#endif`,Gx=`#ifdef USE_MORPHTARGETS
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
#endif`,Hx=`#ifdef USE_MORPHTARGETS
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
#endif`,Wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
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
#endif`,Jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u3=`float getShadowMask() {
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
}`,f3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d3=`#ifdef USE_SKINNING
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
#endif`,p3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m3=`#ifdef USE_SKINNING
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
#endif`,g3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x3=`#ifdef USE_TRANSMISSION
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
#endif`,b3=`#ifdef USE_TRANSMISSION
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
#endif`,M3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A3=`uniform sampler2D t2D;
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
}`,C3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,P3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I3=`#include <common>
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
}`,D3=`#if DEPTH_PACKING == 3200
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
}`,U3=`#define DISTANCE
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
}`,N3=`#define DISTANCE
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
}`,O3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k3=`uniform float scale;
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
}`,B3=`uniform vec3 diffuse;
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
}`,z3=`#include <common>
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
}`,V3=`uniform vec3 diffuse;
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
}`,G3=`#define LAMBERT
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
}`,H3=`#define LAMBERT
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
}`,W3=`#define MATCAP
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
}`,X3=`#define MATCAP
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
}`,q3=`#define NORMAL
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
}`,Y3=`#define NORMAL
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
}`,$3=`#define PHONG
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
}`,Z3=`#define PHONG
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
}`,J3=`#define STANDARD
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
}`,K3=`#define STANDARD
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
}`,j3=`#define TOON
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
}`,Q3=`#define TOON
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
}`,tb=`uniform float size;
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
}`,eb=`uniform vec3 diffuse;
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
}`,nb=`#include <common>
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
}`,ib=`uniform vec3 color;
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
}`,sb=`uniform float rotation;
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
}`,rb=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Av,alphahash_pars_fragment:Cv,alphamap_fragment:Rv,alphamap_pars_fragment:Pv,alphatest_fragment:Lv,alphatest_pars_fragment:Iv,aomap_fragment:Dv,aomap_pars_fragment:Uv,batching_pars_vertex:Nv,batching_vertex:Ov,begin_vertex:Fv,beginnormal_vertex:kv,bsdfs:Bv,iridescence_fragment:zv,bumpmap_pars_fragment:Vv,clipping_planes_fragment:Gv,clipping_planes_pars_fragment:Hv,clipping_planes_pars_vertex:Wv,clipping_planes_vertex:Xv,color_fragment:qv,color_pars_fragment:Yv,color_pars_vertex:$v,color_vertex:Zv,common:Jv,cube_uv_reflection_fragment:Kv,defaultnormal_vertex:jv,displacementmap_pars_vertex:Qv,displacementmap_vertex:tx,emissivemap_fragment:ex,emissivemap_pars_fragment:nx,colorspace_fragment:ix,colorspace_pars_fragment:sx,envmap_fragment:rx,envmap_common_pars_fragment:ox,envmap_pars_fragment:ax,envmap_pars_vertex:lx,envmap_physical_pars_fragment:xx,envmap_vertex:cx,fog_vertex:hx,fog_pars_vertex:ux,fog_fragment:fx,fog_pars_fragment:dx,gradientmap_pars_fragment:px,lightmap_fragment:mx,lightmap_pars_fragment:gx,lights_lambert_fragment:_x,lights_lambert_pars_fragment:yx,lights_pars_begin:vx,lights_toon_fragment:bx,lights_toon_pars_fragment:Mx,lights_phong_fragment:Sx,lights_phong_pars_fragment:Tx,lights_physical_fragment:wx,lights_physical_pars_fragment:Ex,lights_fragment_begin:Ax,lights_fragment_maps:Cx,lights_fragment_end:Rx,logdepthbuf_fragment:Px,logdepthbuf_pars_fragment:Lx,logdepthbuf_pars_vertex:Ix,logdepthbuf_vertex:Dx,map_fragment:Ux,map_pars_fragment:Nx,map_particle_fragment:Ox,map_particle_pars_fragment:Fx,metalnessmap_fragment:kx,metalnessmap_pars_fragment:Bx,morphcolor_vertex:zx,morphnormal_vertex:Vx,morphtarget_pars_vertex:Gx,morphtarget_vertex:Hx,normal_fragment_begin:Wx,normal_fragment_maps:Xx,normal_pars_fragment:qx,normal_pars_vertex:Yx,normal_vertex:$x,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:Jx,clearcoat_normal_fragment_maps:Kx,clearcoat_pars_fragment:jx,iridescence_pars_fragment:Qx,opaque_fragment:t3,packing:e3,premultiplied_alpha_fragment:n3,project_vertex:i3,dithering_fragment:s3,dithering_pars_fragment:r3,roughnessmap_fragment:o3,roughnessmap_pars_fragment:a3,shadowmap_pars_fragment:l3,shadowmap_pars_vertex:c3,shadowmap_vertex:h3,shadowmask_pars_fragment:u3,skinbase_vertex:f3,skinning_pars_vertex:d3,skinning_vertex:p3,skinnormal_vertex:m3,specularmap_fragment:g3,specularmap_pars_fragment:_3,tonemapping_fragment:y3,tonemapping_pars_fragment:v3,transmission_fragment:x3,transmission_pars_fragment:b3,uv_pars_fragment:M3,uv_pars_vertex:S3,uv_vertex:T3,worldpos_vertex:w3,background_vert:E3,background_frag:A3,backgroundCube_vert:C3,backgroundCube_frag:R3,cube_vert:P3,cube_frag:L3,depth_vert:I3,depth_frag:D3,distanceRGBA_vert:U3,distanceRGBA_frag:N3,equirect_vert:O3,equirect_frag:F3,linedashed_vert:k3,linedashed_frag:B3,meshbasic_vert:z3,meshbasic_frag:V3,meshlambert_vert:G3,meshlambert_frag:H3,meshmatcap_vert:W3,meshmatcap_frag:X3,meshnormal_vert:q3,meshnormal_frag:Y3,meshphong_vert:$3,meshphong_frag:Z3,meshphysical_vert:J3,meshphysical_frag:K3,meshtoon_vert:j3,meshtoon_frag:Q3,points_vert:tb,points_frag:eb,shadow_vert:nb,shadow_frag:ib,sprite_vert:sb,sprite_frag:rb},St={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Ki={basic:{uniforms:Xn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Xn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Qt(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Xn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Xn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Xn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Qt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Xn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Xn([St.points,St.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Xn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Xn([St.common,St.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Xn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Xn([St.sprite,St.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Xn([St.common,St.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Xn([St.lights,St.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Ki.physical={uniforms:Xn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Zl={r:0,b:0,g:0};function ob(e,t,n,i,s,r,o){let a=new Qt(0),c=r===!0?0:1,u,d,g=null,m=0,v=null;function x(y,p){let L=!1,T=p.isScene===!0?p.background:null;T&&T.isTexture&&(T=(p.backgroundBlurriness>0?n:t).get(T)),T===null?M(a,c):T&&T.isColor&&(M(T,1),L=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||L)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),T&&(T.isCubeTexture||T.mapping===Ic)?(d===void 0&&(d=new tn(new Lr(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:wo(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(B,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),d.material.uniforms.envMap.value=T,d.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,d.material.toneMapped=Le.getTransfer(T.colorSpace)!==ke,(g!==T||m!==T.version||v!==e.toneMapping)&&(d.material.needsUpdate=!0,g=T,m=T.version,v=e.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):T&&T.isTexture&&(u===void 0&&(u=new tn(new Eo(2,2),new Ln({name:"BackgroundMaterial",uniforms:wo(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Ys,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=T,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.toneMapped=Le.getTransfer(T.colorSpace)!==ke,T.matrixAutoUpdate===!0&&T.updateMatrix(),u.material.uniforms.uvTransform.value.copy(T.matrix),(g!==T||m!==T.version||v!==e.toneMapping)&&(u.material.needsUpdate=!0,g=T,m=T.version,v=e.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function M(y,p){y.getRGB(Zl,U0(e)),i.buffers.color.setClear(Zl.r,Zl.g,Zl.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(y,p=1){a.set(y),c=p,M(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,M(a,c)},render:x}}function ab(e,t,n,i){let s=e.getParameter(e.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=y(null),u=c,d=!1;function g(k,$,tt,R,nt){let K=!1;if(o){let it=M(R,tt,$);u!==it&&(u=it,v(u.object)),K=p(k,R,tt,nt),K&&L(k,R,tt,nt)}else{let it=$.wireframe===!0;(u.geometry!==R.id||u.program!==tt.id||u.wireframe!==it)&&(u.geometry=R.id,u.program=tt.id,u.wireframe=it,K=!0)}nt!==null&&n.update(nt,e.ELEMENT_ARRAY_BUFFER),(K||d)&&(d=!1,J(k,$,tt,R),nt!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(nt).buffer))}function m(){return i.isWebGL2?e.createVertexArray():r.createVertexArrayOES()}function v(k){return i.isWebGL2?e.bindVertexArray(k):r.bindVertexArrayOES(k)}function x(k){return i.isWebGL2?e.deleteVertexArray(k):r.deleteVertexArrayOES(k)}function M(k,$,tt){let R=tt.wireframe===!0,nt=a[k.id];nt===void 0&&(nt={},a[k.id]=nt);let K=nt[$.id];K===void 0&&(K={},nt[$.id]=K);let it=K[R];return it===void 0&&(it=y(m()),K[R]=it),it}function y(k){let $=[],tt=[],R=[];for(let nt=0;nt<s;nt++)$[nt]=0,tt[nt]=0,R[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:tt,attributeDivisors:R,object:k,attributes:{},index:null}}function p(k,$,tt,R){let nt=u.attributes,K=$.attributes,it=0,ct=tt.getAttributes();for(let Et in ct)if(ct[Et].location>=0){let lt=nt[Et],yt=K[Et];if(yt===void 0&&(Et==="instanceMatrix"&&k.instanceMatrix&&(yt=k.instanceMatrix),Et==="instanceColor"&&k.instanceColor&&(yt=k.instanceColor)),lt===void 0||lt.attribute!==yt||yt&&lt.data!==yt.data)return!0;it++}return u.attributesNum!==it||u.index!==R}function L(k,$,tt,R){let nt={},K=$.attributes,it=0,ct=tt.getAttributes();for(let Et in ct)if(ct[Et].location>=0){let lt=K[Et];lt===void 0&&(Et==="instanceMatrix"&&k.instanceMatrix&&(lt=k.instanceMatrix),Et==="instanceColor"&&k.instanceColor&&(lt=k.instanceColor));let yt={};yt.attribute=lt,lt&&lt.data&&(yt.data=lt.data),nt[Et]=yt,it++}u.attributes=nt,u.attributesNum=it,u.index=R}function T(){let k=u.newAttributes;for(let $=0,tt=k.length;$<tt;$++)k[$]=0}function b(k){B(k,0)}function B(k,$){let tt=u.newAttributes,R=u.enabledAttributes,nt=u.attributeDivisors;tt[k]=1,R[k]===0&&(e.enableVertexAttribArray(k),R[k]=1),nt[k]!==$&&((i.isWebGL2?e:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](k,$),nt[k]=$)}function I(){let k=u.newAttributes,$=u.enabledAttributes;for(let tt=0,R=$.length;tt<R;tt++)$[tt]!==k[tt]&&(e.disableVertexAttribArray(tt),$[tt]=0)}function D(k,$,tt,R,nt,K,it){it===!0?e.vertexAttribIPointer(k,$,tt,nt,K):e.vertexAttribPointer(k,$,tt,R,nt,K)}function J(k,$,tt,R){if(i.isWebGL2===!1&&(k.isInstancedMesh||R.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;T();let nt=R.attributes,K=tt.getAttributes(),it=$.defaultAttributeValues;for(let ct in K){let Et=K[ct];if(Et.location>=0){let j=nt[ct];if(j===void 0&&(ct==="instanceMatrix"&&k.instanceMatrix&&(j=k.instanceMatrix),ct==="instanceColor"&&k.instanceColor&&(j=k.instanceColor)),j!==void 0){let lt=j.normalized,yt=j.itemSize,at=n.get(j);if(at===void 0)continue;let Ct=at.buffer,se=at.type,oe=at.bytesPerElement,Kt=i.isWebGL2===!0&&(se===e.INT||se===e.UNSIGNED_INT||j.gpuType===M0);if(j.isInterleavedBufferAttribute){let ye=j.data,W=ye.stride,en=j.offset;if(ye.isInstancedInterleavedBuffer){for(let Ht=0;Ht<Et.locationSize;Ht++)B(Et.location+Ht,ye.meshPerAttribute);k.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ht=0;Ht<Et.locationSize;Ht++)b(Et.location+Ht);e.bindBuffer(e.ARRAY_BUFFER,Ct);for(let Ht=0;Ht<Et.locationSize;Ht++)D(Et.location+Ht,yt/Et.locationSize,se,lt,W*oe,(en+yt/Et.locationSize*Ht)*oe,Kt)}else{if(j.isInstancedBufferAttribute){for(let ye=0;ye<Et.locationSize;ye++)B(Et.location+ye,j.meshPerAttribute);k.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ye=0;ye<Et.locationSize;ye++)b(Et.location+ye);e.bindBuffer(e.ARRAY_BUFFER,Ct);for(let ye=0;ye<Et.locationSize;ye++)D(Et.location+ye,yt/Et.locationSize,se,lt,yt*oe,yt/Et.locationSize*ye*oe,Kt)}}else if(it!==void 0){let lt=it[ct];if(lt!==void 0)switch(lt.length){case 2:e.vertexAttrib2fv(Et.location,lt);break;case 3:e.vertexAttrib3fv(Et.location,lt);break;case 4:e.vertexAttrib4fv(Et.location,lt);break;default:e.vertexAttrib1fv(Et.location,lt)}}}}I()}function A(){et();for(let k in a){let $=a[k];for(let tt in $){let R=$[tt];for(let nt in R)x(R[nt].object),delete R[nt];delete $[tt]}delete a[k]}}function w(k){if(a[k.id]===void 0)return;let $=a[k.id];for(let tt in $){let R=$[tt];for(let nt in R)x(R[nt].object),delete R[nt];delete $[tt]}delete a[k.id]}function Y(k){for(let $ in a){let tt=a[$];if(tt[k.id]===void 0)continue;let R=tt[k.id];for(let nt in R)x(R[nt].object),delete R[nt];delete tt[k.id]}}function et(){gt(),d=!0,u!==c&&(u=c,v(u.object))}function gt(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:g,reset:et,resetDefaultState:gt,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:Y,initAttributes:T,enableAttribute:b,disableUnusedAttributes:I}}function lb(e,t,n,i){let s=i.isWebGL2,r;function o(d){r=d}function a(d,g){e.drawArrays(r,d,g),n.update(g,r,1)}function c(d,g,m){if(m===0)return;let v,x;if(s)v=e,x="drawArraysInstanced";else if(v=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",v===null){console.error("R.WebGLBufferRenderer: using R.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[x](r,d,g,m),n.update(g,r,m)}function u(d,g,m){if(m===0)return;let v=t.get("WEBGL_multi_draw");if(v===null)for(let x=0;x<m;x++)this.render(d[x],g[x]);else{v.multiDrawArraysWEBGL(r,d,0,g,0,m);let x=0;for(let M=0;M<m;M++)x+=g[M];n.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=u}function cb(e,t,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");i=e.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(D){if(D==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&e.constructor.name==="WebGL2RenderingContext",a=n.precision!==void 0?n.precision:"highp",c=r(a);c!==a&&(console.warn("R.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let u=o||t.has("WEBGL_draw_buffers"),d=n.logarithmicDepthBuffer===!0,g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),x=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),M=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),p=e.getParameter(e.MAX_VARYING_VECTORS),L=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,b=o||t.has("OES_texture_float"),B=T&&b,I=o?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:u,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:d,maxTextures:g,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:x,maxAttributes:M,maxVertexUniforms:y,maxVaryings:p,maxFragmentUniforms:L,vertexTextures:T,floatFragmentTextures:b,floatVertexTextures:B,maxSamples:I}}function hb(e){let t=this,n=null,i=0,s=!1,r=!1,o=new Ts,a=new ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(g,m){let v=g.length!==0||m||i!==0||s;return s=m,i=g.length,v},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,m){n=d(g,m,0)},this.setState=function(g,m,v){let x=g.clippingPlanes,M=g.clipIntersection,y=g.clipShadows,p=e.get(g);if(!s||x===null||x.length===0||r&&!y)r?d(null):u();else{let L=r?0:i,T=L*4,b=p.clippingState||null;c.value=b,b=d(x,m,T,v);for(let B=0;B!==T;++B)b[B]=n[B];p.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=L}};function u(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(g,m,v,x){let M=g!==null?g.length:0,y=null;if(M!==0){if(y=c.value,x!==!0||y===null){let p=v+M*4,L=m.matrixWorldInverse;a.getNormalMatrix(L),(y===null||y.length<p)&&(y=new Float32Array(p));for(let T=0,b=v;T!==M;++T,b+=4)o.copy(g[T]).applyMatrix4(L,a),o.normal.toArray(y,b),y[b+3]=o.constant}c.value=y,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,y}}function ub(e){let t=new WeakMap;function n(o,a){return a===Bu?o.mapping=bo:a===zu&&(o.mapping=Mo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Bu||a===zu)if(t.has(o)){let c=t.get(o).texture;return n(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let u=new Zu(c.height/2);return u.fromEquirectangularTexture(e,o),t.set(o,u),o.addEventListener("dispose",s),n(u.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ao=class extends yc{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+n,c=s-n;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},go=4,zm=[.125,.215,.35,.446,.526,.582],Tr=20,Cu=new Ao,Vm=new Qt,Ru=null,Pu=0,Lu=0,Mr=(1+Math.sqrt(5))/2,ho=1/Mr,Gm=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,Mr,ho),new F(0,Mr,-ho),new F(ho,0,Mr),new F(-ho,0,Mr),new F(Mr,ho,0),new F(-Mr,ho,0)],xc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100){Ru=this._renderer.getRenderTarget(),Pu=this._renderer.getActiveCubeFace(),Lu=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ru,Pu,Lu),t.scissorTest=!1,Jl(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===bo||t.mapping===Mo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ru=this._renderer.getRenderTarget(),Pu=this._renderer.getActiveCubeFace(),Lu=this._renderer.getActiveMipmapLevel();let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:zi,format:Bi,colorSpace:As,depthBuffer:!1},s=Hm(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hm(t,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fb(r)),this._blurMaterial=db(r,t,n)}return s}_compileMaterial(t){let n=new tn(this._lodPlanes[0],t);this._renderer.compile(n,Cu)}_sceneToCubeUV(t,n,i,s){let a=new Bn(90,1,n,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,g=d.autoClear,m=d.toneMapping;d.getClearColor(Vm),d.toneMapping=Ws,d.autoClear=!1;let v=new Ks({name:"PMREM.Background",side:Qn,depthWrite:!1,depthTest:!1}),x=new tn(new Lr,v),M=!1,y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,M=!0):(v.color.copy(Vm),M=!0);for(let p=0;p<6;p++){let L=p%3;L===0?(a.up.set(0,c[p],0),a.lookAt(u[p],0,0)):L===1?(a.up.set(0,0,c[p]),a.lookAt(0,u[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,u[p]));let T=this._cubeSize;Jl(s,L*T,p>2?T:0,T,T),d.setRenderTarget(s),M&&d.render(x,a),d.render(t,a)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=m,d.autoClear=g,t.background=y}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===bo||t.mapping===Mo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new tn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Jl(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,Cu)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Gm[(s-1)%Gm.length];this._blur(t,s-1,s,r,o)}n.autoClear=i}_blur(t,n,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){let c=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,g=new tn(this._lodPlanes[s],u),m=u.uniforms,v=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*v):2*Math.PI/(2*Tr-1),M=r/x,y=isFinite(r)?1+Math.floor(d*M):Tr;y>Tr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Tr}`);let p=[],L=0;for(let D=0;D<Tr;++D){let J=D/M,A=Math.exp(-J*J/2);p.push(A),D===0?L+=A:D<y&&(L+=2*A)}for(let D=0;D<p.length;D++)p[D]=p[D]/L;m.envMap.value=t.texture,m.samples.value=y,m.weights.value=p,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:T}=this;m.dTheta.value=x,m.mipInt.value=T-i;let b=this._sizeLods[s],B=3*b*(s>T-go?s-T+go:0),I=4*(this._cubeSize-b);Jl(n,B,I,3*b,2*b),c.setRenderTarget(n),c.render(g,Cu)}};function fb(e){let t=[],n=[],i=[],s=e,r=e-go+1+zm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);n.push(a);let c=1/a;o>e-go?c=zm[o-e+go-1]:o===0&&(c=0),i.push(c);let u=1/(a-2),d=-u,g=1+u,m=[d,d,g,d,g,g,d,d,g,g,d,g],v=6,x=6,M=3,y=2,p=1,L=new Float32Array(M*x*v),T=new Float32Array(y*x*v),b=new Float32Array(p*x*v);for(let I=0;I<v;I++){let D=I%3*2/3-1,J=I>2?0:-1,A=[D,J,0,D+2/3,J,0,D+2/3,J+1,0,D,J,0,D+2/3,J+1,0,D,J+1,0];L.set(A,M*x*I),T.set(m,y*x*I);let w=[I,I,I,I,I,I];b.set(w,p*x*I)}let B=new Pn;B.setAttribute("position",new Un(L,M)),B.setAttribute("uv",new Un(T,y)),B.setAttribute("faceIndex",new Un(b,p)),t.push(B),s>go&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Hm(e,t,n){let i=new Yn(e,t,n);return i.texture.mapping=Ic,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jl(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function db(e,t,n){let i=new Float32Array(Tr),s=new F(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rf(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Wm(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rf(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Xm(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Rf(){return`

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
	`}function pb(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let c=a.mapping,u=c===Bu||c===zu,d=c===bo||c===Mo;if(u||d)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let g=t.get(a);return n===null&&(n=new xc(e)),g=u?n.fromEquirectangular(a,g):n.fromCubemap(a,g),t.set(a,g),g.texture}else{if(t.has(a))return t.get(a).texture;{let g=a.image;if(u&&g&&g.height>0||d&&g&&s(g)){n===null&&(n=new xc(e));let m=u?n.fromEquirectangular(a):n.fromCubemap(a);return t.set(a,m),a.addEventListener("dispose",r),m.texture}else return null}}}return a}function s(a){let c=0,u=6;for(let d=0;d<u;d++)a[d]!==void 0&&c++;return c===u}function r(a){let c=a.target;c.removeEventListener("dispose",r);let u=t.get(c);u!==void 0&&(t.delete(c),u.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function mb(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){let s=n(i);return s===null&&console.warn("R.WebGLRenderer: "+i+" extension not supported."),s}}}function gb(e,t,n,i){let s={},r=new WeakMap;function o(g){let m=g.target;m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);for(let x in m.morphAttributes){let M=m.morphAttributes[x];for(let y=0,p=M.length;y<p;y++)t.remove(M[y])}m.removeEventListener("dispose",o),delete s[m.id];let v=r.get(m);v&&(t.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function a(g,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,n.memory.geometries++),m}function c(g){let m=g.attributes;for(let x in m)t.update(m[x],e.ARRAY_BUFFER);let v=g.morphAttributes;for(let x in v){let M=v[x];for(let y=0,p=M.length;y<p;y++)t.update(M[y],e.ARRAY_BUFFER)}}function u(g){let m=[],v=g.index,x=g.attributes.position,M=0;if(v!==null){let L=v.array;M=v.version;for(let T=0,b=L.length;T<b;T+=3){let B=L[T+0],I=L[T+1],D=L[T+2];m.push(B,I,I,D,D,B)}}else if(x!==void 0){let L=x.array;M=x.version;for(let T=0,b=L.length/3-1;T<b;T+=3){let B=T+0,I=T+1,D=T+2;m.push(B,I,I,D,D,B)}}else return;let y=new(I0(m)?_c:gc)(m,1);y.version=M;let p=r.get(g);p&&t.remove(p),r.set(g,y)}function d(g){let m=r.get(g);if(m){let v=g.index;v!==null&&m.version<v.version&&u(g)}else u(g);return r.get(g)}return{get:a,update:c,getWireframeAttribute:d}}function _b(e,t,n,i){let s=i.isWebGL2,r;function o(v){r=v}let a,c;function u(v){a=v.type,c=v.bytesPerElement}function d(v,x){e.drawElements(r,x,a,v*c),n.update(x,r,1)}function g(v,x,M){if(M===0)return;let y,p;if(s)y=e,p="drawElementsInstanced";else if(y=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",y===null){console.error("R.WebGLIndexedBufferRenderer: using R.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[p](r,x,a,v*c,M),n.update(x,r,M)}function m(v,x,M){if(M===0)return;let y=t.get("WEBGL_multi_draw");if(y===null)for(let p=0;p<M;p++)this.render(v[p]/c,x[p]);else{y.multiDrawElementsWEBGL(r,x,0,a,v,0,M);let p=0;for(let L=0;L<M;L++)p+=x[L];n.update(p,r,1)}}this.setMode=o,this.setIndex=u,this.render=d,this.renderInstances=g,this.renderMultiDraw=m}function yb(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("R.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function vb(e,t){return e[0]-t[0]}function xb(e,t){return Math.abs(t[1])-Math.abs(e[1])}function bb(e,t,n){let i={},s=new Float32Array(8),r=new WeakMap,o=new Ze,a=[];for(let u=0;u<8;u++)a[u]=[u,0];function c(u,d,g){let m=u.morphTargetInfluences;if(t.isWebGL2===!0){let v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,x=v!==void 0?v.length:0,M=r.get(d);if(M===void 0||M.count!==x){let k=function(){et.dispose(),r.delete(d),d.removeEventListener("dispose",k)};M!==void 0&&M.texture.dispose();let L=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,b=d.morphAttributes.color!==void 0,B=d.morphAttributes.position||[],I=d.morphAttributes.normal||[],D=d.morphAttributes.color||[],J=0;L===!0&&(J=1),T===!0&&(J=2),b===!0&&(J=3);let A=d.attributes.position.count*J,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let Y=new Float32Array(A*w*4*x),et=new pc(Y,A,w,x);et.type=Hs,et.needsUpdate=!0;let gt=J*4;for(let $=0;$<x;$++){let tt=B[$],R=I[$],nt=D[$],K=A*w*4*$;for(let it=0;it<tt.count;it++){let ct=it*gt;L===!0&&(o.fromBufferAttribute(tt,it),Y[K+ct+0]=o.x,Y[K+ct+1]=o.y,Y[K+ct+2]=o.z,Y[K+ct+3]=0),T===!0&&(o.fromBufferAttribute(R,it),Y[K+ct+4]=o.x,Y[K+ct+5]=o.y,Y[K+ct+6]=o.z,Y[K+ct+7]=0),b===!0&&(o.fromBufferAttribute(nt,it),Y[K+ct+8]=o.x,Y[K+ct+9]=o.y,Y[K+ct+10]=o.z,Y[K+ct+11]=nt.itemSize===4?o.w:1)}}M={count:x,texture:et,size:new zt(A,w)},r.set(d,M),d.addEventListener("dispose",k)}let y=0;for(let L=0;L<m.length;L++)y+=m[L];let p=d.morphTargetsRelative?1:1-y;g.getUniforms().setValue(e,"morphTargetBaseInfluence",p),g.getUniforms().setValue(e,"morphTargetInfluences",m),g.getUniforms().setValue(e,"morphTargetsTexture",M.texture,n),g.getUniforms().setValue(e,"morphTargetsTextureSize",M.size)}else{let v=m===void 0?0:m.length,x=i[d.id];if(x===void 0||x.length!==v){x=[];for(let T=0;T<v;T++)x[T]=[T,0];i[d.id]=x}for(let T=0;T<v;T++){let b=x[T];b[0]=T,b[1]=m[T]}x.sort(xb);for(let T=0;T<8;T++)T<v&&x[T][1]?(a[T][0]=x[T][0],a[T][1]=x[T][1]):(a[T][0]=Number.MAX_SAFE_INTEGER,a[T][1]=0);a.sort(vb);let M=d.morphAttributes.position,y=d.morphAttributes.normal,p=0;for(let T=0;T<8;T++){let b=a[T],B=b[0],I=b[1];B!==Number.MAX_SAFE_INTEGER&&I?(M&&d.getAttribute("morphTarget"+T)!==M[B]&&d.setAttribute("morphTarget"+T,M[B]),y&&d.getAttribute("morphNormal"+T)!==y[B]&&d.setAttribute("morphNormal"+T,y[B]),s[T]=I,p+=I):(M&&d.hasAttribute("morphTarget"+T)===!0&&d.deleteAttribute("morphTarget"+T),y&&d.hasAttribute("morphNormal"+T)===!0&&d.deleteAttribute("morphNormal"+T),s[T]=0)}let L=d.morphTargetsRelative?1:1-p;g.getUniforms().setValue(e,"morphTargetBaseInfluence",L),g.getUniforms().setValue(e,"morphTargetInfluences",s)}}return{update:c}}function Mb(e,t,n,i){let s=new WeakMap;function r(c){let u=i.render.frame,d=c.geometry,g=t.get(c,d);if(s.get(g)!==u&&(t.update(g),s.set(g,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==u&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return g}function o(){s=new WeakMap}function a(c){let u=c.target;u.removeEventListener("dispose",a),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:r,dispose:o}}var bc=class extends Mi{constructor(t,n,i,s,r,o,a,c,u,d){if(d=d!==void 0?d:Ar,d!==Ar&&d!==So)throw new Error("DepthTexture format must be either R.DepthFormat or R.DepthStencilFormat");i===void 0&&d===Ar&&(i=Gs),i===void 0&&d===So&&(i=Er),super(null,s,r,o,a,c,d,i,u),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=a!==void 0?a:qn,this.minFilter=c!==void 0?c:qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},O0=new Mi,F0=new bc(1,1);F0.compareFunction=L0;var k0=new pc,B0=new Yu,z0=new vc,qm=[],Ym=[],$m=new Float32Array(16),Zm=new Float32Array(9),Jm=new Float32Array(4);function Do(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=qm[s];if(r===void 0&&(r=new Float32Array(s),qm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Sn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Tn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Uc(e,t){let n=Ym[t];n===void 0&&(n=new Int32Array(t),Ym[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Sb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Tb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sn(n,t))return;e.uniform2fv(this.addr,t),Tn(n,t)}}function wb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Sn(n,t))return;e.uniform3fv(this.addr,t),Tn(n,t)}}function Eb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sn(n,t))return;e.uniform4fv(this.addr,t),Tn(n,t)}}function Ab(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Sn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Tn(n,t)}else{if(Sn(n,i))return;Jm.set(i),e.uniformMatrix2fv(this.addr,!1,Jm),Tn(n,i)}}function Cb(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Sn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Tn(n,t)}else{if(Sn(n,i))return;Zm.set(i),e.uniformMatrix3fv(this.addr,!1,Zm),Tn(n,i)}}function Rb(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Sn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Tn(n,t)}else{if(Sn(n,i))return;$m.set(i),e.uniformMatrix4fv(this.addr,!1,$m),Tn(n,i)}}function Pb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Lb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sn(n,t))return;e.uniform2iv(this.addr,t),Tn(n,t)}}function Ib(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sn(n,t))return;e.uniform3iv(this.addr,t),Tn(n,t)}}function Db(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sn(n,t))return;e.uniform4iv(this.addr,t),Tn(n,t)}}function Ub(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Nb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sn(n,t))return;e.uniform2uiv(this.addr,t),Tn(n,t)}}function Ob(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sn(n,t))return;e.uniform3uiv(this.addr,t),Tn(n,t)}}function Fb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sn(n,t))return;e.uniform4uiv(this.addr,t),Tn(n,t)}}function kb(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r=this.type===e.SAMPLER_2D_SHADOW?F0:O0;n.setTexture2D(t||r,s)}function Bb(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||B0,s)}function zb(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||z0,s)}function Vb(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||k0,s)}function Gb(e){switch(e){case 5126:return Sb;case 35664:return Tb;case 35665:return wb;case 35666:return Eb;case 35674:return Ab;case 35675:return Cb;case 35676:return Rb;case 5124:case 35670:return Pb;case 35667:case 35671:return Lb;case 35668:case 35672:return Ib;case 35669:case 35673:return Db;case 5125:return Ub;case 36294:return Nb;case 36295:return Ob;case 36296:return Fb;case 35678:case 36198:case 36298:case 36306:case 35682:return kb;case 35679:case 36299:case 36307:return Bb;case 35680:case 36300:case 36308:case 36293:return zb;case 36289:case 36303:case 36311:case 36292:return Vb}}function Hb(e,t){e.uniform1fv(this.addr,t)}function Wb(e,t){let n=Do(t,this.size,2);e.uniform2fv(this.addr,n)}function Xb(e,t){let n=Do(t,this.size,3);e.uniform3fv(this.addr,n)}function qb(e,t){let n=Do(t,this.size,4);e.uniform4fv(this.addr,n)}function Yb(e,t){let n=Do(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function $b(e,t){let n=Do(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Zb(e,t){let n=Do(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Jb(e,t){e.uniform1iv(this.addr,t)}function Kb(e,t){e.uniform2iv(this.addr,t)}function jb(e,t){e.uniform3iv(this.addr,t)}function Qb(e,t){e.uniform4iv(this.addr,t)}function tM(e,t){e.uniform1uiv(this.addr,t)}function eM(e,t){e.uniform2uiv(this.addr,t)}function nM(e,t){e.uniform3uiv(this.addr,t)}function iM(e,t){e.uniform4uiv(this.addr,t)}function sM(e,t,n){let i=this.cache,s=t.length,r=Uc(n,s);Sn(i,r)||(e.uniform1iv(this.addr,r),Tn(i,r));for(let o=0;o!==s;++o)n.setTexture2D(t[o]||O0,r[o])}function rM(e,t,n){let i=this.cache,s=t.length,r=Uc(n,s);Sn(i,r)||(e.uniform1iv(this.addr,r),Tn(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||B0,r[o])}function oM(e,t,n){let i=this.cache,s=t.length,r=Uc(n,s);Sn(i,r)||(e.uniform1iv(this.addr,r),Tn(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||z0,r[o])}function aM(e,t,n){let i=this.cache,s=t.length,r=Uc(n,s);Sn(i,r)||(e.uniform1iv(this.addr,r),Tn(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||k0,r[o])}function lM(e){switch(e){case 5126:return Hb;case 35664:return Wb;case 35665:return Xb;case 35666:return qb;case 35674:return Yb;case 35675:return $b;case 35676:return Zb;case 5124:case 35670:return Jb;case 35667:case 35671:return Kb;case 35668:case 35672:return jb;case 35669:case 35673:return Qb;case 5125:return tM;case 36294:return eM;case 36295:return nM;case 36296:return iM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return oM;case 36289:case 36303:case 36311:case 36292:return aM}}var Ju=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Gb(n.type)}},Ku=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=lM(n.type)}},ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,n[a.id],i)}}},Iu=/(\w+)(\])?(\[|\.)?/g;function Km(e,t){e.seq.push(t),e.map[t.id]=t}function cM(e,t,n){let i=e.name,s=i.length;for(Iu.lastIndex=0;;){let r=Iu.exec(i),o=Iu.lastIndex,a=r[1],c=r[2]==="]",u=r[3];if(c&&(a=a|0),u===void 0||u==="["&&o+2===s){Km(n,u===void 0?new Ju(a,e,t):new Ku(a,e,t));break}else{let g=n.map[a];g===void 0&&(g=new ju(a),Km(n,g)),n=g}}}var xo=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(n,s),o=t.getUniformLocation(n,r.name);cM(r,o,this)}}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){let a=n[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in n&&i.push(o)}return i}};function jm(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var hM=37297,uM=0;function fM(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}function dM(e){let t=Le.getPrimaries(Le.workingColorSpace),n=Le.getPrimaries(e),i;switch(t===n?i="":t===cc&&n===lc?i="LinearDisplayP3ToLinearSRGB":t===lc&&n===cc&&(i="LinearSRGBToLinearDisplayP3"),e){case As:case Dc:return[i,"LinearTransferOETF"];case bn:case Cf:return[i,"sRGBTransferOETF"];default:return console.warn("R.WebGLProgram: Unsupported color space:",e),[i,"LinearTransferOETF"]}}function Qm(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+fM(e.getShaderSource(t),o)}else return s}function pM(e,t){let n=dM(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function mM(e,t){let n;switch(t){case Sf:n="Linear";break;case Tf:n="Reinhard";break;case wf:n="OptimizedCineon";break;case Va:n="ACESFilmic";break;case Ef:n="AgX";break;case By:n="Custom";break;default:console.warn("R.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function gM(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(_o).join(`
`)}function _M(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(_o).join(`
`)}function yM(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function vM(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function _o(e){return e!==""}function t0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function e0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qu(e){return e.replace(xM,MM)}var bM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function MM(e,t){let n=pe[t];if(n===void 0){let i=bM.get(t);if(i!==void 0)n=pe[i],console.warn('R.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Qu(n)}var SM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n0(e){return e.replace(SM,TM)}function TM(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function i0(e){let t="precision "+e.precision+` float;
precision `+e.precision+" int;";return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function wM(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===v0?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===dy?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Ss&&(t="SHADOWMAP_TYPE_VSM"),t}function EM(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case bo:case Mo:t="ENVMAP_TYPE_CUBE";break;case Ic:t="ENVMAP_TYPE_CUBE_UV";break}return t}function AM(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Mo&&(t="ENVMAP_MODE_REFRACTION"),t}function CM(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case x0:t="ENVMAP_BLENDING_MULTIPLY";break;case Fy:t="ENVMAP_BLENDING_MIX";break;case ky:t="ENVMAP_BLENDING_ADD";break}return t}function RM(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function PM(e,t,n,i){let s=e.getContext(),r=n.defines,o=n.vertexShader,a=n.fragmentShader,c=wM(n),u=EM(n),d=AM(n),g=CM(n),m=RM(n),v=n.isWebGL2?"":gM(n),x=_M(n),M=yM(r),y=s.createProgram(),p,L,T=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M].filter(_o).join(`
`),p.length>0&&(p+=`
`),L=[v,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M].filter(_o).join(`
`),L.length>0&&(L+=`
`)):(p=[i0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),L=[v,i0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMap?"#define "+g:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ws?"#define TONE_MAPPING":"",n.toneMapping!==Ws?pe.tonemapping_pars_fragment:"",n.toneMapping!==Ws?mM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,pM("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(_o).join(`
`)),o=Qu(o),o=t0(o,n),o=e0(o,n),a=Qu(a),a=t0(a,n),a=e0(a,n),o=n0(o),a=n0(a),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,p=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,L=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===Mm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Mm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+L);let b=T+p+o,B=T+L+a,I=jm(s,s.VERTEX_SHADER,b),D=jm(s,s.FRAGMENT_SHADER,B);s.attachShader(y,I),s.attachShader(y,D),n.index0AttributeName!==void 0?s.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function J(et){if(e.debug.checkShaderErrors){let gt=s.getProgramInfoLog(y).trim(),k=s.getShaderInfoLog(I).trim(),$=s.getShaderInfoLog(D).trim(),tt=!0,R=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(tt=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,y,I,D);else{let nt=Qm(s,I,"vertex"),K=Qm(s,D,"fragment");console.error("R.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Program Info Log: `+gt+`
`+nt+`
`+K)}else gt!==""?console.warn("R.WebGLProgram: Program Info Log:",gt):(k===""||$==="")&&(R=!1);R&&(et.diagnostics={runnable:tt,programLog:gt,vertexShader:{log:k,prefix:p},fragmentShader:{log:$,prefix:L}})}s.deleteShader(I),s.deleteShader(D),A=new xo(s,y),w=vM(s,y)}let A;this.getUniforms=function(){return A===void 0&&J(this),A};let w;this.getAttributes=function(){return w===void 0&&J(this),w};let Y=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=s.getProgramParameter(y,hM)),Y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=uM++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=D,this}var LM=0,tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new ef(t),n.set(t,i)),i}},ef=class{constructor(t){this.id=LM++,this.code=t,this.usedTimes=0}};function IM(e,t,n,i,s,r,o){let a=new Da,c=new tf,u=[],d=s.isWebGL2,g=s.logarithmicDepthBuffer,m=s.vertexTextures,v=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(A){return A===0?"uv":`uv${A}`}function y(A,w,Y,et,gt){let k=et.fog,$=gt.geometry,tt=A.isMeshStandardMaterial?et.environment:null,R=(A.isMeshStandardMaterial?n:t).get(A.envMap||tt),nt=R&&R.mapping===Ic?R.image.height:null,K=x[A.type];A.precision!==null&&(v=s.getMaxPrecision(A.precision),v!==A.precision&&console.warn("R.WebGLProgram.getParameters:",A.precision,"not supported, using",v,"instead."));let it=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ct=it!==void 0?it.length:0,Et=0;$.morphAttributes.position!==void 0&&(Et=1),$.morphAttributes.normal!==void 0&&(Et=2),$.morphAttributes.color!==void 0&&(Et=3);let j,lt,yt,at;if(K){let Dn=Ki[K];j=Dn.vertexShader,lt=Dn.fragmentShader}else j=A.vertexShader,lt=A.fragmentShader,c.update(A),yt=c.getVertexShaderID(A),at=c.getFragmentShaderID(A);let Ct=e.getRenderTarget(),se=gt.isInstancedMesh===!0,oe=gt.isBatchedMesh===!0,Kt=!!A.map,ye=!!A.matcap,W=!!R,en=!!A.aoMap,Ht=!!A.lightMap,ee=!!A.bumpMap,Nt=!!A.normalMap,ae=!!A.displacementMap,ce=!!A.emissiveMap,C=!!A.metalnessMap,S=!!A.roughnessMap,Z=A.anisotropy>0,pt=A.clearcoat>0,ft=A.iridescence>0,_t=A.sheen>0,Ut=A.transmission>0,Tt=Z&&!!A.anisotropyMap,Lt=pt&&!!A.clearcoatMap,Xt=pt&&!!A.clearcoatNormalMap,he=pt&&!!A.clearcoatRoughnessMap,ht=ft&&!!A.iridescenceMap,Ee=ft&&!!A.iridescenceThicknessMap,ne=_t&&!!A.sheenColorMap,te=_t&&!!A.sheenRoughnessMap,kt=!!A.specularMap,ut=!!A.specularColorMap,re=!!A.specularIntensityMap,Ae=Ut&&!!A.transmissionMap,He=Ut&&!!A.thicknessMap,ue=!!A.gradientMap,vt=!!A.alphaMap,N=A.alphaTest>0,xt=!!A.alphaHash,bt=!!A.extensions,Gt=!!$.attributes.uv1,Wt=!!$.attributes.uv2,De=!!$.attributes.uv3,Ue=Ws;return A.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(Ue=e.toneMapping),{isWebGL2:d,shaderID:K,shaderType:A.type,shaderName:A.name,vertexShader:j,fragmentShader:lt,defines:A.defines,customVertexShaderID:yt,customFragmentShaderID:at,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:v,batching:oe,instancing:se,instancingColor:se&&gt.instanceColor!==null,supportsVertexTextures:m,outputColorSpace:Ct===null?e.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:As,map:Kt,matcap:ye,envMap:W,envMapMode:W&&R.mapping,envMapCubeUVHeight:nt,aoMap:en,lightMap:Ht,bumpMap:ee,normalMap:Nt,displacementMap:m&&ae,emissiveMap:ce,normalMapObjectSpace:Nt&&A.normalMapType===Ky,normalMapTangentSpace:Nt&&A.normalMapType===P0,metalnessMap:C,roughnessMap:S,anisotropy:Z,anisotropyMap:Tt,clearcoat:pt,clearcoatMap:Lt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:he,iridescence:ft,iridescenceMap:ht,iridescenceThicknessMap:Ee,sheen:_t,sheenColorMap:ne,sheenRoughnessMap:te,specularMap:kt,specularColorMap:ut,specularIntensityMap:re,transmission:Ut,transmissionMap:Ae,thicknessMap:He,gradientMap:ue,opaque:A.transparent===!1&&A.blending===yo,alphaMap:vt,alphaTest:N,alphaHash:xt,combine:A.combine,mapUv:Kt&&M(A.map.channel),aoMapUv:en&&M(A.aoMap.channel),lightMapUv:Ht&&M(A.lightMap.channel),bumpMapUv:ee&&M(A.bumpMap.channel),normalMapUv:Nt&&M(A.normalMap.channel),displacementMapUv:ae&&M(A.displacementMap.channel),emissiveMapUv:ce&&M(A.emissiveMap.channel),metalnessMapUv:C&&M(A.metalnessMap.channel),roughnessMapUv:S&&M(A.roughnessMap.channel),anisotropyMapUv:Tt&&M(A.anisotropyMap.channel),clearcoatMapUv:Lt&&M(A.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&M(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&M(A.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&M(A.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&M(A.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&M(A.sheenColorMap.channel),sheenRoughnessMapUv:te&&M(A.sheenRoughnessMap.channel),specularMapUv:kt&&M(A.specularMap.channel),specularColorMapUv:ut&&M(A.specularColorMap.channel),specularIntensityMapUv:re&&M(A.specularIntensityMap.channel),transmissionMapUv:Ae&&M(A.transmissionMap.channel),thicknessMapUv:He&&M(A.thicknessMap.channel),alphaMapUv:vt&&M(A.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Nt||Z),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,vertexUv1s:Gt,vertexUv2s:Wt,vertexUv3s:De,pointsUvs:gt.isPoints===!0&&!!$.attributes.uv&&(Kt||vt),fog:!!k,useFog:A.fog===!0,fogExp2:k&&k.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:g,skinning:gt.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Et,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:e.shadowMap.enabled&&Y.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ue,useLegacyLights:e._useLegacyLights,decodeVideoTexture:Kt&&A.map.isVideoTexture===!0&&Le.getTransfer(A.map.colorSpace)===ke,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===jn,flipSided:A.side===Qn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionDerivatives:bt&&A.extensions.derivatives===!0,extensionFragDepth:bt&&A.extensions.fragDepth===!0,extensionDrawBuffers:bt&&A.extensions.drawBuffers===!0,extensionShaderTextureLOD:bt&&A.extensions.shaderTextureLOD===!0,extensionClipCullDistance:bt&&A.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:d||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()}}function p(A){let w=[];if(A.shaderID?w.push(A.shaderID):(w.push(A.customVertexShaderID),w.push(A.customFragmentShaderID)),A.defines!==void 0)for(let Y in A.defines)w.push(Y),w.push(A.defines[Y]);return A.isRawShaderMaterial===!1&&(L(w,A),T(w,A),w.push(e.outputColorSpace)),w.push(A.customProgramCacheKey),w.join()}function L(A,w){A.push(w.precision),A.push(w.outputColorSpace),A.push(w.envMapMode),A.push(w.envMapCubeUVHeight),A.push(w.mapUv),A.push(w.alphaMapUv),A.push(w.lightMapUv),A.push(w.aoMapUv),A.push(w.bumpMapUv),A.push(w.normalMapUv),A.push(w.displacementMapUv),A.push(w.emissiveMapUv),A.push(w.metalnessMapUv),A.push(w.roughnessMapUv),A.push(w.anisotropyMapUv),A.push(w.clearcoatMapUv),A.push(w.clearcoatNormalMapUv),A.push(w.clearcoatRoughnessMapUv),A.push(w.iridescenceMapUv),A.push(w.iridescenceThicknessMapUv),A.push(w.sheenColorMapUv),A.push(w.sheenRoughnessMapUv),A.push(w.specularMapUv),A.push(w.specularColorMapUv),A.push(w.specularIntensityMapUv),A.push(w.transmissionMapUv),A.push(w.thicknessMapUv),A.push(w.combine),A.push(w.fogExp2),A.push(w.sizeAttenuation),A.push(w.morphTargetsCount),A.push(w.morphAttributeCount),A.push(w.numDirLights),A.push(w.numPointLights),A.push(w.numSpotLights),A.push(w.numSpotLightMaps),A.push(w.numHemiLights),A.push(w.numRectAreaLights),A.push(w.numDirLightShadows),A.push(w.numPointLightShadows),A.push(w.numSpotLightShadows),A.push(w.numSpotLightShadowsWithMaps),A.push(w.numLightProbes),A.push(w.shadowMapType),A.push(w.toneMapping),A.push(w.numClippingPlanes),A.push(w.numClipIntersection),A.push(w.depthPacking)}function T(A,w){a.disableAll(),w.isWebGL2&&a.enable(0),w.supportsVertexTextures&&a.enable(1),w.instancing&&a.enable(2),w.instancingColor&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),A.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.skinning&&a.enable(4),w.morphTargets&&a.enable(5),w.morphNormals&&a.enable(6),w.morphColors&&a.enable(7),w.premultipliedAlpha&&a.enable(8),w.shadowMapEnabled&&a.enable(9),w.useLegacyLights&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),A.push(a.mask)}function b(A){let w=x[A.type],Y;if(w){let et=Ki[w];Y=js.clone(et.uniforms)}else Y=A.uniforms;return Y}function B(A,w){let Y;for(let et=0,gt=u.length;et<gt;et++){let k=u[et];if(k.cacheKey===w){Y=k,++Y.usedTimes;break}}return Y===void 0&&(Y=new PM(e,w,A,r),u.push(Y)),Y}function I(A){if(--A.usedTimes===0){let w=u.indexOf(A);u[w]=u[u.length-1],u.pop(),A.destroy()}}function D(A){c.remove(A)}function J(){c.dispose()}return{getParameters:y,getProgramCacheKey:p,getUniforms:b,acquireProgram:B,releaseProgram:I,releaseShaderCache:D,programs:u,dispose:J}}function DM(){let e=new WeakMap;function t(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function n(r){e.delete(r)}function i(r,o,a){e.get(r)[o]=a}function s(){e=new WeakMap}return{get:t,remove:n,update:i,dispose:s}}function UM(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function s0(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function r0(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(g,m,v,x,M,y){let p=e[t];return p===void 0?(p={id:g.id,object:g,geometry:m,material:v,groupOrder:x,renderOrder:g.renderOrder,z:M,group:y},e[t]=p):(p.id=g.id,p.object=g,p.geometry=m,p.material=v,p.groupOrder=x,p.renderOrder=g.renderOrder,p.z=M,p.group=y),t++,p}function a(g,m,v,x,M,y){let p=o(g,m,v,x,M,y);v.transmission>0?i.push(p):v.transparent===!0?s.push(p):n.push(p)}function c(g,m,v,x,M,y){let p=o(g,m,v,x,M,y);v.transmission>0?i.unshift(p):v.transparent===!0?s.unshift(p):n.unshift(p)}function u(g,m){n.length>1&&n.sort(g||UM),i.length>1&&i.sort(m||s0),s.length>1&&s.sort(m||s0)}function d(){for(let g=t,m=e.length;g<m;g++){let v=e[g];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:d,sort:u}}function NM(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;return r===void 0?(o=new r0,e.set(i,[o])):s>=r.length?(o=new r0,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function OM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new F,color:new Qt};break;case"SpotLight":n={position:new F,direction:new F,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":n={color:new Qt,position:new F,halfWidth:new F,halfHeight:new F};break}return e[t.id]=n,n}}}function FM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var kM=0;function BM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function zM(e,t){let n=new OM,i=FM(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)s.probe.push(new F);let r=new F,o=new on,a=new on;function c(d,g){let m=0,v=0,x=0;for(let et=0;et<9;et++)s.probe[et].set(0,0,0);let M=0,y=0,p=0,L=0,T=0,b=0,B=0,I=0,D=0,J=0,A=0;d.sort(BM);let w=g===!0?Math.PI:1;for(let et=0,gt=d.length;et<gt;et++){let k=d[et],$=k.color,tt=k.intensity,R=k.distance,nt=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)m+=$.r*tt*w,v+=$.g*tt*w,x+=$.b*tt*w;else if(k.isLightProbe){for(let K=0;K<9;K++)s.probe[K].addScaledVector(k.sh.coefficients[K],tt);A++}else if(k.isDirectionalLight){let K=n.get(k);if(K.color.copy(k.color).multiplyScalar(k.intensity*w),k.castShadow){let it=k.shadow,ct=i.get(k);ct.shadowBias=it.bias,ct.shadowNormalBias=it.normalBias,ct.shadowRadius=it.radius,ct.shadowMapSize=it.mapSize,s.directionalShadow[M]=ct,s.directionalShadowMap[M]=nt,s.directionalShadowMatrix[M]=k.shadow.matrix,b++}s.directional[M]=K,M++}else if(k.isSpotLight){let K=n.get(k);K.position.setFromMatrixPosition(k.matrixWorld),K.color.copy($).multiplyScalar(tt*w),K.distance=R,K.coneCos=Math.cos(k.angle),K.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),K.decay=k.decay,s.spot[p]=K;let it=k.shadow;if(k.map&&(s.spotLightMap[D]=k.map,D++,it.updateMatrices(k),k.castShadow&&J++),s.spotLightMatrix[p]=it.matrix,k.castShadow){let ct=i.get(k);ct.shadowBias=it.bias,ct.shadowNormalBias=it.normalBias,ct.shadowRadius=it.radius,ct.shadowMapSize=it.mapSize,s.spotShadow[p]=ct,s.spotShadowMap[p]=nt,I++}p++}else if(k.isRectAreaLight){let K=n.get(k);K.color.copy($).multiplyScalar(tt),K.halfWidth.set(k.width*.5,0,0),K.halfHeight.set(0,k.height*.5,0),s.rectArea[L]=K,L++}else if(k.isPointLight){let K=n.get(k);if(K.color.copy(k.color).multiplyScalar(k.intensity*w),K.distance=k.distance,K.decay=k.decay,k.castShadow){let it=k.shadow,ct=i.get(k);ct.shadowBias=it.bias,ct.shadowNormalBias=it.normalBias,ct.shadowRadius=it.radius,ct.shadowMapSize=it.mapSize,ct.shadowCameraNear=it.camera.near,ct.shadowCameraFar=it.camera.far,s.pointShadow[y]=ct,s.pointShadowMap[y]=nt,s.pointShadowMatrix[y]=k.shadow.matrix,B++}s.point[y]=K,y++}else if(k.isHemisphereLight){let K=n.get(k);K.skyColor.copy(k.color).multiplyScalar(tt*w),K.groundColor.copy(k.groundColor).multiplyScalar(tt*w),s.hemi[T]=K,T++}}L>0&&(t.isWebGL2?e.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=St.LTC_FLOAT_1,s.rectAreaLTC2=St.LTC_FLOAT_2):(s.rectAreaLTC1=St.LTC_HALF_1,s.rectAreaLTC2=St.LTC_HALF_2):e.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=St.LTC_FLOAT_1,s.rectAreaLTC2=St.LTC_FLOAT_2):e.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=St.LTC_HALF_1,s.rectAreaLTC2=St.LTC_HALF_2):console.error("R.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=m,s.ambient[1]=v,s.ambient[2]=x;let Y=s.hash;(Y.directionalLength!==M||Y.pointLength!==y||Y.spotLength!==p||Y.rectAreaLength!==L||Y.hemiLength!==T||Y.numDirectionalShadows!==b||Y.numPointShadows!==B||Y.numSpotShadows!==I||Y.numSpotMaps!==D||Y.numLightProbes!==A)&&(s.directional.length=M,s.spot.length=p,s.rectArea.length=L,s.point.length=y,s.hemi.length=T,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=B,s.pointShadowMap.length=B,s.spotShadow.length=I,s.spotShadowMap.length=I,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=B,s.spotLightMatrix.length=I+D-J,s.spotLightMap.length=D,s.numSpotLightShadowsWithMaps=J,s.numLightProbes=A,Y.directionalLength=M,Y.pointLength=y,Y.spotLength=p,Y.rectAreaLength=L,Y.hemiLength=T,Y.numDirectionalShadows=b,Y.numPointShadows=B,Y.numSpotShadows=I,Y.numSpotMaps=D,Y.numLightProbes=A,s.version=kM++)}function u(d,g){let m=0,v=0,x=0,M=0,y=0,p=g.matrixWorldInverse;for(let L=0,T=d.length;L<T;L++){let b=d[L];if(b.isDirectionalLight){let B=s.directional[m];B.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),B.direction.sub(r),B.direction.transformDirection(p),m++}else if(b.isSpotLight){let B=s.spot[x];B.position.setFromMatrixPosition(b.matrixWorld),B.position.applyMatrix4(p),B.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),B.direction.sub(r),B.direction.transformDirection(p),x++}else if(b.isRectAreaLight){let B=s.rectArea[M];B.position.setFromMatrixPosition(b.matrixWorld),B.position.applyMatrix4(p),a.identity(),o.copy(b.matrixWorld),o.premultiply(p),a.extractRotation(o),B.halfWidth.set(b.width*.5,0,0),B.halfHeight.set(0,b.height*.5,0),B.halfWidth.applyMatrix4(a),B.halfHeight.applyMatrix4(a),M++}else if(b.isPointLight){let B=s.point[v];B.position.setFromMatrixPosition(b.matrixWorld),B.position.applyMatrix4(p),v++}else if(b.isHemisphereLight){let B=s.hemi[y];B.direction.setFromMatrixPosition(b.matrixWorld),B.direction.transformDirection(p),y++}}}return{setup:c,setupView:u,state:s}}function o0(e,t){let n=new zM(e,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(g){i.push(g)}function a(g){s.push(g)}function c(g){n.setup(i,g)}function u(g){n.setupView(i,g)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:n},setupLights:c,setupLightsView:u,pushLight:o,pushShadow:a}}function VM(e,t){let n=new WeakMap;function i(r,o=0){let a=n.get(r),c;return a===void 0?(c=new o0(e,t),n.set(r,[c])):o>=a.length?(c=new o0(e,t),a.push(c)):c=a[o],c}function s(){n=new WeakMap}return{get:i,dispose:s}}var nf=class extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sf=class extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},GM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,HM=`uniform sampler2D shadow_pass;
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
}`;function WM(e,t,n){let i=new Ua,s=new zt,r=new zt,o=new Ze,a=new nf({depthPacking:Jy}),c=new sf,u={},d=n.maxTextureSize,g={[Ys]:Qn,[Qn]:Ys,[jn]:jn},m=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:GM,fragmentShader:HM}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let x=new Pn;x.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new tn(x,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=v0;let p=this.type;this.render=function(I,D,J){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||I.length===0)return;let A=e.getRenderTarget(),w=e.getActiveCubeFace(),Y=e.getActiveMipmapLevel(),et=e.state;et.setBlending(Qi),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);let gt=p!==Ss&&this.type===Ss,k=p===Ss&&this.type!==Ss;for(let $=0,tt=I.length;$<tt;$++){let R=I[$],nt=R.shadow;if(nt===void 0){console.warn("R.WebGLShadowMap:",R,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;s.copy(nt.mapSize);let K=nt.getFrameExtents();if(s.multiply(K),r.copy(nt.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/K.x),s.x=r.x*K.x,nt.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/K.y),s.y=r.y*K.y,nt.mapSize.y=r.y)),nt.map===null||gt===!0||k===!0){let ct=this.type!==Ss?{minFilter:qn,magFilter:qn}:{};nt.map!==null&&nt.map.dispose(),nt.map=new Yn(s.x,s.y,ct),nt.map.texture.name=R.name+".shadowMap",nt.camera.updateProjectionMatrix()}e.setRenderTarget(nt.map),e.clear();let it=nt.getViewportCount();for(let ct=0;ct<it;ct++){let Et=nt.getViewport(ct);o.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),et.viewport(o),nt.updateMatrices(R,ct),i=nt.getFrustum(),b(D,J,nt.camera,R,this.type)}nt.isPointLightShadow!==!0&&this.type===Ss&&L(nt,J),nt.needsUpdate=!1}p=this.type,y.needsUpdate=!1,e.setRenderTarget(A,w,Y)};function L(I,D){let J=t.update(M);m.defines.VSM_SAMPLES!==I.blurSamples&&(m.defines.VSM_SAMPLES=I.blurSamples,v.defines.VSM_SAMPLES=I.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Yn(s.x,s.y)),m.uniforms.shadow_pass.value=I.map.texture,m.uniforms.resolution.value=I.mapSize,m.uniforms.radius.value=I.radius,e.setRenderTarget(I.mapPass),e.clear(),e.renderBufferDirect(D,null,J,m,M,null),v.uniforms.shadow_pass.value=I.mapPass.texture,v.uniforms.resolution.value=I.mapSize,v.uniforms.radius.value=I.radius,e.setRenderTarget(I.map),e.clear(),e.renderBufferDirect(D,null,J,v,M,null)}function T(I,D,J,A){let w=null,Y=J.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(Y!==void 0)w=Y;else if(w=J.isPointLight===!0?c:a,e.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let et=w.uuid,gt=D.uuid,k=u[et];k===void 0&&(k={},u[et]=k);let $=k[gt];$===void 0&&($=w.clone(),k[gt]=$,D.addEventListener("dispose",B)),w=$}if(w.visible=D.visible,w.wireframe=D.wireframe,A===Ss?w.side=D.shadowSide!==null?D.shadowSide:D.side:w.side=D.shadowSide!==null?D.shadowSide:g[D.side],w.alphaMap=D.alphaMap,w.alphaTest=D.alphaTest,w.map=D.map,w.clipShadows=D.clipShadows,w.clippingPlanes=D.clippingPlanes,w.clipIntersection=D.clipIntersection,w.displacementMap=D.displacementMap,w.displacementScale=D.displacementScale,w.displacementBias=D.displacementBias,w.wireframeLinewidth=D.wireframeLinewidth,w.linewidth=D.linewidth,J.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let et=e.properties.get(w);et.light=J}return w}function b(I,D,J,A,w){if(I.visible===!1)return;if(I.layers.test(D.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&w===Ss)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,I.matrixWorld);let gt=t.update(I),k=I.material;if(Array.isArray(k)){let $=gt.groups;for(let tt=0,R=$.length;tt<R;tt++){let nt=$[tt],K=k[nt.materialIndex];if(K&&K.visible){let it=T(I,K,A,w);I.onBeforeShadow(e,I,D,J,gt,it,nt),e.renderBufferDirect(J,null,gt,it,I,nt),I.onAfterShadow(e,I,D,J,gt,it,nt)}}}else if(k.visible){let $=T(I,k,A,w);I.onBeforeShadow(e,I,D,J,gt,$,null),e.renderBufferDirect(J,null,gt,$,I,null),I.onAfterShadow(e,I,D,J,gt,$,null)}}let et=I.children;for(let gt=0,k=et.length;gt<k;gt++)b(et[gt],D,J,A,w)}function B(I){I.target.removeEventListener("dispose",B);for(let J in u){let A=u[J],w=I.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}function XM(e,t,n){let i=n.isWebGL2;function s(){let N=!1,xt=new Ze,bt=null,Gt=new Ze(0,0,0,0);return{setMask:function(Wt){bt!==Wt&&!N&&(e.colorMask(Wt,Wt,Wt,Wt),bt=Wt)},setLocked:function(Wt){N=Wt},setClear:function(Wt,De,Ue,nn,Dn){Dn===!0&&(Wt*=nn,De*=nn,Ue*=nn),xt.set(Wt,De,Ue,nn),Gt.equals(xt)===!1&&(e.clearColor(Wt,De,Ue,nn),Gt.copy(xt))},reset:function(){N=!1,bt=null,Gt.set(-1,0,0,0)}}}function r(){let N=!1,xt=null,bt=null,Gt=null;return{setTest:function(Wt){Wt?oe(e.DEPTH_TEST):Kt(e.DEPTH_TEST)},setMask:function(Wt){xt!==Wt&&!N&&(e.depthMask(Wt),xt=Wt)},setFunc:function(Wt){if(bt!==Wt){switch(Wt){case Py:e.depthFunc(e.NEVER);break;case Ly:e.depthFunc(e.ALWAYS);break;case Iy:e.depthFunc(e.LESS);break;case sc:e.depthFunc(e.LEQUAL);break;case Dy:e.depthFunc(e.EQUAL);break;case Uy:e.depthFunc(e.GEQUAL);break;case Ny:e.depthFunc(e.GREATER);break;case Oy:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}bt=Wt}},setLocked:function(Wt){N=Wt},setClear:function(Wt){Gt!==Wt&&(e.clearDepth(Wt),Gt=Wt)},reset:function(){N=!1,xt=null,bt=null,Gt=null}}}function o(){let N=!1,xt=null,bt=null,Gt=null,Wt=null,De=null,Ue=null,nn=null,Dn=null;return{setTest:function(Pe){N||(Pe?oe(e.STENCIL_TEST):Kt(e.STENCIL_TEST))},setMask:function(Pe){xt!==Pe&&!N&&(e.stencilMask(Pe),xt=Pe)},setFunc:function(Pe,An,sn){(bt!==Pe||Gt!==An||Wt!==sn)&&(e.stencilFunc(Pe,An,sn),bt=Pe,Gt=An,Wt=sn)},setOp:function(Pe,An,sn){(De!==Pe||Ue!==An||nn!==sn)&&(e.stencilOp(Pe,An,sn),De=Pe,Ue=An,nn=sn)},setLocked:function(Pe){N=Pe},setClear:function(Pe){Dn!==Pe&&(e.clearStencil(Pe),Dn=Pe)},reset:function(){N=!1,xt=null,bt=null,Gt=null,Wt=null,De=null,Ue=null,nn=null,Dn=null}}}let a=new s,c=new r,u=new o,d=new WeakMap,g=new WeakMap,m={},v={},x=new WeakMap,M=[],y=null,p=!1,L=null,T=null,b=null,B=null,I=null,D=null,J=null,A=new Qt(0,0,0),w=0,Y=!1,et=null,gt=null,k=null,$=null,tt=null,R=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),nt=!1,K=0,it=e.getParameter(e.VERSION);it.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(it)[1]),nt=K>=1):it.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),nt=K>=2);let ct=null,Et={},j=e.getParameter(e.SCISSOR_BOX),lt=e.getParameter(e.VIEWPORT),yt=new Ze().fromArray(j),at=new Ze().fromArray(lt);function Ct(N,xt,bt,Gt){let Wt=new Uint8Array(4),De=e.createTexture();e.bindTexture(N,De),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ue=0;Ue<bt;Ue++)i&&(N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)?e.texImage3D(xt,0,e.RGBA,1,1,Gt,0,e.RGBA,e.UNSIGNED_BYTE,Wt):e.texImage2D(xt+Ue,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Wt);return De}let se={};se[e.TEXTURE_2D]=Ct(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=Ct(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(se[e.TEXTURE_2D_ARRAY]=Ct(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=Ct(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),u.setClear(0),oe(e.DEPTH_TEST),c.setFunc(sc),ce(!1),C(Vp),oe(e.CULL_FACE),Nt(Qi);function oe(N){m[N]!==!0&&(e.enable(N),m[N]=!0)}function Kt(N){m[N]!==!1&&(e.disable(N),m[N]=!1)}function ye(N,xt){return v[N]!==xt?(e.bindFramebuffer(N,xt),v[N]=xt,i&&(N===e.DRAW_FRAMEBUFFER&&(v[e.FRAMEBUFFER]=xt),N===e.FRAMEBUFFER&&(v[e.DRAW_FRAMEBUFFER]=xt)),!0):!1}function W(N,xt){let bt=M,Gt=!1;if(N)if(bt=x.get(xt),bt===void 0&&(bt=[],x.set(xt,bt)),N.isWebGLMultipleRenderTargets){let Wt=N.texture;if(bt.length!==Wt.length||bt[0]!==e.COLOR_ATTACHMENT0){for(let De=0,Ue=Wt.length;De<Ue;De++)bt[De]=e.COLOR_ATTACHMENT0+De;bt.length=Wt.length,Gt=!0}}else bt[0]!==e.COLOR_ATTACHMENT0&&(bt[0]=e.COLOR_ATTACHMENT0,Gt=!0);else bt[0]!==e.BACK&&(bt[0]=e.BACK,Gt=!0);Gt&&(n.isWebGL2?e.drawBuffers(bt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(bt))}function en(N){return y!==N?(e.useProgram(N),y=N,!0):!1}let Ht={[Sr]:e.FUNC_ADD,[my]:e.FUNC_SUBTRACT,[gy]:e.FUNC_REVERSE_SUBTRACT};if(i)Ht[Wp]=e.MIN,Ht[Xp]=e.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(Ht[Wp]=N.MIN_EXT,Ht[Xp]=N.MAX_EXT)}let ee={[_y]:e.ZERO,[yy]:e.ONE,[vy]:e.SRC_COLOR,[Fu]:e.SRC_ALPHA,[wy]:e.SRC_ALPHA_SATURATE,[Sy]:e.DST_COLOR,[by]:e.DST_ALPHA,[xy]:e.ONE_MINUS_SRC_COLOR,[ku]:e.ONE_MINUS_SRC_ALPHA,[Ty]:e.ONE_MINUS_DST_COLOR,[My]:e.ONE_MINUS_DST_ALPHA,[Ey]:e.CONSTANT_COLOR,[Ay]:e.ONE_MINUS_CONSTANT_COLOR,[Cy]:e.CONSTANT_ALPHA,[Ry]:e.ONE_MINUS_CONSTANT_ALPHA};function Nt(N,xt,bt,Gt,Wt,De,Ue,nn,Dn,Pe){if(N===Qi){p===!0&&(Kt(e.BLEND),p=!1);return}if(p===!1&&(oe(e.BLEND),p=!0),N!==py){if(N!==L||Pe!==Y){if((T!==Sr||I!==Sr)&&(e.blendEquation(e.FUNC_ADD),T=Sr,I=Sr),Pe)switch(N){case yo:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case $s:e.blendFunc(e.ONE,e.ONE);break;case Gp:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Hp:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("R.WebGLState: Invalid blending: ",N);break}else switch(N){case yo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case $s:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Gp:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Hp:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("R.WebGLState: Invalid blending: ",N);break}b=null,B=null,D=null,J=null,A.set(0,0,0),w=0,L=N,Y=Pe}return}Wt=Wt||xt,De=De||bt,Ue=Ue||Gt,(xt!==T||Wt!==I)&&(e.blendEquationSeparate(Ht[xt],Ht[Wt]),T=xt,I=Wt),(bt!==b||Gt!==B||De!==D||Ue!==J)&&(e.blendFuncSeparate(ee[bt],ee[Gt],ee[De],ee[Ue]),b=bt,B=Gt,D=De,J=Ue),(nn.equals(A)===!1||Dn!==w)&&(e.blendColor(nn.r,nn.g,nn.b,Dn),A.copy(nn),w=Dn),L=N,Y=!1}function ae(N,xt){N.side===jn?Kt(e.CULL_FACE):oe(e.CULL_FACE);let bt=N.side===Qn;xt&&(bt=!bt),ce(bt),N.blending===yo&&N.transparent===!1?Nt(Qi):Nt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),c.setFunc(N.depthFunc),c.setTest(N.depthTest),c.setMask(N.depthWrite),a.setMask(N.colorWrite);let Gt=N.stencilWrite;u.setTest(Gt),Gt&&(u.setMask(N.stencilWriteMask),u.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),u.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Z(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):Kt(e.SAMPLE_ALPHA_TO_COVERAGE)}function ce(N){et!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),et=N)}function C(N){N!==uy?(oe(e.CULL_FACE),N!==gt&&(N===Vp?e.cullFace(e.BACK):N===fy?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Kt(e.CULL_FACE),gt=N}function S(N){N!==k&&(nt&&e.lineWidth(N),k=N)}function Z(N,xt,bt){N?(oe(e.POLYGON_OFFSET_FILL),($!==xt||tt!==bt)&&(e.polygonOffset(xt,bt),$=xt,tt=bt)):Kt(e.POLYGON_OFFSET_FILL)}function pt(N){N?oe(e.SCISSOR_TEST):Kt(e.SCISSOR_TEST)}function ft(N){N===void 0&&(N=e.TEXTURE0+R-1),ct!==N&&(e.activeTexture(N),ct=N)}function _t(N,xt,bt){bt===void 0&&(ct===null?bt=e.TEXTURE0+R-1:bt=ct);let Gt=Et[bt];Gt===void 0&&(Gt={type:void 0,texture:void 0},Et[bt]=Gt),(Gt.type!==N||Gt.texture!==xt)&&(ct!==bt&&(e.activeTexture(bt),ct=bt),e.bindTexture(N,xt||se[N]),Gt.type=N,Gt.texture=xt)}function Ut(){let N=Et[ct];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Tt(){try{e.compressedTexImage2D.apply(e,arguments)}catch(N){console.error("R.WebGLState:",N)}}function Lt(){try{e.compressedTexImage3D.apply(e,arguments)}catch(N){console.error("R.WebGLState:",N)}}function Xt(){try{e.texSubImage2D.apply(e,arguments)}catch(N){console.error("R.WebGLState:",N)}}function he(){try{e.texSubImage3D.apply(e,arguments)}catch(N){console.error("R.WebGLState:",N)}}function ht(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(N){console.error("R.WebGLState:",N)}}function Ee(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(N){console.error("R.WebGLState:",N)}}function ne(){try{e.texStorage2D.apply(e,arguments)}catch(N){console.error("R.WebGLState:",N)}}function te(){try{e.texStorage3D.apply(e,arguments)}catch(N){console.error("R.WebGLState:",N)}}function kt(){try{e.texImage2D.apply(e,arguments)}catch(N){console.error("R.WebGLState:",N)}}function ut(){try{e.texImage3D.apply(e,arguments)}catch(N){console.error("R.WebGLState:",N)}}function re(N){yt.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),yt.copy(N))}function Ae(N){at.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),at.copy(N))}function He(N,xt){let bt=g.get(xt);bt===void 0&&(bt=new WeakMap,g.set(xt,bt));let Gt=bt.get(N);Gt===void 0&&(Gt=e.getUniformBlockIndex(xt,N.name),bt.set(N,Gt))}function ue(N,xt){let Gt=g.get(xt).get(N);d.get(xt)!==Gt&&(e.uniformBlockBinding(xt,Gt,N.__bindingPointIndex),d.set(xt,Gt))}function vt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),i===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),m={},ct=null,Et={},v={},x=new WeakMap,M=[],y=null,p=!1,L=null,T=null,b=null,B=null,I=null,D=null,J=null,A=new Qt(0,0,0),w=0,Y=!1,et=null,gt=null,k=null,$=null,tt=null,yt.set(0,0,e.canvas.width,e.canvas.height),at.set(0,0,e.canvas.width,e.canvas.height),a.reset(),c.reset(),u.reset()}return{buffers:{color:a,depth:c,stencil:u},enable:oe,disable:Kt,bindFramebuffer:ye,drawBuffers:W,useProgram:en,setBlending:Nt,setMaterial:ae,setFlipSided:ce,setCullFace:C,setLineWidth:S,setPolygonOffset:Z,setScissorTest:pt,activeTexture:ft,bindTexture:_t,unbindTexture:Ut,compressedTexImage2D:Tt,compressedTexImage3D:Lt,texImage2D:kt,texImage3D:ut,updateUBOMapping:He,uniformBlockBinding:ue,texStorage2D:ne,texStorage3D:te,texSubImage2D:Xt,texSubImage3D:he,compressedTexSubImage2D:ht,compressedTexSubImage3D:Ee,scissor:re,viewport:Ae,reset:vt}}function qM(e,t,n,i,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new WeakMap,g,m=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,S){return v?new OffscreenCanvas(C,S):uc("canvas")}function M(C,S,Z,pt){let ft=1;if((C.width>pt||C.height>pt)&&(ft=pt/Math.max(C.width,C.height)),ft<1||S===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let _t=S?Xu:Math.floor,Ut=_t(ft*C.width),Tt=_t(ft*C.height);g===void 0&&(g=x(Ut,Tt));let Lt=Z?x(Ut,Tt):g;return Lt.width=Ut,Lt.height=Tt,Lt.getContext("2d").drawImage(C,0,0,Ut,Tt),console.warn("R.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+Ut+"x"+Tt+")."),Lt}else return"data"in C&&console.warn("R.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function y(C){return Sm(C.width)&&Sm(C.height)}function p(C){return a?!1:C.wrapS!==ki||C.wrapT!==ki||C.minFilter!==qn&&C.minFilter!==xi}function L(C,S){return C.generateMipmaps&&S&&C.minFilter!==qn&&C.minFilter!==xi}function T(C){e.generateMipmap(C)}function b(C,S,Z,pt,ft=!1){if(a===!1)return S;if(C!==null){if(e[C]!==void 0)return e[C];console.warn("R.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let _t=S;if(S===e.RED&&(Z===e.FLOAT&&(_t=e.R32F),Z===e.HALF_FLOAT&&(_t=e.R16F),Z===e.UNSIGNED_BYTE&&(_t=e.R8)),S===e.RED_INTEGER&&(Z===e.UNSIGNED_BYTE&&(_t=e.R8UI),Z===e.UNSIGNED_SHORT&&(_t=e.R16UI),Z===e.UNSIGNED_INT&&(_t=e.R32UI),Z===e.BYTE&&(_t=e.R8I),Z===e.SHORT&&(_t=e.R16I),Z===e.INT&&(_t=e.R32I)),S===e.RG&&(Z===e.FLOAT&&(_t=e.RG32F),Z===e.HALF_FLOAT&&(_t=e.RG16F),Z===e.UNSIGNED_BYTE&&(_t=e.RG8)),S===e.RGBA){let Ut=ft?ac:Le.getTransfer(pt);Z===e.FLOAT&&(_t=e.RGBA32F),Z===e.HALF_FLOAT&&(_t=e.RGBA16F),Z===e.UNSIGNED_BYTE&&(_t=Ut===ke?e.SRGB8_ALPHA8:e.RGBA8),Z===e.UNSIGNED_SHORT_4_4_4_4&&(_t=e.RGBA4),Z===e.UNSIGNED_SHORT_5_5_5_1&&(_t=e.RGB5_A1)}return(_t===e.R16F||_t===e.R32F||_t===e.RG16F||_t===e.RG32F||_t===e.RGBA16F||_t===e.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function B(C,S,Z){return L(C,Z)===!0||C.isFramebufferTexture&&C.minFilter!==qn&&C.minFilter!==xi?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function I(C){return C===qn||C===qp||C===nu?e.NEAREST:e.LINEAR}function D(C){let S=C.target;S.removeEventListener("dispose",D),A(S),S.isVideoTexture&&d.delete(S)}function J(C){let S=C.target;S.removeEventListener("dispose",J),Y(S)}function A(C){let S=i.get(C);if(S.__webglInit===void 0)return;let Z=C.source,pt=m.get(Z);if(pt){let ft=pt[S.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&w(C),Object.keys(pt).length===0&&m.delete(Z)}i.remove(C)}function w(C){let S=i.get(C);e.deleteTexture(S.__webglTexture);let Z=C.source,pt=m.get(Z);delete pt[S.__cacheKey],o.memory.textures--}function Y(C){let S=C.texture,Z=i.get(C),pt=i.get(S);if(pt.__webglTexture!==void 0&&(e.deleteTexture(pt.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(Z.__webglFramebuffer[ft]))for(let _t=0;_t<Z.__webglFramebuffer[ft].length;_t++)e.deleteFramebuffer(Z.__webglFramebuffer[ft][_t]);else e.deleteFramebuffer(Z.__webglFramebuffer[ft]);Z.__webglDepthbuffer&&e.deleteRenderbuffer(Z.__webglDepthbuffer[ft])}else{if(Array.isArray(Z.__webglFramebuffer))for(let ft=0;ft<Z.__webglFramebuffer.length;ft++)e.deleteFramebuffer(Z.__webglFramebuffer[ft]);else e.deleteFramebuffer(Z.__webglFramebuffer);if(Z.__webglDepthbuffer&&e.deleteRenderbuffer(Z.__webglDepthbuffer),Z.__webglMultisampledFramebuffer&&e.deleteFramebuffer(Z.__webglMultisampledFramebuffer),Z.__webglColorRenderbuffer)for(let ft=0;ft<Z.__webglColorRenderbuffer.length;ft++)Z.__webglColorRenderbuffer[ft]&&e.deleteRenderbuffer(Z.__webglColorRenderbuffer[ft]);Z.__webglDepthRenderbuffer&&e.deleteRenderbuffer(Z.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let ft=0,_t=S.length;ft<_t;ft++){let Ut=i.get(S[ft]);Ut.__webglTexture&&(e.deleteTexture(Ut.__webglTexture),o.memory.textures--),i.remove(S[ft])}i.remove(S),i.remove(C)}let et=0;function gt(){et=0}function k(){let C=et;return C>=s.maxTextures&&console.warn("R.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),et+=1,C}function $(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function tt(C,S){let Z=i.get(C);if(C.isVideoTexture&&ae(C),C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){let pt=C.image;if(pt===null)console.warn("R.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("R.WebGLRenderer: Texture marked for update but image is incomplete");else{yt(Z,C,S);return}}n.bindTexture(e.TEXTURE_2D,Z.__webglTexture,e.TEXTURE0+S)}function R(C,S){let Z=i.get(C);if(C.version>0&&Z.__version!==C.version){yt(Z,C,S);return}n.bindTexture(e.TEXTURE_2D_ARRAY,Z.__webglTexture,e.TEXTURE0+S)}function nt(C,S){let Z=i.get(C);if(C.version>0&&Z.__version!==C.version){yt(Z,C,S);return}n.bindTexture(e.TEXTURE_3D,Z.__webglTexture,e.TEXTURE0+S)}function K(C,S){let Z=i.get(C);if(C.version>0&&Z.__version!==C.version){at(Z,C,S);return}n.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture,e.TEXTURE0+S)}let it={[La]:e.REPEAT,[ki]:e.CLAMP_TO_EDGE,[Vu]:e.MIRRORED_REPEAT},ct={[qn]:e.NEAREST,[qp]:e.NEAREST_MIPMAP_NEAREST,[nu]:e.NEAREST_MIPMAP_LINEAR,[xi]:e.LINEAR,[zy]:e.LINEAR_MIPMAP_NEAREST,[Ia]:e.LINEAR_MIPMAP_LINEAR},Et={[jy]:e.NEVER,[sv]:e.ALWAYS,[Qy]:e.LESS,[L0]:e.LEQUAL,[tv]:e.EQUAL,[iv]:e.GEQUAL,[ev]:e.GREATER,[nv]:e.NOTEQUAL};function j(C,S,Z){if(Z?(e.texParameteri(C,e.TEXTURE_WRAP_S,it[S.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,it[S.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,it[S.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,ct[S.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,ct[S.minFilter])):(e.texParameteri(C,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(C,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(S.wrapS!==ki||S.wrapT!==ki)&&console.warn("R.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to R.ClampToEdgeWrapping."),e.texParameteri(C,e.TEXTURE_MAG_FILTER,I(S.magFilter)),e.texParameteri(C,e.TEXTURE_MIN_FILTER,I(S.minFilter)),S.minFilter!==qn&&S.minFilter!==xi&&console.warn("R.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to R.NearestFilter or R.LinearFilter.")),S.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,Et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let pt=t.get("EXT_texture_filter_anisotropic");if(S.magFilter===qn||S.minFilter!==nu&&S.minFilter!==Ia||S.type===Hs&&t.has("OES_texture_float_linear")===!1||a===!1&&S.type===zi&&t.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||i.get(S).__currentAnisotropy)&&(e.texParameterf(C,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy)}}function lt(C,S){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",D));let pt=S.source,ft=m.get(pt);ft===void 0&&(ft={},m.set(pt,ft));let _t=$(S);if(_t!==C.__cacheKey){ft[_t]===void 0&&(ft[_t]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ft[_t].usedTimes++;let Ut=ft[C.__cacheKey];Ut!==void 0&&(ft[C.__cacheKey].usedTimes--,Ut.usedTimes===0&&w(S)),C.__cacheKey=_t,C.__webglTexture=ft[_t].texture}return Z}function yt(C,S,Z){let pt=e.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(pt=e.TEXTURE_2D_ARRAY),S.isData3DTexture&&(pt=e.TEXTURE_3D);let ft=lt(C,S),_t=S.source;n.bindTexture(pt,C.__webglTexture,e.TEXTURE0+Z);let Ut=i.get(_t);if(_t.version!==Ut.__version||ft===!0){n.activeTexture(e.TEXTURE0+Z);let Tt=Le.getPrimaries(Le.workingColorSpace),Lt=S.colorSpace===bi?null:Le.getPrimaries(S.colorSpace),Xt=S.colorSpace===bi||Tt===Lt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let he=p(S)&&y(S.image)===!1,ht=M(S.image,he,!1,s.maxTextureSize);ht=ce(S,ht);let Ee=y(ht)||a,ne=r.convert(S.format,S.colorSpace),te=r.convert(S.type),kt=b(S.internalFormat,ne,te,S.colorSpace,S.isVideoTexture);j(pt,S,Ee);let ut,re=S.mipmaps,Ae=a&&S.isVideoTexture!==!0&&kt!==C0,He=Ut.__version===void 0||ft===!0,ue=B(S,ht,Ee);if(S.isDepthTexture)kt=e.DEPTH_COMPONENT,a?S.type===Hs?kt=e.DEPTH_COMPONENT32F:S.type===Gs?kt=e.DEPTH_COMPONENT24:S.type===Er?kt=e.DEPTH24_STENCIL8:kt=e.DEPTH_COMPONENT16:S.type===Hs&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Ar&&kt===e.DEPTH_COMPONENT&&S.type!==Af&&S.type!==Gs&&(console.warn("R.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Gs,te=r.convert(S.type)),S.format===So&&kt===e.DEPTH_COMPONENT&&(kt=e.DEPTH_STENCIL,S.type!==Er&&(console.warn("R.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=Er,te=r.convert(S.type))),He&&(Ae?n.texStorage2D(e.TEXTURE_2D,1,kt,ht.width,ht.height):n.texImage2D(e.TEXTURE_2D,0,kt,ht.width,ht.height,0,ne,te,null));else if(S.isDataTexture)if(re.length>0&&Ee){Ae&&He&&n.texStorage2D(e.TEXTURE_2D,ue,kt,re[0].width,re[0].height);for(let vt=0,N=re.length;vt<N;vt++)ut=re[vt],Ae?n.texSubImage2D(e.TEXTURE_2D,vt,0,0,ut.width,ut.height,ne,te,ut.data):n.texImage2D(e.TEXTURE_2D,vt,kt,ut.width,ut.height,0,ne,te,ut.data);S.generateMipmaps=!1}else Ae?(He&&n.texStorage2D(e.TEXTURE_2D,ue,kt,ht.width,ht.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,ht.width,ht.height,ne,te,ht.data)):n.texImage2D(e.TEXTURE_2D,0,kt,ht.width,ht.height,0,ne,te,ht.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ae&&He&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ue,kt,re[0].width,re[0].height,ht.depth);for(let vt=0,N=re.length;vt<N;vt++)ut=re[vt],S.format!==Bi?ne!==null?Ae?n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,vt,0,0,0,ut.width,ut.height,ht.depth,ne,ut.data,0,0):n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,vt,kt,ut.width,ut.height,ht.depth,0,ut.data,0,0):console.warn("R.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?n.texSubImage3D(e.TEXTURE_2D_ARRAY,vt,0,0,0,ut.width,ut.height,ht.depth,ne,te,ut.data):n.texImage3D(e.TEXTURE_2D_ARRAY,vt,kt,ut.width,ut.height,ht.depth,0,ne,te,ut.data)}else{Ae&&He&&n.texStorage2D(e.TEXTURE_2D,ue,kt,re[0].width,re[0].height);for(let vt=0,N=re.length;vt<N;vt++)ut=re[vt],S.format!==Bi?ne!==null?Ae?n.compressedTexSubImage2D(e.TEXTURE_2D,vt,0,0,ut.width,ut.height,ne,ut.data):n.compressedTexImage2D(e.TEXTURE_2D,vt,kt,ut.width,ut.height,0,ut.data):console.warn("R.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?n.texSubImage2D(e.TEXTURE_2D,vt,0,0,ut.width,ut.height,ne,te,ut.data):n.texImage2D(e.TEXTURE_2D,vt,kt,ut.width,ut.height,0,ne,te,ut.data)}else if(S.isDataArrayTexture)Ae?(He&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ue,kt,ht.width,ht.height,ht.depth),n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,ne,te,ht.data)):n.texImage3D(e.TEXTURE_2D_ARRAY,0,kt,ht.width,ht.height,ht.depth,0,ne,te,ht.data);else if(S.isData3DTexture)Ae?(He&&n.texStorage3D(e.TEXTURE_3D,ue,kt,ht.width,ht.height,ht.depth),n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,ne,te,ht.data)):n.texImage3D(e.TEXTURE_3D,0,kt,ht.width,ht.height,ht.depth,0,ne,te,ht.data);else if(S.isFramebufferTexture){if(He)if(Ae)n.texStorage2D(e.TEXTURE_2D,ue,kt,ht.width,ht.height);else{let vt=ht.width,N=ht.height;for(let xt=0;xt<ue;xt++)n.texImage2D(e.TEXTURE_2D,xt,kt,vt,N,0,ne,te,null),vt>>=1,N>>=1}}else if(re.length>0&&Ee){Ae&&He&&n.texStorage2D(e.TEXTURE_2D,ue,kt,re[0].width,re[0].height);for(let vt=0,N=re.length;vt<N;vt++)ut=re[vt],Ae?n.texSubImage2D(e.TEXTURE_2D,vt,0,0,ne,te,ut):n.texImage2D(e.TEXTURE_2D,vt,kt,ne,te,ut);S.generateMipmaps=!1}else Ae?(He&&n.texStorage2D(e.TEXTURE_2D,ue,kt,ht.width,ht.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,ne,te,ht)):n.texImage2D(e.TEXTURE_2D,0,kt,ne,te,ht);L(S,Ee)&&T(pt),Ut.__version=_t.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function at(C,S,Z){if(S.image.length!==6)return;let pt=lt(C,S),ft=S.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+Z);let _t=i.get(ft);if(ft.version!==_t.__version||pt===!0){n.activeTexture(e.TEXTURE0+Z);let Ut=Le.getPrimaries(Le.workingColorSpace),Tt=S.colorSpace===bi?null:Le.getPrimaries(S.colorSpace),Lt=S.colorSpace===bi||Ut===Tt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Xt=S.isCompressedTexture||S.image[0].isCompressedTexture,he=S.image[0]&&S.image[0].isDataTexture,ht=[];for(let vt=0;vt<6;vt++)!Xt&&!he?ht[vt]=M(S.image[vt],!1,!0,s.maxCubemapSize):ht[vt]=he?S.image[vt].image:S.image[vt],ht[vt]=ce(S,ht[vt]);let Ee=ht[0],ne=y(Ee)||a,te=r.convert(S.format,S.colorSpace),kt=r.convert(S.type),ut=b(S.internalFormat,te,kt,S.colorSpace),re=a&&S.isVideoTexture!==!0,Ae=_t.__version===void 0||pt===!0,He=B(S,Ee,ne);j(e.TEXTURE_CUBE_MAP,S,ne);let ue;if(Xt){re&&Ae&&n.texStorage2D(e.TEXTURE_CUBE_MAP,He,ut,Ee.width,Ee.height);for(let vt=0;vt<6;vt++){ue=ht[vt].mipmaps;for(let N=0;N<ue.length;N++){let xt=ue[N];S.format!==Bi?te!==null?re?n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,N,0,0,xt.width,xt.height,te,xt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,N,ut,xt.width,xt.height,0,xt.data):console.warn("R.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,N,0,0,xt.width,xt.height,te,kt,xt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,N,ut,xt.width,xt.height,0,te,kt,xt.data)}}}else{ue=S.mipmaps,re&&Ae&&(ue.length>0&&He++,n.texStorage2D(e.TEXTURE_CUBE_MAP,He,ut,ht[0].width,ht[0].height));for(let vt=0;vt<6;vt++)if(he){re?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ht[vt].width,ht[vt].height,te,kt,ht[vt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,ht[vt].width,ht[vt].height,0,te,kt,ht[vt].data);for(let N=0;N<ue.length;N++){let bt=ue[N].image[vt].image;re?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,N+1,0,0,bt.width,bt.height,te,kt,bt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,N+1,ut,bt.width,bt.height,0,te,kt,bt.data)}}else{re?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,te,kt,ht[vt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,te,kt,ht[vt]);for(let N=0;N<ue.length;N++){let xt=ue[N];re?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,N+1,0,0,te,kt,xt.image[vt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,N+1,ut,te,kt,xt.image[vt])}}}L(S,ne)&&T(e.TEXTURE_CUBE_MAP),_t.__version=ft.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Ct(C,S,Z,pt,ft,_t){let Ut=r.convert(Z.format,Z.colorSpace),Tt=r.convert(Z.type),Lt=b(Z.internalFormat,Ut,Tt,Z.colorSpace);if(!i.get(S).__hasExternalTextures){let he=Math.max(1,S.width>>_t),ht=Math.max(1,S.height>>_t);ft===e.TEXTURE_3D||ft===e.TEXTURE_2D_ARRAY?n.texImage3D(ft,_t,Lt,he,ht,S.depth,0,Ut,Tt,null):n.texImage2D(ft,_t,Lt,he,ht,0,Ut,Tt,null)}n.bindFramebuffer(e.FRAMEBUFFER,C),Nt(S)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,pt,ft,i.get(Z).__webglTexture,0,ee(S)):(ft===e.TEXTURE_2D||ft>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,pt,ft,i.get(Z).__webglTexture,_t),n.bindFramebuffer(e.FRAMEBUFFER,null)}function se(C,S,Z){if(e.bindRenderbuffer(e.RENDERBUFFER,C),S.depthBuffer&&!S.stencilBuffer){let pt=a===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(Z||Nt(S)){let ft=S.depthTexture;ft&&ft.isDepthTexture&&(ft.type===Hs?pt=e.DEPTH_COMPONENT32F:ft.type===Gs&&(pt=e.DEPTH_COMPONENT24));let _t=ee(S);Nt(S)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_t,pt,S.width,S.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,_t,pt,S.width,S.height)}else e.renderbufferStorage(e.RENDERBUFFER,pt,S.width,S.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,C)}else if(S.depthBuffer&&S.stencilBuffer){let pt=ee(S);Z&&Nt(S)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,pt,e.DEPTH24_STENCIL8,S.width,S.height):Nt(S)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pt,e.DEPTH24_STENCIL8,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,C)}else{let pt=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let ft=0;ft<pt.length;ft++){let _t=pt[ft],Ut=r.convert(_t.format,_t.colorSpace),Tt=r.convert(_t.type),Lt=b(_t.internalFormat,Ut,Tt,_t.colorSpace),Xt=ee(S);Z&&Nt(S)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Xt,Lt,S.width,S.height):Nt(S)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Xt,Lt,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,Lt,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function oe(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of R.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),tt(S.depthTexture,0);let pt=i.get(S.depthTexture).__webglTexture,ft=ee(S);if(S.depthTexture.format===Ar)Nt(S)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,pt,0,ft):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,pt,0);else if(S.depthTexture.format===So)Nt(S)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,pt,0,ft):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function Kt(C){let S=i.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");oe(S.__webglFramebuffer,C)}else if(Z){S.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[pt]),S.__webglDepthbuffer[pt]=e.createRenderbuffer(),se(S.__webglDepthbuffer[pt],C,!1)}else n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=e.createRenderbuffer(),se(S.__webglDepthbuffer,C,!1);n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(C,S,Z){let pt=i.get(C);S!==void 0&&Ct(pt.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),Z!==void 0&&Kt(C)}function W(C){let S=C.texture,Z=i.get(C),pt=i.get(S);C.addEventListener("dispose",J),C.isWebGLMultipleRenderTargets!==!0&&(pt.__webglTexture===void 0&&(pt.__webglTexture=e.createTexture()),pt.__version=S.version,o.memory.textures++);let ft=C.isWebGLCubeRenderTarget===!0,_t=C.isWebGLMultipleRenderTargets===!0,Ut=y(C)||a;if(ft){Z.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(a&&S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer[Tt]=[];for(let Lt=0;Lt<S.mipmaps.length;Lt++)Z.__webglFramebuffer[Tt][Lt]=e.createFramebuffer()}else Z.__webglFramebuffer[Tt]=e.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Tt=0;Tt<S.mipmaps.length;Tt++)Z.__webglFramebuffer[Tt]=e.createFramebuffer()}else Z.__webglFramebuffer=e.createFramebuffer();if(_t)if(s.drawBuffers){let Tt=C.texture;for(let Lt=0,Xt=Tt.length;Lt<Xt;Lt++){let he=i.get(Tt[Lt]);he.__webglTexture===void 0&&(he.__webglTexture=e.createTexture(),o.memory.textures++)}}else console.warn("R.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&Nt(C)===!1){let Tt=_t?S:[S];Z.__webglMultisampledFramebuffer=e.createFramebuffer(),Z.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Lt=0;Lt<Tt.length;Lt++){let Xt=Tt[Lt];Z.__webglColorRenderbuffer[Lt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Z.__webglColorRenderbuffer[Lt]);let he=r.convert(Xt.format,Xt.colorSpace),ht=r.convert(Xt.type),Ee=b(Xt.internalFormat,he,ht,Xt.colorSpace,C.isXRRenderTarget===!0),ne=ee(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,ne,Ee,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Lt,e.RENDERBUFFER,Z.__webglColorRenderbuffer[Lt])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=e.createRenderbuffer(),se(Z.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ft){n.bindTexture(e.TEXTURE_CUBE_MAP,pt.__webglTexture),j(e.TEXTURE_CUBE_MAP,S,Ut);for(let Tt=0;Tt<6;Tt++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let Lt=0;Lt<S.mipmaps.length;Lt++)Ct(Z.__webglFramebuffer[Tt][Lt],C,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Lt);else Ct(Z.__webglFramebuffer[Tt],C,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);L(S,Ut)&&T(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(_t){let Tt=C.texture;for(let Lt=0,Xt=Tt.length;Lt<Xt;Lt++){let he=Tt[Lt],ht=i.get(he);n.bindTexture(e.TEXTURE_2D,ht.__webglTexture),j(e.TEXTURE_2D,he,Ut),Ct(Z.__webglFramebuffer,C,he,e.COLOR_ATTACHMENT0+Lt,e.TEXTURE_2D,0),L(he,Ut)&&T(e.TEXTURE_2D)}n.unbindTexture()}else{let Tt=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?Tt=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error("R.WebGLTextures: R.Data3DTexture and R.DataArrayTexture only supported with WebGL2.")),n.bindTexture(Tt,pt.__webglTexture),j(Tt,S,Ut),a&&S.mipmaps&&S.mipmaps.length>0)for(let Lt=0;Lt<S.mipmaps.length;Lt++)Ct(Z.__webglFramebuffer[Lt],C,S,e.COLOR_ATTACHMENT0,Tt,Lt);else Ct(Z.__webglFramebuffer,C,S,e.COLOR_ATTACHMENT0,Tt,0);L(S,Ut)&&T(Tt),n.unbindTexture()}C.depthBuffer&&Kt(C)}function en(C){let S=y(C)||a,Z=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let pt=0,ft=Z.length;pt<ft;pt++){let _t=Z[pt];if(L(_t,S)){let Ut=C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,Tt=i.get(_t).__webglTexture;n.bindTexture(Ut,Tt),T(Ut),n.unbindTexture()}}}function Ht(C){if(a&&C.samples>0&&Nt(C)===!1){let S=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],Z=C.width,pt=C.height,ft=e.COLOR_BUFFER_BIT,_t=[],Ut=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Tt=i.get(C),Lt=C.isWebGLMultipleRenderTargets===!0;if(Lt)for(let Xt=0;Xt<S.length;Xt++)n.bindFramebuffer(e.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Xt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Tt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Xt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Xt=0;Xt<S.length;Xt++){_t.push(e.COLOR_ATTACHMENT0+Xt),C.depthBuffer&&_t.push(Ut);let he=Tt.__ignoreDepthValues!==void 0?Tt.__ignoreDepthValues:!1;if(he===!1&&(C.depthBuffer&&(ft|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&(ft|=e.STENCIL_BUFFER_BIT)),Lt&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Tt.__webglColorRenderbuffer[Xt]),he===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[Ut]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[Ut])),Lt){let ht=i.get(S[Xt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ht,0)}e.blitFramebuffer(0,0,Z,pt,0,0,Z,pt,ft,e.NEAREST),u&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_t)}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Lt)for(let Xt=0;Xt<S.length;Xt++){n.bindFramebuffer(e.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Xt,e.RENDERBUFFER,Tt.__webglColorRenderbuffer[Xt]);let he=i.get(S[Xt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Tt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Xt,e.TEXTURE_2D,he,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}}function ee(C){return Math.min(s.maxSamples,C.samples)}function Nt(C){let S=i.get(C);return a&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ae(C){let S=o.render.frame;d.get(C)!==S&&(d.set(C,S),C.update())}function ce(C,S){let Z=C.colorSpace,pt=C.format,ft=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===Hu||Z!==As&&Z!==bi&&(Le.getTransfer(Z)===ke?a===!1?t.has("EXT_sRGB")===!0&&pt===Bi?(C.format=Hu,C.minFilter=xi,C.generateMipmaps=!1):S=fc.sRGBToLinear(S):(pt!==Bi||ft!==Xs)&&console.warn("R.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("R.WebGLTextures: Unsupported texture color space:",Z)),S}this.allocateTextureUnit=k,this.resetTextureUnits=gt,this.setTexture2D=tt,this.setTexture2DArray=R,this.setTexture3D=nt,this.setTextureCube=K,this.rebindTextures=ye,this.setupRenderTarget=W,this.updateRenderTargetMipmap=en,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=Nt}function YM(e,t,n){let i=n.isWebGL2;function s(r,o=bi){let a,c=Le.getTransfer(o);if(r===Xs)return e.UNSIGNED_BYTE;if(r===S0)return e.UNSIGNED_SHORT_4_4_4_4;if(r===T0)return e.UNSIGNED_SHORT_5_5_5_1;if(r===Vy)return e.BYTE;if(r===Gy)return e.SHORT;if(r===Af)return e.UNSIGNED_SHORT;if(r===M0)return e.INT;if(r===Gs)return e.UNSIGNED_INT;if(r===Hs)return e.FLOAT;if(r===zi)return i?e.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Hy)return e.ALPHA;if(r===Bi)return e.RGBA;if(r===Wy)return e.LUMINANCE;if(r===Xy)return e.LUMINANCE_ALPHA;if(r===Ar)return e.DEPTH_COMPONENT;if(r===So)return e.DEPTH_STENCIL;if(r===Hu)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===qy)return e.RED;if(r===w0)return e.RED_INTEGER;if(r===Yy)return e.RG;if(r===E0)return e.RG_INTEGER;if(r===A0)return e.RGBA_INTEGER;if(r===iu||r===su||r===ru||r===ou)if(c===ke)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===iu)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===su)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ru)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ou)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===iu)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===su)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ru)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ou)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Yp||r===$p||r===Zp||r===Jp)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Yp)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===$p)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Zp)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Jp)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===C0)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Kp||r===jp)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Kp)return c===ke?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===jp)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Qp||r===tm||r===em||r===nm||r===im||r===sm||r===rm||r===om||r===am||r===lm||r===cm||r===hm||r===um||r===fm)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Qp)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===tm)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===em)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===nm)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===im)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===sm)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===rm)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===om)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===am)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===lm)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===cm)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===hm)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===um)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===fm)return c===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===au||r===dm||r===pm)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===au)return c===ke?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===dm)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===pm)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===$y||r===mm||r===gm||r===_m)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===au)return a.COMPRESSED_RED_RGTC1_EXT;if(r===mm)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===gm)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===_m)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Er?i?e.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):e[r]!==void 0?e[r]:null}return{convert:s}}var rf=class extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ji=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$M={type:"move"},Pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,u=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let M of t.hand.values()){let y=n.getJointPose(M,i),p=this._getHandJoint(u,M);y!==null&&(p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius),p.visible=y!==null}let d=u.joints["index-finger-tip"],g=u.joints["thumb-tip"],m=d.position.distanceTo(g.position),v=.02,x=.005;u.inputState.pinching&&m>v+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&m<=v-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($M)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new ji;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},of=class extends Zs{constructor(t,n){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,u=null,d=null,g=null,m=null,v=null,x=null,M=n.getContextAttributes(),y=null,p=null,L=[],T=[],b=new zt,B=null,I=new Bn;I.layers.enable(1),I.viewport=new Ze;let D=new Bn;D.layers.enable(2),D.viewport=new Ze;let J=[I,D],A=new rf;A.layers.enable(1),A.layers.enable(2);let w=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let lt=L[j];return lt===void 0&&(lt=new Pa,L[j]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(j){let lt=L[j];return lt===void 0&&(lt=new Pa,L[j]=lt),lt.getGripSpace()},this.getHand=function(j){let lt=L[j];return lt===void 0&&(lt=new Pa,L[j]=lt),lt.getHandSpace()};function et(j){let lt=T.indexOf(j.inputSource);if(lt===-1)return;let yt=L[lt];yt!==void 0&&(yt.update(j.inputSource,j.frame,u||o),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function gt(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",gt),s.removeEventListener("inputsourceschange",k);for(let j=0;j<L.length;j++){let lt=T[j];lt!==null&&(T[j]=null,L[j].disconnect(lt))}w=null,Y=null,t.setRenderTarget(y),v=null,m=null,g=null,s=null,p=null,Et.stop(),i.isPresenting=!1,t.setPixelRatio(B),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("R.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("R.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(j){u=j},this.getBaseLayer=function(){return m!==null?m:v},this.getBinding=function(){return g},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",gt),s.addEventListener("inputsourceschange",k),M.xrCompatible!==!0&&await n.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let lt={antialias:s.renderState.layers===void 0?M.antialias:!0,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,n,lt),s.updateRenderState({baseLayer:v}),t.setPixelRatio(1),t.setSize(v.framebufferWidth,v.framebufferHeight,!1),p=new Yn(v.framebufferWidth,v.framebufferHeight,{format:Bi,type:Xs,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil})}else{let lt=null,yt=null,at=null;M.depth&&(at=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,lt=M.stencil?So:Ar,yt=M.stencil?Er:Gs);let Ct={colorFormat:n.RGBA8,depthFormat:at,scaleFactor:r};g=new XRWebGLBinding(s,n),m=g.createProjectionLayer(Ct),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),p=new Yn(m.textureWidth,m.textureHeight,{format:Bi,type:Xs,depthTexture:new bc(m.textureWidth,m.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0});let se=t.properties.get(p);se.__ignoreDepthValues=m.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function k(j){for(let lt=0;lt<j.removed.length;lt++){let yt=j.removed[lt],at=T.indexOf(yt);at>=0&&(T[at]=null,L[at].disconnect(yt))}for(let lt=0;lt<j.added.length;lt++){let yt=j.added[lt],at=T.indexOf(yt);if(at===-1){for(let se=0;se<L.length;se++)if(se>=T.length){T.push(yt),at=se;break}else if(T[se]===null){T[se]=yt,at=se;break}if(at===-1)break}let Ct=L[at];Ct&&Ct.connect(yt)}}let $=new F,tt=new F;function R(j,lt,yt){$.setFromMatrixPosition(lt.matrixWorld),tt.setFromMatrixPosition(yt.matrixWorld);let at=$.distanceTo(tt),Ct=lt.projectionMatrix.elements,se=yt.projectionMatrix.elements,oe=Ct[14]/(Ct[10]-1),Kt=Ct[14]/(Ct[10]+1),ye=(Ct[9]+1)/Ct[5],W=(Ct[9]-1)/Ct[5],en=(Ct[8]-1)/Ct[0],Ht=(se[8]+1)/se[0],ee=oe*en,Nt=oe*Ht,ae=at/(-en+Ht),ce=ae*-en;lt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ce),j.translateZ(ae),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();let C=oe+ae,S=Kt+ae,Z=ee-ce,pt=Nt+(at-ce),ft=ye*Kt/S*C,_t=W*Kt/S*C;j.projectionMatrix.makePerspective(Z,pt,ft,_t,C,S),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}function nt(j,lt){lt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(lt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;A.near=D.near=I.near=j.near,A.far=D.far=I.far=j.far,(w!==A.near||Y!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),w=A.near,Y=A.far);let lt=j.parent,yt=A.cameras;nt(A,lt);for(let at=0;at<yt.length;at++)nt(yt[at],lt);yt.length===2?R(A,I,D):A.projectionMatrix.copy(I.projectionMatrix),K(j,A,lt)};function K(j,lt,yt){yt===null?j.matrix.copy(lt.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(lt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(lt.projectionMatrix),j.projectionMatrixInverse.copy(lt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Wu*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(m===null&&v===null))return c},this.setFoveation=function(j){c=j,m!==null&&(m.fixedFoveation=j),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=j)};let it=null;function ct(j,lt){if(d=lt.getViewerPose(u||o),x=lt,d!==null){let yt=d.views;v!==null&&(t.setRenderTargetFramebuffer(p,v.framebuffer),t.setRenderTarget(p));let at=!1;yt.length!==A.cameras.length&&(A.cameras.length=0,at=!0);for(let Ct=0;Ct<yt.length;Ct++){let se=yt[Ct],oe=null;if(v!==null)oe=v.getViewport(se);else{let ye=g.getViewSubImage(m,se);oe=ye.viewport,Ct===0&&(t.setRenderTargetTextures(p,ye.colorTexture,m.ignoreDepthValues?void 0:ye.depthStencilTexture),t.setRenderTarget(p))}let Kt=J[Ct];Kt===void 0&&(Kt=new Bn,Kt.layers.enable(Ct),Kt.viewport=new Ze,J[Ct]=Kt),Kt.matrix.fromArray(se.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(se.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(oe.x,oe.y,oe.width,oe.height),Ct===0&&(A.matrix.copy(Kt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),at===!0&&A.cameras.push(Kt)}}for(let yt=0;yt<L.length;yt++){let at=T[yt],Ct=L[yt];at!==null&&Ct!==void 0&&Ct.update(at,lt,u||o)}it&&it(j,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),x=null}let Et=new N0;Et.setAnimationLoop(ct),this.setAnimationLoop=function(j){it=j},this.dispose=function(){}}};function ZM(e,t){function n(y,p){y.matrixAutoUpdate===!0&&y.updateMatrix(),p.value.copy(y.matrix)}function i(y,p){p.color.getRGB(y.fogColor.value,U0(e)),p.isFog?(y.fogNear.value=p.near,y.fogFar.value=p.far):p.isFogExp2&&(y.fogDensity.value=p.density)}function s(y,p,L,T,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(y,p):p.isMeshToonMaterial?(r(y,p),g(y,p)):p.isMeshPhongMaterial?(r(y,p),d(y,p)):p.isMeshStandardMaterial?(r(y,p),m(y,p),p.isMeshPhysicalMaterial&&v(y,p,b)):p.isMeshMatcapMaterial?(r(y,p),x(y,p)):p.isMeshDepthMaterial?r(y,p):p.isMeshDistanceMaterial?(r(y,p),M(y,p)):p.isMeshNormalMaterial?r(y,p):p.isLineBasicMaterial?(o(y,p),p.isLineDashedMaterial&&a(y,p)):p.isPointsMaterial?c(y,p,L,T):p.isSpriteMaterial?u(y,p):p.isShadowMaterial?(y.color.value.copy(p.color),y.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(y,p){y.opacity.value=p.opacity,p.color&&y.diffuse.value.copy(p.color),p.emissive&&y.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(y.map.value=p.map,n(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,n(p.alphaMap,y.alphaMapTransform)),p.bumpMap&&(y.bumpMap.value=p.bumpMap,n(p.bumpMap,y.bumpMapTransform),y.bumpScale.value=p.bumpScale,p.side===Qn&&(y.bumpScale.value*=-1)),p.normalMap&&(y.normalMap.value=p.normalMap,n(p.normalMap,y.normalMapTransform),y.normalScale.value.copy(p.normalScale),p.side===Qn&&y.normalScale.value.negate()),p.displacementMap&&(y.displacementMap.value=p.displacementMap,n(p.displacementMap,y.displacementMapTransform),y.displacementScale.value=p.displacementScale,y.displacementBias.value=p.displacementBias),p.emissiveMap&&(y.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,y.emissiveMapTransform)),p.specularMap&&(y.specularMap.value=p.specularMap,n(p.specularMap,y.specularMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest);let L=t.get(p).envMap;if(L&&(y.envMap.value=L,y.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=p.reflectivity,y.ior.value=p.ior,y.refractionRatio.value=p.refractionRatio),p.lightMap){y.lightMap.value=p.lightMap;let T=e._useLegacyLights===!0?Math.PI:1;y.lightMapIntensity.value=p.lightMapIntensity*T,n(p.lightMap,y.lightMapTransform)}p.aoMap&&(y.aoMap.value=p.aoMap,y.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,y.aoMapTransform))}function o(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,p.map&&(y.map.value=p.map,n(p.map,y.mapTransform))}function a(y,p){y.dashSize.value=p.dashSize,y.totalSize.value=p.dashSize+p.gapSize,y.scale.value=p.scale}function c(y,p,L,T){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.size.value=p.size*L,y.scale.value=T*.5,p.map&&(y.map.value=p.map,n(p.map,y.uvTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,n(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function u(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.rotation.value=p.rotation,p.map&&(y.map.value=p.map,n(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,n(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function d(y,p){y.specular.value.copy(p.specular),y.shininess.value=Math.max(p.shininess,1e-4)}function g(y,p){p.gradientMap&&(y.gradientMap.value=p.gradientMap)}function m(y,p){y.metalness.value=p.metalness,p.metalnessMap&&(y.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,y.metalnessMapTransform)),y.roughness.value=p.roughness,p.roughnessMap&&(y.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,y.roughnessMapTransform)),t.get(p).envMap&&(y.envMapIntensity.value=p.envMapIntensity)}function v(y,p,L){y.ior.value=p.ior,p.sheen>0&&(y.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),y.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(y.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,y.sheenColorMapTransform)),p.sheenRoughnessMap&&(y.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,y.sheenRoughnessMapTransform))),p.clearcoat>0&&(y.clearcoat.value=p.clearcoat,y.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(y.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,y.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(y.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qn&&y.clearcoatNormalScale.value.negate())),p.iridescence>0&&(y.iridescence.value=p.iridescence,y.iridescenceIOR.value=p.iridescenceIOR,y.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(y.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,y.iridescenceMapTransform)),p.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),p.transmission>0&&(y.transmission.value=p.transmission,y.transmissionSamplerMap.value=L.texture,y.transmissionSamplerSize.value.set(L.width,L.height),p.transmissionMap&&(y.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,y.transmissionMapTransform)),y.thickness.value=p.thickness,p.thicknessMap&&(y.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=p.attenuationDistance,y.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(y.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(y.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=p.specularIntensity,y.specularColor.value.copy(p.specularColor),p.specularColorMap&&(y.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,y.specularColorMapTransform)),p.specularIntensityMap&&(y.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,y.specularIntensityMapTransform))}function x(y,p){p.matcap&&(y.matcap.value=p.matcap)}function M(y,p){let L=t.get(p).light;y.referencePosition.value.setFromMatrixPosition(L.matrixWorld),y.nearDistance.value=L.shadow.camera.near,y.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function JM(e,t,n,i){let s={},r={},o=[],a=n.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(L,T){let b=T.program;i.uniformBlockBinding(L,b)}function u(L,T){let b=s[L.id];b===void 0&&(x(L),b=d(L),s[L.id]=b,L.addEventListener("dispose",y));let B=T.program;i.updateUBOMapping(L,B);let I=t.render.frame;r[L.id]!==I&&(m(L),r[L.id]=I)}function d(L){let T=g();L.__bindingPointIndex=T;let b=e.createBuffer(),B=L.__size,I=L.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,B,I),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,T,b),b}function g(){for(let L=0;L<a;L++)if(o.indexOf(L)===-1)return o.push(L),L;return console.error("R.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(L){let T=s[L.id],b=L.uniforms,B=L.__cache;e.bindBuffer(e.UNIFORM_BUFFER,T);for(let I=0,D=b.length;I<D;I++){let J=Array.isArray(b[I])?b[I]:[b[I]];for(let A=0,w=J.length;A<w;A++){let Y=J[A];if(v(Y,I,A,B)===!0){let et=Y.__offset,gt=Array.isArray(Y.value)?Y.value:[Y.value],k=0;for(let $=0;$<gt.length;$++){let tt=gt[$],R=M(tt);typeof tt=="number"||typeof tt=="boolean"?(Y.__data[0]=tt,e.bufferSubData(e.UNIFORM_BUFFER,et+k,Y.__data)):tt.isMatrix3?(Y.__data[0]=tt.elements[0],Y.__data[1]=tt.elements[1],Y.__data[2]=tt.elements[2],Y.__data[3]=0,Y.__data[4]=tt.elements[3],Y.__data[5]=tt.elements[4],Y.__data[6]=tt.elements[5],Y.__data[7]=0,Y.__data[8]=tt.elements[6],Y.__data[9]=tt.elements[7],Y.__data[10]=tt.elements[8],Y.__data[11]=0):(tt.toArray(Y.__data,k),k+=R.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,et,Y.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function v(L,T,b,B){let I=L.value,D=T+"_"+b;if(B[D]===void 0)return typeof I=="number"||typeof I=="boolean"?B[D]=I:B[D]=I.clone(),!0;{let J=B[D];if(typeof I=="number"||typeof I=="boolean"){if(J!==I)return B[D]=I,!0}else if(J.equals(I)===!1)return J.copy(I),!0}return!1}function x(L){let T=L.uniforms,b=0,B=16;for(let D=0,J=T.length;D<J;D++){let A=Array.isArray(T[D])?T[D]:[T[D]];for(let w=0,Y=A.length;w<Y;w++){let et=A[w],gt=Array.isArray(et.value)?et.value:[et.value];for(let k=0,$=gt.length;k<$;k++){let tt=gt[k],R=M(tt),nt=b%B;nt!==0&&B-nt<R.boundary&&(b+=B-nt),et.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=b,b+=R.storage}}}let I=b%B;return I>0&&(b+=B-I),L.__size=b,L.__cache={},this}function M(L){let T={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(T.boundary=4,T.storage=4):L.isVector2?(T.boundary=8,T.storage=8):L.isVector3||L.isColor?(T.boundary=16,T.storage=12):L.isVector4?(T.boundary=16,T.storage=16):L.isMatrix3?(T.boundary=48,T.storage=48):L.isMatrix4?(T.boundary=64,T.storage=64):L.isTexture?console.warn("R.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("R.WebGLRenderer: Unsupported uniform value type.",L),T}function y(L){let T=L.target;T.removeEventListener("dispose",y);let b=o.indexOf(T.__bindingPointIndex);o.splice(b,1),e.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let L in s)e.deleteBuffer(s[L]);o=[],s={},r={}}return{bind:c,update:u,dispose:p}}var Na=class{constructor(t={}){let{canvas:n=ov(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:g=!1}=t;this.isWebGLRenderer=!0;let m;i!==null?m=i.getContextAttributes().alpha:m=o;let v=new Uint32Array(4),x=new Int32Array(4),M=null,y=null,p=[],L=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bn,this._useLegacyLights=!1,this.toneMapping=Ws,this.toneMappingExposure=1;let T=this,b=!1,B=0,I=0,D=null,J=-1,A=null,w=new Ze,Y=new Ze,et=null,gt=new Qt(0),k=0,$=n.width,tt=n.height,R=1,nt=null,K=null,it=new Ze(0,0,$,tt),ct=new Ze(0,0,$,tt),Et=!1,j=new Ua,lt=!1,yt=!1,at=null,Ct=new on,se=new zt,oe=new F,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ye(){return D===null?R:1}let W=i;function en(E,O){for(let V=0;V<E.length;V++){let X=E[V],q=n.getContext(X,O);if(q!==null)return q}return null}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:g};if("setAttribute"in n&&n.setAttribute("data-engine","r160"),n.addEventListener("webglcontextlost",vt,!1),n.addEventListener("webglcontextrestored",N,!1),n.addEventListener("webglcontextcreationerror",xt,!1),W===null){let O=["webgl2","webgl","experimental-webgl"];if(T.isWebGL1Renderer===!0&&O.shift(),W=en(O,E),W===null)throw en(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&W instanceof WebGLRenderingContext&&console.warn("R.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),W.getShaderPrecisionFormat===void 0&&(W.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("R.WebGLRenderer: "+E.message),E}let Ht,ee,Nt,ae,ce,C,S,Z,pt,ft,_t,Ut,Tt,Lt,Xt,he,ht,Ee,ne,te,kt,ut,re,Ae;function He(){Ht=new mb(W),ee=new cb(W,Ht,t),Ht.init(ee),ut=new YM(W,Ht,ee),Nt=new XM(W,Ht,ee),ae=new yb(W),ce=new DM,C=new qM(W,Ht,Nt,ce,ee,ut,ae),S=new ub(T),Z=new pb(T),pt=new Ev(W,ee),re=new ab(W,Ht,pt,ee),ft=new gb(W,pt,ae,re),_t=new Mb(W,ft,pt,ae),ne=new bb(W,ee,C),he=new hb(ce),Ut=new IM(T,S,Z,Ht,ee,re,he),Tt=new ZM(T,ce),Lt=new NM,Xt=new VM(Ht,ee),Ee=new ob(T,S,Z,Nt,_t,m,c),ht=new WM(T,_t,ee),Ae=new JM(W,ae,ee,Nt),te=new lb(W,Ht,ae,ee),kt=new _b(W,Ht,ae,ee),ae.programs=Ut.programs,T.capabilities=ee,T.extensions=Ht,T.properties=ce,T.renderLists=Lt,T.shadowMap=ht,T.state=Nt,T.info=ae}He();let ue=new of(T,W);this.xr=ue,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let E=Ht.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ht.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(E){E!==void 0&&(R=E,this.setSize($,tt,!1))},this.getSize=function(E){return E.set($,tt)},this.setSize=function(E,O,V=!0){if(ue.isPresenting){console.warn("R.WebGLRenderer: Can't change size while VR device is presenting.");return}$=E,tt=O,n.width=Math.floor(E*R),n.height=Math.floor(O*R),V===!0&&(n.style.width=E+"px",n.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set($*R,tt*R).floor()},this.setDrawingBufferSize=function(E,O,V){$=E,tt=O,R=V,n.width=Math.floor(E*V),n.height=Math.floor(O*V),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(w)},this.getViewport=function(E){return E.copy(it)},this.setViewport=function(E,O,V,X){E.isVector4?it.set(E.x,E.y,E.z,E.w):it.set(E,O,V,X),Nt.viewport(w.copy(it).multiplyScalar(R).floor())},this.getScissor=function(E){return E.copy(ct)},this.setScissor=function(E,O,V,X){E.isVector4?ct.set(E.x,E.y,E.z,E.w):ct.set(E,O,V,X),Nt.scissor(Y.copy(ct).multiplyScalar(R).floor())},this.getScissorTest=function(){return Et},this.setScissorTest=function(E){Nt.setScissorTest(Et=E)},this.setOpaqueSort=function(E){nt=E},this.setTransparentSort=function(E){K=E},this.getClearColor=function(E){return E.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor.apply(Ee,arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha.apply(Ee,arguments)},this.clear=function(E=!0,O=!0,V=!0){let X=0;if(E){let q=!1;if(D!==null){let rt=D.texture.format;q=rt===A0||rt===E0||rt===w0}if(q){let rt=D.texture.type,Q=rt===Xs||rt===Gs||rt===Af||rt===Er||rt===S0||rt===T0,z=Ee.getClearColor(),Pt=Ee.getClearAlpha(),qt=z.r,It=z.g,Ft=z.b;Q?(v[0]=qt,v[1]=It,v[2]=Ft,v[3]=Pt,W.clearBufferuiv(W.COLOR,0,v)):(x[0]=qt,x[1]=It,x[2]=Ft,x[3]=Pt,W.clearBufferiv(W.COLOR,0,x))}else X|=W.COLOR_BUFFER_BIT}O&&(X|=W.DEPTH_BUFFER_BIT),V&&(X|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",vt,!1),n.removeEventListener("webglcontextrestored",N,!1),n.removeEventListener("webglcontextcreationerror",xt,!1),Lt.dispose(),Xt.dispose(),ce.dispose(),S.dispose(),Z.dispose(),_t.dispose(),re.dispose(),Ae.dispose(),Ut.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Dn),ue.removeEventListener("sessionend",Pe),at&&(at.dispose(),at=null),An.stop()};function vt(E){E.preventDefault(),console.log("R.WebGLRenderer: Context Lost."),b=!0}function N(){console.log("R.WebGLRenderer: Context Restored."),b=!1;let E=ae.autoReset,O=ht.enabled,V=ht.autoUpdate,X=ht.needsUpdate,q=ht.type;He(),ae.autoReset=E,ht.enabled=O,ht.autoUpdate=V,ht.needsUpdate=X,ht.type=q}function xt(E){console.error("R.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function bt(E){let O=E.target;O.removeEventListener("dispose",bt),Gt(O)}function Gt(E){Wt(E),ce.remove(E)}function Wt(E){let O=ce.get(E).programs;O!==void 0&&(O.forEach(function(V){Ut.releaseProgram(V)}),E.isShaderMaterial&&Ut.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,V,X,q,rt){O===null&&(O=Kt);let Q=q.isMesh&&q.matrixWorld.determinant()<0,z=Oh(E,O,V,X,q);Nt.setMaterial(X,Q);let Pt=V.index,qt=1;if(X.wireframe===!0){if(Pt=ft.getWireframeAttribute(V),Pt===void 0)return;qt=2}let It=V.drawRange,Ft=V.attributes.position,Ce=It.start*qt,Nn=(It.start+It.count)*qt;rt!==null&&(Ce=Math.max(Ce,rt.start*qt),Nn=Math.min(Nn,(rt.start+rt.count)*qt)),Pt!==null?(Ce=Math.max(Ce,0),Nn=Math.min(Nn,Pt.count)):Ft!=null&&(Ce=Math.max(Ce,0),Nn=Math.min(Nn,Ft.count));let un=Nn-Ce;if(un<0||un===1/0)return;re.setup(q,X,z,V,Pt);let Ii,Ne=te;if(Pt!==null&&(Ii=pt.get(Pt),Ne=kt,Ne.setIndex(Ii)),q.isMesh)X.wireframe===!0?(Nt.setLineWidth(X.wireframeLinewidth*ye()),Ne.setMode(W.LINES)):Ne.setMode(W.TRIANGLES);else if(q.isLine){let le=X.linewidth;le===void 0&&(le=1),Nt.setLineWidth(le*ye()),q.isLineSegments?Ne.setMode(W.LINES):q.isLineLoop?Ne.setMode(W.LINE_LOOP):Ne.setMode(W.LINE_STRIP)}else q.isPoints?Ne.setMode(W.POINTS):q.isSprite&&Ne.setMode(W.TRIANGLES);if(q.isBatchedMesh)Ne.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)Ne.renderInstances(Ce,un,q.count);else if(V.isInstancedBufferGeometry){let le=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ta=Math.min(V.instanceCount,le);Ne.renderInstances(Ce,un,ta)}else Ne.render(Ce,un)};function De(E,O,V){E.transparent===!0&&E.side===jn&&E.forceSinglePass===!1?(E.side=Qn,E.needsUpdate=!0,dr(E,O,V),E.side=Ys,E.needsUpdate=!0,dr(E,O,V),E.side=jn):dr(E,O,V)}this.compile=function(E,O,V=null){V===null&&(V=E),y=Xt.get(V),y.init(),L.push(y),V.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),E!==V&&E.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),y.setupLights(T._useLegacyLights);let X=new Set;return E.traverse(function(q){let rt=q.material;if(rt)if(Array.isArray(rt))for(let Q=0;Q<rt.length;Q++){let z=rt[Q];De(z,V,q),X.add(z)}else De(rt,V,q),X.add(rt)}),L.pop(),y=null,X},this.compileAsync=function(E,O,V=null){let X=this.compile(E,O,V);return new Promise(q=>{function rt(){if(X.forEach(function(Q){ce.get(Q).currentProgram.isReady()&&X.delete(Q)}),X.size===0){q(E);return}setTimeout(rt,10)}Ht.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Ue=null;function nn(E){Ue&&Ue(E)}function Dn(){An.stop()}function Pe(){An.start()}let An=new N0;An.setAnimationLoop(nn),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(E){Ue=E,ue.setAnimationLoop(E),E===null?An.stop():An.start()},ue.addEventListener("sessionstart",Dn),ue.addEventListener("sessionend",Pe),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("R.WebGLRenderer.render: camera is not an instance of R.Camera.");return}if(b===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(O),O=ue.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,O,D),y=Xt.get(E,L.length),y.init(),L.push(y),Ct.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),j.setFromProjectionMatrix(Ct),yt=this.localClippingEnabled,lt=he.init(this.clippingPlanes,yt),M=Lt.get(E,p.length),M.init(),p.push(M),sn(E,O,0,T.sortObjects),M.finish(),T.sortObjects===!0&&M.sort(nt,K),this.info.render.frame++,lt===!0&&he.beginShadows();let V=y.state.shadowsArray;if(ht.render(V,E,O),lt===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ee.render(M,E),y.setupLights(T._useLegacyLights),O.isArrayCamera){let X=O.cameras;for(let q=0,rt=X.length;q<rt;q++){let Q=X[q];vn(M,E,Q,Q.viewport)}}else vn(M,E,O);D!==null&&(C.updateMultisampleRenderTarget(D),C.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(T,E,O),re.resetDefaultState(),J=-1,A=null,L.pop(),L.length>0?y=L[L.length-1]:y=null,p.pop(),p.length>0?M=p[p.length-1]:M=null};function sn(E,O,V,X){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||j.intersectsSprite(E)){X&&oe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ct);let Q=_t.update(E),z=E.material;z.visible&&M.push(E,Q,z,V,oe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||j.intersectsObject(E))){let Q=_t.update(E),z=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),oe.copy(E.boundingSphere.center)):(Q.boundingSphere===null&&Q.computeBoundingSphere(),oe.copy(Q.boundingSphere.center)),oe.applyMatrix4(E.matrixWorld).applyMatrix4(Ct)),Array.isArray(z)){let Pt=Q.groups;for(let qt=0,It=Pt.length;qt<It;qt++){let Ft=Pt[qt],Ce=z[Ft.materialIndex];Ce&&Ce.visible&&M.push(E,Q,Ce,V,oe.z,Ft)}}else z.visible&&M.push(E,Q,z,V,oe.z,null)}}let rt=E.children;for(let Q=0,z=rt.length;Q<z;Q++)sn(rt[Q],O,V,X)}function vn(E,O,V,X){let q=E.opaque,rt=E.transmissive,Q=E.transparent;y.setupLightsView(V),lt===!0&&he.setGlobalState(T.clippingPlanes,V),rt.length>0&&Hr(q,rt,O,V),X&&Nt.viewport(w.copy(X)),q.length>0&&fr(q,O,V),rt.length>0&&fr(rt,O,V),Q.length>0&&fr(Q,O,V),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function Hr(E,O,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let rt=ee.isWebGL2;at===null&&(at=new Yn(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")?zi:Xs,minFilter:Ia,samples:rt?4:0})),T.getDrawingBufferSize(se),rt?at.setSize(se.x,se.y):at.setSize(Xu(se.x),Xu(se.y));let Q=T.getRenderTarget();T.setRenderTarget(at),T.getClearColor(gt),k=T.getClearAlpha(),k<1&&T.setClearColor(16777215,.5),T.clear();let z=T.toneMapping;T.toneMapping=Ws,fr(E,V,X),C.updateMultisampleRenderTarget(at),C.updateRenderTargetMipmap(at);let Pt=!1;for(let qt=0,It=O.length;qt<It;qt++){let Ft=O[qt],Ce=Ft.object,Nn=Ft.geometry,un=Ft.material,Ii=Ft.group;if(un.side===jn&&Ce.layers.test(X.layers)){let Ne=un.side;un.side=Qn,un.needsUpdate=!0,pl(Ce,V,X,Nn,un,Ii),un.side=Ne,un.needsUpdate=!0,Pt=!0}}Pt===!0&&(C.updateMultisampleRenderTarget(at),C.updateRenderTargetMipmap(at)),T.setRenderTarget(Q),T.setClearColor(gt,k),T.toneMapping=z}function fr(E,O,V){let X=O.isScene===!0?O.overrideMaterial:null;for(let q=0,rt=E.length;q<rt;q++){let Q=E[q],z=Q.object,Pt=Q.geometry,qt=X===null?Q.material:X,It=Q.group;z.layers.test(V.layers)&&pl(z,O,V,Pt,qt,It)}}function pl(E,O,V,X,q,rt){E.onBeforeRender(T,O,V,X,q,rt),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(T,O,V,X,E,rt),q.transparent===!0&&q.side===jn&&q.forceSinglePass===!1?(q.side=Qn,q.needsUpdate=!0,T.renderBufferDirect(V,O,X,q,E,rt),q.side=Ys,q.needsUpdate=!0,T.renderBufferDirect(V,O,X,q,E,rt),q.side=jn):T.renderBufferDirect(V,O,X,q,E,rt),E.onAfterRender(T,O,V,X,q,rt)}function dr(E,O,V){O.isScene!==!0&&(O=Kt);let X=ce.get(E),q=y.state.lights,rt=y.state.shadowsArray,Q=q.state.version,z=Ut.getParameters(E,q.state,rt,O,V),Pt=Ut.getProgramCacheKey(z),qt=X.programs;X.environment=E.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(E.isMeshStandardMaterial?Z:S).get(E.envMap||X.environment),qt===void 0&&(E.addEventListener("dispose",bt),qt=new Map,X.programs=qt);let It=qt.get(Pt);if(It!==void 0){if(X.currentProgram===It&&X.lightsStateVersion===Q)return gl(E,z),It}else z.uniforms=Ut.getUniforms(E),E.onBuild(V,z,T),E.onBeforeCompile(z,T),It=Ut.acquireProgram(z,Pt),qt.set(Pt,It),X.uniforms=z.uniforms;let Ft=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ft.clippingPlanes=he.uniform),gl(E,z),X.needsLights=kh(E),X.lightsStateVersion=Q,X.needsLights&&(Ft.ambientLightColor.value=q.state.ambient,Ft.lightProbe.value=q.state.probe,Ft.directionalLights.value=q.state.directional,Ft.directionalLightShadows.value=q.state.directionalShadow,Ft.spotLights.value=q.state.spot,Ft.spotLightShadows.value=q.state.spotShadow,Ft.rectAreaLights.value=q.state.rectArea,Ft.ltc_1.value=q.state.rectAreaLTC1,Ft.ltc_2.value=q.state.rectAreaLTC2,Ft.pointLights.value=q.state.point,Ft.pointLightShadows.value=q.state.pointShadow,Ft.hemisphereLights.value=q.state.hemi,Ft.directionalShadowMap.value=q.state.directionalShadowMap,Ft.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ft.spotShadowMap.value=q.state.spotShadowMap,Ft.spotLightMatrix.value=q.state.spotLightMatrix,Ft.spotLightMap.value=q.state.spotLightMap,Ft.pointShadowMap.value=q.state.pointShadowMap,Ft.pointShadowMatrix.value=q.state.pointShadowMatrix),X.currentProgram=It,X.uniformsList=null,It}function ml(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=xo.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function gl(E,O){let V=ce.get(E);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function Oh(E,O,V,X,q){O.isScene!==!0&&(O=Kt),C.resetTextureUnits();let rt=O.fog,Q=X.isMeshStandardMaterial?O.environment:null,z=D===null?T.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:As,Pt=(X.isMeshStandardMaterial?Z:S).get(X.envMap||Q),qt=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,It=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ft=!!V.morphAttributes.position,Ce=!!V.morphAttributes.normal,Nn=!!V.morphAttributes.color,un=Ws;X.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(un=T.toneMapping);let Ii=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ne=Ii!==void 0?Ii.length:0,le=ce.get(X),ta=y.state.lights;if(lt===!0&&(yt===!0||E!==A)){let Se=E===A&&X.id===J;he.setState(X,E,Se)}let Ye=!1;X.version===le.__version?(le.needsLights&&le.lightsStateVersion!==ta.state.version||le.outputColorSpace!==z||q.isBatchedMesh&&le.batching===!1||!q.isBatchedMesh&&le.batching===!0||q.isInstancedMesh&&le.instancing===!1||!q.isInstancedMesh&&le.instancing===!0||q.isSkinnedMesh&&le.skinning===!1||!q.isSkinnedMesh&&le.skinning===!0||q.isInstancedMesh&&le.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&le.instancingColor===!1&&q.instanceColor!==null||le.envMap!==Pt||X.fog===!0&&le.fog!==rt||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==he.numPlanes||le.numIntersection!==he.numIntersection)||le.vertexAlphas!==qt||le.vertexTangents!==It||le.morphTargets!==Ft||le.morphNormals!==Ce||le.morphColors!==Nn||le.toneMapping!==un||ee.isWebGL2===!0&&le.morphTargetsCount!==Ne)&&(Ye=!0):(Ye=!0,le.__version=X.version);let fs=le.currentProgram;Ye===!0&&(fs=dr(X,O,q));let ea=!1,pr=!1,mr=!1,xn=fs.getUniforms(),fn=le.uniforms;if(Nt.useProgram(fs.program)&&(ea=!0,pr=!0,mr=!0),X.id!==J&&(J=X.id,pr=!0),ea||A!==E){xn.setValue(W,"projectionMatrix",E.projectionMatrix),xn.setValue(W,"viewMatrix",E.matrixWorldInverse);let Se=xn.map.cameraPosition;Se!==void 0&&Se.setValue(W,oe.setFromMatrixPosition(E.matrixWorld)),ee.logarithmicDepthBuffer&&xn.setValue(W,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&xn.setValue(W,"isOrthographic",E.isOrthographicCamera===!0),A!==E&&(A=E,pr=!0,mr=!0)}if(q.isSkinnedMesh){xn.setOptional(W,q,"bindMatrix"),xn.setOptional(W,q,"bindMatrixInverse");let Se=q.skeleton;Se&&(ee.floatVertexTextures?(Se.boneTexture===null&&Se.computeBoneTexture(),xn.setValue(W,"boneTexture",Se.boneTexture,C)):console.warn("R.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(xn.setOptional(W,q,"batchingTexture"),xn.setValue(W,"batchingTexture",q._matricesTexture,C));let na=V.morphAttributes;if((na.position!==void 0||na.normal!==void 0||na.color!==void 0&&ee.isWebGL2===!0)&&ne.update(q,V,fs),(pr||le.receiveShadow!==q.receiveShadow)&&(le.receiveShadow=q.receiveShadow,xn.setValue(W,"receiveShadow",q.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(fn.envMap.value=Pt,fn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),pr&&(xn.setValue(W,"toneMappingExposure",T.toneMappingExposure),le.needsLights&&Fh(fn,mr),rt&&X.fog===!0&&Tt.refreshFogUniforms(fn,rt),Tt.refreshMaterialUniforms(fn,X,R,tt,at),xo.upload(W,ml(le),fn,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(xo.upload(W,ml(le),fn,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&xn.setValue(W,"center",q.center),xn.setValue(W,"modelViewMatrix",q.modelViewMatrix),xn.setValue(W,"normalMatrix",q.normalMatrix),xn.setValue(W,"modelMatrix",q.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Se=X.uniformsGroups;for(let ia=0,Yt=Se.length;ia<Yt;ia++)if(ee.isWebGL2){let gi=Se[ia];Ae.update(gi,fs),Ae.bind(gi,fs)}else console.warn("R.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return fs}function Fh(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function kh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,O,V){ce.get(E.texture).__webglTexture=O,ce.get(E.depthTexture).__webglTexture=V;let X=ce.get(E);X.__hasExternalTextures=!0,X.__hasExternalTextures&&(X.__autoAllocateDepthBuffer=V===void 0,X.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("R.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(E,O){let V=ce.get(E);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,V=0){D=E,B=O,I=V;let X=!0,q=null,rt=!1,Q=!1;if(E){let Pt=ce.get(E);Pt.__useDefaultFramebuffer!==void 0?(Nt.bindFramebuffer(W.FRAMEBUFFER,null),X=!1):Pt.__webglFramebuffer===void 0?C.setupRenderTarget(E):Pt.__hasExternalTextures&&C.rebindTextures(E,ce.get(E.texture).__webglTexture,ce.get(E.depthTexture).__webglTexture);let qt=E.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Q=!0);let It=ce.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(It[O])?q=It[O][V]:q=It[O],rt=!0):ee.isWebGL2&&E.samples>0&&C.useMultisampledRTT(E)===!1?q=ce.get(E).__webglMultisampledFramebuffer:Array.isArray(It)?q=It[V]:q=It,w.copy(E.viewport),Y.copy(E.scissor),et=E.scissorTest}else w.copy(it).multiplyScalar(R).floor(),Y.copy(ct).multiplyScalar(R).floor(),et=Et;if(Nt.bindFramebuffer(W.FRAMEBUFFER,q)&&ee.drawBuffers&&X&&Nt.drawBuffers(E,q),Nt.viewport(w),Nt.scissor(Y),Nt.setScissorTest(et),rt){let Pt=ce.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+O,Pt.__webglTexture,V)}else if(Q){let Pt=ce.get(E.texture),qt=O||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Pt.__webglTexture,V||0,qt)}J=-1},this.readRenderTargetPixels=function(E,O,V,X,q,rt,Q){if(!(E&&E.isWebGLRenderTarget)){console.error("R.WebGLRenderer.readRenderTargetPixels: renderTarget is not R.WebGLRenderTarget.");return}let z=ce.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Q!==void 0&&(z=z[Q]),z){Nt.bindFramebuffer(W.FRAMEBUFFER,z);try{let Pt=E.texture,qt=Pt.format,It=Pt.type;if(qt!==Bi&&ut.convert(qt)!==W.getParameter(W.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("R.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ft=It===zi&&(Ht.has("EXT_color_buffer_half_float")||ee.isWebGL2&&Ht.has("EXT_color_buffer_float"));if(It!==Xs&&ut.convert(It)!==W.getParameter(W.IMPLEMENTATION_COLOR_READ_TYPE)&&!(It===Hs&&(ee.isWebGL2||Ht.has("OES_texture_float")||Ht.has("WEBGL_color_buffer_float")))&&!Ft){console.error("R.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-X&&V>=0&&V<=E.height-q&&W.readPixels(O,V,X,q,ut.convert(qt),ut.convert(It),rt)}finally{let Pt=D!==null?ce.get(D).__webglFramebuffer:null;Nt.bindFramebuffer(W.FRAMEBUFFER,Pt)}}},this.copyFramebufferToTexture=function(E,O,V=0){let X=Math.pow(2,-V),q=Math.floor(O.image.width*X),rt=Math.floor(O.image.height*X);C.setTexture2D(O,0),W.copyTexSubImage2D(W.TEXTURE_2D,V,0,0,E.x,E.y,q,rt),Nt.unbindTexture()},this.copyTextureToTexture=function(E,O,V,X=0){let q=O.image.width,rt=O.image.height,Q=ut.convert(V.format),z=ut.convert(V.type);C.setTexture2D(V,0),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,V.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,V.unpackAlignment),O.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,X,E.x,E.y,q,rt,Q,z,O.image.data):O.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,X,E.x,E.y,O.mipmaps[0].width,O.mipmaps[0].height,Q,O.mipmaps[0].data):W.texSubImage2D(W.TEXTURE_2D,X,E.x,E.y,Q,z,O.image),X===0&&V.generateMipmaps&&W.generateMipmap(W.TEXTURE_2D),Nt.unbindTexture()},this.copyTextureToTexture3D=function(E,O,V,X,q=0){if(T.isWebGL1Renderer){console.warn("R.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let rt=E.max.x-E.min.x+1,Q=E.max.y-E.min.y+1,z=E.max.z-E.min.z+1,Pt=ut.convert(X.format),qt=ut.convert(X.type),It;if(X.isData3DTexture)C.setTexture3D(X,0),It=W.TEXTURE_3D;else if(X.isDataArrayTexture||X.isCompressedArrayTexture)C.setTexture2DArray(X,0),It=W.TEXTURE_2D_ARRAY;else{console.warn("R.WebGLRenderer.copyTextureToTexture3D: only supports R.DataTexture3D and R.DataTexture2DArray.");return}W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);let Ft=W.getParameter(W.UNPACK_ROW_LENGTH),Ce=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Nn=W.getParameter(W.UNPACK_SKIP_PIXELS),un=W.getParameter(W.UNPACK_SKIP_ROWS),Ii=W.getParameter(W.UNPACK_SKIP_IMAGES),Ne=V.isCompressedTexture?V.mipmaps[q]:V.image;W.pixelStorei(W.UNPACK_ROW_LENGTH,Ne.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ne.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,E.min.x),W.pixelStorei(W.UNPACK_SKIP_ROWS,E.min.y),W.pixelStorei(W.UNPACK_SKIP_IMAGES,E.min.z),V.isDataTexture||V.isData3DTexture?W.texSubImage3D(It,q,O.x,O.y,O.z,rt,Q,z,Pt,qt,Ne.data):V.isCompressedArrayTexture?(console.warn("R.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),W.compressedTexSubImage3D(It,q,O.x,O.y,O.z,rt,Q,z,Pt,Ne.data)):W.texSubImage3D(It,q,O.x,O.y,O.z,rt,Q,z,Pt,qt,Ne),W.pixelStorei(W.UNPACK_ROW_LENGTH,Ft),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ce),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Nn),W.pixelStorei(W.UNPACK_SKIP_ROWS,un),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Ii),q===0&&X.generateMipmaps&&W.generateMipmap(It),Nt.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),Nt.unbindTexture()},this.resetState=function(){B=0,I=0,D=null,Nt.reset(),re.reset()},typeof __R_DT__<"u"&&__R_DT__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Es}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=t===Cf?"display-p3":"srgb",n.unpackColorSpace=Le.workingColorSpace===Dc?"display-p3":"srgb"}get outputEncoding(){return console.warn("R.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===bn?Cr:R0}set outputEncoding(t){console.warn("R.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Cr?bn:As}get useLegacyLights(){return console.warn("R.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: "),this._useLegacyLights}set useLegacyLights(t){console.warn("R.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: "),this._useLegacyLights=t}},af=class extends Na{};af.prototype.isWebGL1Renderer=!0;var Mc=class e{constructor(t,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Qt(t),this.near=n,this.far=i}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Sc=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __R_DT__<"u"&&__R_DT__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}},lf=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=Gu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=qs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("R.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=n.array[i+s];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Wn=new F,Tc=class e{constructor(t,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)Wn.fromBufferAttribute(this,n),Wn.applyMatrix4(t),this.setXYZ(n,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Wn.fromBufferAttribute(this,n),Wn.applyNormalMatrix(t),this.setXYZ(n,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Wn.fromBufferAttribute(this,n),Wn.transformDirection(t),this.setXYZ(n,Wn.x,Wn.y,Wn.z);return this}setX(t,n){return this.normalized&&(n=Be(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=Be(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=Be(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=Be(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=ws(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=ws(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=ws(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=ws(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=Be(n,this.array),i=Be(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=Be(n,this.array),i=Be(i,this.array),s=Be(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=Be(n,this.array),i=Be(i,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("R.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new Un(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("R.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ir=class extends ts{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},uo,wa=new F,fo=new F,po=new F,mo=new zt,Ea=new zt,V0=new on,Kl=new F,Aa=new F,jl=new F,a0=new zt,Du=new zt,l0=new zt,Co=class extends Rn{constructor(t=new Ir){if(super(),this.isSprite=!0,this.type="Sprite",uo===void 0){uo=new Pn;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new lf(n,5);uo.setIndex([0,1,2,0,2,3]),uo.setAttribute("position",new Tc(i,3,0,!1)),uo.setAttribute("uv",new Tc(i,2,3,!1))}this.geometry=uo,this.material=t,this.center=new zt(.5,.5)}raycast(t,n){t.camera===null&&console.error('R.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fo.setFromMatrixScale(this.matrixWorld),V0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),po.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fo.multiplyScalar(-po.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ql(Kl.set(-.5,-.5,0),po,o,fo,s,r),Ql(Aa.set(.5,-.5,0),po,o,fo,s,r),Ql(jl.set(.5,.5,0),po,o,fo,s,r),a0.set(0,0),Du.set(1,0),l0.set(1,1);let a=t.ray.intersectTriangle(Kl,Aa,jl,!1,wa);if(a===null&&(Ql(Aa.set(-.5,.5,0),po,o,fo,s,r),Du.set(0,1),a=t.ray.intersectTriangle(Kl,jl,Aa,!1,wa),a===null))return;let c=t.ray.origin.distanceTo(wa);c<t.near||c>t.far||n.push({distance:c,point:wa.clone(),uv:wr.getInterpolation(wa,Kl,Aa,jl,a0,Du,l0,new zt),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ql(e,t,n,i,s,r){mo.subVectors(e,n).addScalar(.5).multiply(i),s!==void 0?(Ea.x=r*mo.x-s*mo.y,Ea.y=s*mo.x+r*mo.y):Ea.copy(mo),e.copy(t),e.x+=Ea.x,e.y+=Ea.y,e.applyMatrix4(V0)}var Oa=class extends ts{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},c0=new F,h0=new F,u0=new on,Uu=new To,tc=new Pr,wc=class extends Rn{constructor(t=new Pn,n=new Oa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)c0.fromBufferAttribute(n,s-1),h0.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=c0.distanceTo(h0);t.setAttribute("lineDistance",new Mn(i,1))}else console.warn("R.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,t.ray.intersectsSphere(tc)===!1)return;u0.copy(s).invert(),Uu.copy(t.ray).applyMatrix4(u0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,u=new F,d=new F,g=new F,m=new F,v=this.isLineSegments?2:1,x=i.index,y=i.attributes.position;if(x!==null){let p=Math.max(0,o.start),L=Math.min(x.count,o.start+o.count);for(let T=p,b=L-1;T<b;T+=v){let B=x.getX(T),I=x.getX(T+1);if(u.fromBufferAttribute(y,B),d.fromBufferAttribute(y,I),Uu.distanceSqToSegment(u,d,m,g)>c)continue;m.applyMatrix4(this.matrixWorld);let J=t.ray.origin.distanceTo(m);J<t.near||J>t.far||n.push({distance:J,point:g.clone().applyMatrix4(this.matrixWorld),index:T,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),L=Math.min(y.count,o.start+o.count);for(let T=p,b=L-1;T<b;T+=v){if(u.fromBufferAttribute(y,T),d.fromBufferAttribute(y,T+1),Uu.distanceSqToSegment(u,d,m,g)>c)continue;m.applyMatrix4(this.matrixWorld);let I=t.ray.origin.distanceTo(m);I<t.near||I>t.far||n.push({distance:I,point:g.clone().applyMatrix4(this.matrixWorld),index:T,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};var Ro=class extends ts{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},f0=new on,cf=new To,ec=new Pr,nc=new F,Fa=class extends Rn{constructor(t=new Pn,n=new Ro){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ec.copy(i.boundingSphere),ec.applyMatrix4(s),ec.radius+=r,t.ray.intersectsSphere(ec)===!1)return;f0.copy(s).invert(),cf.copy(t.ray).applyMatrix4(f0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,u=i.index,g=i.attributes.position;if(u!==null){let m=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let x=m,M=v;x<M;x++){let y=u.getX(x);nc.fromBufferAttribute(g,y),d0(nc,y,c,s,t,n,this)}}else{let m=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let x=m,M=v;x<M;x++)nc.fromBufferAttribute(g,x),d0(nc,x,c,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function d0(e,t,n,i,s,r,o){let a=cf.distanceSqToPoint(e);if(a<n){let c=new F;cf.closestPointToPoint(e,c),c.applyMatrix4(i);let u=s.ray.origin.distanceTo(c);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var Ec=class extends Mi{constructor(t,n,i,s,r,o,a,c,u){super(t,n,i,s,r,o,a,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ac=class e extends Pn{constructor(t=1,n=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let u=this;s=Math.floor(s),r=Math.floor(r);let d=[],g=[],m=[],v=[],x=0,M=[],y=i/2,p=0;L(),o===!1&&(t>0&&T(!0),n>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new Mn(g,3)),this.setAttribute("normal",new Mn(m,3)),this.setAttribute("uv",new Mn(v,2));function L(){let b=new F,B=new F,I=0,D=(n-t)/i;for(let J=0;J<=r;J++){let A=[],w=J/r,Y=w*(n-t)+t;for(let et=0;et<=s;et++){let gt=et/s,k=gt*c+a,$=Math.sin(k),tt=Math.cos(k);B.x=Y*$,B.y=-w*i+y,B.z=Y*tt,g.push(B.x,B.y,B.z),b.set($,D,tt).normalize(),m.push(b.x,b.y,b.z),v.push(gt,1-w),A.push(x++)}M.push(A)}for(let J=0;J<s;J++)for(let A=0;A<r;A++){let w=M[A][J],Y=M[A+1][J],et=M[A+1][J+1],gt=M[A][J+1];d.push(w,Y,gt),d.push(Y,et,gt),I+=6}u.addGroup(p,I,0),p+=I}function T(b){let B=x,I=new zt,D=new F,J=0,A=b===!0?t:n,w=b===!0?1:-1;for(let et=1;et<=s;et++)g.push(0,y*w,0),m.push(0,w,0),v.push(.5,.5),x++;let Y=x;for(let et=0;et<=s;et++){let k=et/s*c+a,$=Math.cos(k),tt=Math.sin(k);D.x=A*tt,D.y=y*w,D.z=A*$,g.push(D.x,D.y,D.z),m.push(0,w,0),I.x=$*.5+.5,I.y=tt*.5*w+.5,v.push(I.x,I.y),x++}for(let et=0;et<s;et++){let gt=B+et,k=Y+et;b===!0?d.push(k,k+1,gt):d.push(k+1,k,gt),J+=3}u.addGroup(p,J,b===!0?1:2),p+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Cs=class e extends Pn{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),u=0,d=[],g=new F,m=new F,v=[],x=[],M=[],y=[];for(let p=0;p<=i;p++){let L=[],T=p/i,b=0;p===0&&o===0?b=.5/n:p===i&&c===Math.PI&&(b=-.5/n);for(let B=0;B<=n;B++){let I=B/n;g.x=-t*Math.cos(s+I*r)*Math.sin(o+T*a),g.y=t*Math.cos(o+T*a),g.z=t*Math.sin(s+I*r)*Math.sin(o+T*a),x.push(g.x,g.y,g.z),m.copy(g).normalize(),M.push(m.x,m.y,m.z),y.push(I+b,1-T),L.push(u++)}d.push(L)}for(let p=0;p<i;p++)for(let L=0;L<n;L++){let T=d[p][L+1],b=d[p][L],B=d[p+1][L],I=d[p+1][L+1];(p!==0||o>0)&&v.push(T,b,I),(p!==i-1||c<Math.PI)&&v.push(b,B,I)}this.setIndex(v),this.setAttribute("position",new Mn(x,3)),this.setAttribute("normal",new Mn(M,3)),this.setAttribute("uv",new Mn(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Cc=class extends Ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ka=class extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=P0,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ic(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function KM(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Po=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=n[++i],t<s)break e}o=n.length;break n}if(!(t>=r)){let a=n[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=n[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hf=class extends Po{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ym,endingEnd:ym}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vm:r=t,a=2*n-i;break;case xm:r=s.length-2,a=n+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case vm:o=t,c=2*i-n;break;case xm:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=n}let u=(i-n)*.5,d=this.valueSize;this._weightPrev=u/(n-a),this._weightNext=u/(c-i),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,u=c-a,d=this._offsetPrev,g=this._offsetNext,m=this._weightPrev,v=this._weightNext,x=(i-n)/(s-n),M=x*x,y=M*x,p=-m*y+2*m*M-m*x,L=(1+m)*y+(-1.5-2*m)*M+(-.5+m)*x+1,T=(-1-v)*y+(1.5+v)*M+.5*x,b=v*y-v*M;for(let B=0;B!==a;++B)r[B]=p*o[d+B]+L*o[u+B]+T*o[c+B]+b*o[g+B];return r}},uf=class extends Po{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,u=c-a,d=(i-n)/(s-n),g=1-d;for(let m=0;m!==a;++m)r[m]=o[u+m]*g+o[c+m]*d;return r}},ff=class extends Po{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vi=class{constructor(t,n,i,s){if(t===void 0)throw new Error("R.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("R.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ic(n,this.TimeBufferType),this.values=ic(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:ic(t.times,Array),values:ic(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ff(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case rc:n=this.InterpolantFactoryMethodDiscrete;break;case oc:n=this.InterpolantFactoryMethodLinear;break;case lu:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("R.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rc;case this.InterpolantFactoryMethodLinear:return oc;case this.InterpolantFactoryMethodSmooth:return lu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("R.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("R.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("R.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("R.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&KM(s))for(let a=0,c=s.length;a!==c;++a){let u=s[a];if(isNaN(u)){console.error("R.KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===lu,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,u=t[a],d=t[a+1];if(u!==d&&(a!==1||u!==t[0]))if(s)c=!0;else{let g=a*i,m=g-i,v=g+i;for(let x=0;x!==i;++x){let M=n[g+x];if(M!==n[m+x]||M!==n[v+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let g=a*i,m=o*i;for(let v=0;v!==i;++v)n[m+v]=n[g+v]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,u=0;u!==i;++u)n[c+u]=n[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};Vi.prototype.TimeBufferType=Float32Array;Vi.prototype.ValueBufferType=Float32Array;Vi.prototype.DefaultInterpolation=oc;var Dr=class extends Vi{};Dr.prototype.ValueTypeName="bool";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=rc;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var df=class extends Vi{};df.prototype.ValueTypeName="color";var pf=class extends Vi{};pf.prototype.ValueTypeName="number";var mf=class extends Po{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-n)/(s-n),u=t*a;for(let d=u+a;u!==d;u+=4)Js.slerpFlat(r,0,o,u-a,o,u,c);return r}},Ba=class extends Vi{InterpolantFactoryMethodLinear(t){return new mf(this.times,this.values,this.getValueSize(),t)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.DefaultInterpolation=oc;Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Ur=class extends Vi{};Ur.prototype.ValueTypeName="string";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=rc;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var gf=class extends Vi{};gf.prototype.ValueTypeName="vector";var _f=class{constructor(t,n,i){let s=this,r=!1,o=0,a=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,g){return u.push(d,g),this},this.removeHandler=function(d){let g=u.indexOf(d);return g!==-1&&u.splice(g,2),this},this.getHandler=function(d){for(let g=0,m=u.length;g<m;g+=2){let v=u[g],x=u[g+1];if(v.global&&(v.lastIndex=0),v.test(d))return x}return null}}},jM=new _f,yf=class{constructor(t){this.manager=t!==void 0?t:jM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};yf.DEFAULT_MATERIAL_NAME="__DEFAULT";var za=class extends Rn{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),n}},Lo=class extends za{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},Nu=new on,p0=new F,m0=new F,Rc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ua,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;p0.setFromMatrixPosition(t.matrixWorld),n.position.copy(p0),m0.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(m0),n.updateMatrixWorld(),Nu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Nu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var g0=new on,Ca=new F,Ou=new F,vf=class extends Rc{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new zt(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,n=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ca.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ca),Ou.copy(i.position),Ou.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(Ou),i.updateMatrixWorld(),s.makeTranslation(-Ca.x,-Ca.y,-Ca.z),g0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(g0)}},Io=class extends za{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new vf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},xf=class extends Rc{constructor(){super(new Ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nr=class extends za{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new xf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Pc=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=_0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let n=_0();t=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=t}return t}};function _0(){return(typeof performance>"u"?Date:performance).now()}var Pf="\\[\\]\\.:\\/",QM=new RegExp("["+Pf+"]","g"),Lf="[^"+Pf+"]",tS="[^"+Pf.replace("\\.","")+"]",eS=/((?:WC+[\/:])*)/.source.replace("WC",Lf),nS=/(WCOD+)?/.source.replace("WCOD",tS),iS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lf),sS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lf),rS=new RegExp("^"+eS+nS+iS+sS+"$"),oS=["material","materials","bones","map"],bf=class{constructor(t,n,i){let s=i||$e.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},$e=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(QM,"")}static parseTrackName(t){let n=rS.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);oS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===n||a.uuid===n)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("R.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("R.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("R.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("R.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("R.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("R.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("R.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){console.error("R.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[s];if(o===void 0){let u=n.nodeName;console.error("R.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("R.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("R.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=bf;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jT=new Float32Array(1);var Lc=class{constructor(t,n,i=0,s=1/0){this.ray=new To(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new Da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("R.Raycaster: Unsupported camera type: "+n.type)}intersectObject(t,n=!0,i=[]){return Mf(t,this,i,n),i.sort(y0),i}intersectObjects(t,n=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Mf(t[s],this,i,n);return i.sort(y0),i}};function y0(e,t){return e.distance-t.distance}function Mf(e,t,n,i){if(e.layers.test(t.layers)&&e.raycast(t,n),i===!0){let s=e.children;for(let r=0,o=s.length;r<o;r++)Mf(s[r],t,n,!0)}}typeof __R_DT__<"u"&&__R_DT__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__R__?console.warn("WARNING: Multiple instances imported."):window.__R__="160");var Nc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var li=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("R.Pass: .render() must be implemented in derived pass.")}dispose(){}},lS=new Ao(-1,1,1,-1,0,1),If=class extends Pn{constructor(){super(),this.setAttribute("position",new Mn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Mn([0,2,0,0,2,0],2))}},cS=new If,Qs=class{constructor(t){this._mesh=new tn(cS,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,lS)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Oc=class extends li{constructor(t,n){super(),this.textureID=n!==void 0?n:"tDiffuse",t instanceof Ln?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=js.clone(t.uniforms),this.material=new Ln({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Qs(this.material)}render(t,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ga=class extends li{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Fc=class extends li{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var kc=class{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){let i=t.getSize(new zt);this._width=i.width,this._height=i.height,n=new Yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zi}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Oc(Nc),this.copyPass.material.blending=Qi,this.clock=new Pc}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let n=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ga!==void 0&&(o instanceof Ga?i=!0:o instanceof Fc&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){let n=this.renderer.getSize(new zt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Bc=class extends li{constructor(t,n,i=null,s=null,r=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Qt}render(t,n,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var G0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Qt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Uo=class e extends li{constructor(t,n,i,s){super(),this.strength=n!==void 0?n:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new zt(t.x,t.y):new zt(256,256),this.clearColor=new Qt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Yn(r,o,{type:zi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let g=0;g<this.nMips;g++){let m=new Yn(r,o,{type:zi});m.texture.name="UnrealBloomPass.h"+g,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);let v=new Yn(r,o,{type:zi});v.texture.name="UnrealBloomPass.v"+g,v.texture.generateMipmaps=!1,this.renderTargetsVertical.push(v),r=Math.round(r/2),o=Math.round(o/2)}let a=G0;this.highPassUniforms=js.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ln({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let g=0;g<this.nMips;g++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[g])),this.separableBlurMaterials[g].uniforms.invSize.value=new zt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let d=Nc;this.copyUniforms=js.clone(d.uniforms),this.blendMaterial=new Ln({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:$s,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Qt,this.oldClearAlpha=1,this.basic=new Ks,this.fsQuad=new Qs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,n){let i=Math.round(t/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new zt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,n,i,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let n=[];for(let i=0;i<t;i++)n.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ln({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new zt(.5,.5)},direction:{value:new zt(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ln({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Uo.BlurDirectionX=new zt(1,0);Uo.BlurDirectionY=new zt(0,1);var H0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var zc=class extends li{constructor(){super();let t=H0;this.uniforms=js.clone(t.uniforms),this.material=new Cc({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Qs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Le.getTransfer(this._outputColorSpace)===ke&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Sf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Tf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Va?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ef&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var sl=typeof self<"u"?self:{};function e1(e){t:{for(var t=["CLOSURE_FLAGS"],n=sl,i=0;i<t.length;i++)if((n=n[t[i]])==null){t=null;break t}t=n}return(e=t&&t[e])!=null&&e}function Or(){throw Error("Invalid UTF8")}function W0(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}var Vc,Df,hS=typeof TextDecoder<"u",X0,uS=typeof TextEncoder<"u";function n1(e){if(uS)e=(X0||(X0=new TextEncoder)).encode(e);else{let n=0,i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(128>t)i[n++]=t;else{if(2048>t)i[n++]=t>>6|192;else{if(55296<=t&&57343>=t){if(56319>=t&&s<e.length){let r=e.charCodeAt(++s);if(56320<=r&&57343>=r){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}var tl,i1=e1(610401301),fS=e1(188588736),q0=sl.navigator;function Hf(e){return!!i1&&!!tl&&tl.brands.some((({brand:t})=>t&&t.indexOf(e)!=-1))}function Ei(e){var t;return(t=sl.navigator)&&(t=t.userAgent)||(t=""),t.indexOf(e)!=-1}function nr(){return!!i1&&!!tl&&0<tl.brands.length}function Uf(){return nr()?Hf("Chromium"):(Ei("Chrome")||Ei("CriOS"))&&!(!nr()&&Ei("Edge"))||Ei("Silk")}function dd(e){return dd[" "](e),e}tl=q0&&q0.userAgentData||null,dd[" "]=function(){};var dS=!nr()&&(Ei("Trident")||Ei("MSIE"));!Ei("Android")||Uf(),Uf(),Ei("Safari")&&(Uf()||!nr()&&Ei("Coast")||!nr()&&Ei("Opera")||!nr()&&Ei("Edge")||(nr()?Hf("Microsoft Edge"):Ei("Edg/"))||nr()&&Hf("Opera"));var s1={},Xa=null;function pS(e){var t=e.length,n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);var i=new Uint8Array(n),s=0;return(function(r,o){function a(v){for(;c<r.length;){var x=r.charAt(c++),M=Xa[x];if(M!=null)return M;if(!/^[\s\xa0]*$/.test(x))throw Error("Unknown base64 encoding at char: "+x)}return v}r1();for(var c=0;;){var u=a(-1),d=a(0),g=a(64),m=a(64);if(m===64&&u===-1)break;o(u<<2|d>>4),g!=64&&(o(d<<4&240|g>>2),m!=64&&o(g<<6&192|m))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function r1(){if(!Xa){Xa={};for(var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"],n=0;5>n;n++){var i=e.concat(t[n].split(""));s1[n]=i;for(var s=0;s<i.length;s++){var r=i[s];Xa[r]===void 0&&(Xa[r]=s)}}}}var o1=typeof Uint8Array<"u",a1=!dS&&typeof btoa=="function";function Y0(e){if(!a1){var t;t===void 0&&(t=0),r1(),t=s1[t];var n=Array(Math.floor(e.length/3)),i=t[64]||"";let c=0,u=0;for(;c<e.length-2;c+=3){var s=e[c],r=e[c+1],o=e[c+2],a=t[s>>2];s=t[(3&s)<<4|r>>4],r=t[(15&r)<<2|o>>6],o=t[63&o],n[u++]=a+s+r+o}switch(a=0,o=i,e.length-c){case 2:o=t[(15&(a=e[c+1]))<<2]||i;case 1:e=e[c],n[u]=t[e>>2]+t[(3&e)<<4|a>>4]+o+i}return n.join("")}for(t="",n=0,i=e.length-10240;n<i;)t+=String.fromCharCode.apply(null,e.subarray(n,n+=10240));return t+=String.fromCharCode.apply(null,n?e.subarray(n):e),btoa(t)}var $0=/[-_.]/g,mS={"-":"+",_:"/",".":"="};function gS(e){return mS[e]||""}function l1(e){if(!a1)return pS(e);$0.test(e)&&(e=e.replace($0,gS)),e=atob(e);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function rl(e){return o1&&e!=null&&e instanceof Uint8Array}var Z0;function dh(){return Z0||(Z0=new Uint8Array(0))}var ko={},J0;function c1(e){if(e!==ko)throw Error("illegal external caller")}function Vr(){return J0||(J0=new Is(null,ko))}function pd(e){c1(ko);var t=e.g;return(t=t==null||rl(t)?t:typeof t=="string"?l1(t):null)==null?t:e.g=t}var Is=class{constructor(e,t){if(c1(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}h(){let e=pd(this);return e?new Uint8Array(e):dh()}};function h1(e,t){return Error(`Invalid wire type: ${e} (at position ${t})`)}function md(){return Error("Failed to read varint, encoding is invalid.")}function u1(e,t){return Error(`Tried to read past the end of the data ${t} > ${e}`)}function gd(e){if(typeof e=="string")return{buffer:l1(e),P:!1};if(Array.isArray(e))return{buffer:new Uint8Array(e),P:!1};if(e.constructor===Uint8Array)return{buffer:e,P:!1};if(e.constructor===ArrayBuffer)return{buffer:new Uint8Array(e),P:!1};if(e.constructor===Is)return{buffer:pd(e)||dh(),P:!0};if(e instanceof Uint8Array)return{buffer:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),P:!1};throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers")}function _d(){return typeof BigInt=="function"}var _S=typeof Uint8Array.prototype.slice=="function",th,We=0,_n=0;function Fr(e){let t=0>e,n=(e=Math.abs(e))>>>0;if(e=Math.floor((e-n)/4294967296),t){let[i,s]=xd(n,e);e=s,n=i}We=n>>>0,_n=e>>>0}function yd(e){let t=th||(th=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+e,!0),_n=0,We=t.getUint32(0,!0)}function Wf(e,t){return 4294967296*t+(e>>>0)}function vd(e,t){let n=2147483648&t;return n&&(t=~t>>>0,(e=1+~e>>>0)==0&&(t=t+1>>>0)),e=Wf(e,t),n?-e:e}function eh(e,t){if(e>>>=0,2097151>=(t>>>=0))var n=""+(4294967296*t+e);else _d()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,1e7<=e&&(n+=Math.floor(e/1e7),e%=1e7),1e7<=n&&(t+=Math.floor(n/1e7),n%=1e7),n=t+K0(n)+K0(e));return n}function K0(e){return e=String(e),"0000000".slice(e.length)+e}function f1(){var e=We,t=_n;if(2147483648&t)if(_d())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{let[n,i]=xd(e,t);e="-"+eh(n,i)}else e=eh(e,t);return e}function ph(e){if(16>e.length)Fr(Number(e));else if(_d())e=BigInt(e),We=Number(e&BigInt(4294967295))>>>0,_n=Number(e>>BigInt(32)&BigInt(4294967295));else{let t=+(e[0]==="-");_n=We=0;let n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){let r=Number(e.slice(i,s));_n*=1e6,We=1e6*We+r,4294967296<=We&&(_n+=Math.trunc(We/4294967296),_n>>>=0,We>>>=0)}if(t){let[i,s]=xd(We,_n);We=i,_n=s}}}function xd(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function bd(e,t){let n,i=0,s=0,r=0,o=e.h,a=e.g;do n=o[a++],i|=(127&n)<<r,r+=7;while(32>r&&128&n);for(32<r&&(s|=(127&n)>>4),r=3;32>r&&128&n;r+=7)n=o[a++],s|=(127&n)<<r;if(kr(e,a),128>n)return t(i>>>0,s>>>0);throw md()}function Md(e){let t=0,n=e.g,i=n+10,s=e.h;for(;n<i;){let r=s[n++];if(t|=r,(128&r)==0)return kr(e,n),!!(127&t)}throw md()}function ir(e){let t=e.h,n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw md();return kr(e,n),s}function sr(e){return ir(e)>>>0}function Xf(e){var t=e.h;let n=e.g,i=t[n],s=t[n+1],r=t[n+2];return t=t[n+3],kr(e,e.g+4),(i<<0|s<<8|r<<16|t<<24)>>>0}function qf(e){var t=Xf(e);e=2*(t>>31)+1;let n=t>>>23&255;return t&=8388607,n==255?t?NaN:1/0*e:n==0?e*Math.pow(2,-149)*t:e*Math.pow(2,n-150)*(t+Math.pow(2,23))}function yS(e){return ir(e)}function Nf(e,t,{ca:n=!1}={}){e.ca=n,t&&(t=gd(t),e.h=t.buffer,e.m=t.P,e.j=0,e.l=e.h.length,e.g=e.j)}function kr(e,t){if(e.g=t,t>e.l)throw u1(e.l,t)}function d1(e,t){if(0>t)throw Error(`Tried to read a negative byte length: ${t}`);let n=e.g,i=n+t;if(i>e.l)throw u1(t,e.l-n);return e.g=i,n}function p1(e,t){if(t==0)return Vr();var n=d1(e,t);return e.ca&&e.m?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?dh():_S?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?Vr():new Is(n,ko)}var j0=[];function m1(e){var t=e.g;if(t.g==t.l)return!1;e.l=e.g.g;var n=sr(e.g);if(t=n>>>3,!(0<=(n&=7)&&5>=n))throw h1(n,e.l);if(1>t)throw Error(`Invalid field number: ${t} (at position ${e.l})`);return e.m=t,e.h=n,!0}function qc(e){switch(e.h){case 0:e.h!=0?qc(e):Md(e.g);break;case 1:kr(e=e.g,e.g+8);break;case 2:if(e.h!=2)qc(e);else{var t=sr(e.g);kr(e=e.g,e.g+t)}break;case 5:kr(e=e.g,e.g+4);break;case 3:for(t=e.m;;){if(!m1(e))throw Error("Unmatched start-group tag: stream EOF");if(e.h==4){if(e.m!=t)throw Error("Unmatched end-group tag");break}qc(e)}break;default:throw h1(e.h,e.l)}}function ol(e,t,n){let i=e.g.l,s=sr(e.g),r=e.g.g+s,o=r-i;if(0>=o&&(e.g.l=r,n(t,e,void 0,void 0,void 0),o=r-e.g.g),o)throw Error(`Message parsing ended unexpectedly. Expected to read ${s} bytes, instead read ${s-o} bytes, either the data ended unexpectedly or the message misreported its own length`);return e.g.g=r,e.g.l=i,t}function Sd(e){var t=sr(e.g),n=d1(e=e.g,t);if(e=e.h,hS){var i,s=e;(i=Df)||(i=Df=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(a){if(Vc===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Vc=!0}catch{Vc=!1}}throw!Vc&&(Df=void 0),a}}else{t=(r=n)+t,n=[];let a,c=null;for(;r<t;){var o=e[r++];128>o?n.push(o):224>o?r>=t?Or():(a=e[r++],194>o||(192&a)!=128?(r--,Or()):n.push((31&o)<<6|63&a)):240>o?r>=t-1?Or():(a=e[r++],(192&a)!=128||o===224&&160>a||o===237&&160<=a||(192&(i=e[r++]))!=128?(r--,Or()):n.push((15&o)<<12|(63&a)<<6|63&i)):244>=o?r>=t-2?Or():(a=e[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,Or()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):Or(),8192<=n.length&&(c=W0(c,n),n.length=0)}r=W0(c,n)}return r}function g1(e){let t=sr(e.g);return p1(e.g,t)}function mh(e,t,n){var i=sr(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var Gc=[];function Q0(e){return e?/^\d+$/.test(e)?(ph(e),new tg(We,_n)):null:eg||(eg=new tg(0,0))}var tg=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}},eg;function ng(e){return e?/^-?\d+$/.test(e)?(ph(e),new ig(We,_n)):null:sg||(sg=new ig(0,0))}var ig=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}},sg;function nh(e,t,n){for(;0<n||127<t;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function al(e,t){for(;127<t;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function gh(e,t){if(0<=t)al(e,t);else{for(let n=0;9>n;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function el(e,t){e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function Bo(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function Ri(e,t,n){al(e.g,8*t+n)}function Td(e,t){return Ri(e,t,2),t=e.g.end(),Bo(e,t),t.push(e.h),t}function wd(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;127<n;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function _h(e,t,n){Ri(e,t,2),al(e.g,n.length),Bo(e,e.g.end()),Bo(e,n)}function Yf(e,t,n,i){n!=null&&(t=Td(e,t),i(n,e),wd(e,t))}var rr=class{constructor(t,n,i,s){this.g=t,this.h=n,this.l=i,this.pa=s}};function fi(e){return Array.prototype.slice.call(e)}function yh(e){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?Symbol():e}var rs=yh(),rg=yh("0di"),Of=yh("2ex"),og=yh("0dg"),Ed=rs?(e,t)=>{e[rs]|=t}:(e,t)=>{e.g!==void 0?e.g|=t:Object.defineProperties(e,{g:{value:t,configurable:!0,writable:!0,enumerable:!1}})},ih=rs?(e,t)=>{e[rs]&=~t}:(e,t)=>{e.g!==void 0&&(e.g&=~t)};function Vn(e,t,n){return n?e|t:e&~t}var cn=rs?e=>0|e[rs]:e=>0|e.g,Ie=rs?e=>e[rs]:e=>e.g,ln=rs?(e,t)=>(e[rs]=t,e):(e,t)=>(e.g!==void 0?e.g=t:Object.defineProperties(e,{g:{value:t,configurable:!0,writable:!0,enumerable:!1}}),e);function Yo(e){return Ed(e,34),e}function vS(e,t){ln(t,-14591&(0|e))}function $f(e,t){ln(t,-14557&(34|e))}function _1(e){return(e=e>>14&1023)===0?536870912:e}var Ad,ll={},y1={};function ag(e){return!(!e||typeof e!="object"||e.Ja!==y1)}function Cd(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)&&e.constructor===Object}function Rd(e,t,n){if(e!=null){if(typeof e=="string")e=e?new Is(e,ko):Vr();else if(e.constructor!==Is)if(rl(e))e=e.length?new Is(n?e:new Uint8Array(e),ko):Vr();else{if(!t)throw Error();e=void 0}}return e}function sh(e,t,n){if(!Array.isArray(e)||e.length)return!1;let i=cn(e);return!!(1&i)||!(!t||!(Array.isArray(t)?t.includes(n):t.has(n)))&&(ln(e,1|i),!0)}var lg=[];function cs(e){if(2&e)throw Error()}ln(lg,55),Ad=Object.freeze(lg);var rh=class e{constructor(t,n,i){this.l=0,this.g=t,this.h=n,this.m=i}next(){if(this.l<this.g.length){let t=this.g[this.l++];return{done:!1,value:this.h?this.h.call(this.m,t):t}}return{done:!0,value:void 0}}[Symbol.iterator](){return new e(this.g,this.h,this.m)}},Ls,cg,hg;function v1(e,t){(t=Ls?t[Ls]:void 0)&&(e[Ls]=fi(t))}function x1(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function b1(){let e=Error();x1(e,"incident"),(function(t){sl.setTimeout((()=>{throw t}),0)})(e)}function Zf(e){return x1(e=Error(e),"warning"),e}function hr(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function M1(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}Object.freeze(new class{}),Object.freeze(new class{});var xS=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function vh(e){let t=typeof e;return t==="number"?Number.isFinite(e):t==="string"&&xS.test(e)}function $o(e){if(e==null)return e;if(typeof e=="string"){if(!e)return;e=+e}return typeof e=="number"&&Number.isFinite(e)?0|e:void 0}function bS(e){if(e==null)return e;if(typeof e=="string"){if(!e)return;e=+e}return typeof e=="number"&&Number.isFinite(e)?e>>>0:void 0}function ug(e){return e[0]!=="-"&&(20>e.length||e.length===20&&184467>Number(e.substring(0,6)))}function S1(e){return e[0]==="-"?20>e.length||e.length===20&&-922337<Number(e.substring(0,7)):19>e.length||e.length===19&&922337>Number(e.substring(0,6))}function Pd(e){return e=Math.trunc(e),Number.isSafeInteger(e)||(Fr(e),e=vd(We,_n)),e}function Ld(e){var t=Math.trunc(Number(e));return Number.isSafeInteger(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),S1(e)||(ph(e),e=f1()),e)}function oh(e){return e==null?e:vh(e)?typeof e=="number"?Pd(e):Ld(e):void 0}function cl(e){if(typeof e!="string")throw Error();return e}function Zo(e){if(e!=null&&typeof e!="string")throw Error();return e}function Br(e){return e==null||typeof e=="string"?e:void 0}function Id(e,t,n,i){if(e!=null&&typeof e=="object"&&e.X===ll)return e;if(!Array.isArray(e))return n?2&i?(e=t[rg])?t=e:(Yo((e=new t).s),t=t[rg]=e):t=new t:t=void 0,t;let s=n=cn(e);return s===0&&(s|=32&i),s|=2&i,s!==n&&ln(e,s),new t(e)}function MS(e,t,n){if(t){var i=!!i;if(!vh(t=e))throw Zf("int64");typeof t=="string"?i=Ld(t):i?(i=Math.trunc(t),Number.isSafeInteger(i)?i=String(i):S1(t=String(i))?i=t:(Fr(i),i=f1())):i=Pd(t)}else i=oh(e);return typeof(n=(e=i)==null?n?0:void 0:e)=="string"&&(i=+n,Number.isSafeInteger(i))?i:n}var ah,lh,fg;function ch(e){switch(typeof e){case"boolean":return lh||(lh=[0,void 0,!0]);case"number":return 0<e?void 0:e===0?fg||(fg=[0,void 0]):[-e,void 0];case"string":return[0,e];case"object":return e}}function zr(e,t){return T1(e,t[0],t[1])}function T1(e,t,n){if(e==null&&(e=ah),ah=void 0,e==null){var i=96;n?(e=[n],i|=512):e=[],t&&(i=-16760833&i|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(2048&(i=cn(e)))throw Error("farr");if(64&i)return e;if(i|=64,n&&(i|=512,n!==e[0]))throw Error("mid");t:{let s=(n=e).length;if(s){let r=s-1;if(Cd(n[r])){if(1024<=(t=r-(+!!(512&(i|=256))-1)))throw Error("pvtlmt");i=-16760833&i|(1023&t)<<14;break t}}if(t){if(1024<(t=Math.max(t,s-(+!!(512&i)-1))))throw Error("spvt");i=-16760833&i|(1023&t)<<14}}}return ln(e,i),e}var SS={},TS=(function(){try{return dd(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),Ya=class{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}},wS=TS?(Object.setPrototypeOf(Ya.prototype,Map.prototype),Object.defineProperties(Ya.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Ya):class extends Map{constructor(){super()}};function dg(e){return e}function Ff(e){if(2&e.N)throw Error("Cannot mutate an immutable Map")}var Ci=class extends wS{constructor(e,t,n=dg,i=dg){super();let s=cn(e);s|=64,ln(e,s),this.N=s,this.U=t,this.S=n,this.Z=this.U?ES:i;for(let r=0;r<e.length;r++){let o=e[r],a=n(o[0],!1,!0),c=o[1];t?c===void 0&&(c=null):c=i(o[1],!1,!0,void 0,void 0,s),super.set(a,c)}}oa(e=pg){if(this.size!==0)return this.Y(e)}Y(e=pg){let t=[],n=super.entries();for(var i;!(i=n.next()).done;)(i=i.value)[0]=e(i[0]),i[1]=e(i[1]),t.push(i);return t}clear(){Ff(this),super.clear()}delete(e){return Ff(this),super.delete(this.S(e,!0,!1))}entries(){var e=this.na();return new rh(e,AS,this)}keys(){return this.Ia()}values(){var e=this.na();return new rh(e,Ci.prototype.get,this)}forEach(e,t){super.forEach(((n,i)=>{e.call(t,this.get(i),i,this)}))}set(e,t){return Ff(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.Z(t,!0,!0,this.U,!1,this.N))}Oa(e){let t=this.S(e[0],!1,!0);e=e[1],e=this.U?e===void 0?null:e:this.Z(e,!1,!0,void 0,!1,this.N),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);let t=super.get(e);if(t!==void 0){var n=this.U;return n?((n=this.Z(t,!1,!0,n,this.ta,this.N))!==t&&super.set(e,n),n):t}}na(){return Array.from(super.keys())}Ia(){return super.keys()}[Symbol.iterator](){return this.entries()}};function ES(e,t,n,i,s,r){return e=Id(e,i,n,r),s&&(e=bh(e)),e}function pg(e){return e}function AS(e){return[e,this.get(e)]}var mg;function gg(){return mg||(mg=new Ci(Yo([]),void 0,void 0,void 0,SS))}function Dd(e,t,n,i,s){if(e!=null){if(Array.isArray(e))e=sh(e,void 0,0)?void 0:s&&2&cn(e)?e:xh(e,t,n,i!==void 0,s);else if(Cd(e)){let r={};for(let o in e)r[o]=Dd(e[o],t,n,i,s);e=r}else e=t(e,i);return e}}function xh(e,t,n,i,s){let r=i||n?cn(e):0;i=i?!!(32&r):void 0;let o=fi(e);for(let a=0;a<o.length;a++)o[a]=Dd(o[a],t,n,i,s);return n&&(v1(o,e),n(r,o)),o}function CS(e){return Dd(e,Ud,void 0,void 0,!1)}function Ud(e){return e.X===ll?e.toJSON():e instanceof Ci?e.oa(CS):(function(t){switch(typeof t){case"number":return isFinite(t)?t:String(t);case"boolean":return t?1:0;case"object":if(t)if(Array.isArray(t)){if(sh(t,void 0,0))return}else{if(rl(t))return Y0(t);if(t instanceof Is){let n=t.g;return n==null?"":typeof n=="string"?n:t.g=Y0(n)}if(t instanceof Ci)return t.oa()}}return t})(e)}function Jf(e,t,n=$f){if(e!=null){if(o1&&e instanceof Uint8Array)return t?e:new Uint8Array(e);if(Array.isArray(e)){var i=cn(e);return 2&i||(t&&(t=i===0||!!(32&i)&&!(64&i||!(16&i))),e=t?ln(e,-12293&(34|i)):xh(e,Jf,4&i?$f:n,!0,!0)),e}return e.X===ll?(n=e.s,e=2&(i=Ie(n))?e:Nd(e,n,i,!0)):e instanceof Ci&&!(2&e.N)&&(n=Yo(e.Y(Jf)),e=new Ci(n,e.U,e.S,e.Z)),e}}function Nd(e,t,n,i){return e=e.constructor,ah=t=w1(t,n,i),t=new e(t),ah=void 0,t}function w1(e,t,n){let i=n||2&t?$f:vS,s=!!(32&t);return e=(function(r,o,a){let c=fi(r);var u=c.length;let d=256&o?c[u-1]:void 0;for(u+=d?-1:0,o=512&o?1:0;o<u;o++)c[o]=a(c[o]);if(d){o=c[o]={};for(let g in d)o[g]=a(d[g])}return v1(c,r),c})(e,t,(r=>Jf(r,s,i))),Ed(e,32|(n?2:0)),e}function bh(e){let t=e.s,n=Ie(t);return 2&n?Nd(e,t,n,!1):e}function E1(e,t,n,i){return!(4&t)||n!=null&&(!i&&n===0&&(4096&t||8192&t)&&5>(e.constructor[og]=1+(0|e.constructor[og]))&&b1(),n!==0&&!(n&t))}function or(e,t){return hs(e=e.s,Ie(e),t)}function _g(e,t,n,i){if(!(0>(t=i+(+!!(512&t)-1))||t>=e.length||t>=n))return e[t]}function hs(e,t,n,i){if(n===-1)return null;let s=_1(t);if(!(n>=s)){var r=e.length;return i&&256&t&&(i=e[r-1][n])!=null?(_g(e,t,s,n)&&Of!=null&&(4<=(t=(e=hg??(hg={}))[Of]||0)||(e[Of]=t+1,b1())),i):_g(e,t,s,n)}return 256&t?e[e.length-1][n]:void 0}function Ve(e,t,n,i){let s=e.s,r=Ie(s);return cs(r),Xe(s,r,t,n,i),e}function Xe(e,t,n,i,s){let r=_1(t);if(n>=r||s){let o=t;if(256&t)s=e[e.length-1];else{if(i==null)return o;s=e[r+(+!!(512&t)-1)]={},o|=256}return s[n]=i,n<r&&(e[n+(+!!(512&t)-1)]=void 0),o!==t&&ln(e,o),o}return e[n+(+!!(512&t)-1)]=i,256&t&&n in(e=e[e.length-1])&&delete e[n],t}function Jo(e,t,n,i,s){var r=2&t;let o=hs(e,t,n,s);Array.isArray(o)||(o=Ad);let a=!(2&i);i=!(1&i);let c=!!(32&t),u=cn(o);return u!==0||!c||r||a?1&u||(u|=1,ln(o,u)):(u|=33,ln(o,u)),r?(e=!1,2&u||(Yo(o),e=!!(4&u)),(i||e)&&Object.freeze(o)):(r=!!(2&u)||!!(2048&u),i&&r?(o=fi(o),i=1,c&&!a&&(i|=32),ln(o,i),Xe(e,t,n,o,s)):a&&32&u&&!r&&ih(o,32)),o}function Yc(e,t){e=e.s;let n=Ie(e),i=hs(e,n,t),s=hr(i);return s!=null&&s!==i&&Xe(e,n,t,s),s}function A1(e){e=e.s;let t=Ie(e),n=hs(e,t,1),i=Rd(n,!0,!!(34&t));return i!=null&&i!==n&&Xe(e,t,1,i),i}function Oo(e,t,n){let i=e.s,s=Ie(i),r=2&s?1:2,o=C1(i,s,t);var a=cn(o);if(E1(e,a,void 0,!1)){(4&a||Object.isFrozen(o))&&(o=fi(o),a=Gr(a,s),s=Xe(i,s,t,o));let c=e=0;for(;e<o.length;e++){let u=n(o[e]);u!=null&&(o[c++]=u)}c<e&&(o.length=c),a=Vn(a=R1(a,s),20,!0),a=Vn(a,4096,!1),a=Vn(a,8192,!1),ln(o,a),2&a&&Object.freeze(o)}return $a(a)||(n=a,(a=(e=r===1||r===4&&!!(32&a))?Vn(a,2,!0):zo(a,s,!1))!==n&&ln(o,a),e&&Object.freeze(o)),r===2&&$a(a)&&(o=fi(o),a=zo(a=Gr(a,s),s,!1),ln(o,a),Xe(i,s,t,o)),o}function C1(e,t,n){return e=hs(e,t,n),Array.isArray(e)?e:Ad}function R1(e,t){return e===0&&(e=Gr(e,t)),Vn(e,1,!0)}function $a(e){return!!(2&e)&&!!(4&e)||!!(2048&e)}function P1(e){e=fi(e);for(let t=0;t<e.length;t++){let n=e[t]=fi(e[t]);Array.isArray(n[1])&&(n[1]=Yo(n[1]))}return e}function hh(e,t,n){{let a=e.s,c=Ie(a);if(cs(c),n==null)Xe(a,c,t);else{var i,s=cn(n),r=s,o=!!(2&s)||Object.isFrozen(n);if((i=!o)&&(i=!1),E1(e,s))for(s=21,o&&(n=fi(n),r=0,s=zo(s=Gr(s,c),c,!0)),e=0;e<n.length;e++)n[e]=cl(n[e]);i&&(n=fi(n),r=0,s=zo(s=Gr(s,c),c,!0)),s!==r&&ln(n,s),Xe(a,c,t,n)}}}function Kf(e,t,n,i){e=e.s;let s=Ie(e);cs(s),Xe(e,s,t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function hl(e,t,n,i){let s=Ie(e);cs(s),e=Jo(e,s,t,2),i=n(i,!!(4&(t=cn(e)))&&!!(4096&t)),e.push(i)}function RS(e){return e}function kf(e,t){return Od(e=e.s,Ie(e),d_)===t?t:-1}function Od(e,t,n){let i=0;for(let s=0;s<n.length;s++){let r=n[s];hs(e,t,r)!=null&&(i!==0&&(t=Xe(e,t,i)),i=r)}return i}function Fd(e,t,n,i){let s=Ie(e);cs(s);let r=hs(e,s,n,i),o;if(r!=null&&r.X===ll)return(t=bh(r))!==r&&Xe(e,s,n,t,i),t.s;if(Array.isArray(r)){let a=cn(r);o=2&a?w1(r,a,!1):r,o=zr(o,t)}else o=zr(void 0,t);return o!==r&&Xe(e,s,n,o,i),o}function L1(e,t,n,i){e=e.s;let s=Ie(e),r=hs(e,s,n,i);return(t=Id(r,t,!1,s))!==r&&t!=null&&Xe(e,s,n,t,i),t}function Me(e,t,n,i=!1){if((t=L1(e,t,n,i))==null)return t;e=e.s;let s=Ie(e);if(!(2&s)){let r=bh(t);r!==t&&Xe(e,s,n,t=r,i)}return t}function I1(e,t,n,i,s,r){var o=2,a=!!(2&t);o=a?1:o,s=!!s,r&&(r=!a),a=C1(e,t,i);var c=cn(a);let u=!!(4&c);if(!u){var d=a,g=t;let m=!!(2&(c=R1(c,t)));m&&(g=Vn(g,2,!0));let v=!m,x=!0,M=0,y=0;for(;M<d.length;M++){let p=Id(d[M],n,!1,g);if(p instanceof n){if(!m){let L=!!(2&cn(p.s));v&&(v=!L),x&&(x=L)}d[y++]=p}}y<M&&(d.length=y),c=Vn(c,4,!0),c=Vn(c,16,x),c=Vn(c,8,v),ln(d,c),m&&Object.freeze(d)}if(r&&!(8&c||!a.length&&(o===1||o===4&&32&c))){for($a(c)&&(a=fi(a),c=Gr(c,t),t=Xe(e,t,i,a)),n=a,r=c,d=0;d<n.length;d++)(c=n[d])!==(g=bh(c))&&(n[d]=g);r=Vn(r,8,!0),r=Vn(r,16,!n.length),ln(n,r),c=r}return $a(c)||(n=c,(c=(r=o===1||o===4&&!!(32&c))?Vn(c,!a.length||16&c&&(!u||32&c)?2:2048,!0):zo(c,t,s))!==n&&ln(a,c),r&&Object.freeze(a)),o===2&&$a(c)&&(a=fi(a),c=zo(c=Gr(c,t),t,s),ln(a,c),Xe(e,t,i,a)),a}function Us(e,t,n){e=e.s;let i=Ie(e);return I1(e,i,t,n,!1,!(2&i))}function Vt(e,t,n,i,s){return i==null&&(i=void 0),Ve(e,n,i,s)}function Za(e,t,n,i){i==null&&(i=void 0),e=e.s;let s=Ie(e);cs(s),(n=Od(e,s,n))&&n!==t&&i!=null&&(s=Xe(e,s,n)),Xe(e,s,t,i)}function Gr(e,t){return e=Vn(e,2,!!(2&t)),e=Vn(e,32,!0),Vn(e,2048,!1)}function zo(e,t,n){return 32&t&&n||(e=Vn(e,32,!1)),e}function uh(e,t,n,i){e=e.s;let s=Ie(e);cs(s),t=I1(e,s,n,t,!0),n=i??new n,t.push(n),2&cn(n.s)?ih(t,8):ih(t,16)}function Ai(e,t){return $o(or(e,t))}function Gi(e,t){return e??t}function dn(e,t){return Gi(Yc(e,t),0)}function os(e,t){return Gi(Br(or(e,t)),"")}function nl(e,t,n){if(n!=null&&typeof n!="boolean")throw e=typeof n,Error(`Expected boolean but got ${e!="object"?e:n?Array.isArray(n)?"array":e:"null"}: ${n}`);Ve(e,t,n)}function as(e,t,n){if(n!=null){if(typeof n!="number"||!Number.isFinite(n))throw Zf("int32");n|=0}Ve(e,t,n)}function Ot(e,t,n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);Ve(e,t,n)}function Hi(e,t,n){t.g?t.m(e,t.g,t.h,n,!0):t.m(e,t.h,n,!0)}Ci.prototype.toJSON=void 0,Ci.prototype.Ja=y1;var Dt=class{constructor(e,t){this.s=T1(e,t)}toJSON(){return D1(this,xh(this.s,Ud,void 0,void 0,!1),!0)}l(){var e=UT;return e.g?e.l(this,e.g,e.h,!0):e.l(this,e.h,e.defaultValue,!0)}clone(){let e=this.s;return Nd(this,e,Ie(e),!1)}P(){return!!(2&cn(this.s))}};function D1(e,t,n){var i=fS?void 0:e.constructor.B;let s=Ie(n?e.s:t);if(!(e=t.length))return t;let r,o;if(Cd(n=t[e-1])){t:{var a=n;let d={},g=!1;for(var c in a){let m=a[c];if(Array.isArray(m)){let v=m;(sh(m,i,+c)||ag(m)&&m.size===0)&&(m=null),m!=v&&(g=!0)}m!=null?d[c]=m:g=!0}if(g){for(var u in d){a=d;break t}a=null}}a!=n&&(r=!0),e--}for(c=+!!(512&s)-1;0<e&&(n=t[u=e-1],u-=c,n==null||sh(n,i,u)||ag(n)&&n.size===0);e--)o=!0;return(r||o)&&(t=Array.prototype.slice.call(t,0,e),a&&t.push(a)),t}function U1(e){return Array.isArray(e)?e[0]instanceof rr?e:[zS,e]:[e,void 0]}function Ko(e,t){if(Array.isArray(t)){var n=cn(t);if(4&n)return t;for(var i=0,s=0;i<t.length;i++){let r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),ln(t,-12289&(5|n)),2&n&&Object.freeze(t),t}}Dt.prototype.X=ll,Dt.prototype.toString=function(){return D1(this,this.s,!1).toString()};var yg=Symbol();function kd(e){let t=e[yg];if(!t){let n=N1(e),i=zd(e),s=i.l;t=s?(r,o)=>s(r,o,i):(r,o)=>{for(;m1(o)&&o.h!=4;){var a=o.m,c=i[a];if(!c){var u=i.ea;u&&(u=u[a])&&(c=i[a]=PS(u))}c&&c(o,r,a)||(a=(c=o).l,qc(c),c.ia?c=void 0:(u=c.g.g-a,c.g.g=a,c=p1(c.g,u)),a=r,c&&(Ls||(Ls=Symbol()),(u=a[Ls])?u.push(c):a[Ls]=[c]))}n===jf||n===$c||n.j||(r[cg||(cg=Symbol())]=n)},e[yg]=t}return t}function PS(e){let t=(e=U1(e))[0].g;if(e=e[1]){let n=kd(e),i=zd(e).T;return(s,r,o)=>t(s,r,o,i,n)}return t}var Ja=class{},jf,$c,Ka=Symbol();function LS(e,t,n){let i=n[1],s;if(i){let r=i[Ka];s=r?r.T:ch(i[0]),e[t]=r??i}s&&s===lh?(e.g||(e.g=new Set)).add(t):n[0]&&(e.h||(e.h=new Set)).add(t)}function vg(e,t){return[e.l,!t||0<t[0]?void 0:t]}function N1(e){var t=e[Ka];if(t)return t;if(!(t=Bd(e,e[Ka]=new Ja,vg,vg,LS)).ea&&!t.h&&!t.g){let n=!0;for(let i in t)isNaN(i)||(n=!1);n?(ch(e[0])===lh?$c?t=$c:((t=new Ja).T=ch(!0),t=$c=t):t=jf||(jf=new Ja),t=e[Ka]=t):t.j=!0}return t}function IS(e,t,n){e[t]=n}function Bd(e,t,n,i,s=IS){t.T=ch(e[0]);let r=0;var o=e[++r];o&&o.constructor===Object&&(t.ea=o,typeof(o=e[++r])=="function"&&(t.l=o,t.m=e[++r],o=e[++r]));let a={};for(;Array.isArray(o)&&typeof o[0]=="number"&&0<o[0];){for(var c=0;c<o.length;c++)a[o[c]]=o;o=e[++r]}for(c=1;o!==void 0;){let g;typeof o=="number"&&(c+=o,o=e[++r]);var u=void 0;if(o instanceof rr?g=o:(g=VS,r--),g.pa){o=e[++r],u=e;var d=r;typeof o=="function"&&(o=o(),u[d]=o),u=o}for(d=c+1,typeof(o=e[++r])=="number"&&0>o&&(d-=o,o=e[++r]);c<d;c++){let m=a[c];s(t,c,u?i(g,u,m):n(g,m))}}return t}var xg=Symbol();function O1(e){let t=e[xg];if(!t){let n=Mh(e);t=(i,s)=>k1(i,s,n),e[xg]=t}return t}var Qf=Symbol();function DS(e){return e.h}function US(e,t){let n,i,s=e.h;return(r,o,a)=>s(r,o,a,i||(i=Mh(t).T),n||(n=O1(t)))}function Mh(e){let t=e[Qf];return t||(t=Bd(e,e[Qf]={},DS,US),F1(e),t)}var td=Symbol();function NS(e,t){let n=e.g;return t?(i,s,r)=>n(i,s,r,t):n}function OS(e,t,n){let i=e.g,s,r;return(o,a,c)=>i(o,a,c,r||(r=zd(t).T),s||(s=kd(t)),n)}function zd(e){let t=e[td];return t||(N1(e),t=Bd(e,e[td]={},NS,OS),F1(e),t)}function F1(e){td in e&&Ka in e&&Qf in e&&(e.length=0)}function bg(e,t){var n=e[t];if(n)return n;if((n=e.ea)&&(n=n[t])){var i=(n=U1(n))[0].h;if(n=n[1]){let s=O1(n),r=Mh(n).T;n=(n=e.m)?n(r,s):(o,a,c)=>i(o,a,c,r,s)}else n=i;return e[t]=n}}function k1(e,t,n){for(var i=Ie(e),s=+!!(512&i)-1,r=e.length,o=512&i?1:0,a=r+(256&i?-1:0);o<a;o++){let c=e[o];if(c==null)continue;let u=o-s,d=bg(n,u);d&&d(t,c,u)}if(256&i){i=e[r-1];for(let c in i)s=+c,Number.isNaN(s)||(r=i[c])!=null&&(a=bg(n,s))&&a(t,r,s)}if(e=Ls?e[Ls]:void 0)for(Bo(t,t.g.end()),n=0;n<e.length;n++)Bo(t,pd(e[n])||dh())}function ii(e,t){return new rr(e,t,!1,!1)}function jo(e,t){return new rr(e,t,!0,!1)}function Sh(e,t){return new rr(e,t,!1,!0)}function si(e,t,n){Xe(e,Ie(e),t,n)}var FS=Sh((function(e,t,n,i,s){return e.h===2&&(e=ol(e,zr([void 0,void 0],i),s),cs(i=Ie(t)),(s=hs(t,i,n))instanceof Ci?(2&s.N)!=0?((s=s.Y()).push(e),Xe(t,i,n,s)):s.Oa(e):Array.isArray(s)?(2&cn(s)&&Xe(t,i,n,s=P1(s)),s.push(e)):Xe(t,i,n,[e]),!0)}),(function(e,t,n,i,s){if(t instanceof Ci)t.forEach(((r,o)=>{Yf(e,n,zr([o,r],i),s)}));else if(Array.isArray(t))for(let r=0;r<t.length;r++){let o=t[r];Array.isArray(o)&&Yf(e,n,zr(o,i),s)}}));function B1(e,t,n){t:if(t!=null){if(vh(t)){if(typeof t=="string"){t=Ld(t);break t}if(typeof t=="number"){t=Pd(t);break t}}t=void 0}t!=null&&(typeof t=="string"&&ng(t),t!=null&&(Ri(e,n,0),typeof t=="number"?(e=e.g,Fr(t),nh(e,We,_n)):(n=ng(t),nh(e.g,n.h,n.g))))}function z1(e,t,n){(t=$o(t))!=null&&t!=null&&(Ri(e,n,0),gh(e.g,t))}function V1(e,t,n){(t=M1(t))!=null&&(Ri(e,n,0),e.g.g.push(t?1:0))}function G1(e,t,n){(t=Br(t))!=null&&_h(e,n,n1(t))}function Th(e,t,n,i,s){Yf(e,n,t instanceof Dt?t.s:Array.isArray(t)?zr(t,i):void 0,s)}function H1(e,t,n){(t=t==null||typeof t=="string"||rl(t)||t instanceof Is?t:void 0)!=null&&_h(e,n,gd(t).buffer)}function W1(e,t,n){return(e.h===5||e.h===2)&&(t=Jo(t,Ie(t),n,2,!1),e.h==2?mh(e,qf,t):t.push(qf(e.g)),!0)}var yn,Ds=ii((function(e,t,n){if(e.h!==1)return!1;var i=e.g;e=Xf(i);let s=Xf(i);i=2*(s>>31)+1;let r=s>>>20&2047;return e=4294967296*(1048575&s)+e,si(t,n,r==2047?e?NaN:1/0*i:r==0?i*Math.pow(2,-1074)*e:i*Math.pow(2,r-1075)*(e+4503599627370496)),!0}),(function(e,t,n){(t=hr(t))!=null&&(Ri(e,n,1),e=e.g,(n=th||(th=new DataView(new ArrayBuffer(8)))).setFloat64(0,+t,!0),We=n.getUint32(0,!0),_n=n.getUint32(4,!0),el(e,We),el(e,_n))})),En=ii((function(e,t,n){return e.h===5&&(si(t,n,qf(e.g)),!0)}),(function(e,t,n){(t=hr(t))!=null&&(Ri(e,n,5),e=e.g,yd(t),el(e,We))})),kS=jo(W1,(function(e,t,n){if((t=Ko(hr,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(Ri(i,s,5),i=i.g,yd(r),el(i,We))}})),Vd=jo(W1,(function(e,t,n){if((t=Ko(hr,t))!=null&&t.length){Ri(e,n,2),al(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,yd(t[i]),el(n,We)}})),ar=ii((function(e,t,n){return e.h===0&&(si(t,n,bd(e.g,vd)),!0)}),B1),Bf=ii((function(e,t,n){return e.h===0&&(si(t,n,(e=bd(e.g,vd))===0?void 0:e),!0)}),B1),BS=ii((function(e,t,n){return e.h===0&&(si(t,n,bd(e.g,Wf)),!0)}),(function(e,t,n){t:if(t!=null){if(vh(t)){if(typeof t=="string"){var i=Math.trunc(Number(t));Number.isSafeInteger(i)&&0<=i?t=String(i):((i=t.indexOf("."))!==-1&&(t=t.substring(0,i)),ug(t)||(ph(t),t=eh(We,_n)));break t}if(typeof t=="number"){t=0<=(t=Math.trunc(t))&&Number.isSafeInteger(t)?t:(function(s){if(0>s){Fr(s);let r=eh(We,_n);return s=Number(r),Number.isSafeInteger(s)?s:r}return ug(String(s))?s:(Fr(s),Wf(We,_n))})(t);break t}}t=void 0}t!=null&&(typeof t=="string"&&Q0(t),t!=null&&(Ri(e,n,0),typeof t=="number"?(e=e.g,Fr(t),nh(e,We,_n)):(n=Q0(t),nh(e.g,n.h,n.g))))})),hn=ii((function(e,t,n){return e.h===0&&(si(t,n,ir(e.g)),!0)}),z1),wh=jo((function(e,t,n){return(e.h===0||e.h===2)&&(t=Jo(t,Ie(t),n,2,!1),e.h==2?mh(e,ir,t):t.push(ir(e.g)),!0)}),(function(e,t,n){if((t=Ko($o,t))!=null&&t.length){n=Td(e,n);for(let i=0;i<t.length;i++)gh(e.g,t[i]);wd(e,n)}})),Vo=ii((function(e,t,n){return e.h===0&&(si(t,n,(e=ir(e.g))===0?void 0:e),!0)}),z1),pn=ii((function(e,t,n){return e.h===0&&(si(t,n,Md(e.g)),!0)}),V1),ja=ii((function(e,t,n){return e.h===0&&(si(t,n,(e=Md(e.g))===!1?void 0:e),!0)}),V1),Gn=jo((function(e,t,n){return e.h===2&&(hl(t,n,RS,e=Sd(e)),!0)}),(function(e,t,n){if((t=Ko(Br,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&_h(i,s,n1(r))}})),lr=ii((function(e,t,n){return e.h===2&&(si(t,n,(e=Sd(e))===""?void 0:e),!0)}),G1),Oe=ii((function(e,t,n){return e.h===2&&(si(t,n,Sd(e)),!0)}),G1),zS=Sh((function(e,t,n,i,s){return e.h===2&&(ol(e,Fd(t,i,n,!0),s),!0)}),Th),VS=Sh((function(e,t,n,i,s){return e.h===2&&(ol(e,Fd(t,i,n),s),!0)}),Th);yn=new rr((function(e,t,n,i,s){if(e.h!==2)return!1;i=zr(void 0,i);let r=Ie(t);cs(r);let o=Jo(t,r,n,3);return r=Ie(t),4&cn(o)&&(o=fi(o),ln(o,-2079&(1|cn(o))),Xe(t,r,n,o)),o.push(i),ol(e,i,s),!0}),(function(e,t,n,i,s){if(Array.isArray(t))for(let r=0;r<t.length;r++)Th(e,t[r],n,i,s)}),!0,!0);var ze=Sh((function(e,t,n,i,s,r){if(e.h!==2)return!1;let o=Ie(t);return cs(o),(r=Od(t,o,r))&&n!==r&&Xe(t,o,r),ol(e,t=Fd(t,i,n),s),!0}),Th),X1=ii((function(e,t,n){return e.h===2&&(si(t,n,g1(e)),!0)}),H1),GS=jo((function(e,t,n){return(e.h===0||e.h===2)&&(t=Jo(t,Ie(t),n,2,!1),e.h==2?mh(e,sr,t):t.push(sr(e.g)),!0)}),(function(e,t,n){if((t=Ko(bS,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(Ri(i,s,0),al(i.g,r))}})),ls=ii((function(e,t,n){return e.h===0&&(si(t,n,ir(e.g)),!0)}),(function(e,t,n){(t=$o(t))!=null&&(t=parseInt(t,10),Ri(e,n,0),gh(e.g,t))})),HS=jo((function(e,t,n){return(e.h===0||e.h===2)&&(t=Jo(t,Ie(t),n,2,!1),e.h==2?mh(e,yS,t):t.push(ir(e.g)),!0)}),(function(e,t,n){if((t=Ko($o,t))!=null&&t.length){n=Td(e,n);for(let i=0;i<t.length;i++)gh(e.g,t[i]);wd(e,n)}})),ed=class{constructor(t,n){this.h=t,this.g=n,this.l=Me,this.m=Vt,this.defaultValue=void 0}};function Wi(e,t){return new ed(e,t)}function ur(e,t){return(n,i)=>{if(Gc.length){let r=Gc.pop();r.o(i),Nf(r.g,n,i),n=r}else n=new class{constructor(r,o){if(j0.length){let a=j0.pop();Nf(a,r,o),r=a}else r=new class{constructor(a,c){this.h=null,this.m=!1,this.g=this.l=this.j=0,Nf(this,a,c)}clear(){this.h=null,this.m=!1,this.g=this.l=this.j=0,this.ca=!1}}(r,o);this.g=r,this.l=this.g.g,this.h=this.m=-1,this.o(o)}o({ia:r=!1}={}){this.ia=r}}(n,i);try{let r=new e,o=r.s;kd(t)(o,n);var s=r}finally{n.g.clear(),n.m=-1,n.h=-1,100>Gc.length&&Gc.push(n)}return s}}function Eh(e){return function(){let t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let o=this.g;return this.g=[],o}}}};k1(this.s,t,Mh(e)),Bo(t,t.g.end());let n=new Uint8Array(t.h),i=t.l,s=i.length,r=0;for(let o=0;o<s;o++){let a=i[o];n.set(a,r),r+=a.length}return t.l=[n],n}}var Mg=class extends Dt{constructor(e){super(e)}},q1=[0,lr,ii((function(e,t,n){return e.h===2&&(si(t,n,(e=g1(e))===Vr()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof Dt){let i=t.Qa;return void(i&&(t=i(t),t!=null&&_h(e,n,gd(t).buffer)))}if(Array.isArray(t))return}H1(e,t,n)}))],WS=[0,Oe],Y1=[0,hn,ls,pn,-1,wh,ls,-1],XS=[0,pn,-1],$1=class extends Dt{constructor(){super()}};$1.B=[6];var Z1=[0,pn,Oe,pn,ls,-1,HS,Oe,-1,XS,ls],J1=[0,Oe,-2],Sg=class extends Dt{constructor(){super()}},K1=[0],j1=[0,hn,pn,-4],di=class extends Dt{constructor(e){super(e,2)}},Ke={},qS=[-2,Ke,pn];Ke[336783863]=[0,Oe,pn,-1,hn,[0,[1,2,3,4,5,6],ze,K1,ze,Z1,ze,J1,ze,j1,ze,Y1,ze,[0,Oe]],WS,pn,[0,[1,3],[2,4],ze,[0,wh],-1,ze,[0,Gn],-1,yn,[0,Oe,-1]],Oe];var YS=[0,lr,ja],Q1=[0,Bf,-1,ja,-3,Bf,wh,lr,Vo,Bf,-1,ja,Vo,ja,-2,lr],ul=[-1,{}],t_=[0,Oe,1,ul],e_=[0,Oe,Gn,ul];function pi(e,t){Kf(e,2,Zo(t),"")}function Ge(e,t){hl(e.s,3,cl,t)}function ve(e,t){hl(e.s,4,cl,t)}var Hn=class extends Dt{constructor(e){super(e,500)}o(e){return Vt(this,0,7,e)}};Hn.B=[3,4,5,6,8,13,17,1005];var $S=[-500,lr,-1,Gn,-3,qS,yn,q1,Vo,-1,t_,e_,yn,YS,lr,Q1,Vo,Gn,987,Gn],ZS=[0,lr,-1,ul],JS=[-500,Oe,-1,[-1,{}],998,Oe],KS=[-500,Oe,Gn,-1,[-2,{},pn],997,Gn,-1],jS=[-500,Oe,Gn,ul,998,Gn];function mi(e,t){uh(e,1,Hn,t)}function qe(e,t){hl(e.s,10,cl,t)}function we(e,t){hl(e.s,15,cl,t)}var Zn=class extends Dt{constructor(e){super(e,500)}o(e){return Vt(this,0,1001,e)}};Zn.B=[1,6,7,9,10,15,16,17,14,1002];var n_=[-500,yn,$S,4,yn,JS,yn,KS,Vo,yn,jS,Gn,Vo,t_,e_,yn,ZS,Gn,-2,Q1,lr,-1,ja,979,ul,yn,q1],QS=ur(Zn,n_);Zn.prototype.g=Eh(n_);var tT=[0,yn,[0,hn,-2]],eT=class extends Dt{constructor(e){super(e)}},nT=[0,hn,En,Oe,-1],Gd=class extends Dt{constructor(e){super(e)}g(){return Us(this,eT,1)}};Gd.B=[1];var i_=[0,yn,nT],Ah=ur(Gd,i_),iT=[0,hn,En],sT=[0,hn,-1,tT],rT=class extends Dt{constructor(e){super(e)}},oT=[0,hn,-3],aT=[0,En,-3],lT=class extends Dt{constructor(e){super(e)}},cT=[0,En,-1,Oe,En],Zc=class extends Dt{constructor(e){super(e)}h(){return Me(this,rT,2)}g(){return Us(this,lT,5)}};Zc.B=[5];var hT=[0,ls,oT,aT,sT,yn,cT],s_=class extends Dt{constructor(e){super(e)}};s_.B=[1,2,3,8,9];var r_=ur(s_,[0,Gn,wh,Vd,hT,Oe,-1,ar,yn,iT,Gn,ar]),o_=class extends Dt{constructor(e){super(e)}},uT=[0,En,-4],a_=class extends Dt{constructor(e){super(e)}};a_.B=[1];var Fo=ur(a_,[0,yn,uT]),l_=class extends Dt{constructor(e){super(e)}},fT=[0,En,-4],c_=class extends Dt{constructor(e){super(e)}};c_.B=[1];var fl=ur(c_,[0,yn,fT]),h_=class extends Dt{constructor(e){super(e)}};h_.B=[3];var dT=[0,hn,-1,Vd,ls],u_=class extends Dt{constructor(){super()}};u_.prototype.g=Eh([0,En,-4,ar]);var pT=class extends Dt{constructor(e){super(e)}},mT=[0,1,hn,Oe,i_],f_=class extends Dt{constructor(e){super(e)}};f_.B=[1];var gT=ur(f_,[0,yn,mT,ar]),nd=class extends Dt{constructor(e){super(e)}};nd.B=[1];var _T=class extends Dt{constructor(e){super(e)}qa(){let e=A1(this);return e??Vr()}},yT=class extends Dt{constructor(e){super(e)}},d_=[1,2],vT=[0,d_,ze,[0,Vd],ze,[0,X1],hn,Oe],p_=class extends Dt{constructor(e){super(e)}};p_.B=[1];var xT=ur(p_,[0,yn,vT,ar]),Ch=class extends Dt{constructor(e){super(e)}};Ch.B=[4,5];var m_=[0,Oe,hn,En,Gn,-1],Tg=class extends Dt{constructor(e){super(e)}},bT=[0,pn,-1],wg=class extends Dt{constructor(e){super(e)}},Jc=[1,2,3,4,5],fh=class extends Dt{constructor(e){super(e)}g(){return A1(this)!=null}h(){return Br(or(this,2))!=null}},g_=[0,X1,Oe,[0,hn,ar,-1],[0,BS,ar]],je=class extends Dt{constructor(e){super(e)}g(){return M1(or(this,2))??!1}},mn=[0,g_,pn,[0,Jc,ze,j1,ze,Z1,ze,Y1,ze,K1,ze,J1],ls],Rh=class extends Dt{constructor(e){super(e)}},Hd=[0,mn,En,-1,hn],MT=Wi(502141897,Rh);Ke[502141897]=Hd;var __=[0,g_];Ke[512499200]=__;var y_=[0,__];Ke[515723506]=y_;var ST=ur(class extends Dt{constructor(e){super(e)}},[0,[0,ls,-1,kS,GS],dT]),v_=[0,mn];Ke[508981768]=v_;var x_=class extends Dt{constructor(e){super(e)}},Wd=[0,mn,En,v_,pn],b_=class extends Dt{constructor(e){super(e)}},M_=[0,mn,Hd,Wd,En,y_];Ke[508968149]=Wd;var TT=Wi(508968150,b_);Ke[508968150]=M_;var S_=class extends Dt{constructor(e){super(e)}},wT=Wi(513916220,S_);Ke[513916220]=[0,mn,M_,hn];var No=class extends Dt{constructor(e){super(e)}h(){return Me(this,Ch,2)}g(){Ve(this,2)}},T_=[0,mn,m_];Ke[478825465]=T_;var w_=[0,mn];Ke[478825422]=w_;var ET=class extends Dt{constructor(e){super(e)}},E_=[0,mn,w_,T_,-1],A_=class extends Dt{constructor(e){super(e)}},C_=[0,mn,En,hn],Xd=class extends Dt{constructor(e){super(e)}},qd=[0,mn,En],Yd=class extends Dt{constructor(e){super(e)}},R_=[0,mn,C_,qd,En],P_=class extends Dt{constructor(e){super(e)}},AT=[0,mn,R_,E_];Ke[463370452]=E_,Ke[464864288]=C_,Ke[474472470]=qd;var CT=Wi(462713202,Yd);Ke[462713202]=R_;var RT=Wi(479097054,P_);Ke[479097054]=AT;var PT=class extends Dt{constructor(e){super(e)}},LT=[0,mn],L_=class extends Dt{constructor(e){super(e)}},$d=[0,mn,En,-1,hn];Ke[514774813]=$d;var I_=class extends Dt{constructor(e){super(e)}},Zd=[0,mn,En,pn];Ke[518928384]=Zd;var D_=class extends Dt{constructor(){super()}};D_.prototype.g=Eh([0,mn,qd,LT,Hd,Wd,$d,Zd]);var U_=class extends Dt{constructor(e){super(e)}},IT=Wi(456383383,U_);Ke[456383383]=[0,mn,m_];var N_=class extends Dt{constructor(e){super(e)}},DT=Wi(476348187,N_);Ke[476348187]=[0,mn,bT];var O_=class extends Dt{constructor(e){super(e)}},F_=[0,ls,-1],id=class extends Dt{constructor(e){super(e)}};id.B=[3];var UT=Wi(458105876,class extends Dt{constructor(e){super(e)}g(){var e=this.s;let t=Ie(e);var n=2&t;return e=(function(i,s,r){var o=id;let a=2&s,c=!1;if(r==null){if(a)return gg();r=[]}else if(r.constructor===Ci){if((2&r.N)==0||a)return r;r=r.Y()}else Array.isArray(r)?c=!!(2&cn(r)):r=[];if(a){if(!r.length)return gg();c||(c=!0,Yo(r))}else c&&(c=!1,r=P1(r));return c||(64&cn(r)?ih(r,32):32&s&&Ed(r,32)),Xe(i,s,2,o=new Ci(r,o,MS,void 0),!1),o})(e,t,hs(e,t,2)),e==null||!n&&id&&(e.ta=!0),n=e}});Ke[458105876]=[0,F_,FS,[!0,ar,[0,Oe,-1,Gn]]];var Jd=class extends Dt{constructor(e){super(e)}},k_=Wi(458105758,Jd);Ke[458105758]=[0,mn,Oe,F_];var Kd=class extends Dt{constructor(e){super(e)}};Kd.B=[5,6];var NT=Wi(443442058,Kd);Ke[443442058]=[0,mn,Oe,hn,En,Gn,-1];var B_=class extends Dt{constructor(e){super(e)}},OT=Wi(516587230,B_);function sd(e,t){return t=t?t.clone():new Ch,e.displayNamesLocale!==void 0?Ve(t,1,Zo(e.displayNamesLocale)):e.displayNamesLocale===void 0&&Ve(t,1),e.maxResults!==void 0?as(t,2,e.maxResults):"maxResults"in e&&Ve(t,2),e.scoreThreshold!==void 0?Ot(t,3,e.scoreThreshold):"scoreThreshold"in e&&Ve(t,3),e.categoryAllowlist!==void 0?hh(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&Ve(t,4),e.categoryDenylist!==void 0?hh(t,5,e.categoryDenylist):"categoryDenylist"in e&&Ve(t,5),t}function jd(e,t=-1,n=""){return{categories:e.map((i=>({index:Gi(Ai(i,1),0)??-1,score:dn(i,2)??0,categoryName:os(i,3)??"",displayName:os(i,4)??""}))),headIndex:t,headName:n}}function z_(e){var t=Oo(e,3,hr),n=Oo(e,2,$o),i=Oo(e,1,Br),s=Oo(e,9,Br);let r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:n[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=Me(e,Zc,4)?.h())&&(r.boundingBox={originX:Ai(t,1)??0,originY:Ai(t,2)??0,width:Ai(t,3)??0,height:Ai(t,4)??0,angle:0}),Me(e,Zc,4)?.g().length)for(let o of Me(e,Zc,4).g())r.keypoints.push({x:Yc(o,1)??0,y:Yc(o,2)??0,score:Yc(o,4)??0,label:Br(or(o,3))??""});return r}function Ph(e){let t=[];for(let n of Us(e,l_,1))t.push({x:dn(n,1)??0,y:dn(n,2)??0,z:dn(n,3)??0,visibility:dn(n,4)??0});return t}function Qa(e){let t=[];for(let n of Us(e,o_,1))t.push({x:dn(n,1)??0,y:dn(n,2)??0,z:dn(n,3)??0,visibility:dn(n,4)??0});return t}function Eg(e){return Array.from(e,(t=>127<t?t-256:t))}function Ag(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(0>=i||0>=s)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}var Hc;Ke[516587230]=[0,mn,$d,Zd,En];var FT=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function V_(){if(Hc===void 0)try{await WebAssembly.instantiate(FT),Hc=!0}catch{Hc=!1}return Hc}async function Ha(e,t=""){let n=await V_()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var er=class{};function G_(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&1<=e.length&&17<=Number(e[1])))}async function Cg(e){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}importScripts(e.toString())}function H_(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function Bt(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function Rg(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=H_(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function Pg(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(let s of i)e.i._free(s);e.i._free(t)}function es(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function tr(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}er.forVisionTasks=function(e){return Ha("vision",e)},er.forTextTasks=function(e){return Ha("text",e)},er.forGenAiExperimentalTasks=function(e){return Ha("genai_experimental",e)},er.forGenAiTasks=function(e){return Ha("genai",e)},er.forAudioTasks=function(e){return Ha("audio",e)},er.isSimdSupported=function(){return V_()};async function kT(e,t,n,i){return e=await(async(s,r,o,a,c)=>{if(r&&await Cg(r),!self.ModuleFactory||o&&(await Cg(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((r=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new s(c,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function zf(e,t){let n=Me(e.baseOptions,fh,1)||new fh;typeof t=="string"?(Ve(n,2,Zo(t)),Ve(n,1)):t instanceof Uint8Array&&(Ve(n,1,Rd(t,!1,!1)),Ve(n,2)),Vt(e.baseOptions,0,1,n)}function Lg(e){try{let t=e.K.length;if(t===1)throw Error(e.K[0].message);if(1<t)throw Error("Encountered multiple errors: "+e.K.map((n=>n.message)).join(", "))}finally{e.K=[]}}function Rt(e,t){e.J=Math.max(e.J,t)}function Lh(e,t){e.C=new Hn,pi(e.C,"PassThroughCalculator"),Ge(e.C,"free_memory"),ve(e.C,"free_memory_unused_out"),qe(t,"free_memory"),mi(t,e.C)}function Go(e,t){Ge(e.C,t),ve(e.C,t+"_unused_out")}function Ih(e){e.g.addBoolToStream(!0,"free_memory",e.J)}var Kc=class{constructor(e){this.g=e,this.K=[],this.J=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){let n=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(Me(this.baseOptions,fh,1)?.g()||Me(this.baseOptions,fh,1)?.h()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=Me(i.baseOptions,wg,3);if(!r){var o=r=new wg,a=new Sg;Za(o,4,Jc,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new $1,Za(s,2,Jc,o)):(s=r,o=new Sg,Za(s,4,Jc,o))),Vt(i.baseOptions,0,3,r)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),zf(this,"/model.dat"),this.m(),this.L()}));if(n.modelAssetBuffer instanceof Uint8Array)zf(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let o of s)i.set(o,r),r+=o.length;return i})(n.modelAssetBuffer).then((i=>{zf(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}fa(){let e;if(this.g.fa((t=>{e=QS(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.K.push(Error(i))})),this.g.Ma(),this.g.setGraph(e,t),this.C=void 0,Lg(this)}finishProcessing(){this.g.finishProcessing(),Lg(this)}close(){this.C=void 0,this.g.closeGraph()}};function $n(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}Kc.prototype.close=Kc.prototype.close,(function(e,t){e=e.split(".");var n,i=sl;for((e[0]in i)||i.execScript===void 0||i.execScript("var "+e[0]);e.length&&(n=e.shift());)e.length||t===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=t})("TaskRunner",Kc);var rd=class{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};function Ig(e,t,n){let i=e.g;if(n=$n(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function Dg(e,t){let n=e.g,i=$n(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);let s=$n(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.K),n.vertexAttribPointer(e.K,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);let r=$n(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.J),n.vertexAttribPointer(e.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new rd(n,i,s,r)}function Qd(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function dl(e,t,n,i){return Qd(e,t),e.h||(e.m(),e.D()),n?(e.v||(e.v=Dg(e,!0)),n=e.v):(e.A||(e.A=Dg(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function cr(e,t,n){return Qd(e,t),e=$n(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function Dh(e,t,n){Qd(e,t),e.u||(e.u=$n(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.u),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function tp(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}var Qo=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let e=this.g;if(this.h=$n(e.createProgram(),"Failed to create WebGL program"),this.ba=Ig(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.aa=Ig(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.K=e.getAttribLocation(this.h,"aVertex"),this.J=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){let e=this.g;e.deleteProgram(this.h),e.deleteShader(this.ba),e.deleteShader(this.aa)}this.u&&this.g.deleteFramebuffer(this.u),this.A&&this.A.close(),this.v&&this.v.close()}},BT=class extends Qo{H(){return`
  precision mediump float;
  uniform sampler2D backgroundTexture;
  uniform sampler2D maskTexture;
  uniform sampler2D colorMappingTexture;
  varying vec2 vTex;
  void main() {
    vec4 backgroundColor = texture2D(backgroundTexture, vTex);
    float category = texture2D(maskTexture, vTex).r;
    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));
    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);
  }
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.C=cr(this,e,e.LINEAR),e.activeTexture(e.TEXTURE2),this.j=cr(this,e,e.NEAREST)}m(){super.m();let e=this.g;this.M=$n(e.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.V=$n(e.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.L=$n(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.L,0),e.uniform1i(this.M,1),e.uniform1i(this.V,2)}close(){this.C&&this.g.deleteTexture(this.C),this.j&&this.g.deleteTexture(this.j),super.close()}},zT=class extends Qo{H(){return`
  precision mediump float;
  uniform sampler2D maskTexture;
  uniform sampler2D defaultTexture;
  uniform sampler2D overlayTexture;
  varying vec2 vTex;
  void main() {
    float confidence = texture2D(maskTexture, vTex).r;
    vec4 defaultColor = texture2D(defaultTexture, vTex);
    vec4 overlayColor = texture2D(overlayTexture, vTex);
    // Apply the alpha from the overlay and merge in the default color
    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);
    gl_FragColor = mix(defaultColor, overlayColor, confidence);
  }
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.j=cr(this,e),e.activeTexture(e.TEXTURE2),this.C=cr(this,e)}m(){super.m();let e=this.g;this.L=$n(e.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.M=$n(e.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.I=$n(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.I,0),e.uniform1i(this.L,1),e.uniform1i(this.M,2)}close(){this.j&&this.g.deleteTexture(this.j),this.C&&this.g.deleteTexture(this.C),super.close()}};function Ps(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function od(e){var t=Ps(e,1);if(!t){if(t=Ps(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);let i=Ho(e);var n=ep(e);if(Dh(n,i,W_(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function W_(e){let t=Ps(e,2);if(!t){let n=Ho(e);t=q_(e);let i=od(e),s=X_(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),ad(e)}return t}function Ho(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=$n(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function X_(e){if(e=Ho(e),!Wc)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))Wc=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Wc=e.R16F}return Wc}function ep(e){return e.l||(e.l=new Qo),e.l}function q_(e){let t=Ho(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Ps(e,2);return n||(n=cr(ep(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function ad(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var Wc,wn=class{constructor(e,t,n,i,s,r,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--Ug===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Ha(){return!!Ps(this,0)}la(){return!!Ps(this,1)}R(){return!!Ps(this,2)}ka(){return(t=Ps(e=this,0))||(t=od(e),t=new Uint8Array(t.map((n=>255*n))),e.g.push(t)),t;var e,t}ja(){return od(this)}O(){return W_(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=Ho(this),s=ep(this);i.activeTexture(i.TEXTURE1),n=cr(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=X_(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Dh(s,i,n),dl(s,i,!1,(()=>{q_(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),ad(this)})),tp(s),ad(this)}}e.push(n)}return new wn(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Ho(this).deleteTexture(Ps(this,2)),Ug=-1}};wn.prototype.close=wn.prototype.close,wn.prototype.clone=wn.prototype.clone,wn.prototype.getAsWebGLTexture=wn.prototype.O,wn.prototype.getAsFloat32Array=wn.prototype.ja,wn.prototype.getAsUint8Array=wn.prototype.ka,wn.prototype.hasWebGLTexture=wn.prototype.R,wn.prototype.hasFloat32Array=wn.prototype.la,wn.prototype.hasUint8Array=wn.prototype.Ha;var Ug=250,VT={color:"white",lineWidth:4,radius:6};function Vf(e){return{...VT,fillColor:(e=e||{}).color,...e}}function Rs(e,t){return e instanceof Function?e(t):e}function Ng(e,t,n){return Math.max(Math.min(t,n),Math.min(Math.max(t,n),e))}function Wa(e){if(!e.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return e.l}function il(e){if(!e.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return e.j}function Og(e,t,n){if(t.R())n(t.O());else{let i=t.la()?t.ja():t.ka();e.m=e.m??new Qo;let s=il(e);n((e=new wn([i],t.m,!1,s.canvas,e.m,t.width,t.height)).O()),e.close()}}function Fg(e,t,n,i){let s=(function(a){return a.g||(a.g=new BT),a.g})(e),r=il(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;dl(s,r,!0,(()=>{(function(c,u,d,g){let m=c.g;if(m.activeTexture(m.TEXTURE0),m.bindTexture(m.TEXTURE_2D,u),m.activeTexture(m.TEXTURE1),m.bindTexture(m.TEXTURE_2D,c.C),m.texImage2D(m.TEXTURE_2D,0,m.RGBA,m.RGBA,m.UNSIGNED_BYTE,d),c.I&&(function(v,x){if(v!==x)return!1;v=v.entries(),x=x.entries();for(let[y,p]of v){v=y;let L=p;var M=x.next();if(M.done)return!1;let[T,b]=M.value;if(M=b,v!==T||L[0]!==M[0]||L[1]!==M[1]||L[2]!==M[2]||L[3]!==M[3])return!1}return!!x.next().done})(c.I,g))m.activeTexture(m.TEXTURE2),m.bindTexture(m.TEXTURE_2D,c.j);else{c.I=g;let v=Array(1024).fill(0);g.forEach(((x,M)=>{if(x.length!==4)throw Error(`Color at index ${M} is not a four-channel value.`);v[4*M]=x[0],v[4*M+1]=x[1],v[4*M+2]=x[2],v[4*M+3]=x[3]})),m.activeTexture(m.TEXTURE2),m.bindTexture(m.TEXTURE_2D,c.j),m.texImage2D(m.TEXTURE_2D,0,m.RGBA,256,1,0,m.RGBA,m.UNSIGNED_BYTE,new Uint8Array(v))}})(s,t,o,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let a=s.g;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null)}))}function kg(e,t,n,i){let s=il(e),r=(function(c){return c.h||(c.h=new zT),c.h})(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,a=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;dl(r,s,!0,(()=>{var c=r.g;c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,t),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,r.j),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,o),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,r.C),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,a),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(c=r.g).activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,null)}))}var ti=class{constructor(e,t){e instanceof CanvasRenderingContext2D||e instanceof OffscreenCanvasRenderingContext2D?(this.l=e,this.j=t):this.j=e}Aa(e,t){if(e){var n=Wa(this);t=Vf(t),n.save();var i=n.canvas,s=0;for(let r of e)n.fillStyle=Rs(t.fillColor,{index:s,from:r}),n.strokeStyle=Rs(t.color,{index:s,from:r}),n.lineWidth=Rs(t.lineWidth,{index:s,from:r}),(e=new Path2D).arc(r.x*i.width,r.y*i.height,Rs(t.radius,{index:s,from:r}),0,2*Math.PI),n.fill(e),n.stroke(e),++s;n.restore()}}za(e,t,n){if(e&&t){var i=Wa(this);n=Vf(n),i.save();var s=i.canvas,r=0;for(let o of t){i.beginPath(),t=e[o.start];let a=e[o.end];t&&a&&(i.strokeStyle=Rs(n.color,{index:r,from:t,to:a}),i.lineWidth=Rs(n.lineWidth,{index:r,from:t,to:a}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(a.x*s.width,a.y*s.height)),++r,i.stroke()}i.restore()}}wa(e,t){let n=Wa(this);t=Vf(t),n.save(),n.beginPath(),n.lineWidth=Rs(t.lineWidth,{}),n.strokeStyle=Rs(t.color,{}),n.fillStyle=Rs(t.fillColor,{}),n.moveTo(e.originX,e.originY),n.lineTo(e.originX+e.width,e.originY),n.lineTo(e.originX+e.width,e.originY+e.height),n.lineTo(e.originX,e.originY+e.height),n.lineTo(e.originX,e.originY),n.stroke(),n.fill(),n.restore()}xa(e,t,n=[0,0,0,255]){this.l?(function(i,s,r,o){let a=il(i);Og(i,s,(c=>{Fg(i,c,r,o),(c=Wa(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,e,n,t):Fg(this,e.O(),n,t)}ya(e,t,n){this.l?(function(i,s,r,o){let a=il(i);Og(i,s,(c=>{kg(i,c,r,o),(c=Wa(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,e,t,n):kg(this,e.O(),t,n)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};function ss(e,t){switch(t){case 0:return e.g.find((n=>n instanceof ImageData));case 1:return e.g.find((n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Y_(e){var t=ss(e,0);if(!t){t=Wo(e);let n=Uh(e),i=new Uint8Array(e.width*e.height*4);Dh(n,t,jc(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,i),tp(n),t=new ImageData(new Uint8ClampedArray(i.buffer),e.width,e.height),e.g.push(t)}return t}function jc(e){let t=ss(e,2);if(!t){let n=Wo(e);t=Qc(e);let i=ss(e,1)||Y_(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),qa(e)}return t}function Wo(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when iniitializing the image.");return e.h||(e.h=$n(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function Uh(e){return e.l||(e.l=new Qo),e.l}function Qc(e){let t=Wo(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=ss(e,2);return n||(n=cr(Uh(e),t),e.g.push(n),e.m=!0),t.bindTexture(t.TEXTURE_2D,n),n}function qa(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function Bg(e){let t=Wo(e);return dl(Uh(e),t,!0,(()=>(function(n,i){let s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();let r=s.width,o=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=o,n})(e,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return e.canvas.transferToImageBitmap()}))))}ti.prototype.close=ti.prototype.close,ti.prototype.drawConfidenceMask=ti.prototype.ya,ti.prototype.drawCategoryMask=ti.prototype.xa,ti.prototype.drawBoundingBox=ti.prototype.wa,ti.prototype.drawConnectors=ti.prototype.za,ti.prototype.drawLandmarks=ti.prototype.Aa,ti.lerp=function(e,t,n,i,s){return Ng(i*(1-(e-t)/(n-t))+s*(1-(n-e)/(n-t)),i,s)},ti.clamp=Ng;var In=class{constructor(e,t,n,i,s,r,o){this.g=e,this.j=t,this.m=n,this.canvas=i,this.l=s,this.width=r,this.height=o,(this.j||this.m)&&--zg===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ga(){return!!ss(this,0)}ma(){return!!ss(this,1)}R(){return!!ss(this,2)}Ea(){return Y_(this)}Da(){var e=ss(this,1);return e||(jc(this),Qc(this),e=Bg(this),qa(this),this.g.push(e),this.j=!0),e}O(){return jc(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=Wo(this),s=Uh(this);i.activeTexture(i.TEXTURE1),n=cr(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Dh(s,i,n),dl(s,i,!1,(()=>{Qc(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),qa(this)})),tp(s),qa(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);jc(this),Qc(this),n=Bg(this),qa(this)}e.push(n)}return new In(e,this.ma(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&ss(this,1).close(),this.m&&Wo(this).deleteTexture(ss(this,2)),zg=-1}};In.prototype.close=In.prototype.close,In.prototype.clone=In.prototype.clone,In.prototype.getAsWebGLTexture=In.prototype.O,In.prototype.getAsImageBitmap=In.prototype.Da,In.prototype.getAsImageData=In.prototype.Ea,In.prototype.hasWebGLTexture=In.prototype.R,In.prototype.hasImageBitmap=In.prototype.ma,In.prototype.hasImageData=In.prototype.Ga;var zg=250;function Xi(...e){return e.map((([t,n])=>({start:t,end:n})))}var GT=(function(e){return class extends e{Ma(){this.i._registerModelResourcesGraphService()}}})((Vg=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:G_()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){let t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){let n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Bt(this,i||"input_audio",(r=>{Bt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,e,t,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}fa(e){es(this,"__graph_config__",(t=>{e(t)})),Bt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){let r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),Bt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,s)}))}addGpuBufferToStream(e,t,n){Bt(this,t,(i=>{let[s,r]=Rg(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){Bt(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){Bt(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){Bt(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){Bt(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){Bt(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){Bt(this,t,(i=>{Bt(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){Bt(this,t,(i=>{Pg(this,Object.keys(e),(s=>{Pg(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){Bt(this,n,(s=>{Bt(this,t,(r=>{let o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){Bt(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){Bt(this,t,(i=>{let s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){Bt(this,t,(i=>{let s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){Bt(this,t,(i=>{let s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){Bt(this,t,(i=>{let s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){Bt(this,t,(i=>{let s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){Bt(this,t,(i=>{let s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of e)Bt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){Bt(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){Bt(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){Bt(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){Bt(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){Bt(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){Bt(this,t,(n=>{Bt(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){Bt(this,n,(i=>{Bt(this,t,(s=>{let r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){Bt(this,t,(n=>{let i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){Bt(this,t,(n=>{let i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){Bt(this,t,(n=>{let i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){Bt(this,t,(n=>{let i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){Bt(this,t,(n=>{let i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){Bt(this,t,(n=>{let i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of e)Bt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){es(this,e,t),Bt(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){tr(this,e,t),Bt(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){es(this,e,t),Bt(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){tr(this,e,t),Bt(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){es(this,e,t),Bt(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){tr(this,e,t),Bt(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){es(this,e,t),Bt(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){tr(this,e,t),Bt(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){es(this,e,t),Bt(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){tr(this,e,t),Bt(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){es(this,e,t),Bt(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){tr(this,e,t),Bt(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){es(this,e,t),Bt(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){tr(this,e,t),Bt(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),es(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Bt(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Vg{get ha(){return this.i}sa(e,t,n){Bt(this,t,(i=>{let[s,r]=Rg(this,e,i);this.ha._addBoundTextureAsImageToStream(i,s,r,n)}))}W(e,t){es(this,e,t),Bt(this,e,(n=>{this.ha._attachImageListener(n)}))}da(e,t){tr(this,e,t),Bt(this,e,(n=>{this.ha._attachImageVectorListener(n)}))}})),Vg,Pi=class extends GT{};async function _e(e,t,n){return(async function(i,s,r,o){return kT(i,s,r,o)})(e,n.canvas??(G_()?void 0:document.createElement("canvas")),t,n)}function $_(e,t,n,i){if(e.V){let r=new u_;if(n?.regionOfInterest){if(!e.ra)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(0>s.left||0>s.top||1<s.right||1<s.bottom)throw Error("Expected RectF values to be in [0,1].");Ot(r,1,(s.left+s.right)/2),Ot(r,2,(s.top+s.bottom)/2),Ot(r,4,s.right-s.left),Ot(r,3,s.bottom-s.top)}else Ot(r,1,.5),Ot(r,2,.5),Ot(r,4,1),Ot(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Ot(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[o,a]=H_(t);n=dn(r,3)*a/o,s=dn(r,4)*o/a,Ot(r,4,n),Ot(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.V,i)}e.g.sa(t,e.ba,i??performance.now()),e.finishProcessing()}function Li(e,t,n){if(e.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");$_(e,t,n,e.J+1)}function us(e,t,n,i){if(!e.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");$_(e,t,n,i)}function Xo(e,t,n,i){var s=t.data;let r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return e=new wn([s],n,!1,e.g.i.canvas,e.M,r,t),i?e.clone():e}var ni=class extends Kc{constructor(e,t,n,i){super(e),this.g=e,this.ba=t,this.V=n,this.ra=i,this.M=new Qo}l(e,t=!0){if("runningMode"in e&&nl(this.baseOptions,2,!!e.runningMode&&e.runningMode!=="IMAGE"),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.M.close(),super.close()}};ni.prototype.close=ni.prototype.close;var Si=class extends ni{constructor(e,t){super(new Pi(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Vt(e=this.h=new Rh,0,1,t=new je),Ot(this.h,2,.5),Ot(this.h,3,.3)}get baseOptions(){return Me(this.h,je,1)}set baseOptions(e){Vt(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&Ot(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&Ot(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},Li(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},us(this,e,n,t),this.j}m(){var e=new Zn;qe(e,"image_in"),qe(e,"norm_rect_in"),we(e,"detections");let t=new di;Hi(t,MT,this.h);let n=new Hn;pi(n,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Ge(n,"IMAGE:image_in"),Ge(n,"NORM_RECT:norm_rect_in"),ve(n,"DETECTIONS:detections"),n.o(t),mi(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=r_(r),this.j.detections.push(z_(i));Rt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Si.prototype.detectForVideo=Si.prototype.G,Si.prototype.detect=Si.prototype.F,Si.prototype.setOptions=Si.prototype.o,Si.createFromModelPath=async function(e,t){return _e(Si,e,{baseOptions:{modelAssetPath:t}})},Si.createFromModelBuffer=function(e,t){return _e(Si,e,{baseOptions:{modelAssetBuffer:t}})},Si.createFromOptions=function(e,t){return _e(Si,e,t)};var np=Xi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),ip=Xi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),sp=Xi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Z_=Xi([474,475],[475,476],[476,477],[477,474]),rp=Xi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),op=Xi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),J_=Xi([469,470],[470,471],[471,472],[472,469]),ap=Xi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),K_=[...np,...ip,...sp,...rp,...op,...ap],j_=Xi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Gg(e){e.u={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var an=class extends ni{constructor(e,t){super(new Pi(e,t),"image_in","norm_rect",!1),this.u={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Vt(e=this.h=new b_,0,1,t=new je),this.H=new x_,Vt(this.h,0,3,this.H),this.j=new Rh,Vt(this.h,0,2,this.j),as(this.j,4,1),Ot(this.j,2,.5),Ot(this.H,2,.5),Ot(this.h,4,.5)}get baseOptions(){return Me(this.h,je,1)}set baseOptions(e){Vt(this.h,0,1,e)}o(e){return"numFaces"in e&&as(this.j,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&Ot(this.j,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&Ot(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&Ot(this.H,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return Gg(this),Li(this,e,t),this.u}G(e,t,n){return Gg(this),us(this,e,n,t),this.u}m(){var e=new Zn;qe(e,"image_in"),qe(e,"norm_rect"),we(e,"face_landmarks");let t=new di;Hi(t,TT,this.h);let n=new Hn;pi(n,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Ge(n,"IMAGE:image_in"),Ge(n,"NORM_RECT:norm_rect"),ve(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),mi(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=fl(r),this.u.faceLandmarks.push(Ph(i));Rt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Rt(this,i)})),this.outputFaceBlendshapes&&(we(e,"blendshapes"),ve(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=Ah(r),this.u.faceBlendshapes.push(jd(i.g()??[]));Rt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Rt(this,i)}))),this.outputFacialTransformationMatrixes&&(we(e,"face_geometry"),ve(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=Me(ST(r),h_,2))&&this.u.facialTransformationMatrixes.push({rows:Gi(Ai(i,1),0)??0,columns:Gi(Ai(i,2),0)??0,data:Oo(i,3,hr).slice()??[]});Rt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Rt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};an.prototype.detectForVideo=an.prototype.G,an.prototype.detect=an.prototype.F,an.prototype.setOptions=an.prototype.o,an.createFromModelPath=function(e,t){return _e(an,e,{baseOptions:{modelAssetPath:t}})},an.createFromModelBuffer=function(e,t){return _e(an,e,{baseOptions:{modelAssetBuffer:t}})},an.createFromOptions=function(e,t){return _e(an,e,t)},an.FACE_LANDMARKS_LIPS=np,an.FACE_LANDMARKS_LEFT_EYE=ip,an.FACE_LANDMARKS_LEFT_EYEBROW=sp,an.FACE_LANDMARKS_LEFT_IRIS=Z_,an.FACE_LANDMARKS_RIGHT_EYE=rp,an.FACE_LANDMARKS_RIGHT_EYEBROW=op,an.FACE_LANDMARKS_RIGHT_IRIS=J_,an.FACE_LANDMARKS_FACE_OVAL=ap,an.FACE_LANDMARKS_CONTOURS=K_,an.FACE_LANDMARKS_TESSELATION=j_;var ns=class extends ni{constructor(e,t){super(new Pi(e,t),"image_in","norm_rect",!0),Vt(e=this.j=new S_,0,1,t=new je)}get baseOptions(){return Me(this.j,je,1)}set baseOptions(e){Vt(this.j,0,1,e)}o(e){return super.l(e)}Pa(e,t,n){let i=typeof t!="function"?t:{};if(this.h=typeof t=="function"?t:n,Li(this,e,i??{}),!this.h)return this.u}m(){var e=new Zn;qe(e,"image_in"),qe(e,"norm_rect"),we(e,"stylized_image");let t=new di;Hi(t,wT,this.j);let n=new Hn;pi(n,"mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"),Ge(n,"IMAGE:image_in"),Ge(n,"NORM_RECT:norm_rect"),ve(n,"STYLIZED_IMAGE:stylized_image"),n.o(t),mi(e,n),this.g.W("stylized_image",((i,s)=>{var r=!this.h,o=i.data,a=i.width;let c=a*(i=i.height);if(o instanceof Uint8Array)if(o.length===3*c){let u=new Uint8ClampedArray(4*c);for(let d=0;d<c;++d)u[4*d]=o[3*d],u[4*d+1]=o[3*d+1],u[4*d+2]=o[3*d+2],u[4*d+3]=255;o=new ImageData(u,a,i)}else{if(o.length!==4*c)throw Error("Unsupported channel count: "+o.length/c);o=new ImageData(new Uint8ClampedArray(o.buffer,o.byteOffset,o.length),a,i)}else if(!(o instanceof WebGLTexture))throw Error(`Unsupported format: ${o.constructor.name}`);a=new In([o],!1,!1,this.g.i.canvas,this.M,a,i),this.u=r=r?a.clone():a,this.h&&this.h(r),Rt(this,s)})),this.g.attachEmptyPacketListener("stylized_image",(i=>{this.u=null,this.h&&this.h(null),Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ns.prototype.stylize=ns.prototype.Pa,ns.prototype.setOptions=ns.prototype.o,ns.createFromModelPath=function(e,t){return _e(ns,e,{baseOptions:{modelAssetPath:t}})},ns.createFromModelBuffer=function(e,t){return _e(ns,e,{baseOptions:{modelAssetBuffer:t}})},ns.createFromOptions=function(e,t){return _e(ns,e,t)};var lp=Xi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Hg(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function Wg(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function Xg(e,t=!0){let n=[];for(let s of e){var i=Ah(s);e=[];for(let r of i.g())i=t&&Ai(r,1)!=null?Gi(Ai(r,1),0):-1,e.push({score:dn(r,2)??0,index:i,categoryName:os(r,3)??"",displayName:os(r,4)??""});n.push(e)}return n}var zn=class extends ni{constructor(e,t){super(new Pi(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Vt(e=this.v=new P_,0,1,t=new je),this.A=new Yd,Vt(this.v,0,2,this.A),this.u=new Xd,Vt(this.A,0,3,this.u),this.h=new A_,Vt(this.A,0,2,this.h),this.j=new ET,Vt(this.v,0,3,this.j),Ot(this.h,2,.5),Ot(this.A,4,.5),Ot(this.u,2,.5)}get baseOptions(){return Me(this.v,je,1)}set baseOptions(e){Vt(this.v,0,1,e)}o(e){if(as(this.h,3,e.numHands??1),"minHandDetectionConfidence"in e&&Ot(this.h,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Ot(this.A,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Ot(this.u,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new No,n=t,i=sd(e.cannedGesturesClassifierOptions,Me(this.j,No,3)?.h());Vt(n,0,2,i),Vt(this.j,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&Me(this.j,No,3)?.g();return e.customGesturesClassifierOptions?(Vt(n=t=new No,0,2,i=sd(e.customGesturesClassifierOptions,Me(this.j,No,4)?.h())),Vt(this.j,0,4,t)):e.customGesturesClassifierOptions===void 0&&Me(this.j,No,4)?.g(),this.l(e)}Ka(e,t){return Hg(this),Li(this,e,t),Wg(this)}La(e,t,n){return Hg(this),us(this,e,n,t),Wg(this)}m(){var e=new Zn;qe(e,"image_in"),qe(e,"norm_rect"),we(e,"hand_gestures"),we(e,"hand_landmarks"),we(e,"world_hand_landmarks"),we(e,"handedness");let t=new di;Hi(t,RT,this.v);let n=new Hn;pi(n,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Ge(n,"IMAGE:image_in"),Ge(n,"NORM_RECT:norm_rect"),ve(n,"HAND_GESTURES:hand_gestures"),ve(n,"LANDMARKS:hand_landmarks"),ve(n,"WORLD_LANDMARKS:world_hand_landmarks"),ve(n,"HANDEDNESS:handedness"),n.o(t),mi(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=fl(r);let o=[];for(let a of Us(i,l_,1))o.push({x:dn(a,1)??0,y:dn(a,2)??0,z:dn(a,3)??0,visibility:dn(a,4)??0});this.landmarks.push(o)}Rt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=Fo(r);let o=[];for(let a of Us(i,o_,1))o.push({x:dn(a,1)??0,y:dn(a,2)??0,z:dn(a,3)??0,visibility:dn(a,4)??0});this.worldLandmarks.push(o)}Rt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...Xg(i,!1)),Rt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...Xg(i)),Rt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function qg(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}zn.prototype.recognizeForVideo=zn.prototype.La,zn.prototype.recognize=zn.prototype.Ka,zn.prototype.setOptions=zn.prototype.o,zn.createFromModelPath=function(e,t){return _e(zn,e,{baseOptions:{modelAssetPath:t}})},zn.createFromModelBuffer=function(e,t){return _e(zn,e,{baseOptions:{modelAssetBuffer:t}})},zn.createFromOptions=function(e,t){return _e(zn,e,t)},zn.HAND_CONNECTIONS=lp;var ci=class extends ni{constructor(e,t){super(new Pi(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Vt(e=this.j=new Yd,0,1,t=new je),this.u=new Xd,Vt(this.j,0,3,this.u),this.h=new A_,Vt(this.j,0,2,this.h),as(this.h,3,1),Ot(this.h,2,.5),Ot(this.u,2,.5),Ot(this.j,4,.5)}get baseOptions(){return Me(this.j,je,1)}set baseOptions(e){Vt(this.j,0,1,e)}o(e){return"numHands"in e&&as(this.h,3,e.numHands??1),"minHandDetectionConfidence"in e&&Ot(this.h,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Ot(this.j,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Ot(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Li(this,e,t),qg(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],us(this,e,n,t),qg(this)}m(){var e=new Zn;qe(e,"image_in"),qe(e,"norm_rect"),we(e,"hand_landmarks"),we(e,"world_hand_landmarks"),we(e,"handedness");let t=new di;Hi(t,CT,this.j);let n=new Hn;pi(n,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Ge(n,"IMAGE:image_in"),Ge(n,"NORM_RECT:norm_rect"),ve(n,"LANDMARKS:hand_landmarks"),ve(n,"WORLD_LANDMARKS:world_hand_landmarks"),ve(n,"HANDEDNESS:handedness"),n.o(t),mi(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=fl(r),this.landmarks.push(Ph(i));Rt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=Fo(r),this.worldLandmarks.push(Qa(i));Rt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Rt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;let a=[];for(let c of i){i=Ah(c);let u=[];for(let d of i.g())u.push({score:dn(d,2)??0,index:Gi(Ai(d,1),0)??-1,categoryName:os(d,3)??"",displayName:os(d,4)??""});a.push(u)}o.call(r,...a),Rt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ci.prototype.detectForVideo=ci.prototype.G,ci.prototype.detect=ci.prototype.F,ci.prototype.setOptions=ci.prototype.o,ci.createFromModelPath=function(e,t){return _e(ci,e,{baseOptions:{modelAssetPath:t}})},ci.createFromModelBuffer=function(e,t){return _e(ci,e,{baseOptions:{modelAssetBuffer:t}})},ci.createFromOptions=function(e,t){return _e(ci,e,t)},ci.HAND_CONNECTIONS=lp;var Q_=Xi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function Yg(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function $g(e){try{if(!e.I)return e.h;e.I(e.h)}finally{Ih(e)}}function Xc(e,t){e=fl(e),t.push(Ph(e))}var Je=class extends ni{constructor(e,t){super(new Pi(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Vt(e=this.A=new D_,0,1,t=new je),this.u=new Xd,Vt(this.A,0,2,this.u),this.aa=new PT,Vt(this.A,0,3,this.aa),this.j=new Rh,Vt(this.A,0,4,this.j),this.H=new x_,Vt(this.A,0,5,this.H),this.v=new L_,Vt(this.A,0,6,this.v),this.D=new I_,Vt(this.A,0,7,this.D),Ot(this.j,2,.5),Ot(this.j,3,.3),Ot(this.H,2,.5),Ot(this.v,2,.5),Ot(this.v,3,.3),Ot(this.D,2,.5),Ot(this.u,2,.5)}get baseOptions(){return Me(this.A,je,1)}set baseOptions(e){Vt(this.A,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&Ot(this.j,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&Ot(this.j,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&Ot(this.H,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&Ot(this.v,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&Ot(this.v,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&Ot(this.D,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&Ot(this.u,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.I=typeof t=="function"?t:n,Yg(this),Li(this,e,i),$g(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.I=typeof n=="function"?n:i,Yg(this),us(this,e,s,t),$g(this)}m(){var e=new Zn;qe(e,"input_frames_image"),we(e,"pose_landmarks"),we(e,"pose_world_landmarks"),we(e,"face_landmarks"),we(e,"left_hand_landmarks"),we(e,"left_hand_world_landmarks"),we(e,"right_hand_landmarks"),we(e,"right_hand_world_landmarks");let t=new di,n=new Mg;Kf(n,1,Zo("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),""),(function(s,r){if(r!=null)if(Array.isArray(r))Ve(s,2,xh(r,Ud,void 0,void 0,!1));else{if(!(typeof r=="string"||r instanceof Is||rl(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Kf(s,2,Rd(r,!1,!1),Vr())}})(n,this.A.g());let i=new Hn;pi(i,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),uh(i,8,Mg,n),Ge(i,"IMAGE:input_frames_image"),ve(i,"POSE_LANDMARKS:pose_landmarks"),ve(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),ve(i,"FACE_LANDMARKS:face_landmarks"),ve(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),ve(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),ve(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),ve(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),mi(e,i),Lh(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Xc(s,this.h.poseLandmarks),Rt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{Rt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=Fo(s),o.push(Qa(s)),Rt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{Rt(this,s)})),this.outputPoseSegmentationMasks&&(ve(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Go(this,"pose_segmentation_mask"),this.g.W("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Xo(this,s,!0,!this.I)],Rt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],Rt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Xc(s,this.h.faceLandmarks),Rt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{Rt(this,s)})),this.outputFaceBlendshapes&&(we(e,"extra_blendshapes"),ve(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=Ah(s),o.push(jd(s.g()??[]))),Rt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{Rt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Xc(s,this.h.leftHandLandmarks),Rt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{Rt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=Fo(s),o.push(Qa(s)),Rt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{Rt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Xc(s,this.h.rightHandLandmarks),Rt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{Rt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=Fo(s),o.push(Qa(s)),Rt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{Rt(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Je.prototype.detectForVideo=Je.prototype.G,Je.prototype.detect=Je.prototype.F,Je.prototype.setOptions=Je.prototype.o,Je.createFromModelPath=function(e,t){return _e(Je,e,{baseOptions:{modelAssetPath:t}})},Je.createFromModelBuffer=function(e,t){return _e(Je,e,{baseOptions:{modelAssetBuffer:t}})},Je.createFromOptions=function(e,t){return _e(Je,e,t)},Je.HAND_CONNECTIONS=lp,Je.POSE_CONNECTIONS=Q_,Je.FACE_LANDMARKS_LIPS=np,Je.FACE_LANDMARKS_LEFT_EYE=ip,Je.FACE_LANDMARKS_LEFT_EYEBROW=sp,Je.FACE_LANDMARKS_LEFT_IRIS=Z_,Je.FACE_LANDMARKS_RIGHT_EYE=rp,Je.FACE_LANDMARKS_RIGHT_EYEBROW=op,Je.FACE_LANDMARKS_RIGHT_IRIS=J_,Je.FACE_LANDMARKS_FACE_OVAL=ap,Je.FACE_LANDMARKS_CONTOURS=K_,Je.FACE_LANDMARKS_TESSELATION=j_;var Ti=class extends ni{constructor(e,t){super(new Pi(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},Vt(e=this.h=new U_,0,1,t=new je)}get baseOptions(){return Me(this.h,je,1)}set baseOptions(e){Vt(this.h,0,1,e)}o(e){return Vt(this.h,0,2,sd(e,Me(this.h,Ch,2))),this.l(e)}ua(e,t){return this.j={classifications:[]},Li(this,e,t),this.j}va(e,t,n){return this.j={classifications:[]},us(this,e,n,t),this.j}m(){var e=new Zn;qe(e,"input_image"),qe(e,"norm_rect"),we(e,"classifications");let t=new di;Hi(t,IT,this.h);let n=new Hn;pi(n,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Ge(n,"IMAGE:input_image"),Ge(n,"NORM_RECT:norm_rect"),ve(n,"CLASSIFICATIONS:classifications"),n.o(t),mi(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=(function(r){let o={classifications:Us(r,pT,1).map((a=>jd(Me(a,Gd,4)?.g()??[],Gi(Ai(a,2),0),os(a,3))))};return oh(or(r,2))!=null&&(o.timestampMs=Gi(oh(or(r,2)),0)),o})(gT(i)),Rt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ti.prototype.classifyForVideo=Ti.prototype.va,Ti.prototype.classify=Ti.prototype.ua,Ti.prototype.setOptions=Ti.prototype.o,Ti.createFromModelPath=function(e,t){return _e(Ti,e,{baseOptions:{modelAssetPath:t}})},Ti.createFromModelBuffer=function(e,t){return _e(Ti,e,{baseOptions:{modelAssetBuffer:t}})},Ti.createFromOptions=function(e,t){return _e(Ti,e,t)};var hi=class extends ni{constructor(e,t){super(new Pi(e,t),"image_in","norm_rect",!0),this.h=new N_,this.embeddings={embeddings:[]},Vt(e=this.h,0,1,t=new je)}get baseOptions(){return Me(this.h,je,1)}set baseOptions(e){Vt(this.h,0,1,e)}o(e){var t=this.h,n=Me(this.h,Tg,2);return n=n?n.clone():new Tg,e.l2Normalize!==void 0?nl(n,1,e.l2Normalize):"l2Normalize"in e&&Ve(n,1),e.quantize!==void 0?nl(n,2,e.quantize):"quantize"in e&&Ve(n,2),Vt(t,0,2,n),this.l(e)}Ba(e,t){return Li(this,e,t),this.embeddings}Ca(e,t,n){return us(this,e,n,t),this.embeddings}m(){var e=new Zn;qe(e,"image_in"),qe(e,"norm_rect"),we(e,"embeddings_out");let t=new di;Hi(t,DT,this.h);let n=new Hn;pi(n,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Ge(n,"IMAGE:image_in"),Ge(n,"NORM_RECT:norm_rect"),ve(n,"EMBEDDINGS:embeddings_out"),n.o(t),mi(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=xT(i),this.embeddings=(function(r){return{embeddings:Us(r,yT,1).map((o=>{let a={headIndex:Gi(Ai(o,3),0)??-1,headName:os(o,4)??""};if(L1(o,nd,kf(o,1))!==void 0)o=Oo(o=Me(o,nd,kf(o,1)),1,hr),a.floatEmbedding=o.slice();else{let c=new Uint8Array(0);a.quantizedEmbedding=Me(o,_T,kf(o,2))?.qa()?.h()??c}return a})),timestampMs:Gi(oh(or(r,2)),0)}})(i),Rt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};hi.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=Ag(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=Ag(Eg(e.quantizedEmbedding),Eg(t.quantizedEmbedding))}return e},hi.prototype.embedForVideo=hi.prototype.Ca,hi.prototype.embed=hi.prototype.Ba,hi.prototype.setOptions=hi.prototype.o,hi.createFromModelPath=function(e,t){return _e(hi,e,{baseOptions:{modelAssetPath:t}})},hi.createFromModelBuffer=function(e,t){return _e(hi,e,{baseOptions:{modelAssetBuffer:t}})},hi.createFromOptions=function(e,t){return _e(hi,e,t)};var ld=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};function Zg(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function Jg(e){try{let t=new ld(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{Ih(e)}}ld.prototype.close=ld.prototype.close;var ei=class extends ni{constructor(e,t){super(new Pi(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Jd,this.v=new O_,Vt(this.h,0,3,this.v),Vt(e=this.h,0,1,t=new je)}get baseOptions(){return Me(this.h,je,1)}set baseOptions(e){Vt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?Ve(this.h,2,Zo(e.displayNamesLocale)):"displayNamesLocale"in e&&Ve(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){(function(e){let t=Us(e.fa(),Hn,1).filter((n=>os(n,1).includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],1<t.length)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(Me(t[0],di,7)?.l()?.g()??new Map).forEach(((n,i)=>{e.u[Number(i)]=os(n,1)}))})(this)}ga(e,t,n){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,Zg(this),Li(this,e,i),Jg(this)}Na(e,t,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,Zg(this),us(this,e,s,t),Jg(this)}Fa(){return this.u}m(){var e=new Zn;qe(e,"image_in"),qe(e,"norm_rect");let t=new di;Hi(t,k_,this.h);let n=new Hn;pi(n,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Ge(n,"IMAGE:image_in"),Ge(n,"NORM_RECT:norm_rect"),n.o(t),mi(e,n),Lh(this,e),this.outputConfidenceMasks&&(we(e,"confidence_masks"),ve(n,"CONFIDENCE_MASKS:confidence_masks"),Go(this,"confidence_masks"),this.g.da("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Xo(this,r,!0,!this.j))),Rt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Rt(this,i)}))),this.outputCategoryMask&&(we(e,"category_mask"),ve(n,"CATEGORY_MASK:category_mask"),Go(this,"category_mask"),this.g.W("category_mask",((i,s)=>{this.categoryMask=Xo(this,i,!1,!this.j),Rt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Rt(this,i)}))),we(e,"quality_scores"),ve(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Rt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ei.prototype.getLabels=ei.prototype.Fa,ei.prototype.segmentForVideo=ei.prototype.Na,ei.prototype.segment=ei.prototype.ga,ei.prototype.setOptions=ei.prototype.o,ei.createFromModelPath=function(e,t){return _e(ei,e,{baseOptions:{modelAssetPath:t}})},ei.createFromModelBuffer=function(e,t){return _e(ei,e,{baseOptions:{modelAssetBuffer:t}})},ei.createFromOptions=function(e,t){return _e(ei,e,t)};var cd=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};cd.prototype.close=cd.prototype.close;var HT=class extends Dt{constructor(e){super(e)}},qo=[0,hn,-2],WT=[0,Ds,-3,pn],Nh=[0,Ds,-3,pn,Ds,-1],t2=[0,Nh],XT=[0,t2,qo],qT=[0,Nh,qo],e2=[0,Nh,hn,-1],YT=[0,e2,qo],$T=[0,Ds,-3,pn,qo,-1],ZT=[0,Ds,-3,pn,ls],Gf=class extends Dt{constructor(e){super(e)}},Kg=[0,Ds,-1,pn],n2=class extends Dt{constructor(){super()}};n2.B=[1];var jg=class extends Dt{constructor(e){super(e)}},hd=[1,2,3,4,5,6,7,8,9,10,14,15],JT=[0,hd,ze,Nh,ze,qT,ze,t2,ze,XT,ze,Kg,ze,ZT,ze,WT,ze,[0,Oe,Ds,-2,pn,hn,pn,-1,2,Ds,qo],ze,e2,ze,YT,Ds,qo,Oe,ze,$T,ze,[0,yn,Kg]],KT=[0,Oe,hn,-1,pn],ud=class extends Dt{constructor(){super()}};ud.B=[1],ud.prototype.g=Eh([0,yn,JT,Oe,KT]);var is=class extends ni{constructor(e,t){super(new Pi(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Jd,this.v=new O_,Vt(this.h,0,3,this.v),Vt(e=this.h,0,1,t=new je)}get baseOptions(){return Me(this.h,je,1)}set baseOptions(e){Vt(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}ga(e,t,n,i){let s=typeof n!="function"?n:{};this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.J+1,i=new ud;let r=new jg;var o=new HT;if(as(o,1,255),Vt(r,0,12,o),t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var a=new Gf;nl(a,3,!0),Ot(a,1,t.keypoint.x),Ot(a,2,t.keypoint.y),Za(r,5,hd,a)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");for(a of(o=new n2,t.scribble))nl(t=new Gf,3,!0),Ot(t,1,a.x),Ot(t,2,a.y),uh(o,1,Gf,t);Za(r,15,hd,o)}uh(i,1,jg,r),this.g.addProtoToStream(i.g(),"drishti.RenderData","roi_in",n),Li(this,e,s);t:{try{let u=new cd(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var c=u;break t}this.j(u)}finally{Ih(this)}c=void 0}return c}m(){var e=new Zn;qe(e,"image_in"),qe(e,"roi_in"),qe(e,"norm_rect_in");let t=new di;Hi(t,k_,this.h);let n=new Hn;pi(n,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"),Ge(n,"IMAGE:image_in"),Ge(n,"ROI:roi_in"),Ge(n,"NORM_RECT:norm_rect_in"),n.o(t),mi(e,n),Lh(this,e),this.outputConfidenceMasks&&(we(e,"confidence_masks"),ve(n,"CONFIDENCE_MASKS:confidence_masks"),Go(this,"confidence_masks"),this.g.da("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Xo(this,r,!0,!this.j))),Rt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Rt(this,i)}))),this.outputCategoryMask&&(we(e,"category_mask"),ve(n,"CATEGORY_MASK:category_mask"),Go(this,"category_mask"),this.g.W("category_mask",((i,s)=>{this.categoryMask=Xo(this,i,!1,!this.j),Rt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Rt(this,i)}))),we(e,"quality_scores"),ve(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Rt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};is.prototype.segment=is.prototype.ga,is.prototype.setOptions=is.prototype.o,is.createFromModelPath=function(e,t){return _e(is,e,{baseOptions:{modelAssetPath:t}})},is.createFromModelBuffer=function(e,t){return _e(is,e,{baseOptions:{modelAssetBuffer:t}})},is.createFromOptions=function(e,t){return _e(is,e,t)};var wi=class extends ni{constructor(e,t){super(new Pi(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Vt(e=this.h=new Kd,0,1,t=new je)}get baseOptions(){return Me(this.h,je,1)}set baseOptions(e){Vt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?Ve(this.h,2,Zo(e.displayNamesLocale)):"displayNamesLocale"in e&&Ve(this.h,2),e.maxResults!==void 0?as(this.h,3,e.maxResults):"maxResults"in e&&Ve(this.h,3),e.scoreThreshold!==void 0?Ot(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&Ve(this.h,4),e.categoryAllowlist!==void 0?hh(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&Ve(this.h,5),e.categoryDenylist!==void 0?hh(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&Ve(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},Li(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},us(this,e,n,t),this.j}m(){var e=new Zn;qe(e,"input_frame_gpu"),qe(e,"norm_rect"),we(e,"detections");let t=new di;Hi(t,NT,this.h);let n=new Hn;pi(n,"mediapipe.tasks.vision.ObjectDetectorGraph"),Ge(n,"IMAGE:input_frame_gpu"),Ge(n,"NORM_RECT:norm_rect"),ve(n,"DETECTIONS:detections"),n.o(t),mi(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=r_(r),this.j.detections.push(z_(i));Rt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Rt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};wi.prototype.detectForVideo=wi.prototype.G,wi.prototype.detect=wi.prototype.F,wi.prototype.setOptions=wi.prototype.o,wi.createFromModelPath=async function(e,t){return _e(wi,e,{baseOptions:{modelAssetPath:t}})},wi.createFromModelBuffer=function(e,t){return _e(wi,e,{baseOptions:{modelAssetBuffer:t}})},wi.createFromOptions=function(e,t){return _e(wi,e,t)};var fd=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((e=>{e.close()}))}};function Qg(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function t1(e){try{let t=new fd(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.j)return t;e.j(t)}finally{Ih(e)}}fd.prototype.close=fd.prototype.close;var ui=class extends ni{constructor(e,t){super(new Pi(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Vt(e=this.h=new B_,0,1,t=new je),this.D=new I_,Vt(this.h,0,3,this.D),this.v=new L_,Vt(this.h,0,2,this.v),as(this.v,4,1),Ot(this.v,2,.5),Ot(this.D,2,.5),Ot(this.h,4,.5)}get baseOptions(){return Me(this.h,je,1)}set baseOptions(e){Vt(this.h,0,1,e)}o(e){return"numPoses"in e&&as(this.v,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&Ot(this.v,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&Ot(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&Ot(this.D,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,Qg(this),Li(this,e,i),t1(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,Qg(this),us(this,e,s,t),t1(this)}m(){var e=new Zn;qe(e,"image_in"),qe(e,"norm_rect"),we(e,"normalized_landmarks"),we(e,"world_landmarks"),we(e,"segmentation_masks");let t=new di;Hi(t,OT,this.h);let n=new Hn;pi(n,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Ge(n,"IMAGE:image_in"),Ge(n,"NORM_RECT:norm_rect"),ve(n,"NORM_LANDMARKS:normalized_landmarks"),ve(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),mi(e,n),Lh(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=fl(r),this.landmarks.push(Ph(i));Rt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Rt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=Fo(r),this.worldLandmarks.push(Qa(i));Rt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Rt(this,i)})),this.outputSegmentationMasks&&(ve(n,"SEGMENTATION_MASK:segmentation_masks"),Go(this,"segmentation_masks"),this.g.da("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Xo(this,r,!0,!this.j))),Rt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Rt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ui.prototype.detectForVideo=ui.prototype.G,ui.prototype.detect=ui.prototype.F,ui.prototype.setOptions=ui.prototype.o,ui.createFromModelPath=function(e,t){return _e(ui,e,{baseOptions:{modelAssetPath:t}})},ui.createFromModelBuffer=function(e,t){return _e(ui,e,{baseOptions:{modelAssetBuffer:t}})},ui.createFromOptions=function(e,t){return _e(ui,e,t)},ui.POSE_CONNECTIONS=Q_;{let S=function(l,h){let f=Math.max(1e-4,C(l,5,17,h));return{r:Math.min(C(l,4,5,h),C(l,4,6,h),C(l,4,9,h),C(l,4,10,h))/f,kn:f}},Z=function(l,h,f,_,P,U){let G=!l.present||U-l.lastSeen>300;if(G)l.nx=h,l.ny=f,l.rEma=_,l.rs=[],l.trough=_,l.armed=_>=se,l.seenN=0,l.aims=[],l.kn=P;else{let Mt=Math.hypot(h-l.nx,f-l.ny),dt=Math.min(.9,.3+Mt*8);l.nx+=(h-l.nx)*dt,l.ny+=(f-l.ny)*dt}for(l.present=!0,l.lastSeen=U,l.seenN++,l.aims.push([U,l.nx,l.ny]);l.aims.length>2&&U-l.aims[0][0]>400;)l.aims.shift();let H=Math.abs(P/l.kn-1)>.35;l.kn=P,l.rEma=G?_:l.rEma+(_-l.rEma)*.75;let At=l.rEma;for(l.rs.push([U,At]);l.rs.length&&U-l.rs[0][0]>Kt;)l.rs.shift();if(!l.armed){l.trough=Math.min(l.trough,At),(At-l.trough>=ee||At>=se)&&(l.armed=!0,E());return}if(H||l.seenN<3)return;let st=0;for(let Mt of l.rs)st=Math.max(st,Mt[1]);if(st-At>=Ht&&At<oe){l.armed=!1,l.trough=At,l.rs=[],l.firedAt=U;let Mt=pt(l,U);Sp(l.i,Mt[0],Mt[1])}},pt=function(l,h){let f=l.aims[0];for(let _ of l.aims)_[0]<=h-ye&&(f=_);return f?[f[1],f[2]]:[l.nx,l.ny]},ft=function(l){if(!Et||I.readyState<2||I.currentTime===j)return;j=I.currentTime;let h=Et.recognizeForVideo(I,l);_t(h.landmarks||[],l)},_t=function(l,h){let f=I.videoWidth||640,_=I.videoHeight||480,P=f/_,U=R.players===2;D.width!==f&&(D.width=f,D.height=_),J.clearRect(0,0,f,_),U&&(J.strokeStyle="rgba(255,255,255,.55)",J.setLineDash([8,8]),J.lineWidth=2,J.beginPath(),J.moveTo(f/2,0),J.lineTo(f/2,_),J.stroke(),J.setLineDash([]));let G=l.map(st=>{let Mt=0,dt=0;for(let Zt of[0,5,9,13,17])Mt+=st[Zt].x,dt+=st[Zt].y;return Mt/=5,dt/=5,{lm:st,mx:1-Mt,my:dt,...S(st,P)}}),H=[null,null];if(U)for(let st of G){let Mt=st.mx<.5?0:1;(!H[Mt]||st.kn>H[Mt].kn)&&(H[Mt]=st)}else{let st=ae[0];G.length&&(H[0]=G.reduce((Mt,dt)=>st.present?Math.hypot(Mt.mx-st.mx,Mt.my-st.my)<=Math.hypot(dt.mx-st.mx,dt.my-st.my)?Mt:dt:Mt.kn>=dt.kn?Mt:dt))}H.forEach((st,Mt)=>{if(!st)return;let dt=ae[Mt],Zt=et(U?(st.mx-Mt*.5-.06)/.38:(st.mx-.15)/.7),Jt=et((st.my-.12)/.62);dt.mx=st.mx,dt.my=st.my,dt.lm=st.lm,Z(dt,Zt,Jt,st.r,st.kn,h),J.strokeStyle=dt.armed?U?p[Mt]:"#ffd000":"#ff3b3b",J.lineWidth=3;for(let[be,Te]of ce)J.beginPath(),J.moveTo(st.lm[be].x*f,st.lm[be].y*_),J.lineTo(st.lm[Te].x*f,st.lm[Te].y*_),J.stroke();J.fillStyle="#fff",J.beginPath(),J.arc(st.lm[4].x*f,st.lm[4].y*_,6,0,Math.PI*2),J.fill()}),ae.forEach(st=>{st.present&&h-st.lastSeen>400&&(st.present=!1)});let At=st=>st.present?st.armed?"\u{1F449} loaded":"\u{1F44D} thumb up":"no hand";b("camTag").textContent=U?`P1 ${At(ae[0])} \xB7 P2 ${At(ae[1])}`:At(ae[0])},Tt=function(){let l=navigator.userAgent;return Ut&&/CriOS/.test(l)?"Camera is blocked for Chrome. On your iPhone open Settings \u2192 Apps \u2192 Chrome and turn Camera on. Come back, reload this page, tap Start camera and choose Allow.":Ut&&/FxiOS|EdgiOS/.test(l)?"Camera is blocked for this browser. On your iPhone open Settings \u2192 Apps \u2192 this browser and turn Camera on. Then reload, tap Start camera and choose Allow.":Ut?"Camera is blocked. Tap aA in the address bar \u2192 Website Settings \u2192 Camera \u2192 Allow. Also check Settings \u2192 Apps \u2192 Safari \u2192 Camera. Then reload and tap Start camera.":/Android/.test(l)?"Camera is blocked. Tap the icon left of the web address \u2192 Permissions \u2192 Camera \u2192 Allow. If it is not there: phone Settings \u2192 Apps \u2192 Chrome \u2192 Permissions \u2192 Camera \u2192 Allow. Then reload.":"Camera is blocked. Click the camera icon in the address bar, choose Allow, then reload."},Xt=function(l){let h=b("status");h.style.color="var(--bad)",h.textContent=l,b("btnCam").disabled=b("btnMouse").disabled=!1},ht=function(){kt(),yt=!0;let l=ae[0],h=f=>{l.nx=f.clientX/innerWidth,l.ny=f.clientY/innerHeight,l.present=!0,l.lastSeen=performance.now(),l.armed=!0};B.addEventListener("pointermove",h),B.addEventListener("pointerdown",f=>{h(f),Sp(0,l.nx,l.ny)}),Ee()},Ee=function(){lt=!0,kt(),De(),b("btnMusic").classList.remove("hidden"),te(!0),b("btn2p").disabled=yt,yt?_r():Dp()},kt=function(){try{at=at||new(window.AudioContext||window.webkitAudioContext),at.state==="suspended"&&at.resume()}catch{}},N=function(l=.25){let h="n"+l;if(!vt[h]){let f=at.createBuffer(1,Math.floor(at.sampleRate*l),at.sampleRate),_=f.getChannelData(0);for(let P=0;P<_.length;P++)_[P]=Math.random()*2-1;vt[h]=f}return vt[h]},xt=function(l,h,f,_,P,U){let G=at.createOscillator(),H=at.createGain();G.frequency.setValueAtTime(h,l),G.frequency.exponentialRampToValueAtTime(f,l+_),H.gain.setValueAtTime(P,l),H.gain.exponentialRampToValueAtTime(.001,l+_),G.connect(H).connect(U||at.destination),G.start(l),G.stop(l+_+.02)},bt=function(l,h,f,_,P,U,G,H=1){let At=at.createBufferSource(),st=at.createBiquadFilter(),Mt=at.createGain();At.buffer=N(Math.max(.25,P+.05)),st.type=h,st.Q.value=H,st.frequency.setValueAtTime(f,l),st.frequency.exponentialRampToValueAtTime(_,l+P),Mt.gain.setValueAtTime(U,l),Mt.gain.exponentialRampToValueAtTime(.001,l+P),At.connect(st).connect(Mt).connect(G||at.destination),At.start(l),At.stop(l+P+.03)},Wt=function(l,h,f,_,P,U,G=1800){let H=at.createOscillator(),At=at.createBiquadFilter(),st=at.createGain();H.type=P,H.frequency.value=l,At.type="lowpass",At.frequency.setValueAtTime(G,h),At.frequency.exponentialRampToValueAtTime(G*.35,h+f),st.gain.setValueAtTime(1e-4,h),st.gain.exponentialRampToValueAtTime(_,h+.012),st.gain.exponentialRampToValueAtTime(1e-4,h+f),H.connect(At).connect(st).connect(U),H.start(h),H.stop(h+f+.02)},De=function(){!at||ut.timer||(ut.gain=at.createGain(),ut.gain.gain.value=ut.on?ut.base:0,ut.gain.connect(at.destination),ut.next=at.currentTime+.1,ut.step=0,ut.timer=setInterval(()=>{if(at.state==="running")for(ut.next<at.currentTime&&(ut.next=at.currentTime+.05);ut.next<at.currentTime+.12;)Ue(ut.step,ut.next),ut.next+=re,ut.step=(ut.step+1)%He.length},25))},Ue=function(l,h){let f=l%8,_=Math.floor(l/8)%ue.length,P=R.phase==="play";(f===0||f===3||f===6)&&xt(h,125,50,.3,.65,ut.gain),(f===2||f===5||f===7)&&Gt(h,.22,ut.gain),f===4&&bt(h,"highpass",5e3,4e3,.05,.12,ut.gain),Wt(ue[_]*(f%2?2:1),h,re*.9,.22,"sawtooth",ut.gain,500);let U=He[l];U>=0&&(P||l%2===0)&&Wt(Ae[U],h,re*1.6,.09,"square",ut.gain,2200)},nn=function(l){ut.gain&&ut.on&&ut.gain.gain.setTargetAtTime(l?ut.base*.3:ut.base,at.currentTime,.08)},Dn=function(l){ut.on=l;try{localStorage.setItem(y,l?"on":"off")}catch{}b("btnMusic").textContent=l?"\u{1F3B5}":"\u{1F507}",ut.gain&&ut.gain.gain.setTargetAtTime(l?ut.base:0,at.currentTime,.1)},sn=function(l){try{if(!("speechSynthesis"in window))return;speechSynthesis.cancel();let h=new SpeechSynthesisUtterance(l),f=Pe.find(_=>/en[-_]IN/i.test(_.lang))||Pe.find(_=>/^en/i.test(_.lang));f&&(h.voice=f),h.rate=1.08,h.pitch=1.05,h.volume=1,nn(!0),h.onend=h.onerror=()=>nn(!1),setTimeout(()=>nn(!1),2600),speechSynthesis.speak(h)}catch{}},vn=function(l,h="triangle",f=.2,_=.08,P=.14){if(!at)return;let U=at.currentTime;l.forEach((G,H)=>{let At=at.createOscillator(),st=at.createGain(),Mt=U+H*_;At.type=h,At.frequency.value=G,st.gain.setValueAtTime(1e-4,Mt),st.gain.exponentialRampToValueAtTime(P,Mt+.02),st.gain.exponentialRampToValueAtTime(1e-4,Mt+f),At.connect(st).connect(at.destination),At.start(Mt),At.stop(Mt+f+.05)})},Hr=function(l,h,f,_,P="sine",U=0){if(!at)return;let G=at.currentTime,H=at.createOscillator(),At=at.createGain();if(H.type=P,H.frequency.setValueAtTime(l,G),H.frequency.exponentialRampToValueAtTime(h,G+f),U){let st=at.createOscillator(),Mt=at.createGain();st.frequency.value=28,Mt.gain.value=U,st.connect(Mt).connect(H.frequency),st.start(G),st.stop(G+f)}At.gain.setValueAtTime(_,G),At.gain.exponentialRampToValueAtTime(.001,G+f),H.connect(At).connect(at.destination),H.start(G),H.stop(G+f+.02)},fr=function(){if(!at)return;let l=at.currentTime;bt(l,"bandpass",2200,700,.16,.75,null,.7),xt(l,150,42,.2,.7)},pl=function(){if(!at)return;let l=at.currentTime;bt(l,"bandpass",2600,900,.07,.4,null,.8),xt(l,170,60,.08,.35)},ml=function(){if(!at)return;let l=at.currentTime;bt(l,"lowpass",1200,180,.32,.45),Hr(260,720,.11,.18,"triangle")},Oh=function(){if(!at)return;let l=at.currentTime;bt(l,"lowpass",900,120,.4,.8),xt(l,90,40,.3,.6)},X=function(l,h){let f=document.createElement("canvas");return f.width=l,f.height=h,f},q=function(l,h){let f=new Ec(l);return f.colorSpace=bn,f.anisotropy=4,h&&(f.wrapS=f.wrapT=La,f.repeat.set(h[0],h[1])),f},rt=function(l,h,f,_,P,U){U=Math.min(U,_/2,P/2),l.beginPath(),l.moveTo(h+U,f),l.arcTo(h+_,f,h+_,f+P,U),l.arcTo(h+_,f+P,h,f+P,U),l.arcTo(h,f+P,h,f,U),l.arcTo(h,f,h+_,f,U),l.closePath()},Q=function(l,h,f,_,P,U=0){l.beginPath(),l.ellipse(h,f,_,P,U,0,O*2)},z=function(l,h,f=6){l.fillStyle=h,l.fill(),f&&(l.lineWidth=f,l.strokeStyle=V,l.lineJoin="round",l.stroke())},Pt=function(l,h,f,_){l.lineCap=l.lineJoin="round",l.beginPath(),h.forEach((P,U)=>U?l.lineTo(P[0],P[1]):l.moveTo(P[0],P[1])),l.strokeStyle=V,l.lineWidth=_+11,l.stroke(),l.strokeStyle=f,l.lineWidth=_,l.stroke()},qt=function(l,h){l.beginPath(),h.forEach((f,_)=>_?l.lineTo(f[0],f[1]):l.moveTo(f[0],f[1])),l.closePath()},It=function(l,h,f,_){l.lineCap=l.lineJoin="round",l.beginPath(),h.forEach((P,U)=>U?l.lineTo(P[0],P[1]):l.moveTo(P[0],P[1])),l.strokeStyle=f,l.lineWidth=_,l.stroke()},Ft=function(l,h,f,_,P,U,G,H,At=800,st="'Baloo 2', Inter, sans-serif"){let Mt=P;for(l.font=`${At} ${Mt}px ${st}`;H&&l.measureText(h).width>H&&Mt>10;)Mt-=2,l.font=`${At} ${Mt}px ${st}`;return l.textAlign="center",l.textBaseline="middle",G&&(l.lineJoin="round",l.strokeStyle=G,l.lineWidth=Math.max(4,Mt*.16),l.strokeText(h,f,_)),l.fillStyle=U,l.fillText(h,f,_),Mt},Ce=function(l,h,f,_,P,U=2){for(let G=0;G<_;G++)l.fillStyle=Y(P),l.fillRect(Math.random()*h,Math.random()*f,U*Math.random()+1,U*Math.random()+1)},Ii=function(l,h,f,_,P=1){l.save(),l.translate(h,f),l.rotate(_),l.scale(P,P),rt(l,-8,-10,58,20,8),z(l,"#2fbf4f",5),rt(l,48,-7,14,14,4),z(l,"#ff7a1a",5),Q(l,18,-16,11,8),z(l,"#ff3d9a",4),rt(l,-6,6,16,26,5),z(l,"#1c8f38",5),l.restore()},Ne=function(l,h){let f=X(256,384),_=f.getContext("2d");if(Pt(_,[[110,292],[104,360]],l.pants,30),Pt(_,[[146,292],[152,360]],l.pants,30),Q(_,98,368,23,11),z(_,"#141414"),Q(_,158,368,23,11),z(_,"#141414"),h?Pt(_,[[72,172],[88,224],[112,236]],l.jacket,28):Pt(_,[[72,172],[56,230],[62,270]],l.jacket,28),_.beginPath(),_.moveTo(64,160),_.quadraticCurveTo(128,140,192,160),_.lineTo(180,300),_.quadraticCurveTo(128,310,76,300),_.closePath(),z(_,l.jacket),qt(_,[[106,152],[128,252],[150,152]]),z(_,l.shirt,4),l.stripes){_.save(),qt(_,[[106,152],[128,252],[150,152]]),_.clip();for(let P=156;P<252;P+=12)_.fillStyle="#b02a2a",_.fillRect(100,P,56,5);_.restore()}qt(_,[[102,152],[126,238],[92,196]]),z(_,l.lapel,4),qt(_,[[154,152],[130,238],[164,196]]),z(_,l.lapel,4),rt(_,80,282,96,14,4),z(_,"#3a2414",4),rt(_,120,283,16,12,3),z(_,"#d8b040",3);for(let P=0;P<(l.chain||0);P++)_.beginPath(),_.arc(128,146+P*10,30+P*4,.22*O,.78*O),_.strokeStyle="#7a5a10",_.lineWidth=8,_.stroke(),_.strokeStyle="#ffd23f",_.lineWidth=5,_.stroke();l.chain&&(Q(_,128,178+(l.chain-1)*10,8,9),z(_,"#ffd23f",3)),h?(Pt(_,[[184,172],[166,224],[144,236]],l.jacket,28),rt(_,96,178,64,50,12),z(_,"#2fbf4f",6),Q(_,128,196,22,20),z(_,"#ff7a1a",6),Q(_,128,196,11,10),z(_,"#160808",3),Q(_,108,236,16,14),z(_,l.skin,5),Q(_,148,236,16,14),z(_,l.skin,5)):(Pt(_,[[186,172],[204,228],[198,266]],l.jacket,28),Ii(_,192,272,.55,.95),Q(_,196,270,14,13),z(_,l.skin,5)),rt(_,106,116,44,44,12),z(_,l.mask,5),Q(_,74,92,10,15),z(_,l.mask,5),Q(_,182,92,10,15),z(_,l.mask,5),Q(_,128,84,55,62),z(_,l.mask),_.save(),Q(_,128,84,52,59),_.clip(),_.strokeStyle="rgba(255,255,255,.07)",_.lineWidth=4;for(let P=70;P<190;P+=10)_.beginPath(),_.moveTo(P,20),_.lineTo(P,150),_.stroke();if(_.restore(),l.trim&&(_.beginPath(),_.ellipse(128,84,55,62,0,.1*O,.9*O),_.strokeStyle=l.trim,_.lineWidth=6,_.stroke()),rt(_,80,62,96,42,18),z(_,l.skin,5),l.glasses?(rt(_,85,72,38,25,10),z(_,"#0b0b12",4),rt(_,133,72,38,25,10),z(_,"#0b0b12",4),It(_,[[123,80],[133,80]],V,4),It(_,[[93,90],[103,78]],"rgba(255,255,255,.75)",4),It(_,[[141,90],[151,78]],"rgba(255,255,255,.75)",4)):l.patch?(Q(_,106,85,12,10),z(_,"#fff",4),Q(_,108,87,5,5),z(_,"#111",0),Q(_,150,85,15,13),z(_,"#151515",4),It(_,[[136,66],[170,104]],"#151515",4)):(Q(_,106,85,12,10),z(_,"#fff",4),Q(_,150,85,12,10),z(_,"#fff",4),Q(_,108,87,5,5),z(_,"#111",0),Q(_,148,87,5,5),z(_,"#111",0)),It(_,[[86,64],[120,76]],"#1b120c",9),It(_,[[136,76],[170,64]],"#1b120c",9),Q(_,128,124,18,12),z(_,l.skin,5),h?(Q(_,128,126,11,8),z(_,"#5a1414",3)):(Q(_,128,126,11,6),z(_,"#5a1414",3),_.fillStyle="#fff",_.fillRect(120,121,16,4)),l.tache){let P=l.tache===2?1.5:1;_.save(),_.translate(128,118),_.scale(P,P),_.beginPath(),_.moveTo(0,0),_.bezierCurveTo(-14,-8,-30,-2,-34,8),_.bezierCurveTo(-40,-2,-34,-12,-26,-10),_.moveTo(0,0),_.bezierCurveTo(14,-8,30,-2,34,8),_.bezierCurveTo(40,-2,34,-12,26,-10),_.strokeStyle="#140c08",_.lineWidth=8,_.lineCap="round",_.stroke(),_.restore()}return l.hat&&(Q(_,128,36,76,14),z(_,"#1a1a1a",5),rt(_,88,-2,80,40,12),z(_,"#1a1a1a",5),_.fillStyle=l.trim,_.fillRect(90,24,76,9)),f},ta=function(l){let h=X(256,384),f=h.getContext("2d"),_=l.k==="chai"||l.k==="aunty"?l.skin:l.top;if(l.k==="chai"||l.k==="aunty"){if(qt(f,[[86,286],[170,286],[178,366],[78,366]]),z(f,l.low),l.k==="chai"){f.save(),qt(f,[[86,286],[170,286],[178,366],[78,366]]),f.clip(),f.strokeStyle=l.low2,f.lineWidth=5;for(let P=70;P<190;P+=16)f.beginPath(),f.moveTo(P,280),f.lineTo(P,370),f.stroke();for(let P=290;P<370;P+=16)f.beginPath(),f.moveTo(70,P),f.lineTo(190,P),f.stroke();f.restore(),qt(f,[[86,286],[170,286],[178,366],[78,366]]),f.lineWidth=6,f.strokeStyle=V,f.stroke()}else f.fillStyle=l.border,f.fillRect(80,352,96,10);Q(f,104,372,18,7),z(f,"#6a3a1a",4),Q(f,152,372,18,7),z(f,"#6a3a1a",4)}else{Pt(f,[[112,292],[108,360]],l.low,28),Pt(f,[[144,292],[148,360]],l.low,28);let P=l.k==="student"?"#f4f4f4":"#151515";Q(f,102,368,21,10),z(f,P),Q(f,154,368,21,10),z(f,P)}Pt(f,[[88,196],[64,136],[74,76]],_,24),Pt(f,[[168,196],[192,136],[182,76]],_,24);for(let[P,U]of[[74,66],[182,66]]){Q(f,P,U,15,17),z(f,l.skin,5);for(let G=-2;G<=2;G++)It(f,[[P+G*5,U-10],[P+G*6,U-22]],V,4)}if(f.beginPath(),f.moveTo(84,196),f.quadraticCurveTo(128,178,172,196),f.lineTo(168,296),f.quadraticCurveTo(128,304,88,296),f.closePath(),z(f,l.top),l.k==="chai"){Q(f,128,200,22,12),z(f,l.skin,4),qt(f,[[150,190],[176,200],[140,300],[124,296]]),z(f,"#d8312a",4),f.save(),qt(f,[[150,190],[176,200],[140,300],[124,296]]),f.clip(),f.fillStyle="#fff";for(let P=190;P<300;P+=14)f.fillRect(110,P,80,5);f.restore(),rt(f,172,76,30,26,8),z(f,"#c9ced6",4),It(f,[[176,74],[182,66]],V,3),It(f,[[202,84],[214,76]],V,6)}if(l.k==="aunty"&&(qt(f,[[96,192],[150,190],[174,210],[104,296],[88,292]]),z(f,"#ff69a8",4),It(f,[[150,192],[104,292]],l.border,7),rt(f,40,92,34,28,6),z(f,"#8a4a1a",4),It(f,[[48,92],[62,74],[70,92]],V,3)),l.k==="babu"){qt(f,[[120,192],[136,192],[140,262],[128,276],[116,262]]),z(f,l.tie,4),rt(f,150,230,32,40,4),z(f,"#e8c27a",4),rt(f,154,226,32,40,4),z(f,"#f2d58e",4);for(let[P,U,G]of[[40,40,-.4],[210,30,.5],[30,150,.3]])f.save(),f.translate(P,U),f.rotate(G),rt(f,-12,-15,24,30,2),z(f,"#fff",3),f.restore()}return l.k==="student"&&(It(f,[[96,196],[104,296]],"#333",9),It(f,[[160,196],[152,296]],"#333",9),rt(f,112,250,32,22,6),z(f,"#f0b800",4)),rt(f,112,166,32,28,8),z(f,l.skin,5),Q(f,82,140,9,13),z(f,l.skin,5),Q(f,174,140,9,13),z(f,l.skin,5),Q(f,128,138,46,50),z(f,l.skin),l.bun&&(Q(f,128,84,22,18),z(f,l.hair,5)),f.beginPath(),f.ellipse(128,132,47,52,0,O*1.05,O*1.95),f.quadraticCurveTo(150,110,128,104),f.quadraticCurveTo(100,108,82,124),f.closePath(),z(f,l.hair,5),l.cap&&(f.beginPath(),f.ellipse(128,112,48,30,0,O,0),f.closePath(),z(f,l.cap,5),rt(f,150,104,44,12,6),z(f,l.cap,5)),Q(f,110,140,11,13),z(f,"#fff",4),Q(f,146,140,11,13),z(f,"#fff",4),Q(f,110,142,4,5),z(f,"#111",0),Q(f,146,142,4,5),z(f,"#111",0),l.glasses&&(f.lineWidth=4,f.strokeStyle=V,Q(f,110,140,16,15),f.stroke(),Q(f,146,140,16,15),f.stroke(),It(f,[[126,138],[130,138]],V,4)),f.beginPath(),f.arc(110,118,12,O*1.15,O*1.85),f.strokeStyle=V,f.lineWidth=5,f.stroke(),f.beginPath(),f.arc(146,118,12,O*1.15,O*1.85),f.stroke(),Q(f,128,168,10,12),z(f,"#5a1414",4),l.tache&&(Q(f,116,156,14,5,.2),z(f,"#1a1410",0),Q(f,140,156,14,5,-.2),z(f,"#1a1410",0)),f.beginPath(),f.moveTo(182,118),f.quadraticCurveTo(190,132,184,138),f.quadraticCurveTo(176,132,182,118),z(f,"#7fd4ff",3),h},Ye=function(){let l=X(256,384),h=l.getContext("2d");Pt(h,[[106,290],[104,352]],"#8a96a8",22),Pt(h,[[150,290],[152,352]],"#8a96a8",22),rt(h,80,348,46,22,8),z(h,"#4a5468"),rt(h,130,348,46,22,8),z(h,"#4a5468"),Pt(h,[[66,190],[44,250],[56,290]],"#9aa6b8",20),Pt(h,[[190,190],[212,250],[200,290]],"#9aa6b8",20);for(let _ of[56,200])h.beginPath(),h.arc(_,300,16,.1*O,.9*O,!0),h.lineWidth=14,h.strokeStyle=V,h.stroke(),h.lineWidth=8,h.strokeStyle="#c8d0dc",h.stroke();let f=h.createLinearGradient(60,0,196,0);f.addColorStop(0,"#c4ccd8"),f.addColorStop(.5,"#eef2f8"),f.addColorStop(1,"#9aa4b4"),rt(h,62,170,132,124,18),z(h,f),rt(h,90,196,76,46,8),z(h,"#1c2434",4),["#ff3b3b","#ffd000","#3ad66f"].forEach((_,P)=>{Q(h,106+P*22,219,7,7),z(h,_,3)});for(let _=0;_<4;_++)rt(h,92+_*20,256,12,24,3),z(h,"#7a8698",3);rt(h,112,150,32,24,6),z(h,"#7a8698",5),It(h,[[128,54],[128,22]],V,6),Q(h,128,18,12,12),z(h,"#ff3b3b",5),rt(h,66,50,124,104,22),z(h,f),rt(h,80,76,96,40,16),z(h,"#0c1220",5);for(let _ of[106,150])Q(h,_,96,13,10),z(h,"#ff2b2b",0),Q(h,_-3,93,5,4),z(h,"#ffd0d0",0);for(let _=0;_<5;_++)rt(h,96+_*13,128,9,14,2),z(h,"#5a6478",2);return Q(h,60,100,9,18),z(h,"#8a96a8",5),Q(h,196,100,9,18),z(h,"#8a96a8",5),l},fs=function(){let l=X(256,384),h=l.getContext("2d"),f="#7dff6a";Pt(h,[[112,300],[104,362]],"#6a3cc8",20),Pt(h,[[144,300],[152,362]],"#6a3cc8",20),Q(h,98,368,18,9),z(h,f),Q(h,158,368,18,9),z(h,f),Pt(h,[[84,238],[52,210],[40,160]],f,16),Pt(h,[[172,238],[204,270]],f,16);for(let _=-1;_<=1;_++)It(h,[[40,160],[34+_*10,140]],V,6);h.beginPath(),h.moveTo(84,230),h.quadraticCurveTo(128,210,172,230),h.lineTo(166,308),h.quadraticCurveTo(128,318,90,308),h.closePath(),z(h,"#6a3cc8"),Q(h,128,262,16,16),z(h,"#ffd000",4),Ft(h,"\u2605",128,263,22,"#6a3cc8"),rt(h,116,196,24,30,8),z(h,f,5),It(h,[[100,70],[80,24]],V,5),It(h,[[156,70],[176,24]],V,5),Q(h,80,22,10,10),z(h,"#ff3d9a",4),Q(h,176,22,10,10),z(h,"#ff3d9a",4),h.beginPath(),h.moveTo(128,50),h.bezierCurveTo(206,50,214,150,128,206),h.bezierCurveTo(42,150,50,50,128,50),z(h,f);for(let _ of[-1,1])Q(h,128+_*30,124,26,16,_*.5),z(h,"#0a0a14",4),Q(h,128+_*30-6,118,7,5,_*.5),z(h,"#fff",0);return h.beginPath(),h.arc(128,168,12,.15*O,.85*O),h.strokeStyle=V,h.lineWidth=5,h.stroke(),l},ea=function(l){let h=X(384,192),f=h.getContext("2d"),_=l?"#ffcc33":"#aab4c4",P=l?"#b8860b":"#5a6478";return Q(f,192,76,62,52),z(f,"rgba(170,230,255,.55)",6),Q(f,192,92,24,26),z(f,"#7dff6a",4),Q(f,182,88,8,6,.4),z(f,"#0a0a14",0),Q(f,202,88,8,6,-.4),z(f,"#0a0a14",0),It(f,[[160,52],[178,62]],"rgba(255,255,255,.8)",6),Q(f,192,124,176,40),z(f,_),Q(f,192,116,140,18),z(f,P,4),["#ff3b3b","#ffd000","#3ad6ff","#5dff9a","#ff3d9a","#ffd000","#ff3b3b"].forEach((U,G)=>{Q(f,52+G*47,138+Math.sin(G/6*O)*8,10,8),z(f,U,4)}),l&&Ft(f,"\u2605 50 \u2605",192,172,26,"#fff3a0",V),h},pr=function(){let l=X(384,256),h=l.getContext("2d");for(let f of[92,292])It(h,[[f,70],[f,40]],V,8),Q(h,f,34,62,10),z(h,"rgba(220,230,240,.85)",5),Q(h,f,34,8,8),z(h,"#ff3b3b",4);rt(h,70,60,244,22,8),z(h,"#3a3f49",6),rt(h,40,84,304,150,18),z(h,"#ffc83d",8),h.strokeStyle="#b8860b",h.lineWidth=6,h.strokeRect(58,102,268,114),h.save(),h.translate(192,150),h.scale(1.15,1.15),rt(h,-88,-14,120,30,8),z(h,"#1c1f26",5),rt(h,30,-9,70,14,5),z(h,"#2a2f38",5);for(let f=0;f<4;f++)rt(h,36+f*15,-13,6,22,2),z(h,"#4a5160",3);return rt(h,-104,-8,22,34,6),z(h,"#6a3a1a",5),rt(h,-50,12,18,30,5),z(h,"#1c1f26",5),rt(h,-22,14,26,34,4),z(h,"#ff8a00",5),h.restore(),Ft(h,"MACHINE GUN",192,236,30,"#fff3a0",V,300),l},mr=function(l){let f=X(l.width+20,l.height+20),_=f.getContext("2d"),P=X(f.width,f.height),U=P.getContext("2d");U.drawImage(l,10,10),U.globalCompositeOperation="source-in",U.fillStyle="#b98d58",U.fillRect(0,0,f.width,f.height);for(let G=0;G<16;G++)_.drawImage(P,Math.cos(G/16*O*2)*8,Math.sin(G/16*O*2)*8);_.globalCompositeOperation="source-atop",_.strokeStyle="rgba(90,60,30,.35)",_.lineWidth=2;for(let G=0;G<f.height;G+=7)_.beginPath(),_.moveTo(0,G),_.lineTo(f.width,G),_.stroke();return _.globalCompositeOperation="source-over",_.drawImage(l,10,10),f},xn=function(l){let f=Math.round(48*l.height/l.width),_=X(48,f),P=_.getContext("2d");P.drawImage(l,0,0,48,f);let U=P.getImageData(0,0,48,f).data,G=new Uint8Array(48*f);for(let H=0;H<G.length;H++)G[H]=U[H*4+3]>60?1:0;return{m:G,mw:48,mh:f}},na=function(l,h="#e0202a"){let f=X(512,256),_=f.getContext("2d"),P=16;_.beginPath();for(let U=0;U<P*2;U++){let G=U/(P*2)*O*2,H=U%2?.62:1;_.lineTo(256+Math.cos(G)*240*H,128+Math.sin(G)*120*H)}return _.closePath(),z(_,"#ffd000",8),Ft(_,l,256,134,104,h,V,400),f},ia=function(){let l=Nn.map(f=>({idle:Ne(f,!1),aim:Ne(f,!0)})),h=le.map(f=>ta(f));Se={goon:l.map(f=>({idle:fn(f.idle),aim:fn(f.aim)})),goonCard:l.map(f=>({idle:fn(mr(f.idle)),aim:fn(mr(f.aim))})),host:h.map(fn),hostCard:h.map(f=>fn(mr(f))),boss:{idle:fn(Ne(un,!1)),aim:fn(Ne(un,!0))},robot:fn(Ye()),alien:fn(fs()),ufo:fn(ea(!1)),gold:fn(ea(!0)),crate:fn(pr()),words:Object.fromEntries(L.concat(["OOPS!","BOSS DOWN!"]).map(f=>[f,q(na(f,f==="OOPS!"?"#ff3d9a":"#e0202a"))]))}},i2=function(l,h,f,_,P){let U=l.attributes.uv,G=[[_,f],[_,f],[h,_],[h,_],[h,f],[h,f]];for(let H=0;H<6;H++)for(let At=0;At<4;At++){let st=H*4+At;U.setXY(st,U.getX(st)*G[H][0]/P,U.getY(st)*G[H][1]/P)}return l},Fe=function(l,h,f,_,P,U,G,H,At,st){let Mt=new Lr(h,f,_);st&&i2(Mt,h,f,_,st);let dt=new tn(Mt,P);return dt.position.set(U,G,H),l.add(dt),At&&At.push(dt),dt},ds=function(l,h,f,_,P,U,G,H,At,st=24){let Mt=new tn(new Ac(h,f,_,st),P);return Mt.position.set(U,G,H),l.add(Mt),At&&At.push(Mt),Mt},_i=function(l,h,f,_,P,U,G){let H=new tn(new Eo(h,f),_);return H.position.set(P,U,G),l.add(H),H},Qe=function(l,h,f,_){let P=X(l,h);return f(P.getContext("2d"),l,h),q(P,_)},s2=function(){return Qe(128,128,l=>{let h=l.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.35,"rgba(255,255,255,.35)"),h.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=h,l.fillRect(0,0,128,128)})},Wr=function(l,h,f=1){let _=new Co(new Ir({map:_l,color:l,transparent:!0,opacity:f,blending:$s,depthWrite:!1}));return _.scale.set(h,h,1),_},r2=function(l,h,f,_,P,U,G,H,At,st){let Mt=[_,P];H.forEach(dt=>Mt.push(dt.x-dt.w/2,dt.x+dt.w/2)),Mt.sort((dt,Zt)=>dt-Zt);for(let dt=0;dt<Mt.length-1;dt++){let Zt=Mt[dt],Jt=Mt[dt+1],be=Jt-Zt,Te=(Zt+Jt)/2;if(be<.01)continue;let rn=H.find(Ji=>Math.abs(Ji.x-Te)<Ji.w/2);if(!rn){Fe(l,be,U,G,h,Te,U/2,f,At,st);continue}rn.y0>0&&Fe(l,be,rn.y0,G,h,Te,rn.y0/2,f,At,st),Fe(l,be,U-rn.y1,G,h,Te,(U+rn.y1)/2,f,At,st)}},a2=function(){let l=new ji,h=[],f=[],_=Qe(256,256,(mt,$t,ie)=>{mt.fillStyle="#4b4239",mt.fillRect(0,0,$t,ie),Ce(mt,$t,ie,2600,["#3e362e","#58503f","#2f2924","#6a5e4c"]),mt.strokeStyle="rgba(0,0,0,.35)",mt.lineWidth=2,mt.strokeRect(0,0,$t,ie),mt.fillStyle="rgba(20,15,10,.35)",Q(mt,170,90,40,22),mt.fill()},[13,16]),P=_i(l,70,80,Yt({map:_,roughness:.95}),0,0,4);P.rotation.x=-O/2;let U=Qe(256,256,(mt,$t,ie)=>{mt.fillStyle="#6e4a3a",mt.fillRect(0,0,$t,ie);for(let fe=0;fe<16;fe++)for(let ot=-1;ot<5;ot++)mt.fillStyle=Y(["#7a5140","#6a4334","#83594a","#5e3c2f"]),mt.fillRect(ot*64+fe%2*32+2,fe*16+2,60,12);for(let fe=0;fe<6;fe++)mt.fillStyle=`rgba(${Y(["200,180,150","40,25,20"])},.10)`,mt.fillRect(w(0,$t-60),w(0,ie-30),w(30,90),w(14,40));Ce(mt,$t,ie,500,["rgba(0,0,0,.2)"])},[1,1]),G=Yt({map:U,roughness:.95});r2(l,G,-10,-26,26,8,.5,[{x:-4.4,w:2,y0:2.1,y1:3.75},{x:4.4,w:2,y0:2.1,y1:3.75},{x:0,w:2.6,y0:0,y1:3.2}],h,4);let H=Yt({color:5913120});for(let mt of[-4.4,4.4])Fe(l,2.2,.12,.6,H,mt,2.06,-9.85),Fe(l,2.2,.12,.6,H,mt,3.78,-9.85);let At=Qe(512,256,(mt,$t,ie)=>{let fe=mt.createLinearGradient(0,0,0,ie);fe.addColorStop(0,"#0a1030"),fe.addColorStop(1,"#1d2a5a"),mt.fillStyle=fe,mt.fillRect(0,0,$t,ie),Ce(mt,$t,ie*.6,120,["#fff","#cde"],1.5);let ot=mt.createRadialGradient(120,70,0,120,70,60);ot.addColorStop(0,"rgba(255,250,220,1)"),ot.addColorStop(.35,"rgba(255,250,220,.9)"),ot.addColorStop(.4,"rgba(200,210,255,.25)"),ot.addColorStop(1,"rgba(0,0,0,0)"),mt.fillStyle=ot,mt.fillRect(0,0,$t,ie),mt.fillStyle="#070a18";for(let jt=0;jt<14;jt++){let me=w(20,60),xe=w(30,110);mt.fillRect(jt*38-10,ie-xe,me,xe)}});_i(l,40,14,gi({map:At,fog:!1}),0,4,-13);let st=Qe(128,128,(mt,$t,ie)=>{mt.fillStyle="#5d6b78",mt.fillRect(0,0,$t,ie);for(let fe=0;fe<ie;fe+=8)mt.fillStyle="#43505c",mt.fillRect(0,fe+5,$t,3),mt.fillStyle="#7c8a96",mt.fillRect(0,fe,$t,2);Ce(mt,$t,ie,140,["rgba(140,70,30,.5)"],4)},[2,1]);Fe(l,2.7,.75,.1,Yt({map:st,metalness:.4}),0,2.82,-10.05,h),ds(l,.3,.3,2.9,Yt({color:4871520,metalness:.5}),0,3.45,-9.8).rotation.z=O/2;let Mt=Qe(256,256,(mt,$t,ie)=>{mt.fillStyle="#a8783f",mt.fillRect(0,0,$t,ie);for(let fe=0;fe<ie;fe+=32)mt.fillStyle="#8a5f2e",mt.fillRect(0,fe,$t,3);mt.strokeStyle="#6a4420",mt.lineWidth=22,mt.strokeRect(11,11,$t-22,ie-22),mt.beginPath(),mt.moveTo(20,20),mt.lineTo($t-20,ie-20),mt.stroke(),Ft(mt,"MAAL No. 420",128,150,34,"rgba(30,20,10,.8)",null,200,800,"Inter, sans-serif"),Ft(mt,"HANDLE WITH CARE",128,186,16,"rgba(140,20,20,.85)",null,200,700,"Inter, sans-serif")}),dt=Yt({map:Mt});Fe(l,2.2,1.6,1.6,dt,-5.4,.8,-6.6,h),Fe(l,1,1,1,dt,-6.4,2.1,-6.6,h).rotation.y=.3,f.push(qi(-4.95,-7.7,1.6)),Fe(l,2,1.5,1.5,dt,5.3,.75,-6.2,h),f.push(qi(5.3,-7.25,1.5));let Zt=[Yt({color:2381736,roughness:.6,metalness:.3}),Yt({color:12068382,roughness:.6,metalness:.3})];for(let[mt,$t,ie]of[[1.95,-3.95,0],[2.9,-4.05,1]]){ds(l,.48,.48,1.15,Zt[ie],mt,.575,$t,h);for(let fe of[.2,.95])ds(l,.5,.5,.06,Yt({color:2236962}),mt,fe,$t)}f.push(qi(2.42,-4.75,1.15));let Jt=Qe(128,128,(mt,$t,ie)=>{mt.fillStyle="#cbb27a",mt.fillRect(0,0,$t,ie);for(let fe=0;fe<$t;fe+=4)mt.fillStyle="rgba(120,90,40,.3)",mt.fillRect(fe,0,2,ie),mt.fillRect(0,fe,$t,2);Ft(mt,"CHAWAL",64,64,22,"rgba(40,110,40,.85)",null,110,800,"Inter, sans-serif")}),be=Yt({map:Jt,roughness:1});for(let[mt,$t,ie]of[[-3.2,.25,-3.3],[-2.4,.25,-3.35],[-1.6,.25,-3.3],[-2.8,.73,-3.35],[-2,.73,-3.3]]){let fe=new tn(new Cs(.5,16,12),be);fe.scale.set(.84,.52,.62),fe.position.set(mt,$t,ie),l.add(fe),h.push(fe)}f.push(qi(-2.4,-4.05,.98));let Te=Yt({color:9077880});for(let mt of[-1,1])Fe(l,2,8,1.5,Te,mt*8,4,-6,h);f.push(sa(-6.95,[[-8,-6.6]]),sa(-6.95,[[8,6.6]])),f.push(qi(-4.4,-10.5,2.1),qi(4.4,-10.5,2.1),sa(-10.65,[[2.25,.35],[-2.25,-.35]]));for(let mt=-3;mt<=3;mt++)Fe(l,.35,.45,26,Yt({color:2761244}),mt*4.2,6.6,-4);Fe(l,70,.25,80,Yt({color:1840658}),0,7,4);let rn=[];for(let[mt,$t,ie]of[[-4.2,5.1,-5.2],[0,5.3,-7.5],[4.2,5.1,-5.2]]){_i(l,.02,1.6,gi({color:1118481}),mt,$t+.9,ie),ds(l,.05,.42,.3,Yt({color:3033658,side:jn}),mt,$t+.12,ie);let fe=new tn(new Cs(.1,10,8),gi({color:16773296}));fe.position.set(mt,$t,ie),l.add(fe);let ot=Wr(16767120,1.4,.85);ot.position.set(mt,$t,ie),l.add(ot);let jt=new Io(16762746,9,11,1.6);jt.position.set(mt,$t-.2,ie),l.add(jt),rn.push({pl:jt,base:9,bulb:ot})}l.add(new Lo(9075306,1709072,.75));let Ji=new Nr(16769216,.5);Ji.position.set(-3,8,6),l.add(Ji);let ya=Qe(512,128,(mt,$t,ie)=>{mt.fillStyle="rgba(0,0,0,0)",mt.fillRect(0,0,$t,ie),Ft(mt,"GODOWN No. 7",256,66,84,"rgba(240,220,170,.85)",null,480,800,"Inter, sans-serif")});_i(l,5,1.25,Yt({map:ya,transparent:!0,roughness:1}),0,5,-9.74);let Cl=Qe(256,128,(mt,$t,ie)=>{mt.fillStyle="#ffd000",mt.fillRect(0,0,$t,ie),mt.fillStyle="#111",mt.fillRect(0,0,$t,18),mt.fillRect(0,ie-18,$t,18),Ft(mt,"KHATRA!",128,64,56,"#c81e1e",null,230)});_i(l,1.4,.7,Yt({map:Cl}),-8,2.6,-5.24);let va=new Fa(new Pn().setAttribute("position",new Un(new Float32Array(Array.from({length:600},(mt,$t)=>$t%3===0?w(-9,9):$t%3===1?w(.3,6):w(-9,0))),3)),new Ro({map:_l,color:16769712,size:.06,transparent:!0,opacity:.45,depthWrite:!1,blending:$s}));return l.add(va),{g:l,col:h,spots:f,look:{y:1.95,z:-6.5},halfW:8.2,fog:[1182986,14,34],bg:920072,walkZ:-5.4,flyZ:-8.4,flyY:[3.6,5.2],bossZ:-5.3,signZ:-5.2,exposure:1.05,tick(mt){rn.forEach(($t,ie)=>{let fe=Math.sin(R.clock*(3+ie))>.97?.35:1;$t.pl.intensity=$t.base*fe,$t.bulb.material.opacity=.85*fe}),va.rotation.y+=mt*.02,va.position.y=Math.sin(R.clock*.3)*.15}}},l2=function(){let l=new ji,h=[],f=[],_=Qe(1024,512,(ot,jt,me)=>{let xe=ot.createLinearGradient(0,0,0,me);xe.addColorStop(0,"#04061a"),xe.addColorStop(.65,"#141c48"),xe.addColorStop(1,"#3a2a5a"),ot.fillStyle=xe,ot.fillRect(0,0,jt,me),Ce(ot,jt,me*.7,500,["#fff","#cfe0ff","#ffe9c0"],1.6);let On=ot.createRadialGradient(760,110,0,760,110,110);On.addColorStop(0,"rgba(255,250,225,1)"),On.addColorStop(.3,"rgba(255,248,220,1)"),On.addColorStop(.34,"rgba(190,210,255,.35)"),On.addColorStop(1,"rgba(0,0,0,0)"),ot.fillStyle=On,ot.fillRect(0,0,jt,me),ot.fillStyle="rgba(220,215,190,.5)",Q(ot,745,100,9,7),ot.fill(),Q(ot,772,124,6,5),ot.fill()});_i(l,220,90,gi({map:_,fog:!1}),0,22,-70);let P=Qe(128,256,(ot,jt,me)=>{ot.fillStyle="#141826",ot.fillRect(0,0,jt,me);for(let xe=0;xe<16;xe++)for(let On=0;On<4;On++){let xa=Math.random()<.38;ot.fillStyle=xa?Y(["#ffd98a","#ffe9b0","#9fd0ff","#ffb870"]):"#0b0e18",ot.fillRect(On*32+8,xe*16+4,16,9)}},[1,1]),U=[0,1,2].map(()=>{let ot=P.clone();return ot.needsUpdate=!0,ot.repeat.set(w(1.5,3),w(1,2.5)),Yt({map:ot,emissiveMap:ot,emissive:16777215,emissiveIntensity:.9,roughness:.9})}),G=[];for(let ot=0;ot<26;ot++){let jt=w(4,9),me=w(10,34),xe=-48+ot*3.9+w(-1,1),On=-24-w(0,26);if(Fe(l,jt,me,w(4,8),Y(U),xe,me/2-14,On),Math.random()<.45){let xa=Wr(16724016,.9);xa.position.set(xe,me-13.6,On),l.add(xa),G.push(xa)}}let H=Qe(256,96,(ot,jt,me)=>{ot.fillStyle="#0b0d18",ot.fillRect(0,0,jt,me),ot.shadowColor="#ff3d9a",ot.shadowBlur=18,Ft(ot,"CHAI",128,50,64,"#ffb3d6",null,220)}),At=_i(l,4.5,1.7,gi({map:H,fog:!1}),-16,6,-26),st=Qe(256,256,(ot,jt,me)=>{ot.fillStyle="#575c66",ot.fillRect(0,0,jt,me),Ce(ot,jt,me,2400,["#4a4f58","#646a74","#3e424a"]),ot.strokeStyle="rgba(0,0,0,.3)",ot.lineWidth=3,ot.strokeRect(0,0,jt,me)},[12,9]),Mt=_i(l,70,44,Yt({map:st,roughness:.95}),0,0,8);Mt.rotation.x=-O/2;let dt=Qe(128,64,(ot,jt,me)=>{ot.fillStyle="#9a5a44",ot.fillRect(0,0,jt,me);for(let xe=0;xe<4;xe++)for(let On=-1;On<3;On++)ot.fillStyle=Y(["#a8634a","#8c503c","#b06e52"]),ot.fillRect(On*64+xe%2*32+2,xe*16+2,60,12)},[1,1]),Zt=Yt({map:dt});Fe(l,70,1,.35,Yt({color:6975096}),0,.5,-13.8,h);let Jt=[];for(let ot=0;ot<30;ot++){let jt=-14+ot,me=Wr([16764928,16727450,3856127,6160282][ot%4],.5);me.position.set(jt,1.15+Math.sin(ot*.7)*.06,-13.8),l.add(me),Jt.push(me)}let be=Qe(256,256,(ot,jt,me)=>{ot.fillStyle="#c9c0a8",ot.fillRect(0,0,jt,me),Ce(ot,jt,me,1200,["#b8ae96","#d8cfb8","rgba(80,80,60,.3)"]),rt(ot,88,70,80,186,4),z(ot,"#2b5a8a",6),ot.fillStyle="#24496f",ot.fillRect(100,84,56,70),ot.fillRect(100,168,56,70),Q(ot,150,168,5,5),z(ot,"#d8b040",2),Ft(ot,"NO ENTRY",128,40,26,"#8a1e1e",null,200,800,"Inter, sans-serif")});Fe(l,3.6,3,2.6,[Yt({color:12103318}),Yt({color:12103318}),Yt({color:11050630}),Yt({color:11050630}),Yt({map:be}),Yt({color:12103318})],0,1.5,-10.5,h),Fe(l,3.7,.35,.2,Yt({color:11050630}),0,3.17,-9.25,h);let Te=new tn(new Cs(.09,10,8),gi({color:16773296}));Te.position.set(0,2.85,-9.12),l.add(Te);let rn=Wr(16767120,1.6,.9);rn.position.copy(Te.position),l.add(rn);let Ji=new Io(16762746,6,8,1.6);Ji.position.set(0,2.7,-8.6),l.add(Ji);let ya=new tn(new Cs(.5,16,8,0,O*2,0,O/2.6),Yt({color:14474460,side:jn,metalness:.3}));ya.position.set(1.1,3.9,-11),ya.rotation.set(-1,.4,0),l.add(ya),ds(l,.03,.03,.8,Yt({color:8947848}),1.1,3.4,-11),ds(l,.03,.03,2.2,Yt({color:7829367}),-1.2,4.1,-11.3);for(let ot=0;ot<4;ot++)Fe(l,1.2-ot*.2,.04,.04,Yt({color:7829367}),-1.2,4.6+ot*.3,-11.3);f.push(sa(-12.1,[[-.9,-2.5]]),sa(-12.1,[[.9,2.5]]),qi(.6,-10.6,3.35));let Cl=Qe(256,128,(ot,jt,me)=>{ot.fillStyle="#34373e",ot.fillRect(0,0,jt,me);for(let xe=10;xe<me;xe+=22)ot.fillStyle="#454952",ot.fillRect(0,xe,jt,6);Ft(ot,"1000 L",128,64,30,"#e8e8e8",null,140,800,"Inter, sans-serif")}),va=Yt({map:Cl,roughness:.45,emissiveMap:Cl,emissive:16777215,emissiveIntensity:.12});for(let[ot,jt]of[[-6,-8.5],[6.2,-8]])Fe(l,2,1,2,Zt,ot,.5,jt,h,1),ds(l,.95,.95,1.7,va,ot,1.85,jt,h,28),ds(l,.45,.55,.18,Yt({color:1118481}),ot,2.78,jt),f.push(qi(ot,jt-1.25,2.7));Fe(l,3.6,1.1,.3,Zt,-3,.55,-5,h,1),f.push(qi(-3,-5.45,1.1));let mt=Qe(256,160,(ot,jt,me)=>{ot.fillStyle="#d8dade",ot.fillRect(0,0,jt,me),Q(ot,92,80,62,62),z(ot,"#9aa0a8",4);for(let xe=10;xe<62;xe+=10)ot.beginPath(),ot.arc(92,80,xe,0,O*2),ot.strokeStyle="#555",ot.lineWidth=2,ot.stroke();for(let xe=24;xe<140;xe+=12)ot.fillStyle="#b4b8be",ot.fillRect(176,xe,60,6)});Fe(l,1.95,1.1,.8,[Yt({color:13159118}),Yt({color:13159118}),Yt({color:14211806}),Yt({color:13159118}),Yt({map:mt}),Yt({color:13159118})],3.6,.55,-4.6,h),f.push(qi(3.6,-5.2,1.1));for(let ot of[-4.5,4.5])ds(l,.04,.04,2.6,Yt({color:5592405}),ot,1.3,-12.9);let $t=new Pn().setFromPoints([new F(-4.5,2.55,-12.9),new F(0,2.4,-12.9),new F(4.5,2.55,-12.9)]);l.add(new wc($t,new Oa({color:10066329}))),[[-3.4,14170682,.9],[-2.2,16763938,.7],[-.9,3836632,1],[1.2,16738728,.8],[2.6,6142813,.9],[3.6,16777215,.6]].forEach(([ot,jt,me])=>{let xe=_i(l,.8,me,Yt({color:jt,side:jn,roughness:1}),ot,2.45-me/2,-12.9);xe.userData.sway=w(0,6),xe.userData.cloth=1}),l.add(new Lo(8030920,2761776,1.35));let ie=new Nr(12374271,1.1);ie.position.set(6,10,4),l.add(ie);let fe=new Nr(16767152,.7);return fe.position.set(-2,3,12),l.add(fe),{g:l,col:h,spots:f,look:{y:2.05,z:-7.5},halfW:7.8,fog:[725040,22,70],bg:461598,walkZ:-6.6,flyZ:-11.5,flyY:[4,5.8],bossZ:-6.5,signZ:-6.4,exposure:1.1,tick(ot){G.forEach((jt,me)=>jt.material.opacity=Math.sin(R.clock*2+me)>.3?1:.15),Jt.forEach((jt,me)=>jt.material.opacity=.55+.45*Math.sin(R.clock*3+me*1.3)),At.material.color.setScalar(Math.sin(R.clock*7)>-.92?1:.35),l.children.forEach(jt=>{jt.userData.cloth&&(jt.rotation.y=.25*Math.sin(R.clock*1.6+jt.userData.sway))})}}},c2=function(){let l=new ji,h=[],f=[],_=Qe(512,512,(dt,Zt,Jt)=>{dt.fillStyle="#8d9196",dt.fillRect(0,0,Zt,Jt),Ce(dt,Zt,Jt,3e3,["#7f8388","#9aa0a6","#868a90"]),dt.fillStyle="#ffd000";for(let be of[0,170,340])dt.fillRect(be,0,6,Jt)},[5,5]),P=_i(l,66,60,Yt({map:_,roughness:.7,metalness:.05}),0,0,12);P.rotation.x=-O/2;let U=Qe(128,128,(dt,Zt,Jt)=>{dt.fillStyle="#2b2f37",dt.fillRect(0,0,Zt,Jt);for(let be=0;be<8;be++)for(let Te=0;Te<8;Te++){let rn=dt.createRadialGradient(Te*16+8,be*16+8,1,Te*16+8,be*16+8,10);rn.addColorStop(0,"#3a3f49"),rn.addColorStop(1,"#22262d"),dt.fillStyle=rn,dt.fillRect(Te*16,be*16,16,16)}},[1,1]),G=Yt({map:U,roughness:1});Fe(l,50,14,.4,G,0,7,-13.2,h,2.5),Fe(l,30,.35,.2,Yt({color:16742912,emissive:16734720,emissiveIntensity:.4}),0,1.4,-12.95);let H=Qe(1024,160,(dt,Zt,Jt)=>{dt.fillStyle="#10224a",dt.fillRect(0,0,Zt,Jt);for(let be=0;be<Zt;be+=40)dt.fillStyle=be%80?"#ffd000":"#111",dt.fillRect(be,0,40,14),dt.fillRect(be,Jt-14,40,14);Ft(dt,"POLICE TRAINING RANGE",512,82,84,"#ffffff",null,960,800,"Inter, sans-serif")});_i(l,11,1.7,Yt({map:H,emissiveMap:H,emissive:16777215,emissiveIntensity:.35}),0,5.35,-12.95);for(let dt of[-1,1])Fe(l,.4,7,9,G,dt*9.4,3.5,-8.8,h,2.5);Fe(l,22,.16,.16,Yt({color:10133672,metalness:.6,roughness:.4}),0,4.2,-11);for(let dt=-2;dt>=-12;dt-=3.3)for(let Zt of[-5,0,5]){Fe(l,2.6,.08,.35,gi({color:16054527}),Zt,6.4,dt);let Jt=Wr(15266047,2.2,.35);Jt.position.set(Zt,6.3,dt),l.add(Jt)}Fe(l,66,.2,60,Yt({color:1842982}),0,6.6,15);let At=Qe(128,64,(dt,Zt,Jt)=>{dt.fillStyle="#8a7a52",dt.fillRect(0,0,Zt,Jt),Ce(dt,Zt,Jt,600,["#7a6a44","#9a8a62"])});for(let dt=-9;dt<=9;dt++){let Zt=new tn(new Cs(.5,12,8),Yt({map:At,roughness:1}));Zt.scale.set(1,.36,.55),Zt.position.set(dt*1.02,.18,-1.2),l.add(Zt)}for(let[dt,Zt]of[["10 m",-4.4],["15 m",-7.6],["25 m",-10.2]]){let Jt=Qe(256,96,Te=>Ft(Te,dt,128,50,70,"#ffffff",null,230)),be=_i(l,1.6,.6,gi({map:Jt,transparent:!0,opacity:.8}),-7.6,.02,Zt);be.rotation.x=-O/2}let st=Yt({color:3817289,metalness:.5,roughness:.5});for(let[dt,Zt]of[[-5.3,-6],[-2.7,-8.6],[0,-6.4],[2.7,-8.6],[5.3,-6]])Fe(l,1,.16,.36,st,dt,.08,Zt+.1),f.push(o2(dt,Zt));f.push({kind:"rail",z:-11,x0:-11,x1:11,y:.7}),l.add(new Lo(15265535,4211788,1.25));let Mt=new Nr(16777215,1);return Mt.position.set(-4,9,6),l.add(Mt),{g:l,col:h,spots:f,look:{y:1.95,z:-7.6},halfW:8.3,fog:[1842982,24,60],bg:1842982,walkZ:-7.3,flyZ:-10.4,flyY:[3.4,5.4],bossZ:-7.2,signZ:-7,exposure:1,card:!0,tick(){}}},u2=function(){K=new Sc,it=new Bn(50,innerWidth/innerHeight,.05,220),K.add(it),_l=s2(),ia(),Xr.godown=a2(),Xr.roof=l2(),Xr.range=c2(),Object.values(Xr).forEach(l=>{l.g.visible=!1,K.add(l.g),l.col.forEach(h=>h.userData.env=!0)});for(let l=0;l<14;l++)ri.push(dp());C2(),P2(),zh("godown")},zh=function(l){R.scene=l,Object.entries(Xr).forEach(([h,f])=>f.g.visible=h===l),Re=Xr[l],K.background=new Qt(Re.bg),K.fog=new Mc(Re.fog[0],Re.fog[1],Re.fog[2]),nt&&(nt.toneMappingExposure=Re.exposure),fp()},fp=function(){let l=innerWidth/innerHeight,h=l<1?64:50,f=9,_=Math.max(f,Re.halfW*(l<1?.74:1)/(Math.tan(h*O/360)*l));it.fov=h,it.aspect=l,it.updateProjectionMatrix(),ra.set(0,1.75+(_-f)*.1,Re.look.z+_),oa.set(0,Re.look.y,Re.look.z),K.fog.near=Re.fog[1]+_-f,K.fog.far=Re.fog[2]+_-f,it.position.copy(ra),it.lookAt(oa)},dp=function(){let l=new ka({alphaTest:.5,side:jn,roughness:.9,emissive:16777215,emissiveIntensity:.55}),h=new tn(h2,l);h.visible=!1,K.add(h);let f={mesh:h,mat:l,alive:!1};return h.userData.a=f,f},Di=function(l,h,f){l.art=h,l.mat.map!==h.tex&&(l.mat.map=l.mat.emissiveMap=h.tex,l.mat.needsUpdate=!0),l.H=f,l.W=f*h.aspect,l.mesh.scale.set(l.W,l.H,1)},la=function(l){let h=ri.find(f=>!f.alive)||null;return h?(Object.assign(h,{alive:!0,kind:l,state:"in",k:0,t:0,upT:0,hitT:0,aiming:!1,shoots:!1,spot:null,opt:null,move:"spot",hp:0,owner:-1,val:-1,hurt:!1}),h.mat.emissive.setRGB(1,1,1),h.mat.emissiveIntensity=cp,h.mesh.rotation.set(0,0,0),h.mesh.visible=!0,h):null},ps=function(l){l.alive=!1,l.mesh.visible=!1,l.spot&&(l.spot.busy=null),l.spot=null,l.bubble&&(l.bubble.remove(),l.bubble=null),l.warn&&(l.warn.remove(),l.warn=null)},yl=function(){ri.forEach(l=>l.alive&&ps(l)),Re?.spots.forEach(l=>l.busy=null),bl.forEach(l=>{l.m.visible=!1,l.on=!1}),wt.state="off",b("bossBar").classList.add("hidden"),I2()},Vh=function(l){let h=Re.spots.filter(U=>!U.busy);if(!h.length)return null;let f=Y(h),_=la(l);if(!_)return null;_.spot=f,f.busy=_,_.opt=f.opts?Y(f.opts):null,_.move="spot";let P=r[R.lvl||0];return l==="goon"&&(_.v=Math.floor(Math.random()*Nn.length),Di(_,(ca()?Se.goonCard:Se.goon)[_.v].idle,ca()?up:hp),_.life=P.life*w(.85,1.15),_.shoots=f.kind!=="rail"&&Math.random()<P.shoot,_.aimAt=_.life*w(.45,.6)),l==="host"&&(_.v=Math.floor(Math.random()*le.length),Di(_,(ca()?Se.hostCard:Se.host)[_.v],ca()?up:hp),_.life=P.life*1.15,_.bubble=document.createElement("div"),_.bubble.className="bubble",_.bubble.textContent=le[_.v].say,_.bubble.style.display="none",document.body.appendChild(_.bubble)),l==="alien"&&(Di(_,Se.alien,2.2),_.life=w(1.6,2.2)),f.kind==="rail"&&(_.life=w(3,3.8),_.k=1,_.state="up",Math.random()<.5?_.opt=[f.x1,f.x0]:_.opt=[f.x0,f.x1]),vl(_),_},vl=function(l){let h=l.spot,f=k(et(l.k)),_=l.H;l.mesh.rotation.set(0,0,0),h.kind==="rise"?l.mesh.position.set(h.x,gt(h.cover-_-.08,h.cover-.47*_,f),h.z):h.kind==="side"?l.mesh.position.set(gt(l.opt[0],l.opt[1],f),0,h.z):h.kind==="flip"?(l.mesh.position.set(h.x,-.1*(1-f),h.z),l.mesh.rotation.x=-(1-f)*O/2):h.kind==="rail"&&l.mesh.position.set(gt(l.opt[0],l.opt[1],et(l.t/l.life)),h.y+.05*Math.sin(l.t*9),h.z)},pp=function(l){let h=la(l?"gold":"ufo");if(!h)return;Di(h,l?Se.gold:Se.ufo,1.35),h.move="fly",h.k=1,h.state="up";let f=Math.random()<.5?1:-1,_=Re.halfW+3.5;h.opt=[-f*_,f*_],h.life=l?2.6:w(3.2,4.4),h.y0=w(Re.flyY[0],Re.flyY[1]),h.ph=w(0,6)},f2=function(){let l=la("crate");if(!l)return;Di(l,Se.crate,2),l.move="fly",l.k=1,l.state="up",l.mat.emissiveIntensity=.95;let h=Math.random()<.5?1:-1,f=Re.halfW+3.5;l.opt=[-h*f,h*f],l.life=4.6,l.y0=w(Re.flyY[0],Re.flyY[1]-.3),l.ph=w(0,6),ma("\u{1F52B} Machine gun crate!"),vn([880,1175,1568],"triangle",.12,.06,.1)},d2=function(){let l=la("robot");if(!l)return;Di(l,Se.robot,2.3),l.move="walk",l.k=1,l.state="up";let h=Math.random()<.5?1:-1,f=Re.halfW+2.5;l.opt=[-h*f,h*f],l.life=w(4.2,5.6)},p2=function(l){for(let h of ri)if(!(!h.alive||h.kind==="boss"||h.kind==="sign")){if(h.t+=l,h.state==="hit"){h.hitT+=l;let f=h.hitT/.28;h.mesh.scale.set(h.W*(1+f*.6),h.H*Math.max(.05,1-f),1),h.mesh.rotation.z=f*.9*(h.v%2?1:-1),f>=1&&ps(h);continue}if(h.kind==="crate"&&Math.random()<.6&&Yr(h.mesh.position.clone().add(new F(0,h.H*.4,0)),3,["#ffd000","#fff3a0"],1.2,.5,1),h.move==="fly"){let f=h.t/h.life;h.mesh.position.set(gt(h.opt[0],h.opt[1],f),h.y0+Math.sin(h.t*3+h.ph)*.35,Re.flyZ),h.mesh.rotation.z=.12*Math.sin(h.t*5),f>=1&&ps(h);continue}if(h.move==="walk"){let f=h.t/h.life;h.mesh.position.set(gt(h.opt[0],h.opt[1],f),Math.abs(Math.sin(h.t*7))*.12,Re.walkZ),h.mesh.rotation.z=.06*Math.sin(h.t*7),f>=1&&ps(h);continue}if(h.state==="in")h.k+=l/.2,h.k>=1&&(h.k=1,h.state="up");else if(h.state==="up"){if(h.upT+=l,h.spot.kind==="rail"){h.t>=h.life?ps(h):vl(h);continue}h.kind==="goon"&&h.shoots&&!h.aiming&&h.upT>=h.aimAt&&(h.aiming=!0,Di(h,(ca()?Se.goonCard:Se.goon)[h.v].aim,h.H),h.warn=document.createElement("div"),h.warn.className="aimWarn",document.body.appendChild(h.warn),vn([880],"square",.08,0,.05)),h.upT>=h.life&&(h.aiming&&gp(h.mesh.position.clone().add(new F(0,h.H*.55,.2))),h.state="out",h.warn&&(h.warn.remove(),h.warn=null))}else if(h.state==="out"&&(h.k-=l/(h.hurt?.12:.18),h.hurt&&(h.mesh.rotation.z+=l*4),h.k<=0)){ps(h);continue}if(h.state!=="out"||!h.hurt)vl(h);else{let f=h.mesh.rotation.z;vl(h),h.mesh.rotation.z=f}}},mp=function(l,h){let f=l.mesh.position,_=f.y+l.H*(l.spot?.kind==="flip"?k(et(l.k)):1),P=l.spot?.kind==="rise"?Math.max(f.y,l.spot.cover):Math.max(f.y,0);return m2.set(f.x,P+(_-P)*h,f.z+.05).clone()},xl=function(l,h){let f=mp(l,h);ha.copy(f).project(it);let _=f.clone();return _.x+=l.W/2,_.project(it),{x:(ha.x+1)/2*innerWidth,y:(1-ha.y)/2*innerHeight,r:Math.abs(_.x-ha.x)/2*innerWidth,front:ha.z<1}},g2=function(){for(let l of ri)if(l.alive){if(l.warn){let h=xl(l,.55);l.warn.style.left=h.x+"px",l.warn.style.top=h.y+"px"}if(l.bubble){let h=l.k>.7&&l.state!=="hit"&&R.phase==="play";if(l.bubble.style.display=h?"":"none",h){let f=xl(l,1);l.bubble.style.left=f.x+"px",l.bubble.style.top=f.y-6+"px"}}}if(wt.state!=="off"&&wt.a){let l=xl(wt.a,1),h=b("bossBar");h.style.left=l.x+"px",h.style.top=l.y-6+"px",b("bossHp").style.width=wt.hp/d*100+"%"}},_2=function(){let l=la("boss");l&&(wt.a=l,Di(l,Se.boss.idle,3.6),l.state="boss",l.k=1,l.move="boss",wt.hp=d,wt.state="enter",wt.dir=Math.random()<.5?1:-1,wt.x=wt.dir*(Re.halfW+3),wt.fireT=2.2,wt.flashT=0,b("bossBar").classList.remove("hidden"),ma("\u{1F451} BADA BOSS!"),sn("Boss alert! Ten hits to take him down."),El())},y2=function(l){if(wt.state==="off")return;let h=wt.a;wt.state==="enter"?(wt.x-=wt.dir*l*5,Math.abs(wt.x)<=4.3&&(wt.state="walk",wt.dir=-wt.dir)):wt.state==="walk"?(wt.x+=wt.dir*l*1.9,Math.abs(wt.x)>4.3&&(wt.x=Math.sign(wt.x)*4.3,wt.dir=-wt.dir),wt.fireT-=l,wt.fireT<=0&&(wt.state="aim",wt.aimT=1,Di(h,Se.boss.aim,h.H),h.warn=document.createElement("div"),h.warn.className="aimWarn",document.body.appendChild(h.warn),vn([700],"square",.1,0,.06))):wt.state==="aim"?(wt.aimT-=l,wt.aimT<=0&&(gp(h.mesh.position.clone().add(new F(0,h.H*.55,.3))),Di(h,Se.boss.idle,h.H),h.warn&&(h.warn.remove(),h.warn=null),wt.state="walk",wt.fireT=w(2.4,3.4))):wt.state==="leave"&&(wt.x+=wt.dir*l*7,Math.abs(wt.x)>Re.halfW+4&&(ps(h),wt.state="off")),wt.flashT=Math.max(0,wt.flashT-l),h.mat.emissive.setRGB(1,1-wt.flashT*4,1-wt.flashT*4),h.mat.emissiveIntensity=cp+wt.flashT*3;let f=wt.state==="walk"||wt.state==="enter"||wt.state==="leave";h.mesh.position.set(wt.x,f?Math.abs(Math.sin(R.clock*6))*.1:0,Re.bossZ),h.mesh.rotation.z=f?.04*Math.sin(R.clock*6):0},v2=function(){wt.state==="off"||wt.state==="leave"||(wt.state="leave",wt.dir=wt.x>=0?1:-1,wt.a.warn&&(wt.a.warn.remove(),wt.a.warn=null),Di(wt.a,Se.boss.idle,wt.a.H),b("bossBar").classList.add("hidden"),sn("Ha ha ha! Next time!"))},gp=function(l){let h=bl.find(f=>!f.on);h&&(h.on=!0,h.t=0,h.from.copy(l),h.m.visible=!0,h.col=Y(["#3ad66f","#ff3d9a","#ff8a00","#3ad6ff"]),h.m.material.color.set(h.col),h.sx=w(.25,.75),h.sy=w(.3,.7),Hr(300,900,.25,.08,"triangle"))},x2=function(l){for(let h of bl){if(!h.on)continue;h.t+=l/.32,aa.set(h.sx*2-1,-(h.sy*2-1));let f=new F(aa.x,aa.y,.2).unproject(it);h.m.position.lerpVectors(h.from,f,k(Math.min(1,h.t))),h.m.scale.setScalar(.18+h.t*.12),h.t>=1&&(h.on=!1,h.m.visible=!1,b2(h.sx,h.sy,h.col))}},b2=function(l,h,f){if(R.phase!=="play")return;let _=document.createElement("div"),P=Math.min(innerWidth,innerHeight)*w(.34,.46),U=11,G=Array.from({length:U},(st,Mt)=>{let dt=Mt/U*O*2,Zt=40+Math.random()*10;return[50+Math.cos(dt)*Zt*.95,50+Math.sin(dt)*Zt*.95]}),H=`M${G[0][0].toFixed(1)} ${G[0][1].toFixed(1)}`;for(let st=0;st<U;st++){let Mt=(st+.5)/U*O*2,dt=(22+Math.random()*14+(Math.random()<.35?26:0))*1.4,Zt=G[(st+1)%U];H+=`Q${(50+Math.cos(Mt)*dt).toFixed(1)} ${(50+Math.sin(Mt)*dt).toFixed(1)} ${Zt[0].toFixed(1)} ${Zt[1].toFixed(1)}`}let At=Array.from({length:5},()=>`<circle cx="${w(5,95).toFixed(0)}" cy="${w(5,95).toFixed(0)}" r="${w(2,5).toFixed(1)}" fill="${f}"/>`).join("");_.className="splat",_.style.left=l*innerWidth+"px",_.style.top=h*innerHeight+"px",_.style.width=_.style.height=P+"px",_.innerHTML=`<svg viewBox="-10 -10 120 120"><path d="${H}Z" fill="${f}" stroke="rgba(0,0,0,.25)" stroke-width="2"/>${At}<ellipse cx="38" cy="36" rx="12" ry="6" fill="rgba(255,255,255,.45)" transform="rotate(-30 38 36)"/></svg><span>SPLAT! ${a.splat}</span>`,b("splats").appendChild(_),setTimeout(()=>_.remove(),2e3);for(let st=0;st<R.players;st++){let Mt=R.p[st];Mt.score=Math.max(0,Mt.score+a.splat),Mt.stageScore+=a.splat,Mt.streak=0}if(Oh(),Ct=Math.max(Ct,.08),gs(b("warn"),"go"),navigator.vibrate)try{navigator.vibrate(80)}catch{}},Yr=function(l,h,f,_,P,U=4){for(let G=0;G<h;G++){let H=Gh;Gh=(Gh+1)%ms;let At=Math.random()*2-1,st=Math.random()*O*2,Mt=Math.sqrt(1-At*At),dt=_*(.35+.65*Math.random());Ns[H*3]=l.x,Ns[H*3+1]=l.y,Ns[H*3+2]=l.z,Yi[H*3]=Mt*Math.cos(st)*dt,Yi[H*3+1]=At*dt+_*.25,Yi[H*3+2]=Mt*Math.sin(st)*dt;let Zt=M2(f[Math.floor(Math.random()*f.length)]);qr[H*3]=Zt[0],qr[H*3+1]=Zt[1],qr[H*3+2]=Zt[2],da[H]=_p[H]=P*(.6+.4*Math.random()),yp[H]=U}},S2=function(l){for(let h=0;h<ms;h++){if(da[h]<=0)continue;da[h]-=l;let f=h*3,_=1-1.6*l;Yi[f+1]-=yp[h]*l,Yi[f]*=_,Yi[f+1]*=_,Yi[f+2]*=_,Ns[f]+=Yi[f]*l,Ns[f+1]+=Yi[f+1]*l,Ns[f+2]+=Yi[f+2]*l;let P=da[h]>0?da[h]/_p[h]*(.7+.3*Math.random()):0;fa[f]=qr[f]*P,fa[f+1]=qr[f+1]*P,fa[f+2]=qr[f+2]*P}ua.geometry.attributes.position.needsUpdate=!0,ua.geometry.attributes.color.needsUpdate=!0},vp=function(l,h,f=1){for(let _=0;_<h;_++){let P=Ml.find(U=>U.t>=U.life)||Ml[0];P.t=0,P.life=.7+Math.random()*.4,P.size=f,P.sp.position.set(l.x+(Math.random()-.5)*.6*f,l.y+(Math.random()-.3)*.5*f,l.z+.1),P.sp.visible=!0}},T2=function(l){for(let h of Ml){if(h.t>=h.life){h.sp.visible=!1;continue}h.t+=l;let f=h.t/h.life;h.sp.scale.setScalar((.5+k(f)*1.4)*h.size),h.sp.material.opacity=.6*(1-f),h.sp.position.y+=l*.4}},w2=function(l,h){Jn.t=0,Jn.power=h,Jn.light.position.copy(l),Jn.sprite.position.copy(l)},E2=function(l){Jn.t+=l;let h=Math.max(0,1-Jn.t/.25);Jn.light.intensity=(Jn.power||0)*h*h,Jn.sprite.material.opacity=h,Jn.sprite.scale.setScalar(.4+2*(1-h*.5)*h)},pa=function(l,h){let f=Hh.reduce((_,P)=>P.t>_.t?P:_);f.sp.material.map=Se.words[h]||Se.words["POW!"],f.sp.material.needsUpdate=!0,f.sp.position.copy(l).add(new F(w(-.3,.3),.5,.4)),f.t=0,f.big=h==="BOSS DOWN!"?1.8:1,f.sp.visible=!0,f.sp.material.rotation=w(-.25,.25)},A2=function(l){for(let h of Hh){if(h.t>=.85){h.sp.visible=!1;continue}h.t+=l;let f=h.t/.85,_=(f<.15?$(f/.15):1)*1.9*h.big;h.sp.scale.set(_,_/2,1),h.sp.material.opacity=f>.6?1-(f-.6)/.4:1,h.sp.position.y+=l*.5}},Wh=function(l,h){vp(l,h?9:4,h?2.2:.9),Yr(l,h?260:110,["#ffd000","#ffffff","#ff3d9a","#3ad6ff","#ff8a00"],h?6:4.2,.8,3),w2(l,h?40:18),ml()},C2=function(){Ns=new Float32Array(ms*3).fill(0),fa=new Float32Array(ms*3).fill(0);let l=new Pn;l.setAttribute("position",new Un(Ns,3)),l.setAttribute("color",new Un(fa,3)),ua=new Fa(l,new Ro({map:_l,size:.14,vertexColors:!0,transparent:!0,depthWrite:!1,blending:$s})),ua.frustumCulled=!1,K.add(ua);let h=Qe(128,128,f=>{for(let _=0;_<7;_++){let P=64+w(-22,22),U=64+w(-22,22),G=w(24,36),H=f.createRadialGradient(P,U,0,P,U,G);H.addColorStop(0,"rgba(255,255,255,1)"),H.addColorStop(.7,"rgba(235,235,245,.9)"),H.addColorStop(1,"rgba(235,235,245,0)"),f.fillStyle=H,f.fillRect(0,0,128,128)}});for(let f=0;f<30;f++){let _=new Co(new Ir({map:h,color:15790328,transparent:!0,opacity:0,depthWrite:!1}));_.visible=!1,K.add(_),Ml.push({sp:_,t:1,life:1,size:1})}Jn.light=new Io(16769184,0,9),K.add(Jn.light),Jn.sprite=Wr(16773312,1,0),K.add(Jn.sprite);for(let f=0;f<6;f++){let _=new Co(new Ir({map:Se.words["POW!"],transparent:!0,depthTest:!1,depthWrite:!1}));_.renderOrder=20,_.visible=!1,K.add(_),Hh.push({sp:_,t:1,big:1})}for(let f=0;f<6;f++){let _=new tn(new Cs(.5,12,10),gi({color:3855983}));_.visible=!1,K.add(_),bl.push({m:_,on:!1,t:0,from:new F})}},P2=function(){for(let l=0;l<3;l++){let h=dp(),f=X(512,352);h.sc=f,h.stex=q(f),h.kind="sign",h.val=l,Os.push(h)}},L2=function(l,h,f){let _=String(h).split(/\s+/),P=[],U="";for(let G of _){let H=U?U+" "+G:G;l.measureText(H).width<=f||!U?U=H:(P.push(U),U=G)}return U&&P.push(U),P},qh=function(l,h,f){let _=l.sc,P=_.getContext("2d");P.clearRect(0,0,_.width,_.height),rt(P,108,220,26,132,4),z(P,"#6a4420",5),rt(P,378,220,26,132,4),z(P,"#6a4420",5),rt(P,14,14,484,236,22),z(P,f==="ok"?"#3fbf6a":f==="no"?"#d83a3a":"#e2b072",10),P.strokeStyle="rgba(90,50,20,.35)",P.lineWidth=3;for(let H=44;H<240;H+=30)P.beginPath(),P.moveTo(30,H),P.lineTo(482,H),P.stroke();let U=96,G;for(P.font=`800 ${U}px 'Baloo 2', Inter, sans-serif`;P.font=`800 ${U}px 'Baloo 2', Inter, sans-serif`,G=L2(P,h,430),!(G.length<=3&&G.every(H=>P.measureText(H).width<=440)||U<=24);)U-=4;G.forEach((H,At)=>Ft(P,H,256,132+(At-(G.length-1)/2)*U*1.02,U,f?"#fff":"#2a1406",f?V:null,440)),f&&Ft(P,f==="ok"?"\u2713":"\u2717",470,44,54,"#fff",V),l.stex.needsUpdate=!0,l.art={tex:l.stex,mask:xn(_),aspect:_.width/_.height},l.mat.map!==l.stex&&(l.mat.map=l.mat.emissiveMap=l.stex,l.mat.needsUpdate=!0),l.H=Xh,l.W=Xh*l.art.aspect,l.mesh.scale.set(l.W,l.H,1)},I2=function(){Os.forEach(l=>{l.alive=!1,l.mesh.visible=!1}),de.state="off"},D2=function(l){for(let h of Os)if(h.alive){if(h.state==="in"&&(h.k=Math.min(1,h.k+l/.25),h.k>=1&&(h.state="up")),h.state==="out"&&(h.k-=l/.25,h.k<=0)){h.alive=!1,h.mesh.visible=!1;continue}h.dropT>0&&(h.dropT-=l,h.dropT<=0&&(h.state="out")),h.mesh.position.set(R2[h.val],gt(-Xh-.15,0,k(et(h.k))),Re.signZ),h.mesh.rotation.z=h.state==="up"?.015*Math.sin(R.clock*2+h.val):0}},xp=function(){try{return JSON.parse(localStorage.getItem(M)||"null")||{text:"",builtin:!0}}catch{return{text:"",builtin:!0}}},bp=function(l){let h=[],f=[];return l.split(/\r?\n/).forEach((_,P)=>{if(!_.trim())return;let U=_.split("|").map(G=>G.trim()).filter(Boolean);U.length>=4?h.push(U.slice(0,4)):f.push(P+1)}),{good:h,bad:f}},U2=function(){let l=xp(),h=bp(l.text||"").good,f=(l.builtin!==!1?T:[]).concat(h);return f.length?f:T},N2=function(){de.list=U2(),de.order=de.list.map((l,h)=>h).sort(()=>Math.random()-.5),de.idx=0,de.lastCorrect=[],Mp()},Mp=function(){de.idx>=de.order.length&&(de.order.sort(()=>Math.random()-.5),de.idx=0);let l=de.list[de.order[de.idx++]],h=de.lastCorrect,f=h.length>=2&&h[h.length-1]===h[h.length-2]?h[h.length-1]:-1,_;do _=[l[1],l[2],l[3]].sort(()=>Math.random()-.5);while(_.indexOf(l[1])===f);de.q=l,de.answers=_,de.correctIdx=_.indexOf(l[1]),de.state="ask",h.push(de.correctIdx),h.length>6&&h.shift(),b("quizQ").textContent=l[0],b("quizQ").classList.remove("hidden"),Os.forEach((P,U)=>{qh(P,_[U],""),P.alive=!0,P.state="in",P.k=0,P.dropT=0,P.mesh.visible=!0})},O2=function(l,h,f){if(de.state!=="ask"||l.state==="out"||l.dropT>0)return;let _=R.p[h];l.val===de.correctIdx?(de.correct[h]++,_.hits++,$r(h,a.quizOk,f,"\u2713"),qh(l,de.answers[l.val],"ok"),de.state="fb",de.fbT=.9,Os.forEach(P=>{P!==l&&P.alive&&(P.state="out")}),Yr(f,120,["#5dff9a","#ffd000","#ffffff"],4.5,.8,3),vn([784,1047,1319],"triangle",.14,.06,.1),wl(R.players===2?`P${h+1} \u2713 +${a.quizOk}`:`\u2713 +${a.quizOk}`,R.players===2?p[h]:"#5dff9a")):(_.streak=0,$r(h,a.quizNo,f,"\u2717"),qh(l,de.answers[l.val],"no"),l.dropT=.45,vn([240,180],"sawtooth",.15,.08,.08))},F2=function(l){de.state==="fb"?(de.fbT-=l,de.fbT<=0&&(Os.forEach(h=>{h.alive&&(h.state="out")}),de.state="swap",de.fbT=.3)):de.state==="swap"&&(de.fbT-=l,de.fbT<=0&&Mp())},k2=function(){let l=xp();b("quizText").value=l.text||"",b("quizBuiltin").checked=l.builtin!==!1,Sl(),yi("ovQuiz")},Sl=function(){let l=bp(b("quizText").value),h=b("quizBuiltin").checked?T.length:0;b("quizCount").textContent=`${l.good.length} of yours + ${h} built-in = ${l.good.length+h} questions`+(l.bad.length?` \xB7 lines ${l.bad.slice(0,6).join(", ")} need 4 parts`:"")},B2=function(){try{localStorage.setItem(M,JSON.stringify({text:b("quizText").value,builtin:b("quizBuiltin").checked}))}catch{}Sl(),wl("Saved \u2713","#5dff9a"),_r()},Sp=function(l,h,f){if(!lt)return;let _=h*innerWidth,P=f*innerHeight,U=document.querySelector(".overlay:not(.hidden)"),G=b("mz"+l);if(G.style.left=_+"px",G.style.top=P+"px",gs(G,"go"),gs(b("ch"+l),"fire"),fr(),U){yt||j2(U,_,P);return}if(R.phase==="play"||R.phase==="count"){let H=b("btnPause").getBoundingClientRect();if(_>=H.left-6&&_<=H.right+6&&P>=H.top-6&&P<=H.bottom+6)return Tl()}R.phase==="play"&&wp(l,h,f)},Tl=function(){if(R.phase!=="play"&&R.phase!=="count")return;Yh=R.phase,R.phase="pause",b("count").classList.add("hidden");let l=R.p,h=$i();b("pzBig").textContent=R.players===2?`${l[0].score} : ${l[1].score}`:l[0].score,b("pzSub").textContent=(h==="goons"?"Goon round":h==="bots"?"Bonus round":"Quiz bonus")+` \xB7 ${Math.ceil(R.time||0)} s left \xB7 ${v[R.scene]}`;try{speechSynthesis.cancel()}catch{}yi("ovPause"),_s(!1)},Tp=function(){R.phase==="pause"&&(yi(null),_s(!0),R.phase=Yh,Yh==="count"&&b("count").classList.remove("hidden"),$i()==="quiz"&&de.state!=="off"&&b("quizQ").classList.remove("hidden"))},$h=function(){yl(),b("splats").innerHTML="",b("count").classList.add("hidden"),_s(!1),_r()},wp=function(l,h,f,_){let P=R.p[l];_||P.shots++,aa.set(h*2-1,-(f*2-1)),Bh.setFromCamera(aa,it);let U=ri.filter(Jt=>Jt.alive&&Jt.state!=="hit"&&Jt.k>.4).concat(Os.filter(Jt=>Jt.alive&&Jt.k>.5&&Jt.state!=="out")),G=Bh.intersectObjects(U.map(Jt=>Jt.mesh).concat(Re.col),!1),H=null;for(let Jt of G){let be=Jt.object.userData.a;if(!be){H=Jt;break}let Te=be.art.mask,rn=Math.min(Te.mw-1,Math.floor(Jt.uv.x*Te.mw)),Ji=Math.min(Te.mh-1,Math.floor((1-Jt.uv.y)*Te.mh));if(Te.m[Ji*Te.mw+rn])return Ep(be,l,Jt.point,_)}let At=h*innerWidth,st=f*innerHeight,Mt=(yt?14:54)*Math.min(1.4,Math.max(.7,innerHeight/800)),dt=null,Zt=1e9;for(let Jt of ri)if(!(!Jt.alive||Jt.state==="hit"||Jt.k<.6||Jt.kind==="host"||Jt.kind==="boss"&&wt.state==="leave"))for(let be of[.35,.8]){let Te=xl(Jt,be),rn=Math.hypot(Te.x-At,Te.y-st)-Te.r*.4;rn<Mt&&rn<Zt&&(Zt=rn,dt=Jt)}if(dt)return Ep(dt,l,mp(dt,.6),_);V2(l,H?H.point:Bh.ray.at(16,new F),_)},Ep=function(l,h,f,_){let P=R.p[h];if(l.kind==="sign")return O2(l,h,f);if(l.kind==="boss")return z2(h,f,_);if(l.kind==="crate")return G2(l,h,f);if(l.kind==="host"){P.hostages++,P.streak=0,$r(h,a.hostage,f,"Hostage"),pa(f,"OOPS!"),gl(),l.hurt=!0,l.state="out",l.bubble&&(l.bubble.textContent="Aaaah! \u{1F635}"),gs(b("warn"),"go");return}_||P.hits++,P.streak++;let U=l.kind==="goon"?a.goon:l.kind==="gold"?a.gold:a.bot,G="";l.kind==="goon"&&(P.goons++,(l.state==="in"||l.upT<u)&&(U+=a.quick,G="QUICK")),P.streak>c&&(U*=2,G=(G?G+" ":"")+"x2"),P.streak===c+1&&wl(R.players===2?`P${h+1} \u{1F525} x2!`:"\u{1F525} x2 STREAK!","#ffd000"),$r(h,U,f,G),pa(f,l.kind==="gold"?"BAM!":Y(L)),Wh(f,l.kind==="gold"),l.kind!=="goon"&&kh(),l.warn&&(l.warn.remove(),l.warn=null),l.aiming=!1,l.state="hit",l.hitT=0},z2=function(l,h,f){let _=R.p[l];if(!(wt.state==="off"||wt.state==="leave")&&(wt.hp--,wt.flashT=.25,f||_.hits++,_.streak++,$r(l,a.bossHit,h),Fh(),Yr(h,50,["#ffd000","#ffffff"],3,.4),pa(h,Y(["DHISH!","THAAIN!","POW!","DHAPP!"])),Ct=Math.max(Ct,.03),wt.hp<=0)){let P=wt.a.mesh.position.clone().add(new F(0,wt.a.H*.55,.3));$r(l,a.bossDown,P,"BOSS"),Wh(P,!0),pa(P,"BOSS DOWN!"),ps(wt.a),wt.state="off",b("bossBar").classList.add("hidden"),R.bossDone=!0,ma("\u{1F451} BOSS DOWN!"),sn("Boss down! Dhishkiyaon!"),El(),Ct=Math.max(Ct,.12)}},V2=function(l,h,f){if(f){Yr(h,6,["#ffd000","#ffffff"],1.6,.25,6),Math.random()<.12&&dr();return}Yr(h,18,["#ffd000","#ffffff","#9a9a9a"],2.2,.35,6),vp(h,1,.35),dr(),R.p[l].streak=0},G2=function(l,h,f){let _=R.p[h];_.mg=g,_.mgT=.3,_.hits++,Wh(f,!0),pa(f,"DHISHKIYAON!"),l.state="hit",l.hitT=0,Cp("\u{1F52B} MACHINE GUN!",(f.clone().project(it).x+1)/2*innerWidth,(1-f.clone().project(it).y)/2*innerHeight,R.players===2?p[h]:"#ffd000"),ma(R.players===2?`\u{1F52B} P${h+1}: MACHINE GUN!`:"\u{1F52B} MACHINE GUN!"),sn("Machine gun! Dhishkiyaon!"),El(),ri.forEach(P=>{P.alive&&P.kind==="host"&&P.state!=="hit"&&(P.state="out",P.bubble&&(P.bubble.textContent="Bachao! \u{1F648}"))})},H2=function(l){for(let h=0;h<R.players;h++){let f=R.p[h];if(f.mg<=0)continue;if(f.mg-=l,f.mgT-=l,f.mg<=0){f.mg=0,wl(R.players===2?`P${h+1}: machine gun empty`:"Machine gun empty","#ffd000");continue}let _=ae[h];if(f.mgT<=0&&(yt||_.present)){f.mgT=m;let P=_.nx*innerWidth,U=_.ny*innerHeight,G=b("mz"+h);G.style.left=P+w(-6,6)+"px",G.style.top=U+w(-6,6)+"px",gs(G,"go"),gs(b("ch"+h),"fire"),pl(),Ct=Math.max(Ct,.012),wp(h,et(_.nx+w(-.006,.006)),et(_.ny+w(-.008,.008)),!0)}}},$r=function(l,h,f,_){let P=R.p[l];P.score=Math.max(0,P.score+h),P.stageScore+=h;let U=f.clone().project(it);Cp((_?_+" ":"")+(h>0?"+":"")+h,(U.x+1)/2*innerWidth,(1-U.y)/2*innerHeight,h<0?"#ff4d5e":R.players===2?p[l]:"#ffd000")},Cp=function(l,h,f,_){let P=document.createElement("div");P.className="pts",P.textContent=l,P.style.left=h+"px",P.style.top=f+"px",P.style.color=_,document.body.appendChild(P),setTimeout(()=>P.remove(),1e3)},wl=function(l,h){let f=b("flash");f.textContent=l,f.style.color=h,f.style.textShadow=`0 0 24px ${h}, 3px 3px 0 #000`,gs(f,"go")},ma=function(l){let h=b("announce");h.textContent=l,gs(h,"go")},El=function(){if(!at)return;let l=at.currentTime+.02;xt(l,150,55,.35,.9),Gt(l,.45),xt(l+.15,190,75,.25,.6),Gt(l+.15,.3),xt(l+.3,150,48,.5,1),Gt(l+.3,.5)},gs=function(l,h){l.classList.remove(h),l.offsetWidth,l.classList.add(h)},W2=function(){if(!R.goldDone&&R.time<s*.6)return R.goldDone=!0,pp(!0);let l=Math.random();if(l<.36)return pp(!1);if(l<.64)return d2();let h=Vh("alien");h&&(h.shoots=!1)},Jh=function(){R.p=[tt(),tt()],R.stage=0,R.bossDone=R.goldDone=!1,de.correct=[0,0],b("splats").innerHTML="",Rp()},Rp=function(){yl(),R.phase="intro";let l=$i(),h=R.players===2,f=R.stage;l==="goons"?(gr("inTitle","\u{1F9B9} Goon Round"),b("inBig").textContent=i+" s",b("inSub").textContent="gets faster every 15 s \xB7 the Bada Boss walks in at the end",Al("inChips",[`\u{1F9B9} Goon +${a.goon}`,`\u26A1 Quick shot +${a.quick}`,`\u{1F64B} Hostage ${a.hostage}`,`\u{1F3A8} Paint hit ${a.splat}`,"\u{1F525} 5 in a row = x2",`\u{1F451} Boss down +${a.bossDown}`,"\u{1F52B} Shoot the crate: machine gun"])):l==="bots"?(gr("inTitle","\u{1F916} Bonus: Robots & Aliens"),b("inBig").textContent=s+" s",b("inSub").textContent="no hostages here \xB7 blast everything",Al("inChips",[`\u{1F916} \u{1F47D} \u{1F6F8} +${a.bot} each`,`\u{1F31F} Golden UFO +${a.gold}`,"\u{1F52B} Shoot the crate: machine gun"])):(gr("inTitle","\u2753 Quiz Bonus"),b("inBig").textContent=s+" s",b("inSub").textContent="shoot the sign with the right answer",Al("inChips",[`\u2713 Right +${a.quizOk}`,`\u2717 Wrong ${a.quizNo}`,h?"\u26A1 Fastest gun takes it":""])),b("btnGo").textContent=f===0?"Start":"Go!",yi("ovIntro"),_s(!1)},X2=function(){yi(null),_s(!0),yl(),R.phase="count",R.countT=3,R.p.forEach(f=>f.stageScore=0);let l=b("count");l.classList.remove("hidden","word"),l.textContent="3",vn([440],"sine",.15);let h=$i();sn(h==="bots"?"Bonus round! Robots and aliens!":h==="quiz"?"Quiz time! Shoot the right answer.":"Goon round! Spare the hostages!")},q2=function(){R.phase="play",R.time=$i()==="goons"?i:s,R.lvl=0,R.spawnT=.4,R.bossT=3.5,R.bossStarted=!1,R.mgDone=$i()==="quiz",R.mgAt=R.time*w(.3,.7),$i()==="quiz"&&N2()},Y2=function(l){let h=$i();if(R.time-=l,!R.mgDone&&R.time<=R.mgAt&&(R.mgDone=!0,f2()),H2(l),h==="goons"){let f=Math.min(2,Math.floor((i-R.time)/(i/3)));f>R.lvl&&(R.lvl=f,f===1&&(ma("\u26A1 Faster!"),sn("Faster!"),vn([660,880],"square",.12,.07,.07))),f===2&&!R.bossStarted&&(R.bossStarted=!0,_2());let _=r[R.lvl],P=ri.filter(U=>U.alive&&(U.kind==="goon"||U.kind==="host")).length;if(R.spawnT-=l,R.spawnT<=0&&P<_.max){let U=ri.filter(G=>G.alive&&G.kind==="host").length;Vh(U===0&&!Ap()&&Math.random()<_.hostage?"host":"goon"),R.spawnT=_.spawn*w(.7,1.3)}}else if(h==="bots"){R.spawnT-=l;let f=ri.filter(_=>_.alive&&_.kind!=="boss").length;R.spawnT<=0&&f<5&&(W2(),R.spawnT=w(.45,.8))}else F2(l);R.time<=0&&(R.time=0,$2())},$2=function(){R.phase="result",b("count").classList.add("hidden"),v2(),R.p.forEach(H=>{H.mg=0}),ri.forEach(H=>{!H.alive||H.kind==="boss"||(H.warn&&(H.warn.remove(),H.warn=null),H.move==="spot"&&H.spot.kind!=="rail"&&H.state!=="hit"?H.state="out":H.state!=="hit"&&ps(H))}),Os.forEach(H=>{H.alive&&(H.state="out")}),de.state="off",b("quizQ").classList.add("hidden");let l=R.stage===o.length-1,h=R.players===2,f=$i(),_=R.p,P=H=>(H>=0?"+":"")+H;if(l){if(h){let H=_[0].score===_[1].score?-1:_[0].score>_[1].score?0:1;gr("resTitle",H<0?"It's a tie! \u{1F91D}":`Player ${H+1} wins! \u{1F3C6}`),b("rd0").classList.toggle("win",H===0),b("rd1").classList.toggle("win",H===1)}else gr("resTitle",_[0].score>=500?"Dhishkiyaon Hero! \u{1F3C6}":_[0].score>=250?"Sharp shooter! \u{1F3AF}":"Game over! \u{1F3AC}");vn([523,659,784,1047],"triangle",.35,.12,.12),El(),sn(h?"Game over!":"Game over! Great shooting!")}else gr("resTitle",f==="goons"?"Goon round done \u2713":"Bonus done \u{1F916}"),b("rd0").classList.remove("win"),b("rd1").classList.remove("win"),vn([523,659,784],"triangle",.25,.1,.1);b("resOne").classList.toggle("hidden",h),b("resDuo").classList.toggle("hidden",!h),h?[0,1].forEach(H=>{b("rdS"+H).textContent=l?_[H].score:P(_[H].stageScore),b("rdX"+H).textContent=l?`${Zh(_[H])}% hits \xB7 ${_[H].goons} goons`:`total ${_[H].score}`}):(b("resBig").textContent=l?_[0].score:P(_[0].stageScore),b("resSub").textContent=l?`final score \xB7 ${v[R.scene]}`:`total ${_[0].score}`);let U=h?[l?`\u2753 quiz ${de.correct[0]} : ${de.correct[1]}`:"",R.bossDone?"\u{1F451} boss down":"",`\u{1F64B} hostages hit ${_[0].hostages} : ${_[1].hostages}`]:[`\u{1F3AF} ${Zh(_[0])}% hits`,`\u{1F9B9} ${_[0].goons} goons`,_[0].hostages?`\u{1F64B} ${_[0].hostages} hostage${_[0].hostages>1?"s":""} hit`:"\u{1F64B} no hostages hit",R.bossDone?"\u{1F451} boss down":"",l?`\u2753 ${de.correct[0]} right`:""];Al("resChips",U);let G=["Bonus round","Quiz bonus"];b("btnNext").textContent=l?"Save score":"Next: "+G[R.stage],yi("ovResult"),_s(!1)},Z2=function(){if(R.stage===o.length-1)return sy();R.stage++,Rp()},yi=function(l){J2.forEach(h=>b(h).classList.toggle("hidden",h!==l)),Pp=performance.now(),document.querySelectorAll("button.hover").forEach(h=>h.classList.remove("hover")),["inHint","resHint","lbHint","modeHint","sceneHint","nameHint","howHint","pzHint"].forEach(h=>b(h).classList.toggle("hidden",yt||!lt))},_s=function(l){["hud","tip","btnPause"].forEach(h=>b(h).classList.toggle("hidden",!l)),l||b("quizQ").classList.add("hidden")},gr=function(l,h){b(l).innerHTML=jh(h).replace(/(\p{Extended_Pictographic}️?)/gu,'<span class="emo">$1</span>')},Al=function(l,h){b(l).innerHTML=h.filter(Boolean).map(f=>`<span>${jh(f)}</span>`).join("")},Lp=function(l){return!l.disabled&&l.offsetParent!==null},Ip=function(l,h,f,_=12){let P=null;return l.querySelectorAll("button").forEach(U=>{if(!Lp(U))return;let G=U.getBoundingClientRect();h>=G.left-_&&h<=G.right+_&&f>=G.top-_&&f<=G.bottom+_&&(P=U)}),P},K2=function(l){if(Kh=!0,gs(l,"gFire"),vn([523,784,1047],"triangle",.1,.04,.1),navigator.vibrate)try{navigator.vibrate(40)}catch{}setTimeout(()=>{l.classList.remove("gFire"),Kh=!1,l.click()},220)},j2=function(l,h,f){if(Kh||performance.now()-Pp<500)return;let _=Ip(l,h,f);if(l.id==="ovHow"&&!_&&Zi.step===2){Qh(3);return}let P=l.querySelector("[data-main]"),U=_||(P&&Lp(P)?P:null);U&&K2(U)},Dp=function(){R.phase="how",_s(!1);let l=document.querySelector(".howCard"),h=yt;l.classList.toggle("touch",h),(h?ty:Q2).forEach(([f,_,P],U)=>{let G=b("st"+(U+1));G.querySelector("strong").textContent=f,G.querySelector("b").textContent=_,G.querySelector("span").textContent=P}),document.querySelector(".howTips span:nth-child(3)").classList.toggle("hidden",h),Zi.step=h?3:0,Np(),b("btnHowGo").toggleAttribute("data-main",h),b("howHint").textContent="Try the 3 moves above, or aim at Let's play and fire",yi("ovHow"),h||sn("Welcome to Dhishkiyaon! Show your hand to the camera.")},Up=function(l){en=l,Ht=W[l][0],ee=W[l][1];try{localStorage.setItem("dhishkiyaon.trigger",l)}catch{}b("btnTrig").textContent="\u{1F3AF} Trigger: "+W[l][2]},Np=function(){[1,2,3].forEach(l=>{let h=b("st"+l);h.classList.toggle("done",Zi.step>=l),h.classList.toggle("now",Zi.step===l-1)})},Qh=function(l){Zi.step=l,Np(),vn([660,880],"sine",.1,.05,.07),l===1&&sn("Great. Now make a finger gun with your thumb up."),l===2&&sn("Now drop your thumb to fire."),l===3&&(sn("Dhishkiyaon! You are ready. Fire again to play."),vn([523,784,1047],"triangle",.12,.05,.12),b("btnHowGo").setAttribute("data-main",""),b("howHint").textContent="\u{1F4A5} Fire anywhere to play")},ey=function(){if(b("ovHow").classList.contains("hidden")||yt)return;let l=b("howCv");I.videoWidth&&(l.width!==I.videoWidth&&(l.width=I.videoWidth,l.height=I.videoHeight,Zi.ctx=l.getContext("2d")),Zi.ctx.drawImage(I,0,0,l.width,l.height),D.width&&Zi.ctx.drawImage(D,0,0,l.width,l.height));let h=ae.find(f=>f.present);b("howTag").textContent=h?h.armed?"\u{1F449} Loaded: drop your thumb":"\u{1F44D} Lift your thumb":"Show your hand",Zi.step===0&&h?Qh(1):Zi.step===1&&h&&h.armed&&Qh(2)},_r=function(){R.phase="modes",yi("ovModes"),_s(!1)},ny=function(l){R.players=l,ae.forEach(h=>{h.present=!1}),yi("ovScene"),R.phase="scene"},iy=function(l){zh(l),Jh()},sy=function(){R.phase="name";let l=R.players===2,h=R.p;gr("fnTitle",l?"Save your scores \u{1F3C6}":"Save your score \u{1F3C6}"),b("fnBig").textContent=l?`${h[0].score} : ${h[1].score}`:h[0].score,b("fnSub").textContent=v[R.scene],b("nameRow1").classList.toggle("hidden",!l),b("nameLbl0").textContent=l?"Player 1 name":"Your name",b("nameIn0").value=b("nameIn1").value="",b("nameIn0").placeholder=l?"Player 1":"Player",yi("ovName"),yt&&setTimeout(()=>b("nameIn0").focus(),50)},Fp=function(l){try{return JSON.parse(localStorage.getItem(Op(l))||"[]")}catch{return[]}},ga=function(l=[],h=R.scene){let f=Fp(h);document.querySelectorAll("#lbTabs button").forEach(_=>_.classList.toggle("on",_.dataset.lb===h)),b("btnModes").classList.toggle("hidden",!lt),b("lbBody").innerHTML=f.length?f.map((_,P)=>`<tr class="${l.includes(_.id)?"me":""}"><td>${P+1}</td><td>${jh(_.name)}${_.two?"<small>2P</small>":""}</td><td class="r">${Number(_.score)}</td><td class="r">${Number(_.acc)}%</td></tr>`).join(""):'<tr><td colspan="4" style="color:var(--muted);text-align:center">No scores yet. Be the first!</td></tr>',b("btnAgain").textContent=lt?"Play again":"Back",b("btnAgain").dataset.k=h,R.phase="board",yi("ovBoard"),_s(!1)},Ui=function(l,h,f){kp[l]!==h&&(kp[l]=h,f?b(l).innerHTML=h:b(l).textContent=h)},ry=function(){let l=R.players===2,h=$i(),f=R.p,_=h==="goons"?R.lvl===2?"GOONS \u{1F451}":R.lvl===1?"GOONS \u26A1":"GOONS":h==="bots"?"BONUS":"QUIZ",P=R.phase==="play"?R.time:h==="goons"?i:s;Ui("hTime",String(Math.ceil(P))),b("hTime").classList.toggle("low",R.phase==="play"&&R.time<=5),l?(b("hBoxL").className="box p1",b("hBoxR").className="box right p2",Ui("hLblL","Player 1"),Ui("hL",f[0].score+tu(f[0]),1),Ui("hLblR","Player 2"),Ui("hR",f[1].score+tu(f[1]),1),Ui("hTimeLbl",_)):(b("hBoxL").className="box",b("hBoxR").className="box right",Ui("hLblL","Stage"),Ui("hL",_),Ui("hLblR","Score"),Ui("hR",f[0].score+tu(f[0]),1),Ui("hTimeLbl","seconds left"));let U="";if(yt)R.phase==="play"&&R.stage===0&&R.time>i-5&&(U="Click or tap a goon to shoot");else{let H=[0,1].slice(0,R.players).filter(st=>!ae[st].present),At=[0,1].slice(0,R.players).filter(st=>ae[st].present&&!ae[st].armed&&performance.now()-(ae[st].firedAt||0)>1200);H.length?U=l?H.map(st=>`P${st+1}: show your hand ${st?"(right side)":"(left side)"}`).join(" \xB7 "):"Show your hand to the camera":R.phase==="play"&&Ap()?U="\u{1F52B} Machine gun: just aim, it fires by itself":R.phase==="play"&&R.stage===0&&R.time>i-6?U="\u{1F449} Aim with your hand \xB7 drop your thumb to fire":At.length&&(U=l?At.map(st=>`P${st+1}: thumb up to reload`).join(" \xB7 "):"\u{1F44D} Thumb up to reload")}let G=b("tip");G.textContent!==U&&(G.textContent=U),G.style.visibility=U?"visible":"hidden"},oy=function(){let l=document.querySelector(".overlay:not(.hidden)"),h=R.phase==="play"||R.phase==="count";for(let f=0;f<2;f++){let _=b("ch"+f),P=ae[f],U=lt&&P.present&&f<R.players&&(h||!!l&&!yt);if(_.classList.toggle("hidden",!U),!U)continue;_.style.left=P.nx*innerWidth+"px",_.style.top=P.ny*innerHeight+"px";let G=h&&R.p[f].mg>0;_.classList.toggle("empty",!P.armed&&!G),_.classList.toggle("mg",G);let H=_.querySelector("em"),At=G?R.players===2?`P${f+1} \u{1F52B} ${Math.ceil(R.p[f].mg)}`:`\u{1F52B} ${Math.ceil(R.p[f].mg)}`:`P${f+1}`;H.textContent!==At&&(H.textContent=At),H.style.display=R.players===2||G?"":"none"}},ay=function(){let l=document.querySelector(".overlay:not(.hidden)"),h=new Set;l&&!yt&&ae.forEach((f,_)=>{if(f.present&&_<R.players){let P=Ip(l,f.nx*innerWidth,f.ny*innerHeight);P&&h.add(P)}}),document.querySelectorAll("button.hover").forEach(f=>{h.has(f)||f.classList.remove("hover")}),h.forEach(f=>f.classList.add("hover"))},ly=function(l){if(R.phase==="play"||R.phase==="count"||R.phase==="pause"||(eu-=l,eu>0)||(eu=w(1.2,2.2),ri.filter(f=>f.alive).length>=2))return;let h=Vh(Math.random()<.25?"host":"goon");h&&(h.shoots=!1,h.life=2.4)},zp=function(l){let h=Math.min((l-Bp)/1e3,.1);if(Bp=l,R.clock+=h,yt||ft(l),ae.forEach(U=>{!yt&&U.present&&l-U.lastSeen>400&&(U.present=!1)}),R.phase==="count"){R.countT-=h;let U=Math.ceil(R.countT),G=b("count"),H=U>0?String(U):"DHISHKIYAON!";G.textContent!==H&&(G.textContent=H,G.classList.toggle("word",U<=0),U>0?vn([440],"sine",.15):(vn([880],"sine",.25),fr())),R.countT<=-.7&&(G.classList.add("hidden"),q2())}R.phase==="play"&&Y2(h),ly(h),R.phase!=="pause"&&(p2(h),y2(h),D2(h),x2(h)),S2(h),T2(h),E2(h),A2(h),Re.tick(h),g2(),oy(),ay(),ey();{let U=document.querySelector(".overlay:not(.hidden)"),G=b("credit");G.classList.toggle("on",!!U),G.classList.toggle("band",!!U&&U.scrollHeight>U.clientHeight+2)}(R.phase==="play"||R.phase==="count")&&ry(),Ct=Math.max(0,Ct-h*.5);let f=0,_=0;ae.forEach((U,G)=>{U.present&&G<R.players&&(f+=U.nx-.5,_++)});let P=R.phase!=="play"&&R.phase!=="count"?Math.sin(R.clock*.25)*.8:0;it.position.set(ra.x+(_?f/_:0)*.4+P+(Math.random()-.5)*Ct,ra.y+(Math.random()-.5)*Ct,ra.z),it.lookAt(oa.x+P*.3+(Math.random()-.5)*Ct*2,oa.y+(Math.random()-.5)*Ct*2,oa.z),ct?ct.render():nt.render(K,it),requestAnimationFrame(zp)},t="lib/h.bin",n=location.hash==="#fast",i=n?12:45,s=n?6:15,r=[{spawn:1.15,max:2,life:2.5,hostage:.18,shoot:.45},{spawn:.92,max:3,life:2.1,hostage:.26,shoot:.65},{spawn:.85,max:3,life:1.9,hostage:.28,shoot:.75,boss:!0}],o=["goons","bots","quiz"],a={goon:10,quick:5,hostage:-15,splat:-5,bossHit:5,bossDown:50,bot:15,gold:50,quizOk:20,quizNo:-5},c=5,u=.8,d=10,g=6,m=.12,v={godown:"Old Godown",roof:"City Rooftops",range:"Training Range"},x="dhishkiyaon.lb2",M="dhishkiyaon.quiz",y="dhishkiyaon.music",p=["#3ad6ff","#ff9a2e"],L=["DHISHKIYAON!","DHISH!","BAM!","POW!","THAAIN!","DHAPP!","POOF!"],T=[["GST in India started on","1 July 2017","1 April 2017","1 Jan 2018"],["GST on inter-state supply","IGST","CGST","SGST"],["Digits in a GSTIN","15","10","12"],["Main GST slabs from 22 Sept 2025","5% and 18%","12% and 28%","5% and 12%"],["GST special rate on sin goods (2025)","40%","28%","35%"],["Article that creates the GST Council","279A","246A","269A"],["Constitution amendment that brought GST","101st","99th","103rd"],["GSTR-1 reports","Outward supplies","Inward supplies","Annual summary"],["E-way bill needed above (goods value)","\u20B950,000","\u20B91 lakh","\u20B925,000"],["GST is a ___ based tax","Destination","Origin","Income"],["Income-tax Act, 2025 came into force on","1 April 2026","1 April 2025","1 July 2026"],["The 2025 Act replaces PY and AY with","Tax year","Fiscal year","Audit year"],["Default tax regime for individuals","New regime","Old regime","No default"],["Income tax-free with rebate (new regime)","Up to \u20B912 lakh","Up to \u20B97 lakh","Up to \u20B910 lakh"],["Standard deduction for salary (new regime)","\u20B975,000","\u20B950,000","\u20B91 lakh"],["Characters in a PAN","10","12","15"],["Tax audit limit when cash is within 5%","\u20B910 crore","\u20B91 crore","\u20B95 crore"],["PPF / ELSS deduction cap (old regime)","\u20B91.5 lakh","\u20B92 lakh","\u20B91 lakh"],["ICAI was set up in","1949","1956","1961"],["CA Day is celebrated on","1 July","1 April","4 March"],["LLM stands for","Large Language Model","Linked Logic Machine","Long Learning Memory"],["In RAG, the R stands for","Retrieval","Recursive","Random"],["An AI 'hallucination' is","A confident wrong answer","An image glitch","A slow reply"],["Giving examples inside a prompt is","Few-shot prompting","Zero-shot prompting","Fine-tuning"],["In GPT, the T stands for","Transformer","Training","Token"],["An AI that sorts emails into spam or not is a","Classifier","Generator","Compiler"],["Data kept aside to check a model after training","Test data","Raw data","Backup data"],["A token in an LLM is","A chunk of text","A password","A coin"],["Supervised learning needs","Labelled data","No data","Only images"],["India's personal data protection law","DPDP Act, 2023","IT Act, 2000","Data Act, 2019"],["Bias in AI mostly comes from","Skewed training data","Fast computers","Short prompts"],["An AI that uses tools to finish tasks is","An AI agent","A spreadsheet","A search filter"],["An LLM's context window is","Text it sees at once","Its training data","Its screen size"],["Temperature in an LLM controls","Randomness","Speed","Cost"],["Asking AI to reason step by step is","Chain-of-thought","Few-shot","Overfitting"],["Text turned into numbers for search is an","Embedding","Invoice","Macro"],["Biggest risk of pasting client data in public AI","Data privacy","Slow speed","Spelling errors"],["Training a model further on your own examples","Fine-tuning","Prompting","Compiling"],["A multimodal AI can handle","Text, images, audio","Only text","Only numbers"],["OCR in document AI","Reads text in images","Translates text","Encrypts files"],["Best way to reduce hallucinations","Give source documents","Type in capitals","Ask faster"],["The prompt that sets an AI's role and rules","System prompt","Footer note","Cell formula"],["MCP in AI tools stands for","Model Context Protocol","Machine Code Program","Multi Cloud Platform"],["AI that creates new text or images","Generative AI","Rule-based AI","Robotic AI"],["NLP stands for","Natural Language Processing","Neural Logic Program","New Learning Plan"],["A vector database is used for","Similarity search","Payroll","Backups"],["AI stands for","Artificial Intelligence","Automated Information","Advanced Internet"],["ML stands for","Machine Learning","Multi Layer","Model Logic"],["Computer vision lets AI","Understand images","Write emails","Store files"],["Converting speech into text is","Speech recognition","Text-to-speech","Translation"],["Converting text into spoken audio is","Text-to-speech","Speech recognition","OCR"],["A deepfake is","AI-faked video or voice","A deep database","An encrypted file"],["Synthetic data is","Artificially generated data","Stolen data","Deleted data"],["Neural networks are loosely inspired by","The human brain","Spreadsheets","Calculators"],["Deep learning uses","Many-layered neural networks","Only if-then rules","Manual formulas"],["Asking AI with no examples in the prompt","Zero-shot prompting","Few-shot prompting","Fine-tuning"],["Human checking AI output before it is used","Human in the loop","Auto-pilot","Overfitting"],["AI flagging unusual journal entries","Anomaly detection","Data entry","Encryption"],["AI testing every transaction, not a sample","Full-population testing","Statistical sampling","Physical verification"],["AI that reads invoices into the books","Intelligent document processing","Speech synthesis","Game AI"],["Predicting next month's sales figure is","Regression","Classification","Clustering"],["Grouping similar customers without labels","Clustering","Regression","Translation"],["Learning by rewards and penalties","Reinforcement learning","Supervised learning","Clustering"],["Great on training data, poor on new data","Overfitting","Underfitting","Embedding"],["Using a trained model to get answers is","Inference","Training","Data cleaning"],["Latency in an AI tool means","Time to respond","Accuracy","Cost per user"],["An LLM's knowledge cutoff is","Last date of its training data","Its word limit","Its price"],["Grounding an AI answer means","Tying it to real sources","Shutting it down","Making it shorter"],["Hidden text that hijacks an AI's instructions","Prompt injection","Tokenisation","Fine-tuning"],["AI that can explain its decisions shows","Explainability","Scalability","Latency"],["A big pre-trained model others build on","Foundation model","Rule engine","Macro"],["Smaller model trained to copy a bigger one","Distillation","Compilation","Inflation"],["Accuracy alone can mislead when data is","Imbalanced","Encrypted","Recent"],["The Turing Test checks if a machine can","Pass as human in chat","Do sums fast","Store more data"],["The term 'artificial intelligence' was coined in","1956","1975","1990"]],b=l=>document.getElementById(l),B=b("c"),I=b("video"),D=b("camCv"),J=D.getContext("2d"),A=l=>{let h=b("errBar");h.classList.remove("hidden"),h.textContent="Something went wrong: "+l};addEventListener("error",l=>A(l.message)),addEventListener("unhandledrejection",l=>A(l.reason?.message||l.reason));let w=(l,h)=>l+Math.random()*(h-l),Y=l=>l[Math.floor(Math.random()*l.length)],et=l=>Math.min(1,Math.max(0,l)),gt=(l,h,f)=>l+(h-l)*f,k=l=>1-Math.pow(1-l,3),$=l=>1+(1.7+1)*Math.pow(l-1,3)+1.7*Math.pow(l-1,2),tt=()=>({score:0,shots:0,hits:0,streak:0,goons:0,hostages:0,stageScore:0,mg:0,mgT:0}),R={phase:"menu",players:1,scene:"godown",stage:0,time:0,clock:0,countT:0,spawnT:0,p:[tt(),tt()],bossDone:!1,goldDone:!1},nt,K,it,ct=null,Et=null,j=-1,lt=!1,yt=!1,at=null,Ct=0,se=.7,oe=.85,Kt=380,ye=90,W={easy:[.18,.12,"Easy"],normal:[.24,.16,"Normal"],firm:[.32,.22,"Firm"]},en="normal";try{en=W[localStorage.getItem("dhishkiyaon.trigger")]?localStorage.getItem("dhishkiyaon.trigger"):"normal"}catch{}let Ht=W[en][0],ee=W[en][1],Nt=l=>({i:l,present:!1,nx:.5,ny:.55,mx:.5,my:.5,lastSeen:-1e9,seenN:0,armed:!1,rEma:0,rs:[],trough:0,aims:[],kn:0,lm:null}),ae=[Nt(0),Nt(1)],ce=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],C=(l,h,f,_)=>Math.hypot((l[h].x-l[f].x)*_,l[h].y-l[f].y,(l[h].z-l[f].z)*_),Ut=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Lt={NotAllowedError:Tt,SecurityError:Tt,NotFoundError:()=>"No camera was found on this device.",NotReadableError:()=>"The camera is busy in another app. Close the Camera app or any video call, then try again.",OverconstrainedError:()=>"This camera could not start. Reload and try again."};async function he(){kt();let l=b("status");if(l.style.color="",b("btnCam").disabled=b("btnMouse").disabled=!0,!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return Xt(location.protocol==="file:"||!window.isSecureContext?"The camera only works when the game is opened from its https:// web address. Open the installed app or its web link instead of the downloaded file.":"This in-app viewer does not allow the camera. Open the link in Safari or Chrome.");let h;try{l.textContent="Step 1 of 3: asking for the camera\u2026",h=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480},facingMode:"user"},audio:!1})}catch(f){return Xt((Lt[f.name]||(()=>"The camera could not start. Reload and try again."))())}I.muted=!0,I.playsInline=!0,I.setAttribute("playsinline",""),I.setAttribute("autoplay",""),I.srcObject=h;try{await I.play()}catch{document.addEventListener("pointerdown",()=>I.play().catch(()=>{}),{once:!0})}try{l.textContent="Step 2 of 3: loading hand tracking\u2026";let _=await er.isSimdSupported()?{wasmLoaderPath:"lib/a.js",wasmBinaryPath:"lib/a.bin"}:{wasmLoaderPath:"lib/b.js",wasmBinaryPath:"lib/b.bin"};l.textContent="Step 3 of 3: loading the hand model (about 8 MB, first time only)\u2026";let P=U=>({baseOptions:{modelAssetPath:t,delegate:U},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.5,minTrackingConfidence:.5});try{Et=await zn.createFromOptions(_,P("GPU"))}catch{Et=await zn.createFromOptions(_,P("CPU"))}}catch{return Xt("Could not load hand tracking. Check the internet connection and reload.")}b("camBox").classList.remove("hidden"),Ee()}let ne=null;async function te(l){try{l&&!ne&&"wakeLock"in navigator?(ne=await navigator.wakeLock.request("screen"),ne.addEventListener("release",()=>{ne=null})):!l&&ne&&(await ne.release(),ne=null)}catch{}}document.addEventListener("visibilitychange",()=>{if(document.visibilityState!=="visible"){try{at?.suspend(),window.speechSynthesis?.cancel()}catch{}Tl();return}lt&&(te(!0),kt(),I.srcObject&&I.paused&&I.play().catch(()=>{}))});let ut={on:!0,gain:null,timer:null,step:0,next:0,base:.26};try{ut.on=localStorage.getItem(y)!=="off"}catch{}let re=60/124/2,Ae=[293.66,311.13,369.99,392,440,466.16,523.25,587.33],He=[0,-1,1,0,2,-1,1,0,3,-1,4,3,2,1,0,-1,0,-1,1,0,2,-1,4,-1,5,4,3,2,1,-1,0,-1,4,-1,5,4,3,-1,2,-1,3,4,5,7,6,-1,5,-1,4,-1,3,2,1,-1,2,1,0,-1,-1,-1,0,-1,-1,-1],ue=[73.42,73.42,77.78,73.42],vt={},Gt=(l,h,f)=>bt(l,"bandpass",2600,2400,.07,h,f,1.2),Pe=[],An=()=>{try{Pe=speechSynthesis.getVoices()}catch{}};"speechSynthesis"in window&&(An(),speechSynthesis.onvoiceschanged=An);let dr=()=>setTimeout(()=>Hr(2700,850,.42,.07,"sine",140),40),gl=()=>vn([620,440,300],"square",.16,.1,.07),Fh=()=>vn([880,1320,1760],"square",.09,.015,.06),kh=()=>Hr(1500,160,.2,.12,"sawtooth"),E=()=>{if(!at||!(R.phase==="play"||R.phase==="count"))return;let l=at.currentTime;Gt(l,.12),Gt(l+.06,.09)},O=Math.PI,V="#120a18",Nn=[{mask:"#1f1f27",skin:"#d9a070",jacket:"#2b2b32",lapel:"#41414c",shirt:"#ece5d2",pants:"#2b3a67",glasses:1,chain:1},{mask:"#6a1a26",skin:"#b07448",jacket:"#3d4c25",lapel:"#506433",shirt:"#d8cfae",pants:"#3a3030",stripes:1},{mask:"#272352",skin:"#8a5a3a",jacket:"#7c1f1f",lapel:"#9a2c2c",shirt:"#222222",pants:"#1f2a44",glasses:1,tache:1},{mask:"#3d3d3d",skin:"#e8b48a",jacket:"#1f3550",lapel:"#2c4a72",shirt:"#f2f2f2",pants:"#2a2a2a",patch:1,chain:1}],un={mask:"#111116",skin:"#c88a5a",jacket:"#f1efe8",lapel:"#dcd8cc",shirt:"#c0162b",pants:"#ece9e0",glasses:1,chain:3,tache:2,hat:1,trim:"#ffcc33"},le=[{k:"chai",skin:"#c58a5a",hair:"#1a1410",top:"#f4f1e6",low:"#2f62a8",low2:"#3f8a4a",tache:1,say:"Chai lo, goli nahi!"},{k:"aunty",skin:"#e0a87c",hair:"#2a1a12",top:"#e83e8c",low:"#e83e8c",border:"#ffcc33",glasses:1,bun:1,say:"Arre baba, mat maaro!"},{k:"babu",skin:"#d29a6c",hair:"#151010",top:"#ffffff",low:"#55606e",tie:"#c81e2a",glasses:1,say:"Main sirf CA hoon!"},{k:"student",skin:"#a86c44",hair:"#120c08",top:"#ffcc22",low:"#2b3a67",cap:"#2255cc",say:"Kal exam hai!"}],fn=l=>({tex:q(l),mask:xn(l),aspect:l.width/l.height}),Se=null,Yt=l=>new ka(Object.assign({roughness:.85},l)),gi=l=>new Ks(l),_l,qi=(l,h,f)=>({kind:"rise",x:l,z:h,cover:f}),sa=(l,h)=>({kind:"side",z:l,opts:h}),o2=(l,h)=>({kind:"flip",x:l,z:h}),Xr={},Re=null,ra=new F,oa=new F,aa=new zt,Bh=new Lc,cp=.55,hp=2.5,up=2.65,ri=[],h2=new Eo(1,1).translate(0,.5,0),ca=()=>!!Re.card,ha=new F,m2=new F,wt={a:null,state:"off",hp:0,x:0,dir:1,fireT:0,aimT:0,flashT:0},bl=[],ms=2400,ua,Ns,fa,Yi=new Float32Array(ms*3),qr=new Float32Array(ms*3),da=new Float32Array(ms),_p=new Float32Array(ms),yp=new Float32Array(ms),Gh=0,Ml=[],Jn={light:null,sprite:null,t:1},Hh=[],M2=l=>[parseInt(l.slice(1,3),16)/255,parseInt(l.slice(3,5),16)/255,parseInt(l.slice(5,7),16)/255],Os=[],R2=[-4.6,0,4.6],Xh=2.8,de={list:[],order:[],idx:0,q:null,answers:[],correctIdx:0,state:"off",fbT:0,lastCorrect:[],correct:[0,0]};b("quizText").addEventListener("input",Sl),b("quizBuiltin").addEventListener("change",Sl);let Yh="",Ap=()=>R.p.slice(0,R.players).some(l=>l.mg>0),$i=()=>o[R.stage],Zh=l=>l.shots?Math.round(l.hits*100/l.shots):0,J2=["ovMenu","ovHow","ovModes","ovScene","ovQuiz","ovIntro","ovResult","ovPause","ovName","ovBoard"],Pp=0,Kh=!1,jh=l=>String(l).replace(/[&<>"']/g,h=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[h]),Zi={step:0,ctx:null},Q2=[["\u270B","Show your hand","Face the camera, hand at chest height, about an arm's length away"],["\u{1F449}","Finger gun, thumb up","Point your finger at the screen with your thumb up. That loads the gun"],["\u{1F4A5}","Drop your thumb = fire","Snap your thumb down. Lift it again to reload"]],ty=[["\u{1F446}","Tap = fire","Tap or click on a goon to shoot it"],["\u{1F64B}","Spare the hostages","No mask and hands up? Don't shoot!"],["\u{1F3A8}","Watch for paint","A goon with a red ring is about to splat you"]],Op=l=>x+"."+l;b("nameForm").addEventListener("submit",l=>{l.preventDefault();let h=Fp(R.scene),f=[],_=new Date().toISOString().slice(0,10),P=R.players===2;for(let U=0;U<R.players;U++){let G=(b("nameIn"+U).value.trim()||(P?`Player ${U+1}`:"Player")).slice(0,18),H=Date.now()+U;h.push({id:H,name:G,score:R.p[U].score,acc:Zh(R.p[U]),two:P,date:_}),f.push(H)}h.sort((U,G)=>G.score-U.score||G.acc-U.acc||U.id-G.id);try{localStorage.setItem(Op(R.scene),JSON.stringify(h.slice(0,10)))}catch{}ga(f)}),b("btnCam").onclick=he,b("btnMouse").onclick=ht,b("btnLb").onclick=()=>ga([],"godown"),b("btnLb2").onclick=()=>ga([],R.scene),b("btnMusic").onclick=()=>{kt(),Dn(!ut.on)},b("btnMusic").textContent=ut.on?"\u{1F3B5}":"\u{1F507}",b("btnGo").onclick=X2,b("btnNext").onclick=Z2,b("btnAgain").onclick=()=>{if(!lt)return yi("ovMenu");R.scene!==b("btnAgain").dataset.k&&zh(b("btnAgain").dataset.k),Jh()},b("btnModes").onclick=_r,b("btnHow").onclick=Dp,b("btnHowGo").onclick=_r,b("btnTrig").onclick=()=>{let l=Object.keys(W);Up(l[(l.indexOf(en)+1)%l.length])},Up(en),b("btnSceneBack").onclick=_r,document.querySelectorAll("#lbTabs button").forEach(l=>l.onclick=()=>ga([],l.dataset.lb)),document.querySelectorAll("[data-players]").forEach(l=>l.onclick=()=>ny(Number(l.dataset.players))),document.querySelectorAll("[data-scene]").forEach(l=>l.onclick=()=>iy(l.dataset.scene)),b("btnPause").onclick=Tl,b("btnResume").onclick=Tp,b("btnRestart").onclick=()=>{yl(),b("splats").innerHTML="",Jh()},b("btnQuit").onclick=$h,b("btnIntroBack").onclick=$h,b("btnResQuit").onclick=$h,b("btnSkip").onclick=()=>ga([],R.scene),addEventListener("keydown",l=>{l.key!=="Escape"&&l.key!=="p"||(R.phase==="pause"?Tp():Tl())}),b("btnQuizEdit").onclick=k2,b("btnQuizSave").onclick=B2,b("btnQuizBack").onclick=_r;let kp={},tu=l=>(l.streak>=c?'<span class="streak">\u{1F525}x2</span>':"")+(l.mg>0?`<span class="streak">\u{1F52B} ${Math.ceil(l.mg)}s</span>`:""),eu=1.5,Bp=performance.now();async function cy(){try{await Promise.race([document.fonts.load("800 40px 'Baloo 2'"),new Promise(f=>setTimeout(f,1500))]),await Promise.race([document.fonts.ready,new Promise(f=>setTimeout(f,1500))])}catch{}nt=new Na({canvas:B,antialias:!0,powerPreference:"high-performance"});let l=matchMedia("(pointer:coarse)").matches,h=(navigator.hardwareConcurrency||4)<=4;if(nt.setPixelRatio(Math.min(devicePixelRatio,l?1.25:1.75)),nt.setSize(innerWidth,innerHeight,!1),nt.toneMapping=Va,u2(),nt.toneMappingExposure=Re.exposure,!h)try{ct=new kc(nt),ct.addPass(new Bc(K,it)),ct.addPass(new Uo(new zt(innerWidth/2,innerHeight/2),.5,.4,.82)),ct.addPass(new zc),ct.setSize(innerWidth,innerHeight)}catch{ct=null}addEventListener("resize",()=>{fp(),nt.setSize(innerWidth,innerHeight,!1),ct?.setSize(innerWidth,innerHeight)}),b("status").textContent="",b("btnCam").disabled=b("btnMouse").disabled=!1,requestAnimationFrame(zp)}cy(),"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost"||location.hostname==="127.0.0.1")&&addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));let _a=null;addEventListener("beforeinstallprompt",l=>{l.preventDefault(),_a=l,b("btnInstall").classList.remove("hidden")}),addEventListener("appinstalled",()=>b("btnInstall").classList.add("hidden")),b("btnInstall").onclick=async()=>{_a&&(_a.prompt(),await _a.userChoice,_a=null,b("btnInstall").classList.add("hidden"))};let hy=matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches||navigator.standalone;Ut&&!hy&&b("iosHint").classList.remove("hidden")}
