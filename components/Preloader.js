"use client";
import { useEffect, useState } from "react";

const flashImages = [
  "/flash1.jpg",
  "/flash2.jpg",
  "/flash3.jpg",
  "/flash4.jpg",
  "/flash5.jpg",
];

const cornerObjects = [
  { src: "/flash6.png", style: { top: "8%", left: "52%", width: 140, height: 140, borderRadius: 16, transform: "rotate(-12deg)" } },
  { src: "/flash7.png", style: { top: "10%", right: "6%", width: 110, height: 110, borderRadius: 12, transform: "rotate(8deg)" } },
  { src: "/flash8.png", style: { bottom: "12%", left: "54%", width: 120, height: 120, borderRadius: 16, transform: "rotate(15deg)" } },
  { src: "/flash9.png", style: { bottom: "8%", right: "4%", width: 100, height: 100, borderRadius: 12, transform: "rotate(-6deg)" } },
];

export default function Preloader({ onComplete }) {
  const [phase, setPhase] = useState("flash");
  const [flashIndex, setFlashIndex] = useState(0);
  const [objectsVisible, setObjectsVisible] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    let count = 0;
    const totalFlashes = flashImages.length * 3;
    const flashInterval = setInterval(() => {
      count++;
      setFlashIndex(count % flashImages.length);
      if (count >= totalFlashes) {
        clearInterval(flashInterval);
        setPhase("reveal");
        setObjectsVisible(true);
        setTimeout(() => {
          setFadeOut(true);
          setTimeout(() => onComplete(), 700);
        }, 600);
      }
    }, 100);

    return () => clearInterval(flashInterval);
  }, []);

  return (
    <>
      {/* Preloader overlay */}
      <div
        className="fixed inset-0 z-[9999]"
        style={{
          background: phase === "flash"
            ? (flashIndex % 2 === 0 ? "#0e0e0e" : "#f8f7f4")
            : "#0e0e0e",
          opacity: fadeOut ? 0 : 1,
          transition: fadeOut ? "opacity 0.7s ease" : "background 0.05s step-start",
          pointerEvents: fadeOut ? "none" : "all",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Centered flashing image */}
        {phase === "flash" && (
          <img
            key={flashIndex}
            src={flashImages[flashIndex]}
            alt=""
            style={{
              maxHeight: "65vh",
              maxWidth: "65vw",
              objectFit: "contain",
              borderRadius: 8,
            }}
          />
        )}

        {/* Namuunaa wordmark */}
        <div className="absolute bottom-10 left-12 font-serif text-[0.75rem] tracking-[0.3em] uppercase text-[#9a9a97]">
          Namuunaa
        </div>
      </div>

      {/* 4 corner objects — persist on hero after preloader fades */}
      {objectsVisible && cornerObjects.map((obj, i) => (
        <div
          key={i}
          className="fixed z-[9998] overflow-hidden"
          style={{
            ...obj.style,
            opacity: fadeOut ? 1 : 1,
            transition: `opacity 0.3s ease ${i * 0.06}s`,
          }}
        >
          <img
            src={obj.src}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      ))}
    </>
  );
}