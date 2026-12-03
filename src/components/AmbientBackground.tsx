import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useDeviceCapability } from '../hooks/useDeviceCapability';

const VERTEX_SHADER = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FRAGMENT_SHADER = `
precision mediump float;
uniform vec2 r;
uniform float t,s;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);
}
float fb(vec2 p){
  float v=0.,a=.5;
  for(int i=0;i<4;i++){v+=a*n(p);p*=2.;a*=.5;}
  return v;
}
void main(){
  vec2 p=(gl_FragCoord.xy-.5*r)/min(r.x,r.y);
  float tt=t*.05+s*.9;
  vec2 q=vec2(fb(p*1.2+tt),fb(p*1.2-tt+4.));
  float f=fb(p*1.1+q*1.6+tt);
  vec3 cr=vec3(.969,.949,.918),pe=vec3(.9,.78,.58),sg=vec3(.83,.86,.78),sn=vec3(.92,.84,.7);
  vec3 c=mix(cr,pe,smoothstep(.35,.8,f)*.75);
  c=mix(c,sg,smoothstep(.45,.9,q.x)*.5);
  c=mix(c,sn,smoothstep(.5,.9,q.y)*.4);
  c=mix(c,cr,.3);
  gl_FragColor=vec4(c,1.);
}`;

export const AmbientBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const { isFinePointer, isLowPower } = useDeviceCapability();
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    if (isLowPower) {
      setUseFallback(true);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      antialias: false,
      alpha: false,
      powerPreference: 'low-power',
    });

    if (!gl) {
      setUseFallback(true);
      return;
    }

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setUseFallback(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setUseFallback(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setUseFallback(true);
      return;
    }

    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const locA = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(locA);
    gl.vertexAttribPointer(locA, 2, gl.FLOAT, false, 0, 0);

    const ur = gl.getUniformLocation(program, 'r');
    const ut = gl.getUniformLocation(program, 't');
    const us = gl.getUniformLocation(program, 's');

    const getScrollRatio = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight || 1;
      return Math.max(0, Math.min(1, window.scrollY / max));
    };

    const resize = () => {
      const scale = isFinePointer ? 0.42 : 0.28;
      canvas.width = Math.max(2, Math.floor(window.innerWidth * scale));
      canvas.height = Math.max(2, Math.floor(window.innerHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = (ms: number) => {
      gl.uniform2f(ur, canvas.width, canvas.height);
      gl.uniform1f(ut, ms * 0.001);
      gl.uniform1f(us, getScrollRatio());
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setUseFallback(true);
    };
    canvas.addEventListener('webglcontextlost', onContextLost);

    let rafId = 0;
    let lastDraw = 0;
    const frameInterval = isFinePointer ? 42 : 66; // ~24fps desktop, ~15fps mobile (slow ambient drift)

    const onScrollStatic = () => draw(2000);

    if (reducedMotion) {
      draw(2000);
      window.addEventListener('scroll', onScrollStatic, { passive: true });
    } else {
      const loop = (now: number) => {
        if (!document.hidden && now - lastDraw >= frameInterval) {
          lastDraw = now;
          draw(now);
        }
        rafId = window.requestAnimationFrame(loop);
      };
      draw(0);
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScrollStatic);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [isFinePointer, isLowPower, reducedMotion]);

  if (useFallback) {
    return <div className="bg-fallback" aria-hidden="true" />;
  }

  return (
    <>
      <div className="bg-fallback" aria-hidden="true" />
      <canvas ref={canvasRef} id="bg" aria-hidden="true" />
    </>
  );
};
