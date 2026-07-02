import { motion } from "framer-motion";
import {
  Bot, Mic2, Workflow, Database, Zap, Users, Building2, Utensils,
  Home, ShoppingCart, HeartPulse, Rocket, Sparkles, Target, Cpu,
  LineChart, Mail, Calendar, FileSearch, Phone, PhoneCall, Brain,
  CircuitBoard, Layers, ShieldCheck, Star, Quote, Plus, Minus, Check, ArrowRight,
} from "lucide-react";
import { useState } from "react";

const fadeIn = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
};

export function SectionTitle({
  kicker, title, subtitle, align = "center",
}: { kicker: string; title: React.ReactNode; subtitle?: string; align?: "center" | "left" }) {
  return (
    <motion.div {...fadeIn} className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-[#48CAE4]">
        <Sparkles className="h-3 w-3" /> {kicker}
      </div>
      <h2 className="mt-4 font-display text-3xl md:text-5xl font-bold leading-tight">{title}</h2>
      {subtitle && <p className="mt-4 text-muted-foreground">{subtitle}</p>}
    </motion.div>
  );
}

/* ---------------- About ---------------- */
export function About() {
  const audiences = [
    { i: Rocket, l: "Startups" }, { i: Cpu, l: "SaaS" }, { i: Users, l: "Agencies" },
    { i: HeartPulse, l: "Healthcare" }, { i: Utensils, l: "Restaurants" },
    { i: Home, l: "Real Estate" }, { i: ShoppingCart, l: "E-commerce" }, { i: Building2, l: "Enterprises" },
  ];
  return (
    <section id="about" className="py-24 relative">
      <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-12 items-center">
        <motion.div {...fadeIn}>
          <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-[#48CAE4]">
            <Brain className="h-3 w-3" /> About
          </div>
          <h2 className="mt-4 font-display text-3xl md:text-5xl font-bold leading-tight">
            An <span className="text-gradient">AI Automation Engineer</span> replacing manual work with intelligent systems.
          </h2>
          <p className="mt-5 text-muted-foreground">
            I&apos;m Mahnoor Imran Khan. I architect AI-powered workflows, voice agents, and end-to-end automation
            infrastructure that behave like a full digital team — capturing leads, qualifying customers, booking
            calls, answering support, and running back-office ops around the clock.
          </p>
          <p className="mt-4 text-muted-foreground">
            My work bridges no-code, code, and modern LLMs — engineered for reliability, ROI, and scale.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["No-Code", "LLM Engineering", "Voice AI", "RAG", "Multi-Agent", "APIs"].map((t) => (
              <span key={t} className="text-xs glass rounded-full px-3 py-1 text-muted-foreground">{t}</span>
            ))}
          </div>
        </motion.div>
        <motion.div {...fadeIn} className="grid grid-cols-2 gap-3">
          {audiences.map((a) => (
            <div key={a.l} className="glass rounded-2xl p-5 hover:bg-white/[0.08] transition group">
              <a.i className="h-6 w-6 text-[#48CAE4] group-hover:scale-110 transition" />
              <div className="mt-3 font-display font-semibold">{a.l}</div>
              <div className="text-xs text-muted-foreground mt-1">Automation ready</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Why ---------------- */
export function Why() {
  const items = [
    { i: Target, t: "ROI-First Systems", d: "Every workflow ties to a measurable metric — leads booked, hours saved, revenue captured." },
    { i: ShieldCheck, t: "Production-Grade", d: "Retries, error handling, human-in-the-loop, and observability built in from day one." },
    { i: Layers, t: "Full-Stack Automation", d: "From triggers to LLMs to CRMs — I own the pipeline end-to-end." },
    { i: Zap, t: "Ship in Days, Not Quarters", d: "Modular builds using n8n, Make, and modern AI APIs deploy fast without brittle glue." },
    { i: CircuitBoard, t: "Multi-Agent Architecture", d: "Specialised AI agents that collaborate, delegate, and escalate cleanly." },
    { i: LineChart, t: "Scales Like Software", d: "Once built, your AI employees don&apos;t sleep, don&apos;t churn, and don&apos;t need onboarding." },
  ];
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle kicker="Why work with me" title={<>Not a freelancer. A <span className="text-gradient">systems architect</span> for AI ops.</>} />
        <div className="mt-12 grid md:grid-cols-3 gap-4">
          {items.map((it, i) => (
            <motion.div key={it.t} {...fadeIn} transition={{ duration: 0.5, delay: i * 0.05 }}
              className="glass-strong rounded-2xl p-6 relative overflow-hidden group">
              <div className="absolute -top-16 -right-16 h-32 w-32 rounded-full bg-[#0077B6]/30 blur-2xl opacity-0 group-hover:opacity-100 transition" />
              <div className="relative">
                <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-[#0077B6] to-[#48CAE4] flex items-center justify-center">
                  <it.i className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-4 font-display font-semibold text-lg">{it.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: it.d }} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Services ---------------- */
export function Services() {
  const services = [
    { i: Bot, t: "AI Agents", d: "Custom GPT-powered agents for sales, support, ops and research — with tools, memory, and guardrails.", tags: ["OpenAI", "Anthropic", "LangGraph"] },
    { i: Mic2, t: "Voice AI Systems", d: "Inbound & outbound voice agents that qualify leads, book calls, and handle support 24/7.", tags: ["Vapi", "Retell", "ElevenLabs"] },
    { i: Workflow, t: "Workflow Automation", d: "n8n / Make pipelines that connect your stack and eliminate repetitive manual work.", tags: ["n8n", "Make", "Zapier"] },
    { i: Database, t: "CRM & Ops Automation", d: "Automated lead capture, enrichment, scoring, sequencing and pipeline hygiene.", tags: ["GoHighLevel", "HubSpot", "Airtable"] },
    { i: FileSearch, t: "RAG & Knowledge Bots", d: "Company-aware chatbots trained on your docs, SOPs, product data and past tickets.", tags: ["Pinecone", "Supabase", "LlamaIndex"] },
    { i: Rocket, t: "AI Product MVPs", d: "End-to-end AI micro-products — from prompt to UI to Stripe — in weeks, not months.", tags: ["Next.js", "Supabase", "Stripe"] },
  ];
  return (
    <section id="services" className="py-24 relative">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle kicker="Services" title={<>A full <span className="text-gradient">AI operating system</span> for your business</>}
          subtitle="Pick one module or ship the whole stack. Every service is designed to plug into your existing tools." />
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s, i) => (
            <motion.div key={s.t} {...fadeIn} transition={{ duration: 0.5, delay: i * 0.05 }}
              className="glass rounded-2xl p-6 hover:-translate-y-1 transition-all hover:shadow-[0_20px_60px_-20px_rgba(72,202,228,0.35)] group">
              <div className="h-11 w-11 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-[#0077B6] group-hover:to-[#48CAE4] transition">
                <s.i className="h-5 w-5 text-[#48CAE4] group-hover:text-white transition" />
              </div>
              <h3 className="mt-4 font-display font-semibold text-lg">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {s.tags.map((t) => (
                  <span key={t} className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground border border-white/10 rounded px-2 py-0.5">{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Projects ---------------- */
type Project = {
  title: string; category: string; problem: string; solution: string;
  stack: string[]; impact: { k: string; v: string }[];
  flow: string[];
};
const projects: Project[] = [
  {
    title: "24/7 AI Receptionist for a Multi-Location Clinic",
    category: "Healthcare · Voice AI",
    problem: "Missed calls during peak hours led to 30% lost bookings and overworked front desk.",
    solution: "Deployed a Vapi voice agent trained on clinic SOPs. It handles intake, insurance qualification, and books appointments directly into the calendar.",
    stack: ["Vapi", "ElevenLabs", "GoHighLevel", "n8n", "Twilio"],
    impact: [{ k: "+62%", v: "bookings captured" }, { k: "24/7", v: "coverage" }, { k: "$7.4k", v: "saved / month" }],
    flow: ["Inbound Call", "Voice Agent", "Qualify", "Book Slot", "SMS Confirm"],
  },
  {
    title: "Outbound Lead Engine for a B2B SaaS",
    category: "SaaS · Growth Automation",
    problem: "SDR team burned hours on manual prospecting with weak personalization.",
    solution: "Built a lead engine: Apollo → enrichment → GPT-4 personalisation → sequenced outreach → CRM logging with reply-based branching.",
    stack: ["Apollo", "n8n", "OpenAI", "HubSpot", "Smartlead"],
    impact: [{ k: "9x", v: "reply rate" }, { k: "1,200", v: "leads / week" }, { k: "-80%", v: "SDR time" }],
    flow: ["Apollo Search", "AI Enrich", "Personalise", "Send", "CRM"],
  },
  {
    title: "AI Ordering Agent for a Restaurant Group",
    category: "Restaurants · Voice AI",
    problem: "Phone orders were error-prone, slow, and blocked staff from serving in-house guests.",
    solution: "Voice AI agent takes phone orders, upsells items, sends to POS, and confirms with the customer — in English or Urdu.",
    stack: ["Retell", "OpenAI", "Toast POS", "n8n"],
    impact: [{ k: "+28%", v: "avg order value" }, { k: "3x", v: "orders/hr" }, { k: "0", v: "missed calls" }],
    flow: ["Call", "Voice Agent", "Menu Match", "POS", "Kitchen"],
  },
  {
    title: "Real Estate AI Deal Machine",
    category: "Real Estate · Multi-Agent",
    problem: "Agents chased cold leads without qualification or nurturing.",
    solution: "Multi-agent system that scrapes listings, qualifies leads via SMS, schedules viewings, and nurtures until close.",
    stack: ["OpenAI", "n8n", "Twilio", "Supabase", "Cal.com"],
    impact: [{ k: "5x", v: "qualified showings" }, { k: "45%", v: "close rate lift" }, { k: "24/7", v: "response" }],
    flow: ["Lead In", "AI Qualify", "Schedule", "Nurture", "Close"],
  },
  {
    title: "Invoice OCR + Finance Agent",
    category: "Enterprise · Back-Office AI",
    problem: "Finance team manually processed 4,000+ invoices/month with 6% error rate.",
    solution: "OCR + LLM extracts line items, matches POs, flags anomalies, syncs to ERP with an approval loop.",
    stack: ["OpenAI Vision", "n8n", "QuickBooks", "Supabase"],
    impact: [{ k: "-92%", v: "processing time" }, { k: "99.6%", v: "accuracy" }, { k: "$18k", v: "monthly savings" }],
    flow: ["Invoice", "OCR", "AI Match", "Approve", "ERP"],
  },
  {
    title: "Recruitment Automation Suite",
    category: "Agencies · Ops Automation",
    problem: "Agency screened 800+ CVs weekly with wildly inconsistent shortlists.",
    solution: "AI screens CVs against role rubric, auto-schedules interviews, drafts feedback, and posts to ATS.",
    stack: ["OpenAI", "n8n", "Airtable", "Cal.com"],
    impact: [{ k: "10x", v: "screen speed" }, { k: "+40%", v: "hire quality" }, { k: "0", v: "manual scheduling" }],
    flow: ["CV", "AI Score", "Shortlist", "Schedule", "ATS"],
  },
];

function FlowStrip({ steps }: { steps: string[] }) {
  return (
    <div className="mt-4 flex items-center gap-1.5 overflow-x-auto">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-1.5 shrink-0">
          <div className="glass rounded-lg px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider">{s}</div>
          {i < steps.length - 1 && <ArrowRight className="h-3 w-3 text-[#48CAE4]" />}
        </div>
      ))}
    </div>
  );
}

export function Projects() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="mx-auto max-w-6xl px-4 relative">
        <SectionTitle kicker="Projects" title={<>Real <span className="text-gradient">AI systems</span> shipped to production</>}
          subtitle="A snapshot of automation systems built for clinics, SaaS, agencies, restaurants, and enterprises." />
        <div className="mt-12 grid md:grid-cols-2 gap-4">
          {projects.map((p, i) => (
            <motion.button key={p.title} {...fadeIn} transition={{ duration: 0.5, delay: i * 0.05 }}
              onClick={() => setOpen(i)}
              className="text-left glass-strong rounded-2xl p-6 hover:-translate-y-1 transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-[#0077B6]/20 blur-3xl group-hover:bg-[#48CAE4]/30 transition" />
              <div className="relative">
                <div className="text-[10px] uppercase tracking-[0.25em] text-[#48CAE4] font-mono">{p.category}</div>
                <h3 className="mt-2 font-display font-semibold text-xl">{p.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground line-clamp-2">{p.solution}</p>
                <FlowStrip steps={p.flow} />
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {p.impact.map((m) => (
                    <div key={m.v} className="rounded-xl border border-white/10 p-3">
                      <div className="text-lg font-display font-bold text-gradient">{m.k}</div>
                      <div className="text-[10px] text-muted-foreground">{m.v}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs text-[#48CAE4]">
                  View case study <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {open !== null && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setOpen(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong rounded-3xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto"
          >
            <div className="text-[10px] uppercase tracking-[0.25em] text-[#48CAE4] font-mono">
              {projects[open].category}
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold">{projects[open].title}</h3>
            <div className="mt-6 space-y-4 text-sm">
              <div>
                <div className="font-display font-semibold text-[#48CAE4]">Problem</div>
                <p className="mt-1 text-muted-foreground">{projects[open].problem}</p>
              </div>
              <div>
                <div className="font-display font-semibold text-[#48CAE4]">Solution</div>
                <p className="mt-1 text-muted-foreground">{projects[open].solution}</p>
              </div>
              <div>
                <div className="font-display font-semibold text-[#48CAE4]">Workflow</div>
                <FlowStrip steps={projects[open].flow} />
              </div>
              <div>
                <div className="font-display font-semibold text-[#48CAE4]">Stack</div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {projects[open].stack.map((t) => (
                    <span key={t} className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground border border-white/10 rounded px-2 py-0.5">{t}</span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2">
                {projects[open].impact.map((m) => (
                  <div key={m.v} className="rounded-xl border border-white/10 p-3">
                    <div className="text-xl font-display font-bold text-gradient">{m.k}</div>
                    <div className="text-[10px] text-muted-foreground">{m.v}</div>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={() => setOpen(null)}
              className="mt-6 w-full rounded-xl bg-gradient-to-r from-[#0077B6] to-[#48CAE4] py-2.5 font-medium text-white"
            >Close</button>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}

/* ---------------- ALPHA Framework ---------------- */
export function Framework() {
  const steps = [
    { l: "A", t: "Audit", d: "Map workflows, identify bottlenecks, and score automation opportunities by ROI." },
    { l: "L", t: "Layer", d: "Design the AI + automation architecture that fits your stack — no rip-and-replace." },
    { l: "P", t: "Prototype", d: "Ship a working system in days. Real data, real tools, real users." },
    { l: "H", t: "Harden", d: "Add retries, guardrails, monitoring, and human-in-the-loop where it matters." },
    { l: "A", t: "Amplify", d: "Iterate, expand, and compound wins across teams and functions." },
  ];
  return (
    <section id="framework" className="py-24 relative">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle kicker="The Method" title={<>The <span className="text-gradient">A.L.P.H.A</span> Framework</>}
          subtitle="A repeatable 5-step system I use to take businesses from manual chaos to autonomous operations." />
        <div className="mt-12 relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#48CAE4]/40 to-transparent" />
          <div className="space-y-6">
            {steps.map((s, i) => (
              <motion.div key={s.t} {...fadeIn} transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`md:grid md:grid-cols-2 md:gap-8 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                <div className="glass-strong rounded-2xl p-6">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#0077B6] to-[#48CAE4] flex items-center justify-center font-display font-bold text-xl">
                      {s.l}
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Step {i + 1}</div>
                      <div className="font-display font-semibold text-lg">{s.t}</div>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{s.d}</p>
                </div>
                <div className="hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Technical Arsenal ---------------- */
export function Arsenal() {
  const groups = [
    { t: "AI / LLM", items: ["OpenAI", "Anthropic Claude", "Google Gemini", "Groq", "Ollama", "LangGraph"] },
    { t: "Voice AI", items: ["Vapi", "Retell", "ElevenLabs", "Deepgram", "Twilio", "Whisper"] },
    { t: "Automation", items: ["n8n", "Make.com", "Zapier", "Pipedream", "Windmill"] },
    { t: "Data / RAG", items: ["Supabase", "Pinecone", "Weaviate", "Postgres", "LlamaIndex"] },
    { t: "CRM / Ops", items: ["GoHighLevel", "HubSpot", "Airtable", "Notion", "Slack"] },
    { t: "Dev", items: ["Next.js", "TypeScript", "TailwindCSS", "Stripe", "Cloudflare"] },
  ];
  return (
    <section className="py-24 relative">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle kicker="Technical Arsenal" title={<>The <span className="text-gradient">tools</span> I ship with</>} />
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {groups.map((g, i) => (
            <motion.div key={g.t} {...fadeIn} transition={{ duration: 0.5, delay: i * 0.05 }}
              className="glass rounded-2xl p-6">
              <div className="font-display font-semibold text-[#48CAE4]">{g.t}</div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {g.items.map((it) => (
                  <span key={it} className="text-xs glass rounded-full px-3 py-1 text-muted-foreground">{it}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Experience ---------------- */
export function Experience() {
  const items = [
    { y: "2025 — Now", t: "AI Automation Engineer · Independent", d: "Designing production AI + automation systems for global startups, agencies, and enterprises." },
    { y: "2024", t: "Founder · Automation Studio", d: "Delivered 20+ end-to-end automation projects across healthcare, SaaS, and real estate." },
    { y: "2023", t: "No-Code & Workflow Consultant", d: "Migrated ops teams to n8n / Make, cutting operational overhead by 60%+ on average." },
    { y: "2022", t: "Software Engineer · SaaS", d: "Built internal tools, integrations, and the foundations of my automation-first approach." },
  ];
  return (
    <section className="py-24 relative">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle kicker="Experience" title={<>A track record of shipping <span className="text-gradient">AI systems</span></>} />
        <div className="mt-12 max-w-3xl mx-auto relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-[#48CAE4]/60 via-[#0077B6]/40 to-transparent" />
          {items.map((it, i) => (
            <motion.div key={it.t} {...fadeIn} transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative pl-12 pb-8">
              <div className="absolute left-2.5 top-2 h-3 w-3 rounded-full bg-[#48CAE4] shadow-[0_0_16px_#48CAE4]" />
              <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground font-mono">{it.y}</div>
              <div className="mt-1 font-display font-semibold">{it.t}</div>
              <p className="mt-1 text-sm text-muted-foreground">{it.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Pricing ---------------- */
export function Pricing() {
  const tiers = [
    { t: "Automation Sprint", p: "$1,500", per: "one-time", d: "Perfect for a single workflow or MVP AI feature.",
      f: ["1 automation or agent", "Up to 2 tool integrations", "2 weeks delivery", "30 days support"], cta: "Start a Sprint" },
    { t: "AI Ops Retainer", p: "$4,500", per: "/ month", featured: true, d: "Continuous automation engineering for growing teams.",
      f: ["Up to 4 systems / month", "Voice AI + Agents included", "Slack collaboration", "SLA + monitoring", "Priority roadmap"], cta: "Book a Discovery Call" },
    { t: "AI Transformation", p: "Custom", per: "engagement", d: "Full-stack AI operating system for enterprises.",
      f: ["Audit + architecture", "Multi-agent systems", "Custom infra & security", "Team enablement", "Ongoing R&D"], cta: "Contact for Scope" },
  ];
  return (
    <section id="pricing" className="py-24 relative">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle kicker="Pricing" title={<>Simple <span className="text-gradient">productised</span> engagements</>}
          subtitle="Fixed-scope options that ship in weeks. All engagements start with a free discovery call." />
        <div className="mt-12 grid md:grid-cols-3 gap-4">
          {tiers.map((t, i) => (
            <motion.div key={t.t} {...fadeIn} transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`rounded-2xl p-8 relative overflow-hidden ${t.featured ? "glass-strong ring-1 ring-[#48CAE4]/40 shadow-[0_0_60px_-10px_rgba(72,202,228,0.4)]" : "glass"}`}>
              {t.featured && (
                <div className="absolute top-4 right-4 text-[10px] font-mono uppercase tracking-widest bg-gradient-to-r from-[#0077B6] to-[#48CAE4] rounded-full px-2 py-0.5">
                  Most Popular
                </div>
              )}
              <div className="font-display font-semibold text-lg">{t.t}</div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl font-display font-bold text-gradient">{t.p}</span>
                <span className="text-xs text-muted-foreground">{t.per}</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{t.d}</p>
              <ul className="mt-5 space-y-2">
                {t.f.map((line) => (
                  <li key={line} className="flex items-start gap-2 text-sm">
                    <Check className="h-4 w-4 text-[#48CAE4] mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{line}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact"
                className={`mt-6 block text-center rounded-xl py-2.5 font-medium transition ${
                  t.featured ? "bg-gradient-to-r from-[#0077B6] to-[#48CAE4] text-white shadow-[0_0_30px_rgba(72,202,228,0.4)]"
                             : "glass hover:bg-white/10"}`}>
                {t.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Testimonials ---------------- */
export function Testimonials() {
  const items = [
    { q: "Mahnoor rebuilt our entire lead engine. We went from chasing prospects to drowning in booked calls.", n: "Sarah L.", r: "COO, SaaS Startup" },
    { q: "Our clinic&apos;s voice AI books more appointments than our human receptionists — and never sleeps.", n: "Dr. Ahsan R.", r: "Owner, Multi-Clinic Group" },
    { q: "She thinks in systems, not tools. That&apos;s what makes her automations actually survive in production.", n: "Marco V.", r: "Founder, Growth Agency" },
    { q: "The invoice AI paid for itself in three weeks. It&apos;s the best hire we&apos;ve ever made — and it&apos;s not a person.", n: "Priya K.", r: "Finance Lead, Enterprise" },
  ];
  return (
    <section className="py-24 relative">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle kicker="Testimonials" title={<>What <span className="text-gradient">operators</span> say</>} />
        <div className="mt-12 grid md:grid-cols-2 gap-4">
          {items.map((it, i) => (
            <motion.div key={it.n} {...fadeIn} transition={{ duration: 0.5, delay: i * 0.05 }}
              className="glass rounded-2xl p-6 relative">
              <Quote className="h-6 w-6 text-[#48CAE4]/60" />
              <p className="mt-3 text-sm md:text-base text-foreground/90" dangerouslySetInnerHTML={{ __html: `"${it.q}"` }} />
              <div className="mt-5 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-[#0077B6] to-[#48CAE4] flex items-center justify-center font-display font-semibold">
                  {it.n[0]}
                </div>
                <div>
                  <div className="text-sm font-display font-semibold">{it.n}</div>
                  <div className="text-xs text-muted-foreground">{it.r}</div>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-[#48CAE4] text-[#48CAE4]" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQs ---------------- */
export function FAQs() {
  const items = [
    { q: "How fast can you ship a working automation?", a: "Most Automation Sprints go live within 10–14 days. Bigger multi-agent systems ship in phases over 4–8 weeks." },
    { q: "Do you work with our existing stack?", a: "Yes. I meet your tools where they are — CRMs, ERPs, calendars, phones — and layer AI + automation on top instead of replacing them." },
    { q: "Do you build in code or no-code?", a: "Both. I use whichever gives the best reliability-to-speed ratio for the job. Often a hybrid of n8n + custom code + LLM APIs." },
    { q: "Can you host and maintain the systems?", a: "Yes. Under the retainer, I own hosting, monitoring, error handling, and iteration so your team doesn&apos;t have to." },
    { q: "How do you charge?", a: "Fixed-price sprints for scoped work, monthly retainers for continuous engineering, and custom pricing for enterprise transformations." },
    { q: "Do you sign NDAs and handle sensitive data?", a: "Absolutely. NDAs, secure secrets management, and compliance-aware architectures are standard." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-24 relative">
      <div className="mx-auto max-w-3xl px-4">
        <SectionTitle kicker="FAQs" title={<>Answers before you <span className="text-gradient">ask</span></>} />
        <div className="mt-10 space-y-3">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <motion.div key={it.q} {...fadeIn} transition={{ duration: 0.4, delay: i * 0.04 }}
                className="glass rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-display font-medium">{it.q}</span>
                  {isOpen ? <Minus className="h-4 w-4 text-[#48CAE4]" /> : <Plus className="h-4 w-4 text-[#48CAE4]" />}
                </button>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                    className="px-5 pb-5 text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: it.a }} />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Case Studies (mini strip) ---------------- */
export function CaseStudies() {
  const cases = [
    { i: PhoneCall, m: "62%", d: "more bookings for a healthcare group with a 24/7 voice AI receptionist." },
    { i: Mail, m: "9x", d: "reply rates for a SaaS via AI-personalised outbound sequences." },
    { i: Calendar, m: "3x", d: "throughput of a restaurant chain with AI phone ordering." },
    { i: Phone, m: "45%", d: "close rate lift for a real estate team via multi-agent nurturing." },
  ];
  return (
    <section className="py-20 relative">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle kicker="Case Studies" title={<>Numbers that <span className="text-gradient">move revenue</span></>} />
        <div className="mt-10 grid md:grid-cols-4 gap-3">
          {cases.map((c, i) => (
            <motion.div key={i} {...fadeIn} transition={{ duration: 0.5, delay: i * 0.05 }}
              className="glass-strong rounded-2xl p-6">
              <c.i className="h-5 w-5 text-[#48CAE4]" />
              <div className="mt-3 text-3xl font-display font-bold text-gradient">{c.m}</div>
              <p className="mt-1 text-xs text-muted-foreground">{c.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
