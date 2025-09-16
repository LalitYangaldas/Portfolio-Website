import { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Preload, useGLTF, Environment } from '@react-three/drei';
import CanvasLoader from '../Loader';
import { useState } from 'react';

const Computers = ({ isMobile }) => {
  const computer = useGLTF('/desktop_pc/scene.gltf');

  return (
    <group>
      {/* Ambient light for soft base illumination */}
      <ambientLight intensity={0.5} />

      {/* Soft directional light from front-left */}
      <directionalLight
        position={[-10, 10, 5]}
        intensity={2}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* Fill light from the right to reduce shadows */}
      <directionalLight
        position={[10, 5, 5]}
        intensity={1.5}
        color="#d6d6ff"
      />

      {/* Top light to illuminate the top of the case */}
      <directionalLight
        position={[0, 10, 0]}
        intensity={1}
        color="#ffffff"
      />

      {/* Spotlight focused on the front of the PC */}
      <spotLight
        position={[-5, 0, -10]}
        angle={0.3}
        penumbra={1}
        intensity={3}
        color="#ffffff"
        castShadow
        shadow-mapSize={1024}
        target={computer.scene} // Optional: aim at the model
      />

      {/* Attach target to ensure spotlight points at the model */}
      <primitive
        object={computer.scene}
        scale={isMobile ? 0.7 : 0.75}
        position={isMobile ? [0, -3, -2.2] : [-4, -3.25, -1.5]}  // ✅ Fixed
        rotation={[-0.01, -0.2, -0.1]}
      />
    </group>
  );
};

const ComputerCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 500px)');

    setIsMobile(mediaQuery.matches);

    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches);
    }

    mediaQuery.addEventListener('change', handleMediaQueryChange);

    return () => {
      mediaQuery.removeEventListener('change', handleMediaQueryChange);
    }
  }, [])

  return (
    <Canvas
      frameloop="demand"
      shadows
      camera={{ position: [20, 3, 5], fov: 25 }}
      gl={{
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
        onContextLost: () => console.log('Context lost, attempting to recover...'),
      }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Computers isMobile={isMobile} />
        {/* Realistic environment reflection (adds bounce light) */}
        <Environment preset="studio" />
      </Suspense>
      <Preload all />
    </Canvas>
  );
};

export default ComputerCanvas;