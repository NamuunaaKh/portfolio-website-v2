"use client";
import Link from "next/link";

const projects = [
  {
    id: "did-you-eat-yet",
    title: "Did You Eat Yet?",
    description: "A cute little app that checks if someone ate — with a full menu if they haven't. Built with love.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    github: "https://github.com/NamuunaaKh/did-you-eat-yet",
    color: "bg-[#f8f7f4]",
    accent: "bg-[#0e0e0e]",
  },
  {
    id: "luxury-brand-analytics",
    title: "Social Media Analytics for Luxury Brands",
    description: "A web dashboard that turns raw Twitter and YouTube data into clear insights for luxury fashion brands — helping them build smarter campaigns.",
    tags: ["Python", "Pandas", "YouTube API", "X API", "Streamlit"],
    github: null,
    color: "bg-[#0e0e0e]",
    accent: "bg-white",
  },
];

export default function Projects() {
  return (
    <main className="bg-[#f8f7f4] text-[#0e0e0e] min-h-screen">

      {/* OPENER */}
      <section className="px-12 pt-40 pb-20 max-w-[1100px] mx-auto">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-6">Projects</p>
        <h1 className="font-serif text-[clamp(3.5rem,7vw,7rem)] leading-[1.0] tracking-tight">
          Things I've<br />
          <em className="text-[#9a9a97]">built.</em>
        </h1>
      </section>

      <div className="border-t border-[#e8e7e3] mx-12" />

      {/* CATEGORY — Coding Projects */}
      <section className="px-12 py-20 max-w-[1100px] mx-auto">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-14">Coding Projects</p>

        <div className="grid grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.id}
              className={`rounded-3xl overflow-hidden flex flex-col ${project.color} ${i === 1 ? "border-0" : "border border-[#e8e7e3]"}`}
            >
              {/* Preview area */}
              <div className={`w-full h-52 flex items-center justify-center ${i === 0 ? "bg-[#ffe6f2]" : "bg-[#1a1a1a]"}`}>
                {i === 0 ? (
                  // Did You Eat Yet preview
                  <div className="w-36 bg-white border-2 border-pink-400 shadow-lg rounded-sm p-3 text-center scale-90">
                    <div className="w-10 h-10 rounded-full bg-pink-100 border-2 border-dashed border-pink-400 flex items-center justify-center text-xl mx-auto mb-2">👩‍🍳</div>
                    <p className="text-pink-600 font-bold text-[0.6rem] uppercase tracking-wider mb-2">New Notification!</p>
                    <p className="text-pink-900 text-[0.65rem] font-bold mb-2">"Did you eat yet?"</p>
                    <div className="flex flex-col gap-1">
                      <div className="bg-pink-400 text-white text-[0.5rem] font-bold py-1 uppercase tracking-wider">YES! (๑˃ᴗ˂)</div>
                      <div className="bg-white border border-gray-300 text-gray-500 text-[0.5rem] font-bold py-1 uppercase tracking-wider">Not Yet...</div>
                    </div>
                  </div>
                ) : (
                  // Analytics dashboard preview
                  <div className="w-48 bg-[#0e0e0e] border border-[#2e2e2e] rounded-lg p-3 scale-90">
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="w-2 h-2 rounded-full bg-red-500" />
                      <div className="w-2 h-2 rounded-full bg-yellow-500" />
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                    </div>
                    <div className="flex gap-1 mb-2">
                      {[40, 65, 45, 80, 55, 70, 50].map((h, j) => (
                        <div key={j} className="flex-1 bg-[#2e2e2e] rounded-sm flex items-end">
                          <div className="w-full bg-white rounded-sm" style={{ height: `${h * 0.4}px` }} />
                        </div>
                      ))}
                    </div>
                    <div className="h-1 bg-[#2e2e2e] rounded mb-1.5" />
                    <div className="h-1 bg-[#2e2e2e] rounded w-3/4" />
                  </div>
                )}
              </div>

              {/* Card content */}
              <div className="p-8 flex flex-col gap-4 flex-1">
                <h2 className={`font-serif text-[1.3rem] leading-snug ${i === 1 ? "text-white" : "text-[#0e0e0e]"}`}>
                  {project.title}
                </h2>
                <p className={`text-[0.85rem] font-light leading-relaxed ${i === 1 ? "text-[#9a9a97]" : "text-[#4a4a47]"}`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-[0.68rem] px-3 py-1 rounded-full border ${
                        i === 1
                          ? "border-[#2e2e2e] text-[#9a9a97]"
                          : "border-[#e8e7e3] text-[#9a9a97]"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4 mt-auto pt-2">
                  <Link
                    href={`/projects/${project.id}`}
                    className={`text-[0.78rem] font-medium px-5 py-2.5 rounded-full transition-all duration-200 ${
                      i === 1
                        ? "bg-white text-[#0e0e0e] hover:opacity-80"
                        : "bg-[#0e0e0e] text-white hover:opacity-80"
                    }`}
                  >
                    View Project →
                  </Link>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[0.78rem] text-[#9a9a97] border-b border-[#e8e7e3] pb-0.5 hover:text-[#0e0e0e] hover:border-[#0e0e0e] transition-all duration-200"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MORE COMING SOON */}
      <div className="border-t border-[#e8e7e3] mx-12" />
      <section className="px-12 py-20 max-w-[1100px] mx-auto text-center">
        <p className="font-serif text-[1.5rem] text-[#9a9a97] italic">More projects coming soon...</p>
      </section>

    </main>
  );
}