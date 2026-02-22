"use client";

const experiences = [
  {
    period: "Jun 2025 – Aug 2025",
    role: "Business Analyst Intern",
    company: "Mobicom Corporation",
    location: "Ulaanbaatar, Mongolia",
    type: "Work Experience",
    description:
      "Mongolia's leading telecom company serving 500,000+ daily customers. Worked cross-functionally to drive process improvements and product growth.",
    bottomLine:
      "Led introduction of a new mobile app feature that increased customer satisfaction by 10%, while process improvements boosted team efficiency by 15%.",
    tags: ["SQL", "Python", "Data Analysis", "Product"],
  },
  {
    period: "May 2025 – Present",
    role: "Social Media Manager",
    company: "Calin Clothing Brand",
    location: "Remote",
    type: "Work Experience",
    description:
      "Fashion-forward clothing brand. Planned and executed Instagram content — Stories, Reels, campaigns — aligned with brand aesthetics and audience trends.",
    bottomLine:
      "Increased follower engagement by 12% within 2 months through data-informed content strategy and monthly analytics reporting.",
    tags: ["Content Strategy", "Analytics", "Fashion", "Instagram"],
  },
  {
    period: "Sep 2023 – Present",
    role: "Library Technology Assistant",
    company: "New York University",
    location: "Shanghai",
    type: "Work Experience",
    description:
      "Supported technology setup and maintenance across the library. Created user manuals, held student workshops on Sony and MaxHub monitors, and designed promotional materials for 20+ events.",
    bottomLine:
      "Awarded the Outstanding Worker Award for exceptional performance and dedication.",
    tags: ["UX", "Event Design", "Training"],
  },
  {
    period: "Sep 2024 – May 2025",
    role: "Director of Outreach",
    company: "Product Management Club at NYU",
    location: "Shanghai",
    type: "Leadership",
    description:
      "Led outreach to 300+ prospective members and organized workshops and speaker events featuring product leaders from major tech companies.",
    bottomLine:
      "Grew event participation through targeted communication campaigns and gained hands-on exposure to product management from industry leaders.",
    tags: ["Leadership", "Community", "Product"],
  },
];

export default function Experience() {
  return (
    <main className="bg-[#f8f7f4] text-[#0e0e0e] min-h-screen">

      {/* HEADER */}
      <section className="px-12 pt-40 pb-20 max-w-[1100px] mx-auto">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-6">Experience</p>
        <h1 className="font-serif text-[clamp(3.5rem,7vw,7rem)] leading-[1.0] tracking-tight">
          Things I've<br />
          <em className="text-[#9a9a97]">actually done.</em>
        </h1>
      </section>

      <div className="border-t border-[#e8e7e3] mx-12" />

      {/* TIMELINE */}
      <section className="px-12 py-20 max-w-[1100px] mx-auto">
        <div className="relative">

          {/* Vertical line */}
          <div className="absolute left-[180px] top-0 bottom-0 w-px bg-[#e8e7e3]" />

          <div className="flex flex-col gap-0">
            {experiences.map(({ period, role, company, location, type, description, bottomLine, tags }, i) => (
              <div
                key={i}
                className={`grid grid-cols-[180px_1fr] gap-0 ${i !== experiences.length - 1 ? "pb-16 mb-16 border-b border-[#e8e7e3]" : ""}`}
              >
                {/* Left — date + dot */}
                <div className="relative flex flex-col items-end pr-10 pt-1">
                  <span className="text-[0.82rem] text-[#9a9a97] text-right leading-relaxed">{period}</span>
                  {/* Dot on the line */}
                  <div className="absolute right-[-5px] top-[6px] w-[9px] h-[9px] rounded-full border-2 border-[#0e0e0e] bg-[#f8f7f4]" />
                </div>

                {/* Right — content */}
                <div className="pl-10">
                  {/* Type badge */}
                  <span className="inline-block text-[0.62rem] tracking-[0.14em] uppercase text-[#9a9a97] border border-[#e8e7e3] rounded-full px-3 py-1 mb-4">
                    {type}
                  </span>

                  {/* Title */}
                  <h2 className="text-[1.4rem] font-serif leading-tight mb-1">
                    <span className="font-serif">{role}</span>
                    <span className="text-[#9a9a97]"> at </span>
                    <span className="font-serif">{company}</span>
                  </h2>
                  <p className="text-[0.75rem] tracking-wide text-[#9a9a97] uppercase mb-5">{location}</p>

                  {/* Description */}
                  <p className="text-[0.95rem] font-light leading-[1.8] text-[#4a4a47] mb-5">
                    {description}
                  </p>

                  {/* Bottom line */}
                  <p className="text-[0.92rem] leading-[1.7] text-[#0e0e0e] mb-6">
                    <span className="font-medium">Bottom Line</span>
                    <span className="text-[#9a9a97]"> → </span>
                    {bottomLine}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[0.72rem] px-3 py-1 rounded-full bg-[#0e0e0e] text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <div className="border-t border-[#e8e7e3] mx-12" />
      <section className="px-12 py-20 max-w-[1100px] mx-auto flex items-center justify-between">
        <p className="font-serif text-[clamp(1.8rem,3vw,2.8rem)] leading-tight tracking-tight max-w-md">
          Want the full picture?<br />
          <em className="text-[#9a9a97]">Download my resume.</em>
        </p>
        <a
          href="/resume.pdf"
          download="Namuunaa_Khishigjargal_Resume.pdf"
          className="bg-[#0e0e0e] text-white rounded-full px-10 py-4 text-[0.82rem] font-medium tracking-wide hover:opacity-80 hover:-translate-y-px transition-all duration-200"
        >
          ↓ Download Resume
        </a>
      </section>

    </main>
  );
}