"use client";

import { FormEvent, useState } from "react";
import { MessageCircle, Send, UserRound, X } from "lucide-react";

type ChatMessage = { from: "bot" | "user"; text: string };

const initialMessage: ChatMessage = {
  from: "bot",
  text: "Hello. I can help with courses, fees, coaching details, study hall, timings, or an enquiry for owner review.",
};

export function AcademyChat() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ studentName: "", contactNumber: "", interestedCourse: "", preferredContactMethod: "" });
  const [busy, setBusy] = useState(false);

  const sendToN8n = async (event: FormEvent, enquiry = false) => {
    event.preventDefault();
    const text = enquiry ? "submit enquiry" : message.trim();
    if (!text || busy) return;
    setBusy(true);
    setMessages((current) => [...current, { from: "user", text }]);
    if (!enquiry) setMessage("");

    try {
      const response = await fetch("/api/academy-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, ...(enquiry ? form : {}) }),
      });
      const data = (await response.json()) as { reply?: string; status?: string };
      setMessages((current) => [...current, { from: "bot", text: data.reply || "Please try again shortly." }]);
      if (data.reply?.includes("Please provide") || data.reply?.includes("submit an enquiry")) setShowForm(true);
      if (enquiry && data.status === "success" && data.reply?.includes("added to the owner-review queue")) {
        setShowForm(false);
        setForm({ studentName: "", contactNumber: "", interestedCourse: "", preferredContactMethod: "" });
      }
    } catch {
      setMessages((current) => [...current, { from: "bot", text: "The academy team is temporarily unavailable. Please try again shortly." }]);
    } finally {
      setBusy(false);
    }
  };

  return <div className="fixed bottom-5 right-5 z-30 sm:bottom-7 sm:right-7">
    {open && <div className="mb-3 w-[min( calc(100vw-2rem), 380px)] overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
      <div className="flex items-center justify-between bg-navy px-5 py-4 text-white"><div><p className="font-display text-sm font-bold">7 Days Academy</p><p className="mt-0.5 text-xs text-white/60">Student & parent enquiries</p></div><button type="button" onClick={() => setOpen(false)} aria-label="Close academy chat" className="rounded-lg p-1.5 transition hover:bg-white/10"><X className="h-4 w-4" /></button></div>
      <div className="max-h-72 space-y-3 overflow-y-auto p-4">{messages.map((item, index) => <div key={`${item.from}-${index}`} className={`flex gap-2 ${item.from === "user" ? "justify-end" : "justify-start"}`}><div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-6 ${item.from === "user" ? "bg-accent text-white" : "bg-paper text-ink"}`}>{item.text}</div></div>)}</div>
      {showForm && <form onSubmit={(event) => sendToN8n(event, true)} className="space-y-2 border-t border-line bg-paper p-4"><p className="text-xs font-bold uppercase tracking-[.12em] text-navy">Enquiry details</p><input required value={form.studentName} onChange={(event) => setForm({ ...form, studentName: event.target.value })} placeholder="Student name" className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none focus:border-accent" /><input required value={form.contactNumber} onChange={(event) => setForm({ ...form, contactNumber: event.target.value })} placeholder="Contact number" type="tel" className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none focus:border-accent" /><select required value={form.interestedCourse} onChange={(event) => setForm({ ...form, interestedCourse: event.target.value })} className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none focus:border-accent"><option value="">Interested course</option><option>SI</option><option>Police Constable</option><option>Groups</option><option>Study hall</option></select><select required value={form.preferredContactMethod} onChange={(event) => setForm({ ...form, preferredContactMethod: event.target.value })} className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none focus:border-accent"><option value="">Preferred contact method</option><option>Phone call</option><option>WhatsApp</option><option>SMS</option></select><button disabled={busy} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-3 py-2.5 text-sm font-bold text-white disabled:opacity-60">{busy ? "Sending…" : "Submit enquiry"}<Send className="h-4 w-4" /></button></form>}
      {!showForm && <form onSubmit={(event) => sendToN8n(event)} className="flex gap-2 border-t border-line p-3"><input value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Ask a question…" aria-label="Ask 7 Days Academy a question" className="min-w-0 flex-1 rounded-lg border border-line px-3 py-2 text-sm outline-none focus:border-accent" /><button disabled={busy || !message.trim()} aria-label="Send message" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent text-white disabled:opacity-50"><Send className="h-4 w-4" /></button></form>}
    </div>}
    <button type="button" onClick={() => setOpen((current) => !current)} aria-label={open ? "Close academy chat" : "Open academy chat"} className="ml-auto flex items-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-bold text-white shadow-lg shadow-accent/25 transition hover:bg-[#1f56b6]"><MessageCircle className="h-5 w-5" /> <span className="hidden sm:inline">Ask the academy</span></button>
  </div>;
}
