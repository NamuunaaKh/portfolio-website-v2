"use client";

const navItems = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Interests", href: "/interests" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-5 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between gap-6 px-4 py-2.5 bg-[#0e0e0e] rounded-full shadow-lg w-[min(900px,90vw)]">
      {/* Left — avatar + name */}
      <a href="/" className="flex items-center gap-3 flex-shrink-0">
        <div className="w-9 h-9 rounded-full bg-[#2e2e2e] border-2 border-[#3a3a3a] overflow-hidden flex items-center justify-center text-[#9a9a97] text-xs font-medium">
          N
        </div>
        <span className="font-serif text-[1rem] text-white tracking-tight">Namuunaa</span>
      </a>

      {/* Center — links */}
      <ul className="flex gap-1 list-none m-0 p-0">
        {navItems.map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              className="text-[0.74rem] px-3.5 py-1.5 rounded-full transition-all duration-200 text-[#9a9a97] hover:text-white hover:bg-[#2e2e2e] whitespace-nowrap"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      {/* Right — CTA */}
      <a
        href="/contact"
        className="flex-shrink-0 border border-[#3a3a3a] text-white text-[0.75rem] px-5 py-2 rounded-full hover:bg-white hover:text-[#0e0e0e] transition-all duration-200 whitespace-nowrap"
      >
        Let's Connect
      </a>
    </nav>
  );
}