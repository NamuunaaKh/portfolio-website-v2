"use client";

const books = [
  { title: "Around the World in 80 Days", author: "Jules Verne" },
  { title: "Sapiens", author: "Yuval Noah Harari" },
  { title: "Fahrenheit 451", author: "Ray Bradbury" },
  { title: "Anna Karenina", author: "Leo Tolstoy" },
  { title: "The White Squaw", author: "Mayne Reid" },
];

const music = [
  { artist: "BTS", note: "the whole discography, no skips" },
  { artist: "Malcolm Todd", note: "Roommates on repeat" },
];

const styleAesthetics = [
  { mood: "Streetwear days", desc: "Adidas Originals, Vivienne Westwood — cool, sharp, a little rebellious" },
  { mood: "Korean cute days", desc: "Soft, sweet, coordinated — the kind of outfit that makes you smile" },
  { mood: "Elegant days", desc: "Prada, Chanel — quiet luxury, nothing to prove" },
];

const places = {
  lived: ["Ulaanbaatar 🇲🇳", "Shanghai 🇨🇳", "New York 🇺🇸"],
  bucketList: ["Tokyo", "Paris", "Copenhagen"],
};

const hobbies = [
  { emoji: "🏊", label: "Swimming", desc: "My reset button. No thoughts, just water." },
  { emoji: "🍳", label: "Cooking", desc: "Experimental. Sometimes great, sometimes a lesson." },
  { emoji: "🎹", label: "Piano", desc: "Not good at it. Don't care. Still doing it." },
  { emoji: "🧵", label: "Sewing", desc: "Because buying clothes is one thing, making them is another." },
];

const dreamProject = {
  title: "MoodFit",
  desc: "An AI-powered app that suggests outfits based on your mood, not just your wardrobe. Because some days you feel Chanel and some days you feel streetwear — and your closet should keep up.",
  tags: ["AI", "Fashion", "Mobile App", "Dream"],
};

export default function Interests() {
  return (
    <main className="bg-[#f8f7f4] text-[#0e0e0e] min-h-screen">

      {/* OPENER */}
      <section className="px-12 pt-40 pb-20 max-w-[1100px] mx-auto">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-6">Interests & Inspiration</p>
        <h1 className="font-serif text-[clamp(3.5rem,7vw,7rem)] leading-[1.0] tracking-tight">
          The things that<br />
          <em className="text-[#9a9a97]">make me, me.</em>
        </h1>
      </section>

      <div className="border-t border-[#e8e7e3] mx-12" />

      {/* FASHION & STYLE */}
      <section className="px-12 py-20 max-w-[1100px] mx-auto">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-6">Fashion & Style</p>
        <p className="font-serif text-[clamp(1.4rem,2vw,1.8rem)] leading-[1.5] text-[#4a4a47] max-w-2xl mb-16">
          My aesthetic depends entirely on my mood. I've stopped trying to pick one — that would be boring.
        </p>

        <div className="flex flex-col gap-16">

          {/* COOL — photo moodboard grid */}
          <div>
            <div className="flex items-baseline gap-4 mb-6">
              <p className="font-serif text-[1.4rem] text-[#0e0e0e]">Streetwear days</p>
              <p className="text-[0.72rem] tracking-[0.1em] uppercase text-[#9a9a97]">Adidas Originals · Vivienne Westwood</p>
            </div>
            <div className="grid grid-cols-4 grid-rows-2 gap-3 h-64">
              <div className="col-span-2 row-span-2 rounded-2xl bg-gradient-to-br from-[#c8c6c0] to-[#9a9893]" />
              <div className="rounded-2xl bg-gradient-to-br from-[#d4d2cc] to-[#b8b5ae]" />
              <div className="rounded-2xl bg-gradient-to-br from-[#b8b5ae] to-[#9a9893]" />
              <div className="rounded-2xl bg-gradient-to-br from-[#9a9893] to-[#7a7872]" />
              <div className="rounded-2xl bg-gradient-to-br from-[#d4d2cc] to-[#c8c6c0]" />
            </div>
            <p className="text-[0.72rem] text-[#9a9a97] mt-3 italic">← Replace placeholders with your own inspo photos</p>
          </div>

          {/* KOREAN CUTE — photo moodboard grid */}
          <div>
            <div className="flex items-baseline gap-4 mb-6">
              <p className="font-serif text-[1.4rem] text-[#0e0e0e]">Korean cute days</p>
              <p className="text-[0.72rem] tracking-[0.1em] uppercase text-[#9a9a97]">Soft · Sweet · Coordinated</p>
            </div>
            <div className="grid grid-cols-3 grid-rows-2 gap-3 h-64">
              <div className="rounded-2xl bg-gradient-to-br from-[#d4d2cc] to-[#c8c6c0]" />
              <div className="row-span-2 rounded-2xl bg-gradient-to-br from-[#c8c6c0] to-[#9a9893]" />
              <div className="rounded-2xl bg-gradient-to-br from-[#b8b5ae] to-[#9a9893]" />
              <div className="rounded-2xl bg-gradient-to-br from-[#9a9893] to-[#7a7872]" />
              <div className="rounded-2xl bg-gradient-to-br from-[#d4d2cc] to-[#b8b5ae]" />
            </div>
            <p className="text-[0.72rem] text-[#9a9a97] mt-3 italic">← Replace placeholders with your own inspo photos</p>
          </div>

          {/* ELEGANT — Pinterest preview card */}
          <div>
            <div className="flex items-baseline gap-4 mb-6">
              <p className="font-serif text-[1.4rem] text-[#0e0e0e]">Elegant days</p>
              <p className="text-[0.72rem] tracking-[0.1em] uppercase text-[#9a9a97]">Prada · Chanel · Quiet Luxury</p>
            </div>
            <a
              href="https://www.pinterest.com/namuunaakhishig/aesthetic/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-6 border border-[#e8e7e3] rounded-2xl p-6 bg-white hover:border-[#0e0e0e] transition-all duration-300 group max-w-md"
            >
              <div className="w-14 h-14 rounded-xl bg-[#e60023] flex items-center justify-center flex-shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-[0.9rem] font-medium text-[#0e0e0e] mb-1">View my Aesthetic board</p>
                <p className="text-[0.75rem] text-[#9a9a97]">pinterest.com/namuunaakhishig/aesthetic</p>
              </div>
              <span className="text-[#9a9a97] group-hover:text-[#0e0e0e] transition-colors duration-200 text-lg">↗</span>
            </a>
          </div>

        </div>
      </section>

      <div className="border-t border-[#e8e7e3] mx-12" />

      {/* MUSIC + TRAVEL side by side */}
      <section className="px-12 py-20 max-w-[1100px] mx-auto grid grid-cols-2 gap-20">

        {/* Music */}
        <div>
          <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-10">Music</p>
          <p className="text-[1rem] font-light text-[#4a4a47] leading-relaxed mb-6">
            My Spotify Wrapped says a lot about me. Mostly that I'm loyal, a little obsessive, and have very specific taste.
          </p>
          <iframe
            src="https://open.spotify.com/embed/playlist/75ZKaHfkTWFVoM0kExi7oA"
            width="100%"
            height="352"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-2xl"
          />
          <p className="text-[0.72rem] text-[#9a9a97] mt-4 italic">Currently learning Korean — partly for the language, partly for the music.</p>
        </div>

        {/* Travel */}
        <div>
          <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-10">Travel & Places</p>
          <div className="flex flex-col gap-4">
            {[
              {
                city: "Ulaanbaatar",
                country: "Mongolia 🇲🇳",
                tag: "Home",
                desc: "Where it all started. The place my childhood lives, the city that made me — even when I'm thousands of miles away.",
                dark: true,
              },
              {
                city: "Shanghai",
                country: "China 🇨🇳",
                tag: "University",
                desc: "First I hated it. Now I love it. Shanghai has a way of growing on you until you can't imagine leaving.",
                dark: false,
              },
              {
                city: "New York",
                country: "USA 🇺🇸",
                tag: "My city",
                desc: "Where my heart is left. It was truly an amazing city — the kind that changes you without asking permission.",
                dark: false,
              },
            ].map(({ city, country, tag, desc, dark }) => (
              <div
                key={city}
                className={`rounded-2xl p-6 flex gap-5 items-start ${
                  dark ? "bg-[#0e0e0e]" : "bg-white border border-[#e8e7e3]"
                }`}
              >
                {/* Placeholder image */}
                <div className="w-20 h-20 rounded-xl flex-shrink-0 bg-gradient-to-br from-[#c8c6c0] to-[#9a9893]" />
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <p className={`font-serif text-[1.2rem] leading-none ${dark ? "text-white" : "text-[#0e0e0e]"}`}>
                      {city}
                    </p>
                    <span className={`text-[0.62rem] tracking-[0.1em] uppercase border rounded-full px-2.5 py-0.5 ${
                      dark ? "border-[#3a3a3a] text-[#9a9a97]" : "border-[#e8e7e3] text-[#9a9a97]"
                    }`}>
                      {tag}
                    </span>
                  </div>
                  <p className={`text-[0.7rem] ${dark ? "text-[#9a9a97]" : "text-[#9a9a97]"}`}>{country}</p>
                  <p className={`text-[0.82rem] font-light leading-relaxed ${dark ? "text-[#c8c6c0]" : "text-[#4a4a47]"}`}>
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-[#e8e7e3] mx-12" />

      {/* BOOKS — horizontal scroll */}
      <section className="py-20">
        <div className="px-12 max-w-[1100px] mx-auto mb-10">
          <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97]">Books</p>
        </div>
        <div className="flex gap-5 px-12 overflow-x-auto pb-4 scrollbar-hide">
          {books.map(({ title, author }, i) => (
            <div
              key={title}
              className={`flex-shrink-0 w-48 rounded-2xl p-6 flex flex-col justify-between gap-8 h-64 ${
                i % 2 === 0 ? "bg-white border border-[#e8e7e3]" : "bg-[#0e0e0e]"
              }`}
              style={{ transform: i % 2 === 0 ? "rotate(-1deg)" : "rotate(1deg)" }}
            >
              <span className="text-2xl">📖</span>
              <div>
                <p className={`font-serif text-[1rem] leading-snug mb-1 ${i % 2 === 0 ? "text-[#0e0e0e]" : "text-white"}`}>
                  {title}
                </p>
                <p className={`text-[0.7rem] ${i % 2 === 0 ? "text-[#9a9a97]" : "text-[#9a9a97]"}`}>{author}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="border-t border-[#e8e7e3] mx-12" />

      {/* HOBBIES */}
      <section className="px-12 py-20 max-w-[1100px] mx-auto">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-14">Hobbies</p>
        <div className="grid grid-cols-4 gap-4">
          {hobbies.map(({ emoji, label, desc }) => (
            <div
              key={label}
              className="border border-[#e8e7e3] rounded-2xl p-6 bg-white hover:-translate-y-1 transition-transform duration-300 flex flex-col gap-4"
            >
              <span className="text-3xl">{emoji}</span>
              <p className="font-serif text-[1.1rem] text-[#0e0e0e]">{label}</p>
              <p className="text-[0.75rem] font-light text-[#9a9a97] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="border-t border-[#e8e7e3] mx-12" />

      {/* CURRENTLY LEARNING */}
      <section className="px-12 py-20 max-w-[1100px] mx-auto">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-10">Currently Learning</p>
        <div className="flex items-center gap-8">
          <div className="w-16 h-16 rounded-2xl bg-[#0e0e0e] flex items-center justify-center text-2xl flex-shrink-0">
            🇰🇷
          </div>
          <div>
            <p className="font-serif text-[1.8rem] leading-tight mb-2">Korean</p>
            <p className="text-[0.88rem] font-light text-[#9a9a97] leading-relaxed max-w-lg">
              Partly for the language. Partly for the music. Partly because once you start, you can't stop.
            </p>
          </div>
        </div>
      </section>

      <div className="border-t border-[#e8e7e3] mx-12" />

      {/* DREAM PROJECT */}
      <section className="px-12 py-20 max-w-[1100px] mx-auto">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-14">Dream Project</p>
        <div className="bg-[#0e0e0e] rounded-3xl p-12 flex flex-col gap-6">
          <p className="font-serif text-[clamp(2.5rem,5vw,4rem)] text-white leading-tight tracking-tight">
            {dreamProject.title}
          </p>
          <p className="text-[1rem] font-light text-[#9a9a97] leading-relaxed max-w-xl">
            {dreamProject.desc}
          </p>
          <div className="flex gap-3 flex-wrap mt-2">
            {dreamProject.tags.map((tag) => (
              <span
                key={tag}
                className="border border-[#3a3a3a] text-[#9a9a97] rounded-full px-4 py-1.5 text-[0.72rem] tracking-wide"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="px-12 pb-28 pt-4 max-w-[1100px] mx-auto flex items-center justify-between">
        <p className="font-serif text-[clamp(1.8rem,3vw,2.8rem)] leading-tight tracking-tight max-w-md">
          Curious about my work?<br />
          <em className="text-[#9a9a97]">See what I've built.</em>
        </p>
        <a
          href="/projects"
          className="bg-[#0e0e0e] text-white rounded-full px-10 py-4 text-[0.82rem] font-medium tracking-wide hover:opacity-80 hover:-translate-y-px transition-all duration-200"
        >
          View Projects →
        </a>
      </section>

    </main>
  );
}