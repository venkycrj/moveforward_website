import { ArrowUpRight, BusFront, TrainFront, Plane } from "lucide-react";
import SectionHeading from "./SectionHeading";

const solutions = [
  {
    title: "Transport operators",
    text: "Connect your fleet, empower your teams and deliver a better passenger experience from depot to destination.",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=85",
    icon: BusFront,
    tag: "Connected fleets",
  },
  {
    title: "Transport infrastructure",
    text: "Bring stations and interchanges to life with accurate, accessible passenger information.",
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=900&q=85",
    icon: TrainFront,
    tag: "Connected places",
  },
  {
    title: "Airport transfers",
    text: "Coordinate passenger transfers with connected fleet insight and operational control.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=85",
    icon: Plane,
    tag: "Connected airports",
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="section-pad bg-[#f5f8f8]">
      <div className="container-wide">
        <SectionHeading eyebrow="What we do" title="Technology that keeps the world moving" description="From the vehicles on the road to the places passengers travel through, our connected solutions bring transport networks together." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {solutions.map(({ title, text, image, icon: Icon, tag }) => (
            <article key={title} className="group overflow-hidden rounded-[22px] bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="relative h-56 overflow-hidden">
                <img src={image} alt={title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#082b3a]/65 to-transparent" />
                <span className="absolute bottom-5 left-5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur">{tag}</span>
              </div>
              <div className="p-7">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-[#e4f5f1] text-[#087f75]"><Icon size={24} /></div>
                <h3 className="text-xl font-extrabold text-[#102a43]">{title}</h3>
                <p className="mt-3 min-h-[84px] leading-7 text-slate-600">{text}</p>
                <a href="#contact" className="mt-5 inline-flex items-center gap-2 font-extrabold text-[#087f75] hover:gap-3">Explore solution <ArrowUpRight size={17} /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
