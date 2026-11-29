"use client";

import React from "react";
import {
  FileText,
  Printer,
  Share2,
  PhoneCall,
  CheckCircle,
  Award,
  Sparkles,
} from "lucide-react";

export default function SolarQuotationHeader() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleWhatsAppShare = () => {
    if (typeof window !== "undefined") {
      const url = window.location.href;
      const text = encodeURIComponent(
        `MK Jantabazar Equipment Pvt. Ltd. — Official Solar Project Quotation Proposal:\n${url}\n\nCheck genuine rates for On-Grid (with ₹1,08,000 Govt Subsidy), Off-Grid, Hybrid, and Solar Atta Chakki across Tata, Adani, Waaree, Luminous, UTL & Amric.\n\nCall Us: +91 9936992282, +91 9336313866`
      );
      window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
    }
  };

  return (
    <div className="w-full bg-[#0c2340] text-white border-b border-blue-900/50 py-2.5 px-4 sm:px-8 print:hidden">
      <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4 text-xs">
        {/* Left: Proposal ID & Badge */}
        <div className="flex items-center gap-2.5 flex-wrap justify-center sm:justify-start">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30 font-black text-[11px] uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            <span>OFFICIAL SOLAR PROPOSAL</span>
          </div>
          <span className="text-slate-300 font-medium hidden md:inline">
            Ref: <strong className="text-white">#PRIGO-SOLAR-2026</strong>
          </span>
          <span className="text-slate-400 font-light hidden lg:inline">•</span>
          <span className="text-amber-400 font-bold hidden lg:inline flex items-center gap-1">
            <Award className="w-3.5 h-3.5" />
            <span>PM Surya Ghar Govt Subsidy Approved (Up to ₹1,08,000)</span>
          </span>
        </div>

        {/* Right: Actions (Print / WhatsApp / Call) */}
        <div className="flex items-center gap-2 flex-wrap justify-center">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold transition-colors cursor-pointer text-[11px]"
            title="Print or Save as PDF"
          >
            <Printer className="w-3.5 h-3.5 text-blue-300" />
            <span>Print / Save PDF</span>
          </button>

          <button
            onClick={handleWhatsAppShare}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-colors cursor-pointer text-[11px]"
            title="Share Quote on WhatsApp"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share Quote</span>
          </button>

          <a
            href="tel:9936992282"
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-black transition-colors text-[11px]"
          >
            <PhoneCall className="w-3 h-3" />
            <span>9936992282</span>
          </a>
        </div>
      </div>
    </div>
  );
}
