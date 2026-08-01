import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#F1F0EE] px-4">
      <Link href="/letter" className="cursor-pointer group flex flex-col items-start w-full max-w-[320px]">
        {/* Text */}
        <div className="animate-entrance-text z-10">
          <div className="rotate-[-15deg] text-[#D47575] text-xl font-bold font-serif group-hover:scale-110 transition-transform duration-300 translate-y-10 translate-x-4">
            open me !
          </div>
        </div>
        
        {/* Envelope */}
        <div className="animate-entrance-image z-0 w-full">
          <img
            className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105"
            src="/surat.png"
            alt="Letter"
          />
        </div>
      </Link>
    </main>
  );
}