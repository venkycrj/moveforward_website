import { ArrowRight, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-[#092c3b] text-white">
      <div className="absolute inset-0 -z-20">
        <img
          src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=2000&q=85"
          alt="Modern public transport vehicle on a city road"
          className="h-full w-full object-cover opacity-35"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#082b3a] via-[#082b3a]/90 to-[#082b3a]/35" />
      <div className="hero-pattern absolute inset-0 -z-10 opacity-40" />

      <div className="container-wide grid min-h-[650px] items-center gap-12 py-24 lg:grid-cols-[1.05fr_.95fr]">
        <div className="max-w-2xl">
          <p className="mb-6 inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[.22em] text-[#76d7c6]">
            <span className="h-px w-9 bg-[#76d7c6]" /> Connected journeys. Better experiences.
          </p>
          <h1 className="text-5xl font-black leading-[1.06] tracking-tight sm:text-6xl lg:text-[70px]">
            Moving people.<br /><span className="text-[#75d6c5]">Connecting</span> places.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-200">
            Intelligent technology that helps transport operators build safer, smarter and more connected journeys for everyone.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#solutions" className="inline-flex items-center gap-3 rounded-full bg-[#75d6c5] px-7 py-4 font-extrabold text-[#092c3b] transition hover:bg-white">
              Explore our solutions <ArrowRight size={18} />
            </a>
            <a href="#about" className="inline-flex items-center gap-2 px-3 py-3 font-bold text-white transition hover:text-[#75d6c5]">
              <PlayCircle size={22} /> Discover who we are
            </a>
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="relative ml-auto max-w-[470px]">
            <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full border border-[#75d6c5]/50" />
            <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1000&q=85" alt="Public transport bus" className="relative h-[430px] w-full rounded-[34px] object-cover shadow-2xl" />
            <div className="absolute -bottom-7 -left-12 max-w-[260px] rounded-2xl bg-white p-5 text-[#102a43] shadow-xl">
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#087f75]">Smarter mobility</p>
              <p className="mt-2 text-lg font-extrabold leading-snug">Technology designed around real journeys.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 h-1.5 w-1/3 bg-[#75d6c5]" />
    </section>
  );
}
