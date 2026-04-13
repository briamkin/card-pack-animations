export const LIGHTNING_VERT = `attribute vec2 aPosition; void main(){gl_Position=vec4(aPosition,0.0,1.0);}`;

export const LIGHTNING_FRAG = `
precision mediump float;
uniform vec2 iResolution;
uniform float iTime;
uniform float uIntensity;
uniform float uScale;

float hash12(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}

mat2 rot(float t){float c=cos(t),s=sin(t);return mat2(c,-s,s,c);}

float noise(vec2 p){
  vec2 ip=floor(p),fp=fract(p);
  float a=hash12(ip),b=hash12(ip+vec2(1,0)),c=hash12(ip+vec2(0,1)),d=hash12(ip+vec2(1,1));
  vec2 t=smoothstep(0.0,1.0,fp);
  return mix(mix(a,b,t.x),mix(c,d,t.x),t.y);
}

float fbm(vec2 p){
  float v=0.0,a=0.5;
  for(int i=0;i<6;i++){v+=a*noise(p);p*=rot(0.45);p*=2.0;a*=0.5;}
  return v;
}

float bolt(vec2 uv, float time, float size, float angle){
  vec2 warped=rot(angle)*(uv/max(size,0.05));
  warped+=2.0*fbm(warped+0.8*time)-1.0;
  float d=abs(warped.x);
  float flicker=mix(0.0,0.025,hash12(vec2(time*3.0,size)));
  return pow(flicker/max(d,0.001),1.5)+pow(max(0.0,0.008/d),1.8)*0.4;
}

void main(){
  vec2 uv=gl_FragCoord.xy/iResolution.xy;
  uv=2.0*uv-1.0;
  uv.x*=iResolution.x/iResolution.y;

  vec3 col=vec3(0.0);

  float boltSize=mix(0.06,0.4,uScale);
  float maskRadius=mix(0.12,0.7,uScale);
  float threshold=1.0-uScale;

  float posAngles[8];
  posAngles[0]=0.0; posAngles[1]=0.8; posAngles[2]=1.9; posAngles[3]=2.7;
  posAngles[4]=3.5; posAngles[5]=4.4; posAngles[6]=5.2; posAngles[7]=5.9;

  float boltDirs[8];
  boltDirs[0]=0.4; boltDirs[1]=2.1; boltDirs[2]=4.7; boltDirs[3]=1.2;
  boltDirs[4]=3.6; boltDirs[5]=5.5; boltDirs[6]=0.9; boltDirs[7]=2.8;

  for(int i=0;i<8;i++){
    float fi=float(i);
    float rad=0.05+0.08*hash12(vec2(fi,3.7));
    vec2 center=vec2(cos(posAngles[i]),sin(posAngles[i]))*rad;
    center+=0.04*vec2(sin(iTime*3.0+fi*1.3),cos(iTime*2.5+fi*0.9));

    float flickerPhase=hash12(vec2(fi+0.1,floor(iTime*10.0+fi*0.7)));
    float visible=step(threshold,flickerPhase);

    float mask=1.0-smoothstep(maskRadius*0.5,maskRadius,length(uv-center));

    float dir=boltDirs[i]+0.3*sin(iTime*2.0+fi*4.0);

    float b=bolt(uv-center,iTime+fi*1.1,boltSize,dir);
    col+=vec3(0.5,0.7,1.0)*b*mask*visible;
  }

  float mainFade=smoothstep(0.7,1.0,uScale);
  if(mainFade>0.01){
    vec2 mainUV=uv;
    mainUV+=2.0*fbm(mainUV+0.8*iTime)-1.0;
    float d=abs(mainUV.x);
    float flk=mix(0.0,0.04,hash12(vec2(iTime*3.0,99.0)));
    float mainB=pow(flk/max(d,0.001),1.5)+pow(max(0.0,0.015/d),1.8)*0.6;
    col+=vec3(0.6,0.5,1.0)*mainB*mainFade*2.0;
  }

  col*=uIntensity;
  gl_FragColor=vec4(col,1.0);
}
`;

export interface LightningController {
  setIntensity(value: number): void;
  setScale(value: number): void;
  start(): void;
  stop(): void;
  dispose(): void;
}

export interface LightningOptions {
  width?: number;
  height?: number;
}

export function initLightningGL(
  canvas: HTMLCanvasElement,
  options?: LightningOptions,
): LightningController | null {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: false });
  if (!gl) return null;

  if (options?.width) canvas.width = options.width;
  else canvas.width = canvas.offsetWidth || 400;
  if (options?.height) canvas.height = options.height;
  else canvas.height = canvas.offsetHeight || 400;

  function compile(src: string, type: number) {
    const s = gl!.createShader(type)!;
    gl!.shaderSource(s, src);
    gl!.compileShader(s);
    return s;
  }

  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(LIGHTNING_VERT, gl.VERTEX_SHADER));
  gl.attachShader(prog, compile(LIGHTNING_FRAG, gl.FRAGMENT_SHADER));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPosition');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'iResolution');
  const uTime = gl.getUniformLocation(prog, 'iTime');
  const uInt = gl.getUniformLocation(prog, 'uIntensity');
  const uScaleLoc = gl.getUniformLocation(prog, 'uScale');

  let intensity = 1.0;
  let scale = 0.3;
  let rafId = 0;
  let active = false;
  let startTime = 0;

  function loop() {
    if (!active) return;
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.uniform2f(uRes, canvas.width, canvas.height);
    gl!.uniform1f(uTime, (performance.now() - startTime) / 1000);
    gl!.uniform1f(uInt, intensity);
    gl!.uniform1f(uScaleLoc, scale);
    gl!.drawArrays(gl!.TRIANGLES, 0, 6);
    rafId = requestAnimationFrame(loop);
  }

  return {
    setIntensity(v: number) { intensity = v; },
    setScale(v: number) { scale = v; },
    start() {
      if (active) return;
      active = true;
      startTime = performance.now();
      rafId = requestAnimationFrame(loop);
    },
    stop() {
      active = false;
      cancelAnimationFrame(rafId);
      gl!.clearColor(0, 0, 0, 0);
      gl!.clear(gl!.COLOR_BUFFER_BIT);
    },
    dispose() {
      active = false;
      cancelAnimationFrame(rafId);
      gl!.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
