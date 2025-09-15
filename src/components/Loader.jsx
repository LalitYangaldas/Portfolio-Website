import { Html, useProgress } from '@react-three/drei';

const CanvasLoader = () => {
  const { progress } = useProgress();
  return (
    <Html>
      <div style={{
        color: '#2DDC94',
        fontSize: '18px',
        textAlign: 'center',
        marginTop: '2em',
      }}>
        Loading model... {Math.round(progress)}%
      </div>
    </Html>
  );
};

export default CanvasLoader;