import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, PlayCircle } from "lucide-react";
import WorkflowCanvas from "./WorkflowCanvas";

const words = [
  "AI Agents",
  "Voice Automation",
  "Workflow Automation",
  "Business Automation",
  "Lead Generation",
];

function useTyping() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    const speed = del ? 40 : 80;
    const t = setTimeout(() => {
      if (!del && text === word) {
        setTimeout(() => setDel(true), 1400);
        return;
      }
      if (del && text === "") {
        setDel(false);
        setI((v) => v + 1);
        return;
      }
      setText(del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, speed);
    return () => clearTimeout(t);
  }, [text, del, i]);

  return text;
}

const stats = [
  { v: "40+", l: "AI Systems Shipped" },
  { v: "24/7", l: "Digital Workforce" },
  { v: "10x", l: "Ops Efficiency" },
  { v: "95%", l: "Task Automation" },
];

export default function Hero() {
  const typed = useTyping();

  return (
    <section id="top" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[900px] rounded-full bg-[#0077B6]/25 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#48CAE4] opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#48CAE4]" />
            </span>
            Available for select AI automation projects — Q3
          </div>

          <h1 className="mt-6 font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
            I Build{" "}
            <span className="text-gradient">AI Employees</span>{" "}
            <br className="hidden md:block" />
            That Work 24/7 So Businesses{" "}
            <span className="text-gradient">Scale Without Hiring.</span>
          </h1>

          <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            I design AI Agents, Voice AI systems, Workflow Automations, and No-Code solutions
            using modern automation platforms.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 font-mono text-sm md:text-base glass rounded-xl px-4 py-2">
            <Sparkles className="h-4 w-4 text-[#48CAE4]" />
            <span className="text-muted-foreground">I automate</span>
            <span className="text-gradient font-semibold min-w-[160px] text-left">
              {typed}
              <span className="animate-blink text-[#48CAE4]">|</span>
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0077B6] to-[#48CAE4] px-6 py-3 font-medium text-white shadow-[0_0_30px_rgba(72,202,228,0.35)] hover:shadow-[0_0_50px_rgba(72,202,228,0.6)] transition-all hover:scale-[1.03]"
            >
              Book a Discovery Call
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3 font-medium hover:bg-white/10 transition"
            >
              <PlayCircle className="h-4 w-4" />
              View Projects
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 glass-strong rounded-3xl p-6 md:p-10 relative overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#0077B6]/40 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#48CAE4]/20 blur-3xl" />
          <div className="relative flex items-center justify-between text-xs text-muted-foreground mb-6">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
              <span className="ml-3 font-mono">automation.pipeline / running</span>
            </div>
            <div className="hidden md:flex items-center gap-1 font-mono">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
              LIVE
            </div>
          </div>
          <WorkflowCanvas />
        </motion.div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3">
          {stats.map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-5 text-center hover:bg-white/[0.08] transition"
            >
              <div className="text-2xl md:text-3xl font-display font-bold text-gradient">
                {s.v}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
