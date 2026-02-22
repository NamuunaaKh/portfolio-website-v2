"use client";

const beliefs = [
  "Dressing well is a form of self-respect.",
  "You can tell a lot about a person by their Spotify Wrapped.",
  "Overengineering simple problems builds character.",
];

const cantLiveWithout = [
  { emoji: "🍰", label: "Cheesecake", desc: "New York style, obviously. No exceptions, no compromises." },
  { emoji: "🍫", label: "Dark Chocolate", desc: "70% minimum. Anything less is just candy." },
  { emoji: "🎧", label: "Headphones", desc: "The only thing standing between me and the world." },
];

const funFacts = [
  { number: "01", fact: "I'm from Mongolia — yes, the one with the Gobi Desert and Genghis Khan." },
  { number: "02", fact: "I study CS & Business in Shanghai but somehow ended up obsessed with fashion. The algorithm of life is unpredictable." },
  { number: "03", fact: "I can debug code for hours but still can't decide what to wear in under 20 minutes." },
];

const languages = [
  { name: "Mongolian", level: 7 },
  { name: "English",   level: 6 },
  { name: "Chinese",   level: 4 },
  { name: "Korean",    level: 3 },
];

const skills = {
  "Computer Skills": ["MS Office", "Google Workspace", "Excel", "PowerPoint"],
  "Technical Skills": ["Python", "JavaScript", "React", "Next.js", "Figma", "HTML/CSS"],
};

const certificates = [
  "Google Digital Marketing & E-commerce Professional Certificate",
  "Inside LVMH Certificate — Creation & Branding, Retail & Customer Experience",
];

function DotBar({ level, total = 7 }) {
  return (
    <div className="flex gap-1.5 items-center">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={`w-2.5 h-2.5 rounded-full border transition-all duration-300 ${
            i < Math.floor(level)
              ? "bg-[#0e0e0e] border-[#0e0e0e]"
              : i < level
              ? "bg-[#0e0e0e] border-[#0e0e0e] opacity-40"
              : "bg-transparent border-[#c8c7c3]"
          }`}
        />
      ))}
    </div>
  );
}

export default function About() {
  return (
    <main className="bg-[#f8f7f4] text-[#0e0e0e] min-h-screen">

      {/* SECTION 1 — Magazine opener */}
      <section className="px-12 pt-40 pb-20 max-w-[1100px] mx-auto">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-6">About Me</p>
        <h1 className="font-serif text-[clamp(3.5rem,7vw,7rem)] leading-[1.0] tracking-tight">
          A student.<br />
          A builder.<br />
          <em className="text-[#9a9a97]">A work in progress.</em>
        </h1>
      </section>

      <div className="border-t border-[#e8e7e3] mx-12" />

      {/* SECTION 2 — Bio + photo */}
      <section className="px-12 py-20 max-w-[1100px] mx-auto grid grid-cols-[1fr_340px] gap-20 items-start">
        <div>
          <p className="text-[1.15rem] font-light leading-[1.8] text-[#4a4a47] mb-6">
            Hi, I'm <span className="text-[#0e0e0e] font-medium">Namuunaa</span> — a senior at{" "}
            <span className="text-[#0e0e0e] font-medium">NYU Shanghai</span> studying Computer Science
            and Business. I'm originally from <span className="text-[#0e0e0e] font-medium">Mongolia</span>,
            currently navigating the very specific chaos of being a CS major who also has strong opinions about fashion.
          </p>
          <p className="text-[1.15rem] font-light leading-[1.8] text-[#4a4a47] mb-10">
            I like building things — apps, ideas, outfits. I'm drawn to problems that sit at the edge of
            two worlds that don't usually talk to each other. Right now, that's tech and style.
            I don't have it all figured out yet, but I'm having a pretty good time trying.
          </p>
          {/* Resume download */}
          <a
            href="/Namuunaa_resume.pdf"
            download="Namuunaa_Khishigjargal_Resume.pdf"
            className="inline-flex items-center gap-3 border border-[#e8e7e3] rounded-full px-6 py-3 text-[0.8rem] font-medium text-[#0e0e0e] hover:bg-[#0e0e0e] hover:text-white hover:border-[#0e0e0e] transition-all duration-200"
          >
            <span>↓</span>
            Access my full resume
          </a>
        </div>

        {/* Photo placeholder */}
        <div className="relative">
          <div className="w-full aspect-[3/4] rounded-2xl bg-gradient-to-br from-[#d4d2cc] via-[#b8b5ae] to-[#9a9893]" />
          <div className="absolute -bottom-4 -left-4 bg-white border border-[#e8e7e3] rounded-xl px-4 py-3 shadow-sm">
            <p className="text-[0.65rem] tracking-[0.12em] uppercase text-[#9a9a97]">Based in</p>
            <p className="text-[0.9rem] font-medium text-[#0e0e0e]">Shanghai → NY → ???</p>
          </div>
        </div>
      </section>

      <div className="border-t border-[#e8e7e3] mx-12" />

      {/* SECTION 3 — Languages + Skills side by side */}
      <section className="px-12 py-20 max-w-[1100px] mx-auto grid grid-cols-2 gap-20">

        {/* Languages */}
        <div>
          <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-10">Languages</p>
          <div className="flex flex-col gap-6">
            {languages.map(({ name, level }) => (
              <div key={name} className="flex items-center justify-between">
                <span className="text-[0.95rem] font-medium text-[#0e0e0e] w-28">{name}</span>
                <DotBar level={level} />
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-10">Skills</p>
          <div className="flex flex-col gap-8">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <p className="text-[0.72rem] tracking-[0.1em] uppercase text-[#9a9a97] mb-3">{category}</p>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="border border-[#e8e7e3] rounded-full px-4 py-1.5 text-[0.78rem] text-[#0e0e0e] hover:bg-[#0e0e0e] hover:text-white hover:border-[#0e0e0e] transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-[#e8e7e3] mx-12" />

      {/* SECTION 4 — Certificates */}
      <section className="px-12 py-20 max-w-[1100px] mx-auto">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-10">Certificates</p>
        <div className="flex flex-col gap-0">
          {certificates.map((cert, i) => (
            <div
              key={i}
              className={`flex items-center gap-6 py-7 ${i !== certificates.length - 1 ? "border-b border-[#e8e7e3]" : ""}`}
            >
              <span className="w-2 h-2 rounded-full bg-[#0e0e0e] flex-shrink-0" />
              <p className="text-[1rem] font-light leading-relaxed text-[#0e0e0e]">{cert}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="border-t border-[#e8e7e3] mx-12" />

      {/* SECTION 5 — Fun facts */}
      <section className="px-12 py-20 max-w-[1100px] mx-auto">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-14">Fun Facts</p>
        <div className="flex flex-col">
          {funFacts.map(({ number, fact }, i) => (
            <div
              key={number}
              className={`grid grid-cols-[80px_1fr] gap-8 py-10 ${i !== funFacts.length - 1 ? "border-b border-[#e8e7e3]" : ""}`}
            >
              <span className="font-serif text-[3rem] leading-none text-[#e8e7e3]">{number}</span>
              <p className="text-[1.1rem] font-light leading-[1.7] text-[#4a4a47] self-center">{fact}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="border-t border-[#e8e7e3] mx-12" />

      {/* SECTION 6 — Things I believe in */}
      <section className="px-12 py-20 max-w-[1100px] mx-auto">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-14">Things I Believe In</p>
        <div className="flex flex-col gap-8">
          {beliefs.map((belief, i) => (
            <div key={i} className="flex items-start gap-6 group">
              <span className="font-serif text-[1.8rem] text-[#e8e7e3] leading-none mt-1 group-hover:text-[#9a9a97] transition-colors duration-300">"</span>
              <p className="font-serif text-[clamp(1.4rem,2.5vw,2rem)] leading-[1.3] tracking-tight text-[#0e0e0e]">
                {belief}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="border-t border-[#e8e7e3] mx-12" />

      {/* SECTION 7 — Can't live without */}
      <section className="px-12 py-20 max-w-[1100px] mx-auto">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-14">Can't Live Without</p>
        <div className="flex gap-6">
          {cantLiveWithout.map(({ emoji, label, desc }, i) => (
            <div
              key={label}
              className={`flex-1 border rounded-2xl p-8 flex flex-col gap-6 hover:-translate-y-1 transition-transform duration-300 ${
                i === 1 ? "bg-[#0e0e0e] border-[#0e0e0e]" : "bg-white border-[#e8e7e3]"
              }`}
            >
              <span className="text-4xl">{emoji}</span>
              <p className={`font-serif text-[1.6rem] leading-tight ${i === 1 ? "text-white" : "text-[#0e0e0e]"}`}>
                {label}
              </p>
              <p className="text-[0.78rem] font-light leading-relaxed text-[#9a9a97]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="px-12 pb-28 pt-10 max-w-[1100px] mx-auto flex items-center justify-between">
        <p className="font-serif text-[clamp(1.8rem,3vw,2.8rem)] leading-tight tracking-tight max-w-md">
          Want to know more?<br />
          <em className="text-[#9a9a97]">Let's actually talk.</em>
        </p>
        <a
          href="/contact"
          className="bg-[#0e0e0e] text-white rounded-full px-10 py-4 text-[0.82rem] font-medium tracking-wide hover:opacity-80 hover:-translate-y-px transition-all duration-200"
        >
          Get in touch →
        </a>
      </section>

    </main>
  );
}