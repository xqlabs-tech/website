import Image from "next/image";

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#2563eb44,transparent_65%)]" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <Image
          src="/logo.png"
          alt="XQLABS Logo"
          width={180}
          height={180}
          priority
          className="mb-8 drop-shadow-[0_0_50px_rgba(37,99,235,.6)]"
        />

        <h1 className="text-6xl md:text-8xl font-black tracking-[0.18em]">
          XQLABS
        </h1>

        <div className="mt-8 h-px w-36 bg-blue-500"></div>

        <p className="mt-8 max-w-3xl text-lg md:text-2xl text-zinc-300">
          Building secure digital products for the post-quantum era.
        </p>

        <p className="mt-14 text-xs uppercase tracking-[0.6em] text-blue-400">
          Launching Soon
        </p>

        <a
          href="https://xqlabs.tech"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 text-2xl font-semibold text-blue-400 hover:text-blue-300 transition"
        >
          xqlabs.tech
        </a>

        <a
          href="https://x.com/xqlabs_tech"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 text-lg text-zinc-400 hover:text-blue-400 transition"
        >
          @xqlabs_tech
        </a>

        <div className="mt-16 flex gap-4 text-xs uppercase tracking-[0.35em] text-zinc-500">
          <span>Secure</span><span>•</span>
          <span>Intelligent</span><span>•</span>
          <span>Human-Centered</span>
        </div>
      </div>
    </main>
  );
}
