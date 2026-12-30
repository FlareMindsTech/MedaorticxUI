import React, { useEffect } from "react";

const CinematicIntro = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="cinematic-intro fixed inset-0 z-[9999] bg-white flex items-center justify-center overflow-hidden">

      {/* Background glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-cyan-100/30 blur-3xl" />

      {/* Medical tech particles */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-[25%] left-[20%] w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
        <div className="absolute top-[65%] left-[75%] w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <div className="absolute top-[35%] right-[20%] w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
      </div>

      {/* Logo */}
      <div className="cinematic-logo relative z-10">
        <div className="bg-white rounded-3xl px-8 sm:px-10 py-7 sm:py-8 shadow-[0_20px_80px_rgba(6,182,212,0.15)] border border-slate-100 flex flex-col items-center gap-4">
          <img
            src="/logo-nav.png?v=2"
            alt="MedAorticX Healthtek"
            width="640"
            height="93"
            className="w-[280px] sm:w-[400px] h-auto object-contain"
          />
          <div className="w-40 sm:w-52 h-1 rounded-full bg-slate-100 overflow-hidden">
            <div className="cinematic-progress w-full h-full rounded-full bg-gradient-to-r from-[#0B2545] via-[#0D859C] to-[#0D9488]" />
          </div>
        </div>
      </div>

    </div>
  );
};

export default CinematicIntro;