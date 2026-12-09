"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  ["What does 7 Days Academy offer?", "The academy publicly lists SI preparation, Police Constable preparation, Groups exam preparation, study hall and an offline digital library."],
  ["Where is the academy located?", "You can find it on the 2nd Floor of Ravi Sweets Building, Mamillagudem Road, Station Road, Khammam, Telangana 507001."],
  ["Can I enquire about fees or timings?", "Yes. Please call the academy using the approved phone number shown in the contact section for the latest information."],
  ["Is this website officially affiliated with 7 Days Academy?", "No. This is an independent demo website created for review and owner approval."],
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return <div className="divide-y divide-line border-y border-line">{faqs.map(([question, answer], index) => <div key={question}>
    <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)} className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-base font-semibold text-navy">
      {question}<ChevronDown className={`h-5 w-5 shrink-0 text-accent transition-transform ${open === index ? "rotate-180" : ""}`} />
    </button>
    <div className={`grid transition-[grid-template-rows] duration-300 ${open === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}><div className="overflow-hidden"><p className="pb-5 pr-10 text-sm leading-7 text-muted">{answer}</p></div></div>
  </div>)}</div>;
}
