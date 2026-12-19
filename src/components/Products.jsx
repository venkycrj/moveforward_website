import { ArrowUpRight, Monitor, Camera, RadioTower, Wifi } from "lucide-react";
import SectionHeading from "./SectionHeading";

const products = [
  { icon: Monitor, title: "Transport software", text: "Cloud platforms and connected tools for smarter operations." },
  { icon: Camera, title: "Safety and security", text: "Video technology and insight that help protect people and assets." },
  { icon: RadioTower, title: "Passenger information", text: "Clear, timely travel information across your network." },
  { icon: Wifi, title: "Connected vehicles", text: "On-board systems that keep fleets and passengers connected." },
];

export default function Products() {
  return (
    <section id="products" className="section-pad">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Our technology" title="The right tools for every journey" description="Explore an integrated portfolio of software, hardware and support, designed to work together." />
          <a href="#contact" className="mb-2 inline-flex shrink-0 items-center gap-2 font-extrabold text-[#087f75]">View all products <ArrowUpRight size={18} /></a>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map(({ icon: Icon, title, text }, index) => (
            <a href="#contact" key={title} className="group rounded-2xl border border-slate-200 p-7 transition hover:border-[#087f75] hover:bg-[#f5fbf9]">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#e4f5f1] text-[#087f75] transition group-hover:bg-[#087f75] group-hover:text-white"><Icon size={26} /></span>
              <p className="mt-7 text-xs font-black tracking-widest text-[#087f75]">0{index + 1}</p>
              <h3 className="mt-2 text-xl font-extrabold text-[#102a43]">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#087f75]">Discover more <ArrowUpRight size={16} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
