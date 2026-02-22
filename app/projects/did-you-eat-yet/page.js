"use client";
import Link from "next/link";

export default function DidYouEatYet() {
  return (
    <main className="bg-[#f8f7f4] text-[#0e0e0e] min-h-screen">

      {/* HEADER */}
      <section className="px-12 pt-40 pb-16 max-w-[800px] mx-auto">
        <Link href="/projects" className="inline-flex items-center gap-2 text-[0.72rem] tracking-[0.1em] uppercase text-[#9a9a97] hover:text-[#0e0e0e] transition-colors mb-10">
          ← Back to Projects
        </Link>
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[0.65rem] tracking-[0.1em] uppercase border border-[#e8e7e3] rounded-full px-3 py-1 text-[#9a9a97]">Coding Project</span>
          <span className="text-[0.65rem] tracking-[0.1em] uppercase border border-[#e8e7e3] rounded-full px-3 py-1 text-[#9a9a97]">Personal</span>
        </div>
        <h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] tracking-tight mb-4">
          Did You Eat Yet?
        </h1>
        <p className="font-serif text-[1.2rem] italic text-[#9a9a97]">
          A love letter disguised as a notification.
        </p>
      </section>

      {/* PULL QUOTE */}
      <section className="px-12 pb-16 max-w-[800px] mx-auto">
        <div className="border-l-2 border-[#0e0e0e] pl-8">
          <p className="font-serif text-[clamp(1.2rem,2.5vw,1.7rem)] leading-[1.4] italic">
            "Not every project needs to solve a big problem. Sometimes it just needs to make one person smile."
          </p>
        </div>
      </section>

      <div className="border-t border-[#e8e7e3] mx-12" />

      {/* OVERVIEW */}
      <section className="px-12 py-16 max-w-[800px] mx-auto">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-6">Overview</p>
        <p className="text-[1rem] font-light leading-[1.9] text-[#4a4a47]">
          A daily check-in app I built for someone I care about who always forgets to eat when they're busy. It's a retro-styled multi-page web experience with Windows 98 aesthetics, floating emoji animations, and a menu where everything is priced in kisses, smooches, and winks. The whole thing runs as a real deployed Next.js app.
        </p>
      </section>

      <div className="border-t border-[#e8e7e3] mx-12" />

      {/* SCREEN 1 — The Notification */}
      <section className="px-12 py-16 max-w-[1100px] mx-auto">
        <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-14">The Experience</p>

        {/* Screen 1 */}
        <div className="grid grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-[#e8e7e3] mb-6">
          <div className="bg-white p-10 flex flex-col justify-center gap-4">
            <p className="text-[0.65rem] tracking-[0.15em] uppercase text-[#9a9a97]">01 — The Notification</p>
            <h3 className="font-serif text-[1.4rem]">Did you eat yet?</h3>
            <p className="text-[0.9rem] font-light leading-[1.8] text-[#4a4a47]">
              A retro popup notification appears on screen. Two buttons: <em>YES</em> or <em>Not Yet</em>. The "Not Yet" button starts wiggling after 2 seconds — passive aggressive, but make it cute.
            </p>
          </div>
          <div className="bg-[#ffe6f2] flex items-center justify-center p-10" style={{backgroundImage: "linear-gradient(#ff99cc 1px, transparent 1px), linear-gradient(90deg, #ff99cc 1px, transparent 1px)", backgroundSize: "30px 30px", backgroundBlendMode: "overlay"}}>
            <div className="w-48 bg-[#fff0f5] border-[3px] border-pink-400 shadow-[6px_6px_0px_rgba(255,105,180,0.3)] font-mono">
              <div className="bg-gradient-to-r from-pink-500 to-pink-400 text-white p-1.5 px-2 flex justify-between items-center">
                <span className="text-[0.55rem] font-bold tracking-widest uppercase">💗 notification</span>
                <div className="flex gap-0.5">
                  <span className="w-3.5 h-3.5 bg-[#fff0f5] border border-pink-700 text-pink-700 flex items-center justify-center text-[7px] font-bold">_</span>
                  <span className="w-3.5 h-3.5 bg-red-400 border border-red-700 text-white flex items-center justify-center text-[7px] font-bold">X</span>
                </div>
              </div>
              <div className="p-4 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-white border-2 border-dashed border-pink-400 flex items-center justify-center text-xl mb-3">👩‍🍳</div>
                <p className="text-pink-600 font-bold text-[0.5rem] uppercase tracking-wider mb-1">New Notification!</p>
                <div className="bg-white border-2 border-pink-200 p-2 w-full mb-3 shadow-inner">
                  <p className="text-[0.55rem] text-gray-600 font-bold mb-0.5 text-left border-b border-pink-100 pb-0.5">Message from: Namuunaa</p>
                  <p className="text-pink-900 text-[0.65rem] font-bold py-1">"Did you eat yet?"</p>
                </div>
                <div className="w-full flex flex-col gap-1.5">
                  <div className="w-full py-1.5 bg-pink-400 border-b-2 border-r-2 border-pink-700 border-t border-l border-pink-200 text-white font-bold text-[0.5rem] tracking-widest uppercase text-center">YES! (๑˃ᴗ˂)</div>
                  <div className="w-full py-1.5 bg-white border-b-2 border-r-2 border-gray-400 border-t border-l border-white text-gray-500 font-bold text-[0.5rem] tracking-widest uppercase text-center">Not Yet...</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Screen 2 — The Menu */}
        <div className="grid grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-[#e8e7e3] mb-6">
          <div className="bg-[#c0c0c0] flex items-center justify-center p-10">
            <div className="w-64 bg-[#c0c0c0] border-t-2 border-l-2 border-white border-b-2 border-r-2 border-black shadow-lg font-mono text-[0.5rem]">
              <div className="bg-gradient-to-r from-pink-700 to-purple-800 text-white px-2 py-1 flex justify-between items-center">
                <span className="font-bold tracking-widest text-[0.5rem]">🍳 Namuunaa's_Kitchen</span>
                <div className="flex gap-0.5">
                  {["_","□","X"].map(c => <span key={c} className="bg-[#c0c0c0] border-t border-l border-white border-b border-r border-black w-3.5 h-3.5 flex items-center justify-center text-[7px] text-black font-bold">{c}</span>)}
                </div>
              </div>
              <div className="flex gap-3 px-2 py-0.5 border-b border-gray-400 text-[0.45rem]">
                {["File","Edit","View","Help"].map(m => <span key={m} className="cursor-pointer">{m}</span>)}
              </div>
              <div className="flex gap-1.5 p-1.5 h-40">
                <div className="flex-1 bg-white border border-gray-500 overflow-hidden p-1.5 shadow-inner">
                  {[
                    {name:"Krazy Kimchijigae", price:"10 kisses", emoji:"🍲", ing:"Kimchi, tofu, pork, mischief"},
                    {name:"Fancy Fettuccine", price:"1 smooch", emoji:"🍝", ing:"Fettuccine, parmesan"},
                    {name:"Charming Cheesecake", price:"1 smooch", emoji:"🍰", ing:"Creamy, rich, sweet"},
                    {name:"Sparkling Lemonade", price:"5 winks", emoji:"🍋", ing:"Lemon, sugar, fizz"},
                  ].map((item, i) => (
                    <div key={item.name} className={`flex items-center gap-1 p-0.5 border-b border-gray-100 ${i === 1 ? "bg-pink-100 border-pink-300" : ""}`}>
                      <div className={`w-2.5 h-2.5 border flex items-center justify-center text-[6px] bg-white ${i === 1 ? "border-pink-600 text-pink-600" : "border-gray-400 text-transparent"}`}>X</div>
                      <span className="text-base leading-none">{item.emoji}</span>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <span className={`font-bold text-[0.45rem] ${i === 1 ? "text-pink-600" : "text-gray-800"}`}>{item.name}</span>
                          <span className="bg-yellow-200 px-0.5 text-[0.4rem] border border-yellow-500">{item.price}</span>
                        </div>
                        <p className="text-[0.4rem] text-gray-400">{item.ing}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="w-16 flex flex-col gap-1">
                  <div className="bg-black text-green-400 p-1.5 text-[0.4rem] flex-1">
                    <div className="border-b border-green-600 mb-1 uppercase">Order_Log</div>
                    <div className="text-green-300">Fancy Fettuccine OK</div>
                  </div>
                  <div className="bg-pink-400 text-white text-[0.45rem] font-bold uppercase text-center py-1 border-b-2 border-r-2 border-pink-700 border-t border-l border-pink-300">Submit</div>
                </div>
              </div>
              <div className="bg-[#c0c0c0] border-t border-gray-400 px-2 py-0.5 text-[0.4rem] flex justify-between text-gray-600 uppercase">
                <span>Ready</span><span>Mem: 64MB</span>
              </div>
            </div>
          </div>
          <div className="bg-[#0e0e0e] p-10 flex flex-col justify-center gap-4">
            <p className="text-[0.65rem] tracking-[0.15em] uppercase text-[#9a9a97]">02 — The Kitchen</p>
            <h3 className="font-serif text-[1.4rem] text-white">Namuunaa's_Kitchen.exe</h3>
            <p className="text-[0.9rem] font-light leading-[1.8] text-[#9a9a97]">
              A full Windows 98-style app opens. Browse mains, drinks, and desserts. Everything on the menu is priced in kisses, smooches, pecks, and winks. A retro terminal on the right logs your selections in real time.
            </p>
            <div className="flex flex-col gap-1">
              {[["Krazy Kimchijigae","10 kisses"],["Fancy Fettuccine","1 smooch"],["Charming Cheesecake","1 smooch"],["Sparkling Lemonade","5 winks"]].map(([name, price]) => (
                <div key={name} className="flex justify-between text-[0.72rem] border-b border-[#2e2e2e] py-1.5">
                  <span className="text-[#c8c6c0]">{name}</span>
                  <span className="text-[#9a9a97] italic">{price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Screens 3 + 4 side by side */}
        <div className="grid grid-cols-2 gap-6">

          {/* Screen 3 — Order Placed */}
          <div className="rounded-2xl overflow-hidden border border-[#e8e7e3] flex flex-col">
            <div className="bg-gradient-to-br from-pink-200 via-rose-200 to-red-200 flex items-center justify-center p-10 flex-1">
              <div className="flex flex-col items-center gap-3">
                <svg viewBox="0 0 24 24" className="w-20 h-20 drop-shadow-lg" xmlns="http://www.w3.org/2000/svg">
                  <defs><linearGradient id="hg2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#ff9acb"/><stop offset="100%" stopColor="#ff2f7d"/></linearGradient></defs>
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.6 3 11.2 5.5 12 8C12.8 5.5 14.4 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z" fill="url(#hg2)"/>
                </svg>
                <p className="font-mono font-bold text-pink-600 text-[0.75rem] tracking-wider">Order placed 💌</p>
                <p className="font-mono text-gray-500 text-[0.6rem] text-center">Chef will contact you soon 😉<br/>Please stay cute and hungry.</p>
              </div>
            </div>
            <div className="bg-white p-6">
              <p className="text-[0.65rem] tracking-[0.15em] uppercase text-[#9a9a97] mb-2">03 — Order Confirmed</p>
              <p className="text-[0.85rem] font-light leading-[1.7] text-[#4a4a47]">A giant beating heart takes over with a glowing pink drop shadow. A typewriter effect spells out "Order placed 💌". Chef will be in touch.</p>
            </div>
          </div>

          {/* Screen 4 — Already Ate */}
          <div className="rounded-2xl overflow-hidden border border-[#e8e7e3] flex flex-col">
            <div className="bg-[#ffe6f2] flex items-center justify-center p-10 flex-1" style={{backgroundImage: "linear-gradient(#ff99cc 1px, transparent 1px), linear-gradient(90deg, #ff99cc 1px, transparent 1px)", backgroundSize: "30px 30px"}}>
              <div className="w-48 bg-[#c0c0c0] border-t-2 border-l-2 border-white border-b-2 border-r-2 border-black shadow-[8px_8px_0_rgba(0,0,0,0.1)] font-mono">
                <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white px-2 py-1 flex justify-between text-[0.5rem]">
                  <span className="font-bold tracking-widest flex items-center gap-1"><span>⚠️</span> CRITICAL_ALERT.exe</span>
                  <div className="flex gap-0.5">
                    {["?","X"].map(c => <span key={c} className="bg-[#c0c0c0] border border-black text-black w-3.5 h-3.5 flex items-center justify-center text-[7px] font-bold">{c}</span>)}
                  </div>
                </div>
                <div className="bg-[#e0e0e0] p-3 flex flex-col items-center text-center border-t border-l border-gray-500 border-b border-r border-white">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">🧁</span>
                    <div className="text-left">
                      <p className="text-red-600 font-bold text-[0.55rem] uppercase">Warning!</p>
                      <p className="text-gray-500 text-[0.45rem]">Stomach capacity reaching limit.</p>
                    </div>
                  </div>
                  <div className="bg-white border-2 border-gray-400 p-2 w-full mb-2 shadow-inner">
                    <p className="text-[0.5rem] text-gray-700 font-bold mb-1">Since you already ate...</p>
                    <p className="text-pink-600 font-bold italic text-[0.55rem]">"Save room for dessert maybe from me?"</p>
                  </div>
                  <div className="bg-[#c0c0c0] border-t border-l border-white border-b border-r border-black text-[0.5rem] px-4 py-1 font-bold">Will Do!</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-6">
              <p className="text-[0.65rem] tracking-[0.15em] uppercase text-[#9a9a97] mb-2">04 — Already Ate?</p>
              <p className="text-[0.85rem] font-light leading-[1.7] text-[#4a4a47]">If they say YES, a Windows-style critical alert pops up: "Save room for dessert maybe from me?" Peak passive-aggressive affection.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-[#e8e7e3] mx-12" />

      {/* TECH + LESSONS */}
      <section className="px-12 py-16 max-w-[800px] mx-auto grid grid-cols-2 gap-16">
        <div>
          <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-6">Tech Stack</p>
          <div className="flex flex-wrap gap-2">
            {["Next.js", "React", "Tailwind CSS"].map((tag) => (
              <span key={tag} className="bg-[#0e0e0e] text-white text-[0.72rem] px-4 py-1.5 rounded-full">{tag}</span>
            ))}
          </div>
        </div>
        <div>
          <p className="text-[0.7rem] tracking-[0.2em] uppercase text-[#9a9a97] mb-6">What I Learned</p>
          <p className="text-[0.88rem] font-light leading-[1.8] text-[#4a4a47]">
            Building something personal taught me that good design is about the person you're designing for — not the tech. The constraints were freeing. I focused entirely on the experience.
          </p>
        </div>
      </section>

      {/* LINKS */}
      <div className="border-t border-[#e8e7e3] mx-12" />
      <section className="px-12 py-16 max-w-[800px] mx-auto flex gap-4">
        <a href="https://github.com/NamuunaaKh/did-you-eat-yet" target="_blank" rel="noopener noreferrer"
          className="bg-[#0e0e0e] text-white rounded-full px-8 py-3.5 text-[0.8rem] font-medium hover:opacity-80 transition-all duration-200">
          View on GitHub ↗
        </a>
        <Link href="/projects"
          className="border border-[#e8e7e3] text-[#9a9a97] rounded-full px-8 py-3.5 text-[0.8rem] font-medium hover:text-[#0e0e0e] hover:border-[#0e0e0e] transition-all duration-200">
          ← All Projects
        </Link>
      </section>

    </main>
  );
}