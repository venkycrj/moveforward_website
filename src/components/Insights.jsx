import { ArrowUpRight, Newspaper, BookOpen, Video } from "lucide-react";
import SectionHeading from "./SectionHeading";

const articles = [
  { type: "Case study", title: "Creating a more connected passenger experience", image: "https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=800&q=85", icon: BookOpen },
  { type: "News", title: "The next chapter for smarter public transport", image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&q=85", icon: Newspaper },
  { type: "Video", title: "Technology that makes every journey count", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=85", icon: Video },
];

export default function Insights() {
  return (
    <section id="insights" className="section-pad bg-[#f5f8f8]">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <SectionHeading eyebrow="Ideas and updates" title="The latest from our world" description="Stories, insights and practical ideas from across the connected transport industry." />
          <a href="#contact" className="mb-2 inline-flex items-center gap-2 font-extrabold text-[#087f75]">View all insights <ArrowUpRight size={18} /></a>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {articles.map(({ type, title, image, icon: Icon }) => (
            <article key={title} className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="h-52 overflow-hidden"><img src={image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
              <div className="p-6">
                <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#087f75]"><Icon size={15} /> {type}</p>
                <h3 className="mt-4 text-xl font-extrabold leading-snug text-[#102a43]">{title}</h3>
                <a href="#contact" className="mt-6 inline-flex items-center gap-2 font-bold text-[#087f75]">Read more <ArrowUpRight size={16} /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
