import { ArrowRight, Linkedin, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#061f2b] text-white">
      <div className="container-wide py-16">
        <div className="grid gap-12 border-b border-white/15 pb-14 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#75d6c5]">Let's move forward</p>
            <h2 className="mt-4 max-w-xl text-4xl font-black leading-tight sm:text-5xl">Ready to connect your next journey?</h2>
            <p className="mt-5 max-w-lg leading-7 text-slate-300">Tell us about your transport network and discover what connected technology could make possible.</p>
            <a href="mailto:hello@example.com" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#75d6c5] px-7 py-4 font-extrabold text-[#092c3b] hover:bg-white">Get in touch <ArrowRight size={18} /></a>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div><h3 className="font-extrabold">Explore</h3><ul className="mt-5 space-y-3 text-sm text-slate-300"><li><a href="#solutions" className="hover:text-[#75d6c5]">Solutions</a></li><li><a href="#products" className="hover:text-[#75d6c5]">Products</a></li><li><a href="#insights" className="hover:text-[#75d6c5]">Insights</a></li></ul></div>
            <div><h3 className="font-extrabold">Company</h3><ul className="mt-5 space-y-3 text-sm text-slate-300"><li><a href="#about" className="hover:text-[#75d6c5]">About us</a></li><li><a href="#contact" className="hover:text-[#75d6c5]">Careers</a></li><li><a href="#contact" className="hover:text-[#75d6c5]">Contact</a></li></ul></div>
            <div className="col-span-2 sm:col-span-1"><h3 className="font-extrabold">Follow us</h3><div className="mt-5 flex gap-3"><a href="#contact" aria-label="LinkedIn" className="rounded-full border border-white/20 p-3 hover:bg-white/10"><Linkedin size={18} /></a><a href="#contact" aria-label="YouTube" className="rounded-full border border-white/20 p-3 hover:bg-white/10"><Youtube size={18} /></a></div></div>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-4 pt-7 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 MoveForward. Mini-project demonstration.</p>
          <div className="flex gap-5"><a href="#contact" className="hover:text-white">Privacy</a><a href="#contact" className="hover:text-white">Cookies</a><a href="#contact" className="hover:text-white">Accessibility</a></div>
        </div>
      </div>
    </footer>
  );
}
