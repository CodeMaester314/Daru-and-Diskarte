export default function DaruDiskarteLandingPage() {
  const quotes = [
    {
      text: "Daru is the courage to begin, even when the odds look insulting.",
      author: "D&D Mindset",
    },
    {
      text: "Diskarte turns hustle into direction.",
      author: "D&D Mindset",
    },
    {
      text: "You do not need a perfect start. You need a relentless next move.",
      author: "D&D Mindset",
    },
  ];

  const tips = [
    {
      title: "Start Ugly, Start Now",
      body: "Waiting for the perfect setup kills momentum. Launch the small version, learn fast, and sharpen as you go.",
    },
    {
      title: "Turn Problems into Offers",
      body: "Diskarte begins when you notice what people struggle with and turn that pain point into a service, solution, or content idea.",
    },
    {
      title: "Use What You Already Have",
      body: "Your phone, your story, your skills, your network, and your consistency are already assets. Resourcefulness beats excuses.",
    },
    {
      title: "Make Yourself Visible",
      body: "Post your work. Share your process. Let people see your value. Opportunity often finds the person who stays in motion and in public.",
    },
    {
      title: "Leverage the Crisis",
      body: "Crisis is not just danger — it is mispriced opportunity. When others hesitate, competition drops. Attention shifts. Needs change. If you can adapt faster than the average person, you gain an unfair advantage.",
    },
  ];

  const stories = [
    {
      name: "The Street Vendor Turned Brand Builder",
      journey:
        "He started by selling on sidewalks with barely enough capital for one day’s stock. Through repetition, customer trust, and smart reinvestment, he built a recognizable local brand.",
      lesson: "Small margins become big momentum when discipline is repeated daily.",
    },
    {
      name: "The Working Student Who Built a Career",
      journey:
        "She balanced school, part-time work, and family pressure. Instead of waiting for ideal conditions, she learned high-value skills online and used every project as a stepping stone.",
      lesson: "Daru gets you through the hard season. Diskarte helps you turn sacrifice into leverage.",
    },
    {
      name: "The Job Seeker Who Became a Founder",
      journey:
        "After rejection after rejection, he stopped begging for chances and started creating them. Freelance gigs became systems. Systems became a business.",
      lesson: "Sometimes the breakthrough comes when you stop chasing doors and build your own.",
    },
  ];

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(239,68,68,0.14),transparent_30%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-sm tracking-wide text-amber-200">
                D&amp;D: Daru &amp; Diskarte
              </div>
              <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
                For people who hustle with <span className="text-amber-300">heart</span> and move with <span className="text-orange-300">strategy</span>.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-300 md:text-xl">
                A lifestyle blog for builders, dreamers, and comeback stories — packed with motivational fuel to <strong>Daru</strong>, practical wisdom to <strong>Diskarte</strong>, and proof that rising is possible. In times of crisis, while others freeze, this is where the bold reposition, adapt, and quietly move ahead.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#stories"
                  className="rounded-2xl bg-amber-300 px-6 py-3 text-base font-semibold text-stone-950 shadow-lg shadow-amber-300/20 transition hover:-translate-y-0.5"
                >
                  Read Success Stories
                </a>
                <a
                  href="#tips"
                  className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Diskarte Tips
                </a>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
                <p className="text-sm uppercase tracking-[0.25em] text-amber-200/80">Today’s mindset</p>
                <p className="mt-4 text-2xl font-bold leading-relaxed md:text-3xl">
                  Every rags-to-riches story begins in a chapter where no one is watching, no one is cheering, and no one believes yet.
                </p>
                <p className="mt-4 text-sm text-stone-400">“Ayaw kahadlok pagsugod og gamay. Ang importante, nagalihok ka.”</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-orange-500/20 to-red-500/10 p-6">
                  <p className="text-sm uppercase tracking-[0.25em] text-orange-200">Daru</p>
                  <p className="mt-3 text-lg font-semibold">The grit to push through fear, shame, setbacks, and slow beginnings.</p>
                </div>
                <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-amber-500/20 to-yellow-500/10 p-6">
                  <p className="text-sm uppercase tracking-[0.25em] text-amber-200">Diskarte</p>
                  <p className="mt-3 text-lg font-semibold">The street-smart strategy to make things work, even when resources are tight.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-amber-300/80">Motivational Fuel</p>
            <h2 className="mt-2 text-3xl font-black md:text-4xl">Quotes that make you move</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-stone-400 md:text-base">
            Read these when motivation is low, the money is tight, and the dream feels annoyingly far away.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {quotes.map((quote) => (
            <div key={quote.text} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/20">
              <p className="text-lg leading-8 text-stone-100">“{quote.text}”</p>
              <p className="mt-4 text-sm font-medium tracking-wide text-amber-200">— {quote.author}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="tips" className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.25em] text-orange-300/80">Diskarte Section</p>
            <h2 className="mt-2 text-3xl font-black md:text-4xl">Real-life tips for making things happen</h2>
            <p className="mt-4 text-base leading-7 text-stone-300 md:text-lg">
              Not just inspiration — practical moves for people building a better life with limited time, limited money, and unlimited determination.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {tips.map((tip, index) => (
              <div key={tip.title} className="rounded-[28px] border border-white/10 bg-stone-900/70 p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-amber-300 font-black text-stone-950">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold">{tip.title}</h3>
                <p className="mt-3 leading-7 text-stone-300">{tip.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="stories" className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.25em] text-amber-300/80">Featured Stories</p>
          <h2 className="mt-2 text-3xl font-black md:text-4xl">People who turned struggle into status</h2>
          <p className="mt-4 text-base leading-7 text-stone-300 md:text-lg">
            Stories of ordinary people who used Daru and Diskarte to outlast hard seasons, build momentum, and change their lives.
          </p>
        </div>

        <div className="space-y-6">
          {stories.map((story) => (
            <div key={story.name} className="rounded-[30px] border border-white/10 bg-gradient-to-r from-white/5 to-white/[0.03] p-6 md:p-8">
              <div className="grid gap-6 md:grid-cols-[1.1fr_1.4fr_1fr]">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-stone-400">Case Study</p>
                  <h3 className="mt-2 text-2xl font-bold">{story.name}</h3>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-stone-400">Journey</p>
                  <p className="mt-2 leading-7 text-stone-300">{story.journey}</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-stone-400">Lesson</p>
                  <p className="mt-2 text-lg font-semibold text-amber-200">{story.lesson}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-gradient-to-r from-amber-400/10 via-orange-400/10 to-red-400/10">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
          <div className="rounded-[32px] border border-white/10 bg-stone-950/70 p-8 text-center shadow-2xl">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">D&amp;D Manifesto</p>
            <h2 className="mx-auto mt-3 max-w-4xl text-3xl font-black leading-tight md:text-5xl">
              Hindi mo kailangan maging galing agad. Kailangan mo lang maging matapang enough para hindi tumigil.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-stone-300 md:text-lg">
              Daru when life gets heavy. Diskarte when life gets tricky. That is how people rise.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href="#" className="rounded-2xl bg-white px-6 py-3 font-semibold text-stone-950 transition hover:-translate-y-0.5">
                Start Reading
              </a>
              <a href="#stories" className="rounded-2xl border border-white/15 px-6 py-3 font-semibold text-white transition hover:bg-white/5">
                See More Stories
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
