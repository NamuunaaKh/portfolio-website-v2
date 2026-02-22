"use client";
import { useParams } from "next/navigation";

const posts = {
  1: {
    title: "What Living in 3 Countries Taught Me About Identity",
    category: "Life & Personal",
    date: "Feb 10, 2026",
    readTime: "4 min read",
    pullQuote: "I used to think identity was something you were born with. Turns out, it's something you build — city by city, language by language.",
    intro: "I've lived in three countries. Mongolia, China, the United States. Each one handed me a different version of myself, and for a long time, I didn't know which one was real.",
    sections: [
      {
        heading: "Ulaanbaatar: Where I Was Made",
        body: "Mongolia gave me my foundation. My family, my language, my first understanding of what home felt like. Growing up in Ulaanbaatar, I never thought much about identity — I was just Mongolian. That was enough. It was simple in the best way. I knew where I belonged, what was expected of me, and what the future was supposed to look like. Then I left.",
      },
      {
        heading: "Shanghai: The City That Broke and Rebuilt Me",
        body: "I arrived in Shanghai convinced I'd hate it. I was right — at first. The crowds, the language barrier, the sheer scale of everything. Nothing felt familiar. I missed home in a way I hadn't prepared for. But then something shifted. Slowly, then all at once. I found my people, my rhythms, my favorite streets. Shanghai didn't care who I was before — it just asked what I was going to do next. That turned out to be exactly what I needed. I stopped trying to be the Mongolian girl in China and started just being myself, wherever that led.",
      },
      {
        heading: "New York: Where I Left My Heart",
        body: "New York is a different kind of city. It doesn't ease you in. It throws you in and watches what you do. I arrived already shaped by two countries, two languages, two versions of myself — and New York took all of that and said 'great, now what?' It's the first place I felt like all the different parts of me could exist at once. The CS student and the fashion lover. The Mongolian girl and the New Yorker. The person figuring it out and the person who had it together. New York let me be all of them.",
      },
      {
        heading: "So Who Am I?",
        body: "I used to think identity was something fixed — something you were handed at birth and carried forever. Three countries later, I understand it differently. Identity is something you build, city by city, experience by experience. I'm Mongolian. I'm a Shanghai survivor. I'm a New Yorker at heart. I'm a CS major who loves fashion. I'm someone still figuring it out. And honestly? That's more than enough.",
      },
    ],
  },
  2: {
    title: "What Nobody Tells You About Being a CS Major Who Loves Fashion",
    category: "Tech & Coding",
    date: "Jan 22, 2026",
    readTime: "3 min read",
    pullQuote: "Your CS friends think fashion is frivolous. Your fashion friends think coding is nerdy. Meanwhile you're sitting there knowing the best products in the world live exactly at this intersection.",
    intro: "Let me paint you a picture. You're at a CS study session debugging code, and someone asks what you did over the weekend. You say you went thrifting and found a vintage Vivienne Westwood piece. The room goes quiet. You have become a person of interest.",
    sections: [
      {
        heading: "The Looks You Get",
        body: "There are two kinds of looks you get when you're a CS major who loves fashion. The first is from your CS friends — a sort of amused confusion, like you've just told them you also believe in astrology. The second is from people in fashion spaces — a raised eyebrow, a 'oh, that's... different.' Neither group quite knows what to do with you. You learn to be comfortable in the middle.",
      },
      {
        heading: "Why It Actually Makes Perfect Sense",
        body: "Here's what nobody talks about: fashion and technology are more alike than either community wants to admit. Both are about problem solving. Both are about understanding people — what they want, what they need, what makes them feel something. Both reward creativity constrained by rules. A good algorithm is elegant. A good outfit is too. The skills transfer in ways that surprise you. User experience design taught me that function and aesthetic are not opposites. Fashion taught me that constraints can be the most creative force in the room.",
      },
      {
        heading: "The Unexpected Advantage",
        body: "Being the CS person who understands fashion means you can see problems others miss. Why does every fashion app feel clunky? Because it was built by engineers who don't care about aesthetics. Why does fashion e-commerce have terrible UX? Because the designers don't understand the technical constraints. Being fluent in both worlds makes you genuinely useful in ways that are hard to find. It's not a liability. It's a superpower — it just takes a while to convince everyone else of that.",
      },
      {
        heading: "My Advice",
        body: "If you're a CS person who loves something 'unrelated' — fashion, music, cooking, whatever — don't shrink it. The intersection of two unrelated fields is almost always where the most interesting problems live. Your combination is your differentiation. And honestly, life is too short to pretend you don't care about a really good outfit.",
      },
    ],
  },
  3: {
    title: "Shanghai: A Love Story I Didn't See Coming",
    category: "Travel",
    date: "Jan 5, 2026",
    readTime: "5 min read",
    pullQuote: "Shanghai doesn't ask you to love it. It just keeps being itself — loud, beautiful, overwhelming, alive — until one day you realize you do.",
    intro: "I want to be upfront about something: I did not want to go to Shanghai. NYU Shanghai was a practical choice. Good school, interesting opportunity, lower cost. But I had no particular desire to live in China. I had no particular attachment to the city. That was my first mistake.",
    sections: [
      {
        heading: "The Part Where I Hated It",
        body: "The first few months were genuinely hard. My Mandarin was functional at best. The city felt impossibly big, endlessly loud, and completely indifferent to the fact that I was struggling. I missed Ulaanbaatar. I missed the quiet. I missed feeling like I knew how anything worked. Shanghai has no patience for confusion — it moves too fast. You either keep up or you fall behind, and at the beginning, I was falling behind.",
      },
      {
        heading: "The Part Where Something Shifted",
        body: "I can't pinpoint the exact moment it changed. It was gradual, then sudden — the way all the best things are. Maybe it was finding my first good coffee shop on Wulumuqi Road. Maybe it was the night markets, the dumplings at 2am, the way the Bund looks in the rain. Maybe it was finally having a conversation entirely in Mandarin and realizing I understood everything. Shanghai started to feel less like a place I was visiting and more like a place I was living. There's a difference, and it matters.",
      },
      {
        heading: "What Shanghai Actually Is",
        body: "Shanghai is the most misunderstood city I've ever been to. People from the outside imagine it as either a generic megacity or a neon-lit cyberpunk fantasy. The reality is weirder and more wonderful. It's a city of contradictions — ancient and futuristic, local and international, chaotic and strangely ordered. The old shikumen houses next to the glass towers. The French Concession feeling like a different world within a world. The way everyone is in a hurry but also somehow has time for a three-hour meal.",
      },
      {
        heading: "Leaving",
        body: "When it was time to leave, I didn't want to go. That surprised me more than anything else about Shanghai — that I had somehow, without planning to, fallen completely in love with it. The city I arrived in reluctantly had become one of the most formative places of my life. It changed how I think, how I move through the world, what I expect from a city. Shanghai doesn't ask you to love it. It just keeps being itself — loud, beautiful, overwhelming, alive — until one day you realize you do. I miss it every single day.",
      },
    ],
  },
};

export default function BlogPost() {
  const { id } = useParams();
  const post = posts[id];

  if (!post) {
    return (
      <main className="bg-[#f8f7f4] min-h-screen flex items-center justify-center">
        <p className="font-serif text-[2rem] text-[#9a9a97]">Post not found.</p>
      </main>
    );
  }

  return (
    <main className="bg-[#f8f7f4] text-[#0e0e0e] min-h-screen">

      {/* HERO */}
      <section className="px-12 pt-40 pb-16 max-w-[800px] mx-auto">
        <a href="/blog" className="inline-flex items-center gap-2 text-[0.72rem] tracking-[0.1em] uppercase text-[#9a9a97] hover:text-[#0e0e0e] transition-colors mb-10">
          ← Back to Blog
        </a>
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[0.65rem] tracking-[0.1em] uppercase border border-[#e8e7e3] rounded-full px-3 py-1 text-[#9a9a97]">
            {post.category}
          </span>
          <span className="text-[#9a9a97]">·</span>
          <span className="text-[0.65rem] text-[#9a9a97]">{post.date}</span>
          <span className="text-[#9a9a97]">·</span>
          <span className="text-[0.65rem] text-[#9a9a97]">{post.readTime}</span>
        </div>
        <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1.1] tracking-tight mb-8">
          {post.title}
        </h1>
        <p className="text-[1.1rem] font-light leading-[1.8] text-[#4a4a47]">{post.intro}</p>
      </section>

      {/* HERO IMAGE placeholder */}
      <div className="mx-12 max-w-[1100px] xl:mx-auto">
        <div className="w-full h-72 rounded-2xl bg-gradient-to-br from-[#d4d2cc] via-[#b8b5ae] to-[#9a9893]" />
      </div>

      {/* PULL QUOTE */}
      <section className="px-12 py-16 max-w-[800px] mx-auto">
        <div className="border-l-2 border-[#0e0e0e] pl-8">
          <p className="font-serif text-[clamp(1.3rem,2.5vw,1.8rem)] leading-[1.4] tracking-tight text-[#0e0e0e] italic">
            "{post.pullQuote}"
          </p>
        </div>
      </section>

      {/* BODY SECTIONS */}
      <section className="px-12 pb-28 max-w-[800px] mx-auto flex flex-col gap-14">
        {post.sections.map(({ heading, body }, i) => (
          <div key={i}>
            {/* Section image placeholder — every other section */}
            {i % 2 === 1 && (
              <div className="w-full h-48 rounded-2xl bg-gradient-to-br from-[#c8c6c0] to-[#9a9893] mb-8" />
            )}
            <h2 className="font-serif text-[1.5rem] leading-snug tracking-tight mb-4">{heading}</h2>
            <p className="text-[1rem] font-light leading-[1.9] text-[#4a4a47]">{body}</p>
          </div>
        ))}

        {/* End divider */}
        <div className="border-t border-[#e8e7e3] pt-10 flex items-center justify-between">
          <p className="text-[0.72rem] tracking-[0.1em] uppercase text-[#9a9a97]">— {post.category}</p>
          <a
            href="/blog"
            className="text-[0.78rem] font-medium text-[#0e0e0e] border-b border-[#e8e7e3] pb-0.5 hover:border-[#0e0e0e] transition-colors"
          >
            ← More posts
          </a>
        </div>
      </section>

    </main>
  );
}