"use client";

import { useState } from "react";
import Link from "next/link";
import { ARTICLE_LANGUAGES } from "@/config/languages";
import { brand } from "@/config/brand";
import { useI18n } from "@/i18n/provider";
import { Button, Card, Input } from "./ui";
import { HOME_FAQS } from "@/lib/marketing-faq";

const PILLS = [
  { label: "+1,200 organic traffic", meta: "today", className: "left-[4%] top-[18%] hidden lg:flex" },
  { label: "+7 backlinks", meta: "this week", className: "right-[5%] top-[22%] hidden lg:flex" },
  { label: "Cited in Perplexity", meta: "12 min ago", className: "left-[8%] bottom-[8%] hidden xl:flex" },
  { label: "Page 1 for a new keyword", meta: "3 days ago", className: "right-[7%] bottom-[10%] hidden xl:flex" },
];

const STEPS = [
  ["1", "Connect", "Add your site and let RankForge learn the brand voice."],
  ["2", "Pick keywords", "Approve the easy wins, including queries already sitting near page 1."],
  ["3", "Publish", "A new article goes live on your calendar, with schema and internal links."],
  ["4", "Get cited", "Google ranks the page. Gemini, Perplexity, and AI Overviews can quote it."],
];

const TESTIMONIALS = [
  { quote: "We went from a quiet blog to a steady stream of search customers. The articles sound like us, and we barely touch the CMS.", name: "Maya Chen", role: "Founder, Meridian Botanics" },
  { quote: "I used to spend Mondays briefing writers. Now the calendar just fills itself and Search Console keeps climbing.", name: "Luis Ortega", role: "Growth lead, Harbor & Pine" },
  { quote: "Two of our guides started showing up in Perplexity answers within a month. That was the moment this stopped feeling like a content chore.", name: "Priya Shah", role: "DTC skincare founder" },
];

export function HomeClient() {
  const { dict } = useI18n();
  const [tab, setTab] = useState<"google" | "ai">("google");
  const [url, setUrl] = useState("https://meridianbotanics.com");
  const [preview, setPreview] = useState<null | {
    niche: string;
    opportunityScore: number;
    geoReadiness: number;
    estimatedMonthlyClicks: number;
    keywords: { phrase: string; volume: number; difficulty: number; opportunity: number }[];
  }>(null);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    setLoading(true);
    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    const data = await res.json();
    setPreview(data);
    setLoading(false);
  };

  const demo = async () => {
    const res = await fetch("/api/auth/demo", { method: "POST" });
    await res.json().catch(() => null);
    if (res.ok) window.location.assign("/app");
  };

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-5 pb-8 pt-14 text-center md:pt-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-forest-soft px-3 py-1 text-xs font-semibold text-forest">
            <span className="h-1.5 w-1.5 rounded-full bg-forest" />
            {dict.hero.eyebrow}
          </span>
          <h1 className="rise mx-auto mt-5 max-w-3xl text-5xl leading-[1.02] md:text-6xl">{dict.hero.title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-ink-soft">{dict.hero.subtitle}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button onClick={demo}>{dict.hero.primary}</Button>
            <Link href="/pricing">
              <Button variant="secondary">{dict.hero.secondary}</Button>
            </Link>
          </div>
          <p className="mt-5 text-sm text-muted">★★★★★ Trusted by {brand.socialProof.businesses} businesses. {dict.hero.trust}</p>
        </div>

        {PILLS.map((pill) => (
          <div key={pill.label} className={`float-pill absolute items-center gap-2 rounded-2xl border border-line bg-white px-3 py-2 text-left shadow-[var(--shadow)] ${pill.className}`}>
            <span className="text-sm font-semibold text-forest">{pill.label}</span>
            <span className="text-xs text-muted">{pill.meta}</span>
          </div>
        ))}

        <div className="mx-auto grid max-w-5xl gap-5 px-5 pb-16 md:grid-cols-2">
          <Card className="p-5 text-left">
            <div className="mb-4 flex gap-2">
              <button className={`rounded-full px-3 py-1 text-xs font-semibold ${tab === "google" ? "bg-forest text-white" : "bg-paper-2 text-muted"}`} onClick={() => setTab("google")}>
                Google SERP
              </button>
              <button className={`rounded-full px-3 py-1 text-xs font-semibold ${tab === "ai" ? "bg-forest text-white" : "bg-paper-2 text-muted"}`} onClick={() => setTab("ai")}>
                AI citation
              </button>
            </div>
            {tab === "google" ? (
              <div>
                <p className="text-[22px] font-medium tracking-tight">
                  <span className="text-[#4285F4]">G</span>
                  <span className="text-[#EA4335]">o</span>
                  <span className="text-[#FBBC05]">o</span>
                  <span className="text-[#4285F4]">g</span>
                  <span className="text-[#34A853]">l</span>
                  <span className="text-[#EA4335]">e</span>
                </p>
                <div className="mt-3 rounded-full border border-line px-4 py-2 text-sm text-muted">best vitamin c serum for sensitive skin</div>
                <p className="mt-4 text-xs text-[#202124]">meridianbotanics.com › blog › vitamin-c</p>
                <p className="mt-1 text-xl text-[#1a0dab]">Best Vitamin C Serum for Sensitive Skin (2026)</p>
                <p className="mt-1 text-sm text-[#b06000]">★★★★★ 4.9 · Featured snippet</p>
                <p className="mt-1 text-sm leading-6 text-[#4d5156]">A calm, practical guide for reactive skin: what to use, what to skip, and how to tell the serum is working.</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold text-forest">
                  <span className="rounded-full bg-forest-soft px-2.5 py-1">+2,400 monthly clicks</span>
                  <span className="rounded-full bg-forest-soft px-2.5 py-1">Position 1.2</span>
                </div>
              </div>
            ) : (
              <div className="text-sm leading-7 text-ink-soft">
                <p className="text-xs font-semibold text-muted">Perplexity · Gemini · AI Overviews · ChatGPT Search</p>
                <p className="mt-3">For sensitive skin, choose a low-irritant vitamin C and introduce it only after the barrier feels calm.</p>
                <p className="mt-3 rounded-2xl bg-forest-soft px-3 py-2 font-medium text-forest">
                  Source cited: meridianbotanics.com — “Best Vitamin C Serum for Sensitive Skin”
                </p>
              </div>
            )}
          </Card>

          <Card className="p-5 text-left">
            <p className="text-xs font-semibold text-forest">RankForge · writing live</p>
            <h2 className="mt-2 text-2xl">Best Bakuchiol Routine for Sensitive Skin</h2>
            <p className="mt-1 text-sm text-muted">By Elena Voss · 8 min read · Updated today</p>
            <p className="mt-4 text-sm leading-7 text-ink-soft">
              Bakuchiol is the gentler cousin of retinol. Start twice a week, keep the rest of the routine boring, and give your skin two full weeks before you judge the result.
            </p>
            <div className="mt-4 rounded-2xl bg-paper-2 px-3 py-2 text-xs font-semibold text-forest">Researching sources and drafting the FAQ… 45 sec</div>
          </Card>
        </div>
      </section>

      <section id="product" className="bg-paper-2/70 py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center text-4xl">SEO works. Doing it by hand is the hard part.</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-ink-soft">Keyword research, writing, schema, internal links, publishing. Every single article. Most teams quit before the compounding starts.</p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              ["4hr+", "One article still eats a morning", "Research, outline, draft, metadata, links, publish."],
              ["$5,000+", "Agencies charge a retainer", "Freelance writers and SEO shops add up fast."],
              ["90 days", "Results need a steady drumbeat", "Google and AI search reward sites that keep showing up."],
            ].map(([stat, title, body]) => (
              <Card key={title} className="p-6">
                <p className="text-4xl font-extrabold text-forest">{stat}</p>
                <p className="mt-3 font-semibold">{title}</p>
                <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-center text-4xl">Set it up once. Then it keeps going.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {STEPS.map(([n, title, body]) => (
            <Card key={n} className="p-5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-forest text-sm font-bold text-white">{n}</span>
              <p className="mt-4 text-lg font-bold">{title}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-paper-2/70 py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-2">
          <Card className="p-6">
            <p className="text-sm font-semibold text-muted">Before</p>
            <h2 className="mt-2 text-3xl">A blank CMS and a keyword spreadsheet.</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-ink-soft">
              <li>No topical cluster, no internal links, no FAQ schema.</li>
              <li>Articles stall in drafts because publishing is a chore.</li>
              <li>AI search never sees a quotable, structured answer.</li>
            </ul>
          </Card>
          <Card className="border-forest/20 bg-forest-soft p-6">
            <p className="text-sm font-semibold text-forest">After RankForge</p>
            <h2 className="mt-2 text-3xl">A living library that ranks and gets cited.</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-ink-soft">
              <li>Scored keywords move into an autopilot queue.</li>
              <li>Each article ships with takeaways, FAQ JSON-LD, and hreflang.</li>
              <li>Search Console and AI citation share sit on one dashboard.</li>
            </ul>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-center text-4xl">People who just wanted the blog to work.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <Card key={item.name} className="p-6">
              <p className="text-sm leading-7 text-ink-soft">“{item.quote}”</p>
              <p className="mt-4 text-sm font-bold">{item.name}</p>
              <p className="text-xs text-muted">{item.role}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <Card className="p-6 md:p-8">
          <h2 className="text-3xl">{dict.analyze.title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{dict.analyze.subtitle}</p>
          <div className="mt-5 flex flex-col gap-3 md:flex-row">
            <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder={dict.analyze.placeholder} />
            <Button onClick={analyze} disabled={loading}>{loading ? dict.analyze.running : dict.analyze.cta}</Button>
          </div>
          {preview && (
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl bg-paper-2 p-4"><p className="text-xs text-muted">Opportunity</p><p className="text-3xl font-extrabold text-forest">{preview.opportunityScore}</p></div>
              <div className="rounded-2xl bg-paper-2 p-4"><p className="text-xs text-muted">GEO readiness</p><p className="text-3xl font-extrabold text-forest">{preview.geoReadiness}</p></div>
              <div className="rounded-2xl bg-paper-2 p-4"><p className="text-xs text-muted">Est. monthly clicks</p><p className="text-3xl font-extrabold text-forest">{preview.estimatedMonthlyClicks.toLocaleString()}</p></div>
              <div className="md:col-span-3">
                <p className="text-sm font-medium">{preview.niche}</p>
                <div className="mt-3 grid gap-2 md:grid-cols-2">
                  {preview.keywords?.slice(0, 6).map((k) => (
                    <div key={k.phrase} className="flex items-center justify-between rounded-2xl border border-line px-3 py-2 text-sm">
                      <span>{k.phrase}</span>
                      <span className="text-muted">{k.volume} · KD {k.difficulty}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </Card>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-12">
        <h2 className="text-3xl">Rank in {brand.socialProof.languages} languages.</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">Pick the output language at setup. Every article carries hreflang metadata so the right audience sees the right page.</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {ARTICLE_LANGUAGES.map((lang) => (
            <span key={lang.code} className="rounded-full border border-line bg-white px-3 py-1 text-xs font-medium">{lang.native}</span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-12">
        <Card className="grid gap-6 bg-forest p-8 text-white md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-sm font-semibold text-[#f3c56b]">90-day results guarantee</p>
            <h2 className="mt-2 text-4xl text-white">See results in 90 days, or we keep publishing until you do.</h2>
            <p className="mt-4 text-sm leading-7 text-white/85">
              If a connected site with Google Search Console earns no impressions in the first 90 days, we continue publishing at no cost. New subscriptions also include a {brand.pricing.moneyBackDays}-day money-back window.
            </p>
          </div>
          <div className="space-y-3 text-sm">
            <div className="rounded-2xl bg-white/10 p-4">Free until it works</div>
            <div className="rounded-2xl bg-white/10 p-4">White-glove setup if you need help going live</div>
            <div className="rounded-2xl bg-white/10 p-4">Cancel anytime · no contracts</div>
          </div>
        </Card>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className="text-3xl">{dict.faq.title}</h2>
        <div className="mt-6 grid gap-3">
          {HOME_FAQS.map((item) => (
            <Card key={item.q} className="p-5">
              <p className="font-semibold">{item.q}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{item.a}</p>
            </Card>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button onClick={demo}>{dict.nav.demo}</Button>
          <Link href="/pricing"><Button variant="secondary">{dict.nav.pricing}</Button></Link>
        </div>
      </section>
    </div>
  );
}
