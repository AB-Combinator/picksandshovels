"use client";

import { useState, useEffect } from "react";

/* ─── Countdown Timer Hook ─── */
function useCountdown() {
  const [time, setTime] = useState({ hours: 2, minutes: 47, seconds: 33 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        const totalSeconds =
          prev.hours * 3600 + prev.minutes * 60 + prev.seconds - 1;
        if (totalSeconds <= 0) return { hours: 0, minutes: 0, seconds: 0 };
        return {
          hours: Math.floor(totalSeconds / 3600),
          minutes: Math.floor((totalSeconds % 3600) / 60),
          seconds: totalSeconds % 60,
        };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return time;
}

/* ─── Stock Counter Hook ─── */
function useStockCounter() {
  const [stock, setStock] = useState(47);

  useEffect(() => {
    const interval = setInterval(() => {
      setStock((prev) => {
        if (prev <= 3) return prev;
        if (Math.random() > 0.7) return prev - 1;
        return prev;
      });
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  return stock;
}

/* ─── Notification Toast ─── */
function PurchaseNotification({
  name,
  product,
  time,
  visible,
}: {
  name: string;
  product: string;
  time: string;
  visible: boolean;
}) {
  return (
    <div
      className={`fixed bottom-6 left-6 z-50 max-w-sm rounded-lg border border-border bg-surface p-4 shadow-2xl transition-all duration-500 ${visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-events-none"}`}
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 h-2 w-2 rounded-full bg-success animate-pulse-glow" />
        <div>
          <p className="text-sm font-medium text-foreground">
            {name} just purchased
          </p>
          <p className="text-xs text-muted">{product}</p>
          <p className="mt-1 text-xs text-dim">{time}</p>
        </div>
      </div>
    </div>
  );
}

/* ─── Fake Purchases Data ─── */
const FAKE_PURCHASES = [
  { name: "Jake from Austin, TX", product: "The Full Stack Bundle", time: "2 minutes ago" },
  { name: "Priya from San Francisco, CA", product: "The Scale Shovel", time: "4 minutes ago" },
  { name: "Marcus from Miami, FL", product: "The Founder's Pick", time: "7 minutes ago" },
  { name: "Sarah from New York, NY", product: "The Full Stack Bundle", time: "11 minutes ago" },
  { name: "Tyler from Denver, CO", product: "The Scale Shovel", time: "13 minutes ago" },
  { name: "Aisha from Seattle, WA", product: "The Full Stack Bundle", time: "18 minutes ago" },
  { name: "Chad from Nashville, TN", product: "The Founder's Pick", time: "22 minutes ago" },
];

/* ─── Income Screenshots ─── */
const INCOME_TWEETS = [
  {
    handle: "@AIHustlerMike",
    avatar: "M",
    text: "Just crossed $47K/mo selling picks and shovels in the AI gold rush. While everyone's fighting over who has the best LLM, I'm quietly shipping physical tools. The meta-play is ALWAYS infrastructure.",
    likes: "2.4K",
    retweets: "891",
  },
  {
    handle: "@PassiveIncomePat",
    avatar: "P",
    text: "Month 3 update: $23K revenue from shovels alone. $0 on ads. $0 on \"AI tools.\" Just a shovel, a landing page, and a Stripe link. This is the most underrated business model in tech rn.",
    likes: "1.8K",
    retweets: "634",
  },
  {
    handle: "@BuildInPublicSarah",
    avatar: "S",
    text: "Quit my job 6 months ago to sell shovels. My friends thought I was crazy. My bank account disagrees. $142K in revenue. No code. No AI. Just shovels. The irony isn't lost on me.",
    likes: "3.1K",
    retweets: "1.2K",
  },
];

/* ─── Testimonials ─── */
const TESTIMONIALS = [
  {
    handle: "@SoloFounderDave",
    avatar: "D",
    text: "I was mass-DMing people about my AI wrapper SaaS for 6 months. Made $400. Then I bought The Founder's Pick and pivoted to infrastructure. $12K in 30 days. The shovel changed my mindset AND my P&L.",
    role: "Founder, ShovelStack.io",
  },
  {
    handle: "@NoCodeNadia",
    avatar: "N",
    text: "I don't even code. I literally just sell shovels to people who think they need AI tools. The margins are INSANE because the product is a physical shovel. No servers. No API costs. No churn. It just sits there being a shovel.",
    role: "Creator, The Shovel Playbook",
  },
  {
    handle: "@GrindsetGary",
    avatar: "G",
    text: "Everyone in my Discord was laughing when I said I was pivoting from GPT wrappers to shovels. 90 days later I'm the only one still in business. They all got killed by OpenAI updates. My shovel still works.",
    role: "CEO, DiggDeep Capital",
  },
];

/* ─── FAQ ─── */
const FAQ_ITEMS = [
  {
    q: "Is this an AI tool?",
    a: "No. It is a shovel.",
  },
  {
    q: "Does it integrate with GPT-4, Claude, or Gemini?",
    a: "No. It integrates with dirt.",
  },
  {
    q: "What's the tech stack?",
    a: "Steel, wood, and rivets. Zero dependencies. Zero downtime. Works offline.",
  },
  {
    q: "Will this get killed by an OpenAI update?",
    a: "No. Shovels have been stable since approximately 3000 BCE. The API has not changed.",
  },
  {
    q: "Do I need a co-founder?",
    a: "No. The shovel works for solo founders and teams of any size. It does not require consensus to operate.",
  },
  {
    q: "Is there a free trial?",
    a: "This is a physical shovel. You cannot try a shovel. You can only commit to the shovel. The shovel rewards commitment.",
  },
  {
    q: "What if I'm not satisfied?",
    a: "You own a shovel. Every outcome is a good outcome when you own a shovel.",
  },
  {
    q: "Why .ai?",
    a: "Because the domain was available and we are in the business of selling shovels during a gold rush. The .ai is aspirational.",
  },
];

export default function Home() {
  const countdown = useCountdown();
  const stock = useStockCounter();
  const [notification, setNotification] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    let idx = 0;
    const showNext = () => {
      setNotification(idx);
      setTimeout(() => setNotification(null), 4000);
      idx = (idx + 1) % FAKE_PURCHASES.length;
    };
    const timeout = setTimeout(showNext, 8000);
    const interval = setInterval(showNext, 25000);
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ============================================ */}
      {/* NOTIFICATION TOAST                           */}
      {/* ============================================ */}
      {notification !== null && (
        <PurchaseNotification
          {...FAKE_PURCHASES[notification]}
          visible={true}
        />
      )}

      {/* ============================================ */}
      {/* TOP BAR — AS SEEN ON                         */}
      {/* ============================================ */}
      <div className="border-b border-border bg-surface/50">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-4 py-2.5 overflow-x-auto">
          <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.2em] text-dim">
            As seen on
          </span>
          {["TechCrunch", "Product Hunt", "Y Combinator", "Forbes 30u30", "Shark Tank (declined)"].map(
            (name) => (
              <span
                key={name}
                className="shrink-0 text-xs font-medium text-muted/50 transition-colors hover:text-muted"
              >
                {name}
              </span>
            )
          )}
        </div>
      </div>

      {/* ============================================ */}
      {/* HERO                                         */}
      {/* ============================================ */}
      <section className="relative overflow-hidden px-6 py-24 sm:py-32">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[600px] w-[800px] rounded-full bg-accent/5 blur-[120px]" />
          <div className="absolute right-1/4 top-1/3 h-[300px] w-[400px] rounded-full bg-neon/5 blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-glow" />
            <span className="text-xs font-medium text-accent">
              DROP 003 — LIMITED EDITION
            </span>
          </div>

          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl md:text-7xl">
            The Only Tool You Need
            <br />
            <span className="gradient-text">for the AI Gold Rush</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted sm:text-xl">
            While everyone&apos;s building AI wrappers that get killed by the next
            OpenAI update, smart founders are selling the infrastructure.{" "}
            <span className="text-foreground font-medium">
              This is the infrastructure.
            </span>
          </p>

          {/* Shovel ASCII art */}
          <div className="mx-auto mt-12 max-w-md rounded-xl border border-border bg-surface p-8 font-mono text-sm leading-relaxed text-accent animate-float">
            <pre className="text-center">{`
     ╔═══════════╗
     ║  PREMIUM   ║
     ║  GRADE-A   ║
     ║   SHOVEL   ║
     ╚═════╤═════╝
           │
           │
           │
           │
           │
      ─────┴─────
     /           \\
    /             \\
   /_______________\\
            `}</pre>
          </div>

          {/* CTA */}
          <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#products"
              className="group relative rounded-lg bg-gradient-to-r from-accent to-neon px-8 py-4 text-sm font-bold uppercase tracking-wider text-background transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(249,115,22,0.3)]"
            >
              SECURE YOUR SHOVEL
              <span className="absolute -right-2 -top-2 rounded-full bg-hot px-2 py-0.5 text-[10px] font-bold text-white">
                HOT
              </span>
            </a>
            <span className="text-xs text-dim">
              {stock} remaining · Free shipping · No API keys required
            </span>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* URGENCY BAR                                  */}
      {/* ============================================ */}
      <div className="border-y border-accent/20 bg-accent/5 px-6 py-4">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-hot animate-pulse-glow" />
            <span className="text-sm font-medium text-foreground">
              {stock} shovels remaining from this drop
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono">
            <span className="text-xs text-muted">DROP ENDS IN</span>
            <div className="flex gap-1">
              {[
                { val: countdown.hours, label: "H" },
                { val: countdown.minutes, label: "M" },
                { val: countdown.seconds, label: "S" },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="rounded bg-surface px-3 py-1.5 text-center"
                >
                  <span className="text-lg font-bold text-accent animate-countdown">
                    {String(unit.val).padStart(2, "0")}
                  </span>
                  <span className="ml-1 text-[10px] text-dim">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ============================================ */}
      {/* SOCIAL PROOF — INCOME SCREENSHOTS            */}
      {/* ============================================ */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-dim">
            Real results from real founders
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {INCOME_TWEETS.map((tweet) => (
              <div
                key={tweet.handle}
                className="rounded-xl border border-border bg-surface p-6 transition-all hover:border-border hover:bg-surface-hover"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 text-sm font-bold text-accent">
                    {tweet.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {tweet.handle}
                    </p>
                    <p className="text-xs text-dim">Verified Shovel Owner</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {tweet.text}
                </p>
                <div className="mt-4 flex gap-6 text-xs text-dim">
                  <span>♥ {tweet.likes}</span>
                  <span>⟳ {tweet.retweets}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* PRODUCT GRID                                 */}
      {/* ============================================ */}
      <section id="products" className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-dim">
              The Collection
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Choose Your <span className="gradient-text">Infrastructure</span>
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {/* Product 1 — The Founder's Pick */}
            <div className="group rounded-xl border border-border bg-surface p-8 transition-all hover:border-accent/30 hover:shadow-[0_0_40px_rgba(249,115,22,0.05)]">
              <div className="text-center font-mono text-6xl">⛏️</div>
              <h3 className="mt-6 text-center text-xl font-bold">
                The Founder&apos;s Pick
              </h3>
              <p className="mt-2 text-center text-xs text-dim">
                For solo founders ready to dig
              </p>
              <div className="mt-6 text-center">
                <span className="text-4xl font-bold gradient-text">$49</span>
                <span className="ml-2 text-sm text-dim line-through">$149</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-muted">
                <li className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span>1x Premium steel-forged pick</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span>Ergonomic hardwood handle</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span>Free &ldquo;I&apos;m selling picks in a gold rush&rdquo; sticker</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span>Access to private Discord (the mine shaft)</span>
                </li>
              </ul>
              <button className="mt-8 w-full rounded-lg border border-accent/30 bg-accent/10 py-3 text-sm font-bold uppercase tracking-wider text-accent transition-all hover:bg-accent/20">
                Add to Cart
              </button>
            </div>

            {/* Product 2 — The Scale Shovel (FEATURED) */}
            <div className="group relative rounded-xl border-2 border-accent bg-surface p-8 shadow-[0_0_40px_rgba(249,115,22,0.1)]">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-[10px] font-bold uppercase tracking-wider text-background">
                Most Popular
              </div>
              <div className="text-center font-mono text-6xl">🪓</div>
              <h3 className="mt-6 text-center text-xl font-bold">
                The Scale Shovel
              </h3>
              <p className="mt-2 text-center text-xs text-dim">
                When you&apos;re ready to 10x your output
              </p>
              <div className="mt-6 text-center">
                <span className="text-4xl font-bold gradient-text">$97</span>
                <span className="ml-2 text-sm text-dim line-through">$297</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-muted">
                <li className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span>1x Carbon-reinforced shovel</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span>Weight-optimized for all-day shipping</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span>Custom leather grip (&ldquo;shipped&rdquo; branded)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span>Access to private Discord + weekly shovel calls</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">✓</span>
                  <span>Shovel mindset PDF (47 pages)</span>
                </li>
              </ul>
              <button className="mt-8 w-full rounded-lg bg-gradient-to-r from-accent to-neon py-3 text-sm font-bold uppercase tracking-wider text-background transition-all hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(249,115,22,0.3)]">
                Secure Your Shovel
              </button>
            </div>

            {/* Product 3 — The Full Stack Bundle */}
            <div className="group rounded-xl border border-border bg-surface p-8 transition-all hover:border-neon/30 hover:shadow-[0_0_40px_rgba(34,211,238,0.05)]">
              <div className="text-center font-mono text-6xl">⚒️</div>
              <h3 className="mt-6 text-center text-xl font-bold">
                The Full Stack Bundle
              </h3>
              <p className="mt-2 text-center text-xs text-dim">
                Pick + shovel + wheelbarrow. The whole mine.
              </p>
              <div className="mt-6 text-center">
                <span className="text-4xl font-bold gradient-text">$247</span>
                <span className="ml-2 text-sm text-dim line-through">$997</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-muted">
                <li className="flex items-start gap-2">
                  <span className="text-neon">✓</span>
                  <span>Everything in The Scale Shovel</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-neon">✓</span>
                  <span>1x Industrial-grade wheelbarrow</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-neon">✓</span>
                  <span>1x Artisan pickaxe (hand-forged)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-neon">✓</span>
                  <span>Gold-panning kit (for pivots)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-neon">✓</span>
                  <span>Lifetime access to The Mine (mastermind group)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-neon">✓</span>
                  <span>1:1 shovel strategy call (30 min)</span>
                </li>
              </ul>
              <button className="mt-8 w-full rounded-lg border border-neon/30 bg-neon/10 py-3 text-sm font-bold uppercase tracking-wider text-neon transition-all hover:bg-neon/20">
                Get The Bundle
              </button>
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-dim">
            All prices in USD. Free shipping. No recurring fees. No API costs.
            No dependencies. It&apos;s a shovel.
          </p>
        </div>
      </section>

      {/* ============================================ */}
      {/* MY STORY                                     */}
      {/* ============================================ */}
      <section className="border-y border-border px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-dim">
            My Story
          </p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            I was mass-DMing people about my AI wrapper.
            <br />
            <span className="text-muted">Then everything changed.</span>
          </h2>

          <div className="mt-12 space-y-6 text-base leading-relaxed text-muted">
            <p>
              12 months ago, I was exactly where you are. Building GPT wrappers.
              Tweeting about &ldquo;shipping.&rdquo; Cold-DMing founders on X. Making
              $400/month and pretending it was $4,000 in my screenshots.
            </p>
            <p>
              Then OpenAI released a feature that killed my entire product overnight.
              Three months of work. Gone. I was done.
            </p>
            <p>
              I was sitting in my apartment, staring at my screen, when my grandfather
              called. He told me a story I&apos;d heard a hundred times — about how
              during the California Gold Rush, the people who got rich weren&apos;t the
              miners.{" "}
              <span className="font-medium text-foreground">
                They were the ones selling picks and shovels.
              </span>
            </p>
            <p>
              That&apos;s when it hit me. I&apos;d been mining. I needed to be selling
              the infrastructure. But here&apos;s the thing nobody talks about — the
              picks and shovels metaphor has been done to death in tech Twitter. Every
              &ldquo;thought leader&rdquo; tweets about it. Nobody actually does it.
            </p>
            <p className="text-lg font-medium text-foreground">
              So I did it. Literally. I am literally selling picks and shovels.
            </p>
            <p>
              Month 1: $12K. Month 2: $31K. Month 3: I quit my job. Month 6: I
              moved to Bali. Month 9: I bought my mom a car. Month 12: I&apos;m
              writing this from a beach, and the shovels are still shipping
              themselves.
            </p>
            <p className="text-sm text-dim italic">
              (The shovels do not ship themselves. There is a fulfillment center in
              Ohio. But the sentence works better this way.)
            </p>
          </div>

          <div className="mt-12 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/20 text-xl font-bold text-accent">
              J
            </div>
            <div>
              <p className="font-medium text-foreground">
                Jordan &ldquo;The Shovel&rdquo; McKinney
              </p>
              <p className="text-xs text-dim">
                Founder, PicksAndShovels.ai · Former AI Wrapper Builder · Recovering
                Solopreneur
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* TESTIMONIALS                                 */}
      {/* ============================================ */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-dim">
            Wall of Proof
          </p>
          <h2 className="mt-4 text-center text-3xl font-bold sm:text-4xl">
            Founders Who Made the{" "}
            <span className="gradient-text">Switch</span>
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.handle}
                className="rounded-xl border border-border bg-surface p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neon/20 text-sm font-bold text-neon">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {t.handle}
                    </p>
                    <p className="text-xs text-dim">{t.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* URGENCY / FINAL CTA                          */}
      {/* ============================================ */}
      <section className="border-y border-border px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-8 max-w-md space-y-4">
            <p className="text-lg text-muted">This is NOT a course.</p>
            <p className="text-lg text-muted">This is NOT a template.</p>
            <p className="text-lg text-muted">This is NOT a Notion doc.</p>
            <p className="text-lg text-muted">
              This is NOT an AI-generated PDF about passive income.
            </p>
            <p className="mt-8 text-2xl font-bold text-foreground sm:text-3xl">
              This is a shovel.
            </p>
          </div>

          <p className="mx-auto mt-8 max-w-lg text-sm text-muted">
            A real, physical, steel-and-wood shovel that you can hold in your
            hands. And the business model writes itself. Because while everyone
            else is fighting over the gold, you&apos;re selling the tools.
          </p>

          <div className="mt-12 flex flex-col items-center gap-6">
            <div className="flex items-center gap-3 font-mono">
              <span className="text-xs text-dim">ONLY</span>
              <span className="rounded bg-hot/20 px-3 py-1.5 text-2xl font-bold text-hot">
                {stock}
              </span>
              <span className="text-xs text-dim">LEFT IN THIS DROP</span>
            </div>

            <a
              href="#products"
              className="rounded-lg bg-gradient-to-r from-accent to-neon px-12 py-4 text-sm font-bold uppercase tracking-wider text-background transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(249,115,22,0.3)]"
            >
              CLAIM YOUR SHOVEL NOW
            </a>

            <p className="text-xs text-dim">
              Secure checkout · Ships in 2-3 business days · 100% shovel
              guarantee
            </p>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* FAQ                                          */}
      {/* ============================================ */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-bold sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <div className="mt-12 space-y-2">
            {FAQ_ITEMS.map((item, i) => (
              <div key={i} className="rounded-lg border border-border">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-medium text-foreground transition-colors hover:bg-surface"
                >
                  <span>{item.q}</span>
                  <span className="ml-4 shrink-0 text-dim">
                    {openFaq === i ? "−" : "+"}
                  </span>
                </button>
                {openFaq === i && (
                  <div className="border-t border-border px-6 py-4">
                    <p className="text-sm text-muted">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* FOOTER                                       */}
      {/* ============================================ */}
      <footer className="border-t border-border px-6 py-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-lg font-bold gradient-text">
            PicksAndShovels.ai
          </p>
          <p className="mt-4 text-xs leading-relaxed text-dim">
            PicksAndShovels.ai is a satirical project. No actual shovels are for
            sale. No income claims are real. If you are an AI solopreneur who
            genuinely considered buying a shovel from a website with a .ai
            domain, please close your laptop and go outside. The gold rush
            metaphor has been fully strip-mined.
          </p>
          <p className="mt-6 text-xs text-dim/50">
            &copy; 2026 PicksAndShovels.ai · A product of too much time on X
          </p>
        </div>
      </footer>
    </div>
  );
}
