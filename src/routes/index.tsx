import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { Paperclip, Send, Check, CheckCheck, MessageCircle, X, Scale, HeartHandshake, Shield, FileCheck, Globe, Lock, Phone, Smile, Mic } from "lucide-react";
import tawandaPhoto from "@/assets/tawanda.jpg";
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
  { id: 1, from: "agent", text: "Hi, I'm Tawanda. I can help with quotes, policies and family support. What do you need help with today?", time: "09:00" },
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

const quick = ["Funeral Cover", "My Policy", "Speak to Agent"];

const languages = [
  { code: "en", label: "English" },
  { code: "sn", label: "Shona" },
  { code: "nr", label: "Ndebele" },
] as const;

type Lang = (typeof languages)[number]["code"];

type UiStrings = { placeholder: string; typing: string; secure: string };

const ui: Record<Lang, UiStrings> = {
  en: { placeholder: "Type your message...", typing: "Fidelity Life is typing...", secure: "Chat is secure and private" },
  sn: { placeholder: "Nyora mashoko ako...", typing: "Fidelity Life iri kunyora...", secure: "Kutaurirana kwakachengeteka uye kwakavanzika" },
  nr: { placeholder: "Bhala umlayezo wakho...", typing: "I-Fidelity Life iyabala...", secure: "Ukukhuluma kuphephile futhi kuyimfihlo" },
};

const trust = ["Licensed by IPEC", "Serving Zimbabwe Since 1936", "24/7 Support"];

const startOptions = [
  {
    label: "Family Support",
    icon: HeartHandshake,
    reply: "We are here for you and your family. Please tell us what support you need and your town or city. We can guide you through arrangements and support services. Please avoid sharing sensitive personal details here. Would you like to Request Assistance now?",
    assistance: true,
  },
  {
    label: "Get Funeral Cover",
    icon: Shield,
    reply: "We can help you explore funeral cover for your family. How many adults and children would you like to cover, and what monthly budget do you have in mind? An adviser can then confirm available plans, current premiums, benefits and waiting periods before you choose.",
    assistance: false,
  },
  {
    label: "Check My Policy",
    icon: FileCheck,
    reply: "We can guide you with your policy query. Would you like help with your benefits, payments or cover status? Keep your policy number ready for a verified Fidelity adviser, but do not share your ID, banking details or passwords here. This demo cannot access or verify policy records.",
    assistance: false,
  },
];

const now = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });

function Index() {
  const [isOpen, setIsOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>(initial);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(true);
  const [lang, setLang] = useState<Lang>("en");
  const t = ui[lang];
  const [assistanceSelected, setAssistanceSelected] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const hasInteracted = useRef(false);
  const messageId = useRef(100);
  const demoReplied = useRef(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!isOpen || demoReplied.current) return;
    const timer = window.setTimeout(() => {
      if (!hasInteracted.current) setMsgs((messages) => [...messages, supportReply]);
      demoReplied.current = true;
      setTyping(false);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [isOpen]);
  useEffect(() => {
    if (isOpen) closeButton.current?.focus({ preventScroll: true });
  }, [isOpen]);
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [isOpen]);
  useEffect(() => {
    if (!hasInteracted.current) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    end.current?.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" });
  }, [msgs, typing]);

  const send = (t: string) => {
    if (!t.trim()) return;
    hasInteracted.current = true;
    const id = ++messageId.current;
    setMsgs((m) => [...m, { id, from: "user", text: t.trim(), time: now() }]);
    setText("");
  };

  const chooseStart = (option: typeof startOptions[number]) => {
    hasInteracted.current = true;
    const userId = ++messageId.current;
    const agentId = ++messageId.current;
    const time = now();
    setTyping(false);
    setMsgs((messages) => [
      ...messages,
      { id: userId, from: "user", text: option.label, time },
      { id: agentId, from: "agent", text: option.reply, time, assistance: option.assistance },
    ]);
  };

  const closeChat = () => {
    setIsOpen(false);
    launcher.current?.focus({ preventScroll: true });
  };

  return (
    <div className="min-h-svh bg-background font-sans">
      <header className="border-b border-gold bg-charcoal px-6 py-6 text-charcoal-foreground sm:px-10">
        <div className="mx-auto flex max-w-6xl items-center gap-3">
          <Scale aria-hidden="true" className="size-8 shrink-0" />
          <div>
            <p className="font-serif text-xl">FIDELITY LIFE</p>
            <p className="text-xs text-charcoal-foreground/80">Life Assurance Zimbabwe</p>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-24">
        <div className="mb-6 h-px w-16 bg-gold" />
        <h1 className="max-w-xl font-serif text-4xl leading-tight text-heading sm:text-5xl">Start wherever you are.</h1>
        <p className="mt-5 max-w-sm text-base leading-relaxed text-foreground">Family support. Funeral cover. Guidance for you and the people you love.</p>
      </div>
      <div id="fidelity-chat" role="dialog" aria-label="Fidelity Life chat" aria-modal="false" onKeyDown={(event) => {
        if (event.key === "Escape") closeChat();
      }} className={`chat-widget-panel ${isOpen ? "flex" : "hidden"} flex-col overflow-hidden bg-background`}>
        <header className="chat-header shrink-0 border-b-2 border-gold bg-charcoal px-4 py-3 text-charcoal-foreground">
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
            <div className="chat-avatar relative size-11 shrink-0">
              <img src={tawandaPhoto} alt="Tawanda, Fidelity Support" width={44} height={44} className="size-full rounded-full border-2 border-gold object-cover" />
              <span className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-charcoal bg-online" />
            </div>
            <div className="min-w-0">
              <h2 className="chat-brand-name font-serif text-[15px] leading-tight sm:text-lg">Tawanda - Fidelity Support</h2>
              <p className="flex items-center gap-1.5 text-xs opacity-80">
                <span className="size-2 rounded-full bg-online" /> Online
              </p>
            </div>
            <div className="flex items-center gap-1">
            <a href="tel:+263242700000" aria-label="Call Us: +263 242 700 000" className="inline-flex h-9 items-center gap-1.5 rounded-full border border-gold px-3 text-xs font-medium whitespace-nowrap transition-colors hover:bg-gold hover:text-heading">
              <Phone aria-hidden="true" className="size-3.5" /> Call Us
            </a>
            <Button ref={closeButton} type="button" variant="ghost" size="icon" aria-label="Close chat" title="Close chat" onClick={closeChat} className="size-9 rounded-full text-charcoal-foreground hover:bg-charcoal-foreground/10 hover:text-charcoal-foreground"><X /></Button>
            </div>
          </div>
        </header>
        <div className="chat-lang flex shrink-0 items-center justify-center gap-2 border-b border-gold/40 bg-charcoal px-3 py-2">
          <Globe aria-hidden="true" className="size-3.5 shrink-0 text-gold" />
          <div role="group" aria-label="Chat language" className="flex items-center gap-0.5 rounded-full border border-gold/50 p-0.5">
            {languages.map((l) => (
              <button
                key={l.code}
                type="button"
                lang={l.code}
                onClick={() => setLang(l.code)}
                aria-pressed={lang === l.code}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors ${lang === l.code ? "bg-primary text-primary-foreground" : "text-charcoal-foreground/70 hover:text-charcoal-foreground"}`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
        <div className="chat-trust flex shrink-0 flex-wrap items-center justify-center gap-x-3 gap-y-1 border-b border-gold/40 bg-background px-3 py-1.5 text-[10px] font-medium text-muted-foreground">
          {trust.map((item) => (
            <span key={item} className="flex items-center gap-1 whitespace-nowrap">
              <Check aria-hidden="true" className="size-3 shrink-0 text-primary" />
              {item}
            </span>
          ))}
        </div>
        <div role="log" aria-label="Chat conversation" aria-live="polite" aria-relevant="additions" className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4">
          <section aria-labelledby="start-heading" className="pb-2">
            <div className="mb-3 flex items-center gap-2">
              <span aria-hidden="true" className="h-px min-w-3 flex-1 bg-gold" />
              <h2 id="start-heading" className="text-center text-[11px] font-semibold text-heading">WHERE WOULD YOU LIKE TO START?</h2>
              <span aria-hidden="true" className="h-px min-w-3 flex-1 bg-gold" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {startOptions.map((option) => (
                <Button key={option.label} type="button" variant="outline" onClick={() => chooseStart(option)} className="h-24 min-w-0 flex-col gap-2 whitespace-normal rounded-lg border-gold bg-card px-2 py-3 text-center text-xs text-primary shadow-none hover:border-primary hover:bg-primary hover:text-primary-foreground [&_svg]:size-6">
                  <option.icon aria-hidden="true" />
                  <span className="leading-snug">{option.label}</span>
                </Button>
              ))}
            </div>
          </section>
          <div className="py-3 text-center">
            <h2 className="font-serif text-2xl text-heading">Start wherever you are.</h2>
            <div className="mx-auto mt-3 h-px w-16 bg-gold" />
          </div>
          <div className="text-center"><span className="rounded-full bg-secondary px-3 py-1 text-[11px] font-medium text-muted-foreground">Today</span></div>
          {msgs.map((m, i) => (
            <div key={m.id} className="msg-in">
              <Bubble m={m} assistanceSelected={assistanceSelected} onAssistance={() => {
                setAssistanceSelected(true);
                send("Request Assistance");
              }} />
              {i === 0 && (
                <div className="mt-3 flex flex-wrap gap-2 pl-1">
                  {quick.map((q) => (
                    <button key={q} onClick={() => send(q)} className="rounded-full border border-primary bg-card px-4 py-2 shadow-bubble text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          {typing && (
            <div role="status" className="msg-in flex items-center gap-2 py-2 text-xs text-muted-foreground">
              <span aria-hidden="true" className="flex h-5 items-center gap-1 rounded-full bg-primary px-2.5">
                <span className="typing-dot size-1 rounded-full bg-primary-foreground" />
                <span className="typing-dot size-1 rounded-full bg-primary-foreground" />
                <span className="typing-dot size-1 rounded-full bg-primary-foreground" />
              </span>
              <span lang={lang}>{t.typing}</span>
            </div>
          )}
          <div ref={end} />
        </div>

        <p lang={lang} className="chat-secure flex shrink-0 items-center justify-center gap-1.5 border-t border-gold/40 bg-background px-3 py-1.5 text-[10px] text-muted-foreground">
          <Lock aria-hidden="true" className="size-3 shrink-0 text-primary" /> {t.secure}
        </p>
        <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="chat-composer flex shrink-0 items-center gap-0.5 bg-card px-2 py-3 sm:gap-2 sm:px-3">
          <button type="button" aria-label="Attach document" className="rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-primary"><Paperclip className="size-5" /></button>
          <button type="button" aria-label="Add emoji" className="rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-primary"><Smile className="size-5" /></button>
          <input aria-label="Your message" lang={lang} value={text} onChange={(e) => setText(e.target.value)} placeholder={t.placeholder} className="chat-input min-w-0 flex-1 rounded-full border border-input bg-card px-4 py-2.5 text-base outline-hidden focus:border-primary sm:text-sm" />
          <button type="button" aria-label="Record voice note" className="rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-primary"><Mic className="size-5" /></button>
          <button type="submit" aria-label="Send" className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90"><Send className="size-4" /></button>
        </form>
      </div>
      <div className={`chat-widget-launcher flex items-end gap-3 ${isOpen ? "hidden" : "flex"}`}>
        {!isOpen && (
          <Button type="button" variant="outline" onClick={() => setIsOpen(true)} className="h-auto min-h-14 max-w-60 whitespace-normal rounded-lg border-gold bg-card px-4 py-3 text-left text-sm leading-relaxed text-foreground shadow-widget hover:bg-background hover:text-primary">
            Need immediate assistance? Chat with us
          </Button>
        )}
        <Button ref={launcher} type="button" aria-label={isOpen ? "Close chat" : "Open chat"} aria-expanded={isOpen} aria-controls="fidelity-chat" onClick={() => isOpen ? closeChat() : setIsOpen(true)} className="size-14 shrink-0 rounded-full shadow-widget [&_svg]:size-6" title={isOpen ? "Close chat" : "Chat with Fidelity Life"}>
          {isOpen ? <X /> : <MessageCircle />}
        </Button>
      </div>
    </div>
  );
}

function Bubble({ m, onAssistance, assistanceSelected }: { m: Msg; onAssistance: () => void; assistanceSelected: boolean }) {
  const agent = m.from === "agent";
  return (
    <div className={`flex ${agent ? "justify-start" : "justify-end"}`}>
      <div className="max-w-[85%]">
      <div className={`rounded-3xl px-4 py-3 text-sm leading-relaxed shadow-bubble ${agent ? "rounded-bl-md bg-primary text-primary-foreground" : "rounded-br-md border border-border bg-bubble text-foreground"}`}>
        <p>{m.text}</p>
        {m.plans && (
          <div className="mt-2 space-y-2">
            {plans.map((p) => (
              <div key={p.name} className="rounded-2xl bg-primary-foreground p-3 text-foreground">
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
