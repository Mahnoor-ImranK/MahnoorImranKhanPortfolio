import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Send, X, Smile, Mic, Check, CheckCheck } from "lucide-react";

type Msg = { from: "bot" | "me"; text: string; t: string; voice?: boolean };

const SUGGESTIONS = [
  "Book a discovery call",
  "How much does it cost?",
  "Can you build a voice AI?",
  "See a demo",
];

const REPLIES: Record<string, string> = {
  "book a discovery call":
    "Amazing — I can put you on Mahnoor's calendar. What timezone are you in?",
  "how much does it cost?":
    "Sprints start at $1,500. Retainers from $4,500/mo. Want a scoped quote?",
  "can you build a voice ai?":
    "Yes 🎙 — Vapi/Retell + ElevenLabs. What's the use case: inbound support, outbound sales, or ordering?",
  "see a demo":
    "Sure — I'll DM you a live workflow demo and a voice AI sample. What's your email?",
};

function now() {
  const d = new Date();
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Hey 👋 I'm Mahnoor's AI assistant. Ask me anything about AI automation.", t: now() },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 99999, behavior: "smooth" });
  }, [msgs, typing]);

  const send = (raw?: string) => {
    const text = (raw ?? input).trim();
    if (!text) return;
    setMsgs((m) => [...m, { from: "me", text, t: now() }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const key = text.toLowerCase();
      const reply =
        REPLIES[key] ??
        "Got it — Mahnoor will jump in shortly. In the meantime, tell me what you're trying to automate.";
      setMsgs((m) => [...m, { from: "bot", text: reply, t: now() }]);
      setTyping(false);
    }, 1200);
  };

  return (
    <>
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.4, type: "spring" }}
        whileHover={{ scale: 1.06 }}
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-[60] h-14 w-14 rounded-full bg-[#25D366] shadow-[0_0_30px_rgba(37,211,102,0.5)] flex items-center justify-center text-white"
        aria-label="Chat with AI"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        {!open && (
          <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-[10px] flex items-center justify-center">1</span>
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-5 z-[60] w-[92vw] max-w-sm h-[70vh] max-h-[560px] rounded-3xl overflow-hidden shadow-2xl flex flex-col"
            style={{ background: "#0b141a" }}
          >
            {/* Header */}
            <div className="bg-[#075E54] text-white p-3 flex items-center gap-3">
              <div className="relative h-10 w-10 rounded-full bg-gradient-to-br from-[#0077B6] to-[#48CAE4] flex items-center justify-center font-display font-bold">
                M
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-400 ring-2 ring-[#075E54]" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-sm">Mahnoor AI</div>
                <div className="text-[11px] text-white/70">online · typically replies instantly</div>
              </div>
              <button onClick={() => setOpen(false)} className="p-1 hover:bg-white/10 rounded">
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Chat area */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-2"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 10% 10%, rgba(255,255,255,0.03) 0, transparent 40%), radial-gradient(circle at 90% 30%, rgba(255,255,255,0.03) 0, transparent 40%)",
              }}
            >
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${
                      m.from === "me"
                        ? "bg-[#005C4B] text-white rounded-br-sm"
                        : "bg-[#202C33] text-white/95 rounded-bl-sm"
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{m.text}</div>
                    <div className="mt-0.5 flex items-center gap-1 justify-end text-[10px] text-white/50">
                      {m.t}
                      {m.from === "me" && <CheckCheck className="h-3 w-3 text-[#53BDEB]" />}
                    </div>
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="bg-[#202C33] rounded-2xl rounded-bl-sm px-3 py-2.5 text-white flex gap-1">
                    <span className="h-2 w-2 rounded-full bg-white/50 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="h-2 w-2 rounded-full bg-white/50 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="h-2 w-2 rounded-full bg-white/50 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
            </div>

            {/* Suggestions */}
            {msgs.length <= 1 && (
              <div className="px-3 pb-2 flex flex-wrap gap-1.5">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="text-[11px] rounded-full border border-white/10 bg-white/5 text-white/80 px-2.5 py-1 hover:bg-white/10"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Composer */}
            <div className="p-2 bg-[#111b21] flex items-center gap-2">
              <button className="p-2 text-white/60 hover:text-white"><Smile className="h-5 w-5" /></button>
              <div className="flex-1 bg-[#2A3942] rounded-full px-4 py-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="Message"
                  className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
                />
              </div>
              {input.trim() ? (
                <button onClick={() => send()} className="h-10 w-10 rounded-full bg-[#00A884] flex items-center justify-center text-white">
                  <Send className="h-4 w-4" />
                </button>
              ) : (
                <button className="h-10 w-10 rounded-full bg-[#00A884] flex items-center justify-center text-white">
                  <Mic className="h-4 w-4" />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// silence unused import warning
const _ = Check;
