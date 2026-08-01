"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const FadeIn = ({ children, delay = 0, direction = "up", className = "" }: { children: React.ReactNode, delay?: number, direction?: "up" | "down" | "left" | "right" | "none", className?: string }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (ref.current) observer.unobserve(ref.current);
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const getTransform = () => {
    if (isVisible) return "translate-x-0 translate-y-0 scale-100 opacity-100";
    switch (direction) {
      case "up": return "translate-y-12 scale-95 opacity-0";
      case "down": return "-translate-y-12 scale-95 opacity-0";
      case "left": return "translate-x-12 scale-95 opacity-0";
      case "right": return "-translate-x-12 scale-95 opacity-0";
      case "none": return "scale-95 opacity-0";
      default: return "translate-y-12 scale-95 opacity-0";
    }
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out w-full ${getTransform()} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default function LetterPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-[#D57574] overflow-x-hidden">
      <div className="w-full max-w-md mx-auto flex flex-col items-center gap-12 py-12 px-6">

        {/* Bagian 1: Surat Terbuka */}
        <section className="w-full flex flex-col items-center py-12" id="surat-terbuka">
          <div className="w-full max-w-sm flex flex-col items-center px-4">

            <FadeIn delay={100} direction="down">
              {/* Top Text */}
              <div className="text-center text-[#FFFFFF] text-lg font-normal font-serif leading-relaxed mt-4 max-w-[260px] mx-auto">
                TO MY FAVORITE HELLO AND HARDEST GOODBYE
              </div>
            </FadeIn>

            <FadeIn delay={300} direction="none">
              {/* Name */}
              <div className="text-center text-[#FFFFFF] text-6xl font-normal mt-4" style={{ fontFamily: 'var(--font-yellowtail)' }}>
                cica
              </div>
            </FadeIn>

            <FadeIn delay={500} direction="up">
              {/* Subtitle */}
              <div className="text-center text-[#FFFFFF] text-lg font-normal font-serif mt-10">
                HAPPY GIRLFRIEND DAY, LOVE
              </div>
            </FadeIn>

            <FadeIn delay={700} direction="none">
              {/* Image (Surat Buka) */}
              <div className="relative w-full max-w-[320px] aspect-square mt-6 mb-12 mx-auto">
                <Image
                  src="/surat_buka.png"
                  alt="Surat Terbuka"
                  fill
                  className="object-contain drop-shadow-lg"
                  priority
                />
              </div>
            </FadeIn>

            <FadeIn delay={900} direction="up" className="flex justify-center">
              {/* Button */}
              <div className="bg-[#AD3533] rounded-full px-12 py-3 flex items-center justify-center mb-4 shadow-md">
                <span className="text-[#FFFFFF] text-3xl font-normal font-serif">I love you</span>
              </div>
            </FadeIn>

          </div>
        </section>
      </div>

      {/* Bagian 2: Video */}
      <section className="w-full bg-black shadow-lg flex justify-center items-center" id="video">
        <FadeIn delay={200} direction="none">
          <video
            className="w-full max-h-[80vh] object-contain block"
            controls
            playsInline
            preload="metadata"
          >
            <source src="/vid.mp4" type="video/mp4" />
            Maaf, browser kamu tidak mendukung pemutaran video.
          </video>
        </FadeIn>
      </section>

      <div className="w-full max-w-md mx-auto flex flex-col items-center gap-12 pt-12 pb-12 px-6">
        {/* Bagian 3: Tulisan Isi Surat */}
        <section className="w-full flex flex-col items-center" id="isi-surat">
          <FadeIn delay={200} direction="up">
            <div className="relative w-full max-w-[384px] aspect-[384/461] flex justify-center items-center p-8 sm:p-10 mx-auto">
              <Image
                src="/taplak.png"
                alt="Background Taplak"
                fill
                className="object-fill z-0 drop-shadow-md"
              />
              <div className="relative z-10 text-center text-black text-lg sm:text-xl font-bold font-serif whitespace-pre-wrap leading-tight">
                {"To Cicaa, \n\nHappy Girlfriend Dayy sayang!!\nThank tou for bringing so much happiness, comfort, and laughter into my life. Being with you is one of my favorite thing, and i grateful to have you every sigle day \n\nlove you sayangg, today and always"}
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Bagian 4: Kumpulan Foto */}
        <section className="w-full flex justify-center px-4" id="kumpulan-foto">
          <div className="w-full max-w-sm flex flex-col pb-12">
            <FadeIn delay={100} direction="down">
              <div className="text-white text-2xl font-bold font-serif leading-snug mb-8 pl-4">
                MY FAV PIC OF YOU
              </div>
            </FadeIn>

            <div className="grid grid-cols-2 gap-6 w-full">
              {/* Kolom Kiri (Foto 2 & 4) */}
              <div className="flex flex-col gap-16 mt-24">
                <FadeIn delay={200} direction="left">
                  <img src="/foto2.png" alt="Foto 2" className="w-full h-auto drop-shadow-md" />
                </FadeIn>
                <FadeIn delay={600} direction="left">
                  <img src="/foto4.png" alt="Foto 4" className="w-full h-auto drop-shadow-md rotate-[6deg]" />
                </FadeIn>
              </div>
              
              {/* Kolom Kanan (Foto 1, 3, 5) */}
              <div className="flex flex-col gap-12">
                <FadeIn delay={400} direction="right">
                  <img src="/foto1.png" alt="Foto 1" className="w-full h-auto drop-shadow-md rotate-[3deg]" />
                </FadeIn>
                <FadeIn delay={800} direction="right">
                  <img src="/foto3.png" alt="Foto 3" className="w-full h-auto drop-shadow-md -rotate-[5deg]" />
                </FadeIn>
                <FadeIn delay={1000} direction="right">
                  <img src="/foto5.png" alt="Foto 5" className="w-full h-auto drop-shadow-md -rotate-[2deg]" />
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
