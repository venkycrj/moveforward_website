import { ArrowUpRight } from "lucide-react";

export default function CaseStudy() {
  return (
    <section id="about" className="section-pad">
      <div className="container-wide grid overflow-hidden rounded-[28px] bg-[#eaf5f2] lg:grid-cols-2">
        <div className="relative min-h-[340px]">
          <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1100&q=85" alt="City bus in service" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
          <p className="eyebrow">Customer story</p>
          <h2 className="mt-4 text-3xl font-black leading-tight text-[#102a43] sm:text-4xl">Better insight. More reliable journeys.</h2>
          <p className="mt-5 leading-8 text-slate-600">Discover how connected vehicle information can help transport teams monitor critical systems, plan maintenance and keep services moving.</p>
          <a href="#insights" className="mt-8 inline-flex items-center gap-2 font-extrabold text-[#087f75]">Read the case study <ArrowUpRight size={18} /></a>
        </div>
      </div>
    </section>
  );
}
