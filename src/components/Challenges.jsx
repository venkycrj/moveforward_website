import { useState } from "react";
import { ArrowRight, ShieldCheck, Activity, Users, Leaf, Settings, Lightbulb } from "lucide-react";
import SectionHeading from "./SectionHeading";

const challenges = [
  { title: "Real-time information", text: "Give passengers and operators the accurate information they need to make confident decisions.", icon: Activity },
  { title: "Safety and security", text: "Build safer environments through connected monitoring, visibility and responsive support.", icon: ShieldCheck },
  { title: "Passenger experience", text: "Make every interaction simpler, more accessible and more rewarding for passengers.", icon: Users },
  { title: "Sustainable journeys", text: "Use better data and connected systems to support efficient, lower-impact transport.", icon: Leaf },
  { title: "Legacy integration", text: "Bring existing equipment and new technology together in one practical ecosystem.", icon: Settings },
  { title: "Future innovation", text: "Prepare your network for changing expectations, new services and emerging technology.", icon: Lightbulb },
];

export default function Challenges() {
  const [active, setActive] = useState(0);
  const CurrentIcon = challenges[active].icon;
  return (
    <section className="section-pad bg-[#092c3b] text-white">
      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#75d6c5]">Industry insight</p>
            <h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl lg:text-[46px]">Solving the challenges that move transport forward.</h2>
            <p className="mt-6 leading-8 text-slate-300">Transport is changing. We work alongside operators and infrastructure teams to turn complex challenges into connected, practical solutions.</p>
            <a href="#contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#75d6c5] px-6 py-3.5 font-extrabold text-[#092c3b] hover:bg-white">Explore our expertise <ArrowRight size={18} /></a>
            <div className="mt-12 hidden rounded-3xl border border-white/15 bg-white/5 p-7 lg:block">
              <CurrentIcon size={34} className="text-[#75d6c5]" />
              <p className="mt-5 text-xs font-extrabold uppercase tracking-widest text-[#75d6c5]">Selected challenge</p>
              <h3 className="mt-2 text-2xl font-extrabold">{challenges[active].title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{challenges[active].text}</p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {challenges.map(({ title, text, icon: Icon }, index) => (
              <button key={title} onClick={() => setActive(index)} className={`rounded-2xl border p-6 text-left transition ${active === index ? "border-[#75d6c5] bg-[#75d6c5]/10" : "border-white/15 bg-white/5 hover:border-white/40"}`}>
                <Icon className={active === index ? "text-[#75d6c5]" : "text-slate-300"} size={26} />
                <h3 className="mt-5 text-lg font-extrabold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#75d6c5]">Explore <ArrowRight size={15} /></span>
              </button>
            ))}
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/5 p-6 lg:hidden">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#75d6c5]">Selected challenge</p>
            <h3 className="mt-2 text-xl font-extrabold">{challenges[active].title}</h3>
            <p className="mt-2 leading-7 text-slate-300">{challenges[active].text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
