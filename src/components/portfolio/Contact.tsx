import { motion } from "framer-motion";
import { Mail, MessageSquare, Send, Calendar, Github, Linkedin, Twitter } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="mx-auto max-w-5xl px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="glass-strong rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#0077B6]/40 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#48CAE4]/25 blur-3xl" />
          <div className="relative grid md:grid-cols-2 gap-10">
            <div>
              <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-[#48CAE4]">
                <MessageSquare className="h-3 w-3" /> Let&apos;s Build
              </div>
              <h2 className="mt-4 font-display text-3xl md:text-5xl font-bold leading-tight">
                Ready for an <span className="text-gradient">AI workforce</span>?
              </h2>
              <p className="mt-4 text-muted-foreground">
                Tell me about your workflow bottlenecks. I&apos;ll reply within 24 hours with a
                first-pass architecture and where AI can pay for itself fastest.
              </p>
              <div className="mt-6 space-y-3 text-sm">
                <a href="mailto:hello@mahnoor.ai" className="flex items-center gap-3 text-muted-foreground hover:text-foreground">
                  <Mail className="h-4 w-4 text-[#48CAE4]" /> hello@mahnoor.ai
                </a>
                <a href="#" className="flex items-center gap-3 text-muted-foreground hover:text-foreground">
                  <Calendar className="h-4 w-4 text-[#48CAE4]" /> Book a 30-min discovery call
                </a>
              </div>
              <div className="mt-6 flex gap-2">
                {[Linkedin, Twitter, Github].map((I, i) => (
                  <a key={i} href="#" className="glass rounded-xl p-2.5 hover:bg-white/10 transition">
                    <I className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="space-y-3"
            >
              <input required placeholder="Your name"
                className="w-full glass rounded-xl px-4 py-3 text-sm bg-transparent focus:outline-none focus:ring-2 focus:ring-[#48CAE4]/40" />
              <input required type="email" placeholder="Work email"
                className="w-full glass rounded-xl px-4 py-3 text-sm bg-transparent focus:outline-none focus:ring-2 focus:ring-[#48CAE4]/40" />
              <input placeholder="Company / website"
                className="w-full glass rounded-xl px-4 py-3 text-sm bg-transparent focus:outline-none focus:ring-2 focus:ring-[#48CAE4]/40" />
              <textarea required rows={4} placeholder="What are you trying to automate?"
                className="w-full glass rounded-xl px-4 py-3 text-sm bg-transparent focus:outline-none focus:ring-2 focus:ring-[#48CAE4]/40 resize-none" />
              <button type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0077B6] to-[#48CAE4] px-6 py-3 font-medium text-white shadow-[0_0_30px_rgba(72,202,228,0.4)] hover:shadow-[0_0_50px_rgba(72,202,228,0.7)] transition">
                {sent ? "Sent — talk soon" : (<>Send message <Send className="h-4 w-4" /></>)}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="h-6 w-6 rounded-md bg-gradient-to-br from-[#0077B6] to-[#48CAE4] font-display font-bold text-[10px] flex items-center justify-center">M</span>
          <span>© {new Date().getFullYear()} Mahnoor Imran Khan — AI Automation Engineer</span>
        </div>
        <div className="flex gap-5 text-xs">
          <a href="#services" className="hover:text-foreground">Services</a>
          <a href="#projects" className="hover:text-foreground">Projects</a>
          <a href="#pricing" className="hover:text-foreground">Pricing</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
        </div>
      </div>
    </footer>
  );
}
