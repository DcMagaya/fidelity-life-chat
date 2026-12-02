import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { Paperclip, Send, ShieldCheck, Check, CheckCheck, Menu, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Live Chat | Fidelity Life Assurance Zimbabwe" },
      { name: "description", content: "Chat with Fidelity Life Assurance Zimbabwe for quotes, claims, policy queries and agent support." },
      { property: "og:title", content: "Live Chat | Fidelity Life Assurance Zimbabwe" },
      { property: "og:description", content: "Calm, caring support from Fidelity Life Assurance Zimbabwe for family support, quotes and policy queries." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Msg = { id: number; from: "agent" | "user"; text: string; time: string; plans?: boolean; assistance?: boolean };

const initial: Msg[] = [
  { id: 1, from: "agent", text: "Hello, welcome to Fidelity Life Assurance Zimbabwe. How can we help you today?", time: "09:00" },
  { id: 2, from: "user", text: "Hi, I'd like funeral cover for my family. We are 5 — me, my wife and 3 children. What options do you have?", time: "09:02" },
  { id: 3, from: "agent", text: "Thank you for reaching out. We have three family funeral plans covering you, your spouse and up to 4 children:", time: "09:03", plans: true },
  { id: 4, from: "agent", text: "All plans include a 3-month waiting period for natural causes and immediate cover for accidental death. Would you like me to prepare a quote?", time: "09:03" },
  { id: 5, from: "user", text: "Hi, I need help with family support please", time: "09:04" },
];

const supportReply: Msg = {
  id: 6,
  from: "agent",
  text: "We are here for you and ready to help. We can assist with arrangements, support services and guidance. Would you like to Request Assistance now?",
  time: "09:05",
  assistance: true,
};

const plans = [
  { name: "Bronze Family Plan", cover: "$1,000 cover", price: "$5", note: "Basic casket, hearse & grocery benefit" },
  { name: "Silver Family Plan", cover: "$2,500 cover", price: "$12", note: "Mid-range casket, tent, chairs & bus", popular: true },
  { name: "Gold Family Plan", cover: "$5,000 cover", price: "$25", note: "Premium casket, repatriation & cash benefit" },
];

const quick = ["Get a Quote", "File a Claim", "Someone Has Passed Away", "Talk to an Agent"];

const now = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });

function Index() {
  const [msgs, setMsgs] = useState<Msg[]>(initial);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(true);
  const [assistanceSelected, setAssistanceSelected] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setMsgs((messages) => [...messages, supportReply]);
      setTyping(false);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    end.current?.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" });
  }, [msgs, typing]);

  const send = (t: string) => {
    if (!t.trim()) return;
    setMsgs((m) => [...m, { id: Date.now(), from: "user", text: t.trim(), time: now() }]);
    setText("");
  };

  return (
    <div className="flex min-h-screen justify-center bg-charcoal font-sans">
      <div className="flex h-dvh w-full max-w-md flex-col bg-background shadow-xl">
        <header className="border-b-2 border-gold bg-charcoal px-4 py-3 text-charcoal-foreground">
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
            <div className="relative grid size-11 place-items-center rounded-full border border-gold/60">
              <Scale className="size-5" />
              <span className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-charcoal bg-online" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate font-serif text-lg tracking-[0.15em]">FIDELITY LIFE</h1>
              <p className="flex items-center gap-1.5 text-xs opacity-80">
                <span className="size-2 rounded-full bg-online" /> Online - Replies in minutes
              </p>
            </div>
            <button aria-label="Menu" className="flex items-center gap-1.5 rounded-full border border-charcoal-foreground/30 px-3 py-1.5 text-sm hover:bg-charcoal-foreground/10"><Menu className="size-4" /> Menu</button>
          </div>
        </header>
        <div className="flex items-center justify-center gap-1.5 border-b border-gold/40 bg-background px-4 py-1.5 text-[11px] text-muted-foreground">
          <ShieldCheck className="size-3.5 text-primary" /> Secure, encrypted conversation
        </div>
        <main className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
          <div className="py-3 text-center">
            <h2 className="font-serif text-2xl text-heading">Start wherever you are.</h2>
            <div className="mx-auto mt-3 h-px w-16 bg-gold" />
          </div>
          <div className="text-center"><span className="rounded-full bg-secondary px-3 py-1 text-[11px] font-medium text-muted-foreground">Today</span></div>
          {msgs.map((m, i) => (
            <div key={m.id}>
              <Bubble m={m} assistanceSelected={assistanceSelected} onAssistance={() => {
                setAssistanceSelected(true);
                send("Request Assistance");
              }} />
              {i === 0 && (
                <div className="mt-3 grid grid-cols-2 gap-2 pl-1">
                  {quick.map((q) => (
                    <button key={q} onClick={() => send(q)} className="rounded-full border border-primary bg-background px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          {typing && (
            <div role="status" className="flex items-center gap-2 py-2 text-xs text-muted-foreground">
              <span aria-hidden="true" className="flex h-5 items-center gap-1 rounded-full bg-primary px-2.5">
                <span className="typing-dot size-1 rounded-full bg-primary-foreground" />
                <span className="typing-dot size-1 rounded-full bg-primary-foreground" />
                <span className="typing-dot size-1 rounded-full bg-primary-foreground" />
              </span>
              Fidelity Life is typing...
            </div>
          )}
          <div ref={end} />
        </main>

        <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="flex items-center gap-2 border-t border-gold/40 bg-card px-3 py-3">
          <button type="button" aria-label="Attach document" className="rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-primary"><Paperclip className="size-5" /></button>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your message..." className="min-w-0 flex-1 rounded-full border border-input bg-card px-4 py-2.5 text-sm outline-hidden focus:border-primary" />
          <button type="submit" aria-label="Send" className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90"><Send className="size-4" /></button>
        </form>
      </div>
    </div>
  );
}

function Bubble({ m, onAssistance, assistanceSelected }: { m: Msg; onAssistance: () => void; assistanceSelected: boolean }) {
  const agent = m.from === "agent";
  return (
    <div className={`flex ${agent ? "justify-start" : "justify-end"}`}>
      <div className="max-w-[85%]">
      <div className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${agent ? "rounded-bl-sm bg-primary text-primary-foreground" : "rounded-br-sm border border-border bg-bubble text-foreground"}`}>
        <p>{m.text}</p>
        {m.plans && (
          <div className="mt-2 space-y-2">
            {plans.map((p) => (
              <div key={p.name} className="rounded-lg bg-primary-foreground p-2.5 text-foreground">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif font-semibold text-primary">{p.name}</span>
                  {p.popular && <span className="rounded-full bg-gold px-2 py-0.5 text-[10px] font-semibold text-heading">Popular</span>}
                </div>
                <div className="mt-0.5 flex items-baseline justify-between">
                  <span className="text-xs text-muted-foreground">{p.cover}</span>
                  <span className="font-bold">{p.price} <span className="text-xs font-normal text-muted-foreground">USD/month</span></span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{p.note}</p>
              </div>
            ))}
          </div>
        )}
        {m.assistance && (
          <div className="mt-3 rounded-md bg-card p-1">
            <Button type="button" onClick={onAssistance} disabled={assistanceSelected} className="w-full whitespace-normal">
              {assistanceSelected ? "Assistance selected" : "Request Assistance"}
            </Button>
            {assistanceSelected && <p role="status" className="px-2 py-1 text-xs text-muted-foreground">Demo selection only — no request has been sent.</p>}
          </div>
        )}
      </div>
        <div className={`mt-1 flex items-center gap-1 text-[10px] text-muted-foreground ${agent ? "justify-start" : "justify-end"}`}>
          <time>{m.time}</time>
          {!agent && (m.id > 100 ? <Check aria-label="Sent" className="size-3" /> : <CheckCheck aria-label="Read" className="size-3" />)}
        </div>
      </div>
    </div>
  );
}
