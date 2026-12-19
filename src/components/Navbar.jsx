import { useState } from "react";
import { Menu, X, ChevronDown, Search, ArrowUpRight } from "lucide-react";

const links = [
  { label: "Solutions", href: "#solutions", dropdown: true },
  { label: "Products", href: "#products", dropdown: true },
  { label: "Services", href: "#services" },
  { label: "Insights", href: "#insights" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="container-wide flex h-[82px] items-center justify-between">
        <a href="#home" className="flex items-center gap-2" aria-label="MoveForward home">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#087f75] text-xl font-black text-white">M</span>
          <span className="text-[21px] font-black tracking-tight text-[#102a43]">move<span className="text-[#087f75]">forward</span></span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="group flex items-center gap-1 text-sm font-semibold text-slate-700 transition hover:text-[#087f75]">
              {link.label}
              {link.dropdown && <ChevronDown size={14} className="transition group-hover:rotate-180" />}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <button onClick={() => setSearchOpen(!searchOpen)} aria-label="Toggle search" className="rounded-full p-2 text-slate-600 hover:bg-slate-100">
            <Search size={19} />
          </button>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-[#087f75] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#06665f]">
            Talk to our team <ArrowUpRight size={16} />
          </a>
        </div>

        <button className="rounded-lg p-2 text-slate-800 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {searchOpen && (
        <div className="border-t border-slate-100 bg-white px-6 py-4">
          <div className="container-wide flex gap-3">
            <Search className="mt-2 text-[#087f75]" size={18} />
            <input autoFocus placeholder="Search our website..." className="w-full border-b border-slate-300 py-2 outline-none focus:border-[#087f75]" />
            <button onClick={() => setSearchOpen(false)} className="text-sm font-semibold text-slate-500">Close</button>
          </div>
        </div>
      )}

      {open && (
        <nav className="border-t border-slate-100 bg-white px-6 py-5 lg:hidden">
          <div className="container-wide flex flex-col gap-1">
            {links.map((link) => (
              <a key={link.label} href={link.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 font-semibold text-slate-700 hover:bg-teal-50 hover:text-[#087f75]">
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-[#087f75] px-5 py-3 text-center font-bold text-white">Talk to our team</a>
          </div>
        </nav>
      )}
    </header>
  );
}
