import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Image, Lightformer, RoundedBox } from '@react-three/drei';
import { Group, MathUtils } from 'three';
import { projects } from '@/data/portfolio';

function Installation({ onReady }: { onReady: () => void }) {
  const group = useRef<Group>(null);
  const { size } = useThree();
  const mobile = size.width < 700;
  const pointer = useRef({ x: 0, y: 0 });
  // 3D material palette is read from the shared design-system tokens.
  const [palette] = useState(() => {
    const css = getComputedStyle(document.documentElement);
    return { frame: css.getPropertyValue('--scene-frame').trim(), light: css.getPropertyValue('--scene-light').trim(), glass: css.getPropertyValue('--scene-glass').trim() };
  });
  useEffect(() => {
    onReady();
    const move = (e: MouseEvent) => { pointer.current = { x: e.clientX / window.innerWidth * 2 - 1, y: e.clientY / window.innerHeight * 2 - 1 }; };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, [onReady]);
  const layers = useMemo(() => [
    { src: projects[1].small, x: 0.65, y: 0.05, z: 0.5, w: 4.4, h: 3.05, r: -0.04 },
    { src: projects[0].small, x: -1.65, y: 0.9, z: -0.65, w: 1.75, h: 2.5, r: 0.09 },
    { src: projects[3].small, x: 2.7, y: -0.9, z: 1.2, w: 1.55, h: 2.15, r: -0.08 },
    { src: projects[4].small, x: 2.05, y: 1.6, z: -1.2, w: 2.4, h: 1.55, r: -0.07 },
  ], []);
  useFrame(({ clock, camera }, rawDelta) => {
    if (!group.current) return;
    const dt = Math.min(rawDelta, 0.05);
    const scroll = Math.min(window.scrollY / window.innerHeight, 1.3);
    const factor = 1 - Math.exp(-2.5 * dt);
    group.current.rotation.y = MathUtils.lerp(group.current.rotation.y, pointer.current.x * 0.13 - 0.13 + scroll * 0.22, factor);
    group.current.rotation.x = MathUtils.lerp(group.current.rotation.x, pointer.current.y * 0.06 + 0.03, factor);
    group.current.position.y = MathUtils.lerp(group.current.position.y, Math.sin(clock.elapsedTime * 0.35) * 0.045 + scroll * 0.7, factor);
    camera.position.z = MathUtils.lerp(camera.position.z, (mobile ? 10.8 : 8) + scroll * 2.8, factor);
    group.current.children.forEach((child, i) => { const layer = layers[i]; if (layer) child.position.z = layer.z + scroll * (i - 1) * 0.6; });
  });
  return <>
    <ambientLight intensity={0.65} />
    <directionalLight position={[3, 4, 5]} intensity={3} />
    <Environment resolution={128}>
      <Lightformer intensity={3} color={palette.light} position={[0, 4, 4]} scale={[8, 2, 1]} />
      <Lightformer intensity={2} color={palette.light} position={[-4, 1, 2]} rotation-y={Math.PI / 3} scale={[2, 7, 1]} />
    </Environment>
    <group ref={group} position={[mobile ? -0.2 : 0.45, 0, 0]}>
      {layers.slice(0, mobile ? 3 : 4).map((p, i) => <group key={p.src} position={[p.x, p.y, p.z]} rotation={[0, i === 2 ? -0.12 : 0.04, p.r]}>
        <RoundedBox args={[p.w + 0.11, p.h + 0.11, 0.13]} radius={0.025} smoothness={2} position-z={-0.08}>
          <meshStandardMaterial color={palette.frame} metalness={0.85} roughness={0.24} />
        </RoundedBox>
        <Image url={p.src} scale={[p.w, p.h]} position-z={0.006} toneMapped={false} />
        {i === 0 && <mesh position-z={0.03}><planeGeometry args={[p.w, p.h]} /><meshPhysicalMaterial color={palette.glass} metalness={0.05} roughness={0.05} transparent opacity={0.04} clearcoat={1} depthWrite={false} /></mesh>}
      </group>)}
    </group>
  </>;
}
export default function PhotoInstallation({ onReady }: { onReady: () => void }) {
  return <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 8], fov: 40 }} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }} onCreated={({ gl }) => { gl.domElement.addEventListener('webglcontextlost', () => gl.setAnimationLoop(null)); }}>
    <Suspense fallback={null}><Installation onReady={onReady} /></Suspense>
  </Canvas>;
}
