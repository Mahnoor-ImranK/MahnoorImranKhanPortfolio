import { motion } from "framer-motion";

const logos = [
  "n8n", "Make.com", "Zapier", "OpenAI", "Anthropic", "Vapi",
  "ElevenLabs", "Retell", "Supabase", "Airtable", "Twilio", "Notion",
  "GoHighLevel", "HubSpot", "Apollo", "Google Sheets", "Slack", "Stripe",
];

export default function TechMarquee() {
  const items = [...logos, ...logos];
  return (
    <section className="py-16 border-y border-white/5 bg-black/20">
      <div className="mx-auto max-w-6xl px-4">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs uppercase tracking-[0.3em] text-muted-foreground mb-8"
        >
          Powered by the modern AI & automation stack
        </motion.p>
      </div>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="flex gap-4 animate-marquee w-max">
          {items.map((l, i) => (
            <div
              key={i}
              className="glass rounded-xl px-6 py-3 font-display font-medium text-sm text-muted-foreground whitespace-nowrap hover:text-foreground transition"
            >
              {l}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
