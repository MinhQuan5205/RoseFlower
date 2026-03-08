import React, { Suspense, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Stars,
  Float,
  Environment,
  ContactShadows,
  Text,
  Sparkles,
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { easing } from "maath";

// Hook để detect responsive size
const useResponsive = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isSmallMobile, setIsSmallMobile] = useState(window.innerWidth <= 480);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsSmallMobile(window.innerWidth <= 480);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return { isMobile, isSmallMobile };
};

// Import Model đã được bạn sửa màu ĐỎ rực rỡ
import { Model as FlowerBouquet } from "./Flower_bouquet";

function AnimatedBouquet({ bloom }) {
  const groupRef = useRef();
  useFrame((state, delta) => {
    const s = bloom * 1.5;
    if (groupRef.current) {
      easing.damp3(groupRef.current.scale, [s, s, s], 0.2, delta);
      groupRef.current.rotation.y += delta * 0.15;
    }
  });
  return (
    <group ref={groupRef} scale={0}>
      <FlowerBouquet />
    </group>
  );
}

function Scene({ bloom, setBloom, isWatering, audioRef, isMobile, isSmallMobile }) {
  useFrame((state, delta) => {
    if (isWatering && bloom < 1) {
      setBloom((prev) => Math.min(prev + delta * 0.3, 1));
    }
  });

  // Get responsive values
  const textSize = isSmallMobile ? 0.25 : isMobile ? 0.35 : 0.4;
  const textMaxWidth = isSmallMobile ? 6 : isMobile ? 8 : 10;

  return (
    <>
      <Stars
        radius={100}
        depth={50}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />
      <Environment preset="night" />
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <AnimatedBouquet bloom={bloom} />
        {bloom > 0.5 && (
          <Sparkles
            count={150}
            scale={6}
            size={4}
            color="#ffd700"
            speed={0.5}
          />
        )}
      </Float>
      <EffectComposer disableNormalPass>
        {/* Threshold = 1.1 để giữ màu đỏ rực rỡ cho Hương */}
        <Bloom
          luminanceThreshold={1.1}
          mipmapBlur
          intensity={0.6}
          radius={0.4}
        />
      </EffectComposer>
      <Text
        position={[0, -4, 0]}
        fontSize={textSize}
        color="#fceaff"
        textAlign="center"
        maxWidth={textMaxWidth}
      >
        {bloom < 1
          ? "Nhấn Giữ Để Thắp Sáng Hoa"
          : "Chúc HƯƠNG 8/3 Đạt Được Tất Cả NHÁ !!!!!"}
      </Text>
    </>
  );
}

export default function App() {
  const [bloom, setBloom] = useState(0);
  const [isWatering, setIsWatering] = useState(false);
  const [audioStarted, setAudioStarted] = useState(false);
  const audioRef = useRef(null);
  const { isMobile, isSmallMobile } = useResponsive();

  useEffect(() => {
    const audio = new Audio("/romantic-music.mp3");
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;
    
    return () => {
      if (audio) {
        audio.pause();
        audio.src = "";
      }
    };
  }, []);

  // Start audio on first user interaction
  const handleAudioStart = () => {
    if (!audioStarted && audioRef.current) {
      audioRef.current.play().catch((err) => {
        console.error("Audio play failed:", err);
      });
      setAudioStarted(true);
      console.log("🎵 Nhạc đã phát xuyên suốt!");
    }
  };

  const handleMouseDown = () => {
    handleAudioStart();
    !isMobile && setIsWatering(true);
  };

  const handleMouseUp = () => {
    setIsWatering(false);
  };

  const handleTouchStart = (e) => {
    e.preventDefault();
    handleAudioStart();
    setIsWatering(true);
  };

  const handleTouchEnd = (e) => {
    e.preventDefault();
    setIsWatering(false);
  };

  // Get responsive camera position
  const cameraPos = isSmallMobile 
    ? [0, 2.5, 15] 
    : isMobile 
    ? [0, 2, 13] 
    : [0, 2, 12];

  const cameraFov = isSmallMobile ? 50 : isMobile ? 48 : 45;

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background:
          "radial-gradient(circle at center, #1a0b2e 0%, #050110 100%)",
        cursor: isMobile ? "default" : "pointer",
        touchAction: "none",
        position: "fixed",
        top: 0,
        left: 0,
        overflow: "hidden",
      }}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <Canvas 
        camera={{ position: cameraPos, fov: cameraFov }}
        dpr={Math.min(window.devicePixelRatio, 2)}
        style={{ width: "100%", height: "100%" }}
      >
        <Suspense fallback={null}>
          <Scene
            bloom={bloom}
            setBloom={setBloom}
            isWatering={isWatering}
            audioRef={audioRef}
            isMobile={isMobile}
            isSmallMobile={isSmallMobile}
          />
        </Suspense>
        <OrbitControls 
          enableZoom={false}
          enablePan={!isMobile}
          enableRotate={true}
          autoRotate={false}
        />
        <ContactShadows
          position={[0, -4.5, 0]}
          opacity={0.4}
          scale={isMobile ? 15 : 20}
          blur={2}
        />
      </Canvas>
    </div>
  );
}
