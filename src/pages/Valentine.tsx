import { useState, useEffect, useCallback, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { CloudDecoration } from "@/components/CloudDecoration";

const Valentine = () => {
  const [searchParams] = useSearchParams();
  const toName = searchParams.get("to") || "Sweetheart";
  const fromName = searchParams.get("from") || "Someone who loves you";

  const [accepted, setAccepted] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [isPositioned, setIsPositioned] = useState(false);
  const successVideoRef = useRef<HTMLVideoElement>(null);

  // Auto-play success video when accepted
  useEffect(() => {
    if (accepted && successVideoRef.current) {
      successVideoRef.current.currentTime = 0;
      successVideoRef.current.play().catch(error => console.log("Video play failed:", error));
    }
  }, [accepted]);

  // Randomize No button position
  const moveNoButton = useCallback(() => {
    const padding = 100;
    const buttonWidth = 120;
    const buttonHeight = 50;

    const maxX = window.innerWidth - buttonWidth - padding;
    const maxY = window.innerHeight - buttonHeight - padding;

    const x = Math.max(padding, Math.random() * maxX);
    const y = Math.max(padding, Math.random() * maxY);

    setNoButtonPosition({ x, y });
    setIsPositioned(true);
  }, []);

  // Initialize position on mount
  useEffect(() => {
    moveNoButton();
  }, [moveNoButton]);

  const handleYes = () => {
    setAccepted(true);
  };

  return (
    <div className="fixed inset-0 overflow-hidden">
      {/* Video Background - Initial */}
      <video
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${accepted ? "opacity-0" : "opacity-100"
          }`}
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/videos/boat-proposal.mp4" type="video/mp4" />
      </video>

      {/* Video Background - Success */}
      <video
        ref={successVideoRef}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${accepted ? "opacity-100" : "opacity-0"
          }`}
        loop
        playsInline
      >
        <source src="/videos/bridge-success.mp4" type="video/mp4" />
      </video>

      {/* Fallback gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-background -z-10" />

      {!accepted && (
        <>
          {/* Clouds Layer */}
          <div className="absolute bottom-0 left-0 right-0 h-[50vh] z-10 pointer-events-none overflow-hidden">
            {/* Large center cloud */}
            <div className="absolute bottom-[-10vh] left-1/2 -translate-x-1/2 w-[150vw] md:w-[120vw] h-[60vh] text-white/90 drop-shadow-2xl">
              <CloudDecoration className="w-full h-full filter blur-[1px]" />
            </div>

            {/* Side clouds for depth */}
            <div className="absolute bottom-[-5vh] left-[-20%] w-[80vw] h-[40vh] text-white/80 drop-shadow-xl">
              <CloudDecoration className="w-full h-full filter blur-[2px]" />
            </div>
            <div className="absolute bottom-[-5vh] right-[-20%] w-[80vw] h-[40vh] text-white/80 drop-shadow-xl">
              <CloudDecoration className="w-full h-full filter blur-[2px]" />
            </div>

            {/* Foreground accent clouds */}
            <div className="absolute bottom-[-15vh] left-[10%] w-[40vw] h-[30vh] text-white/60">
              <CloudDecoration className="w-full h-full filter blur-[3px]" />
            </div>
          </div>

          {/* Cloud Card */}
          <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center pb-12 px-4 z-20">
            <div className="clay-card rounded-blob p-8 md:p-12 max-w-lg w-full text-center relative">
              {/* Question State */}
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
                Will you be my Valentine,{" "}
                <span className="text-primary">{toName}</span>?
              </h1>

              <div className="flex justify-center">
                <button
                  onClick={handleYes}
                  className="clay-button bg-primary text-primary-foreground font-bold py-4 px-10 rounded-button text-xl hover:opacity-90 transition-all"
                >
                  YES! 💕
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* The Dodging No Button */}
      {!accepted && isPositioned && (
        <button
          onMouseEnter={moveNoButton}
          onTouchStart={moveNoButton}
          style={{
            position: "fixed",
            left: noButtonPosition.x,
            top: noButtonPosition.y,
            zIndex: 50,
          }}
          className="clay-button bg-card text-foreground font-bold py-3 px-8 rounded-button text-lg transition-all duration-0"
        >
          No
        </button>
      )}
    </div>
  );
};

export default Valentine;
