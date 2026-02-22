"use client";

export default function Home() {
  return (
    <main className="h-screen overflow-hidden bg-[#f8f7f4]">

      {/* HERO GRID */}
      <div className="grid grid-cols-2 h-full">

        {/* LEFT */}
        <div className="flex flex-col justify-center px-12 pt-16 pb-16 relative">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-[#e8e7e3] rounded-full px-4 py-1.5 mb-10 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0e0e0e]" />
            <span className="text-[0.68rem] tracking-[0.1em] uppercase text-[#9a9a97]">
              Open to opportunities
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-[clamp(2.6rem,4.5vw,4.4rem)] leading-[1.05] tracking-tight mb-6">
            CS. Business.<br />
            <em className="text-[#9a9a97]">Fashion.</em><br />
            Somewhere in between.
          </h1>

          {/* Subtext */}
          <p className="text-[0.88rem] font-light text-[#9a9a97] leading-relaxed max-w-sm mb-10">
            Building things. Questioning things.{" "}
            <span className="text-[#0e0e0e] font-medium">Figuring it out.</span>
          </p>

          {/* CTAs */}
          <div className="flex items-center gap-6 mb-12">
            <a
              href="/projects"
              className="bg-[#0e0e0e] text-[#f8f7f4] rounded-full px-8 py-3.5 text-[0.8rem] font-medium tracking-wide hover:opacity-80 hover:-translate-y-px transition-all duration-200"
            >
              View My Work
            </a>
            <a
              href="/contact"
              className="text-[0.8rem] text-[#9a9a97] border-b border-[#e8e7e3] pb-0.5 hover:text-[#0e0e0e] hover:border-[#0e0e0e] transition-all duration-200"
            >
              Get in touch →
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-10">
            {[
              { label: "Major", value: "CS + Business" },
              { label: "Year", value: "Senior" },
              { label: "Passion", value: "Fashion & Tech" },
            ].map(({ label, value }) => (
              <div key={label} className="flex flex-col gap-1">
                <span className="text-[0.62rem] tracking-[0.12em] uppercase text-[#9a9a97]">
                  {label}
                </span>
                <span className="text-[0.85rem] font-medium text-[#0e0e0e]">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — Photo */}
        <div className="relative">
          <div className="absolute inset-0 overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-[#d4d2cc] via-[#b8b5ae] to-[#9a9893]" />
          </div>

          {/* Floating card */}
          <div className="absolute bottom-16 left-[-36px] bg-[#f8f7f4]/95 backdrop-blur-md rounded-2xl px-5 py-3 shadow-xl min-w-[240px]">
            {[
              { icon: "🎓", main: "Senior, Class of 2026", sub: "Computer Science & Business" },
              { icon: "✦", main: "Interested in Fashion Tech", sub: "Where style meets systems" },
            ].map(({ icon, main, sub }, i) => (
              <div
                key={main}
                className={`flex items-center gap-3 py-2.5 ${i !== 0 ? "border-t border-[#e8e7e3]" : ""}`}
              >
                <div
                  className="w-8 h-8 rounded-lg bg-[#e8e7e3] flex items-center justify-center text-sm flex-shrink-0"
                  style={{ fontFamily: "'Apple Color Emoji', 'Segoe UI Emoji', sans-serif" }}
                >
                  {icon}
                </div>
                <div>
                  <p className="text-[0.8rem] font-medium text-[#0e0e0e] leading-tight">{main}</p>
                  <p className="text-[0.68rem] text-[#9a9a97]">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}