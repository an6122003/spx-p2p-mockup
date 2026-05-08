import React from "react";
import { Sparkles, FileCheck, CheckCircle2, AlertTriangle, FileText, FileSearch, Building, CreditCard, ChevronRight, User } from "lucide-react";
import { cn } from "../lib/utils";

export function InvoiceMatchingView() {
  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
        <span className="font-semibold text-gray-900">Invoice INV-2031</span>
        <span>&bull;</span>
        <span>Vendor A</span>
        <span>&bull;</span>
        <span className="text-brand-orange underline cursor-pointer hover:text-brand-orange-hover">PO-2026-8891</span>
      </div>

      <div className="flex gap-6 items-start">
        
        {/* Left Column: Form & Actions */}
        <div className="flex-[2] min-w-0 space-y-6">
          
          {/* Match Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col">
            <div className="p-5 border-b border-gray-100">
               <h3 className="font-semibold text-gray-900 text-lg">3-Way Match Summary</h3>
            </div>
            <div className="p-0">
               <table className="w-full text-left">
                  <thead>
                    <tr className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      <th className="p-4 pl-6 border-b border-gray-100">Match Check</th>
                      <th className="p-4 border-b border-gray-100">Result</th>
                      <th className="p-4 border-b border-gray-100 pr-6 w-1/3">Details</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {[
                      { check: "Invoice vs PO amount", res: "Matched", details: "₫43,000,000 = ₫43,000,000", icon: FileText, ok: true },
                      { check: "Invoice vs vendor tax ID", res: "Matched", details: "Tax ID 0301234567 matched", icon: Building, ok: true },
                      { check: "Invoice vs service receipt", res: "Matched", details: "SR-2026-8891 received", icon: FileCheck, ok: true },
                      { check: "Duplicate invoice check", res: "No duplicate found", details: "No duplicates in last 365 days", icon: FileSearch, ok: true, info: true },
                      { check: "Fraud Pattern Detection", res: "Normal", details: "No unusual billing patterns", icon: Sparkles, ok: true },
                      { check: "Payment term check", res: "Matched", details: "Net 30 within terms", icon: CreditCard, ok: true },
                    ].map((row, i) => (
                      <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50 transition">
                         <td className="p-4 pl-6 flex items-center gap-3 font-medium text-gray-900">
                           <div className={`p-1.5 rounded-md ${row.info ? 'bg-blue-50 text-blue-500' : 'bg-orange-50 text-brand-orange'}`}>
                             <row.icon className="w-4 h-4" />
                           </div>
                           {row.check}
                         </td>
                         <td className="p-4">
                           <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded font-semibold text-xs border", row.ok ? (row.info ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-emerald-50 text-emerald-700 border-emerald-200") : "bg-red-50 text-red-700 border-red-200")}>
                             {row.ok ? (row.info ? <AlertTriangle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />) : <AlertTriangle className="w-3.5 h-3.5" />}
                             {row.res}
                           </span>
                         </td>
                         <td className="p-4 pr-6 text-gray-500 font-mono text-xs flex items-center justify-between">
                           {row.details}
                           <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
                         </td>
                      </tr>
                    ))}
                  </tbody>
               </table>
            </div>
          </div>
          
          {/* Exception Alert */}
          <div className="bg-rose-50 rounded-xl shadow-sm border border-rose-200 p-5 mt-8 relative">
            <div className="flex gap-4 items-start">
               <AlertTriangle className="w-6 h-6 text-rose-500 shrink-0" />
               <div className="flex-1 grid grid-cols-4 gap-4">
                  <div>
                    <p className="text-xs text-rose-700 font-semibold mb-1">Invoice Amount</p>
                    <p className="text-lg font-bold text-rose-600">₫48M</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-gray-400 uppercase">vs</span>
                    <div>
                      <p className="text-xs text-gray-500 font-semibold mb-1">PO Amount</p>
                      <p className="text-lg font-bold text-gray-900">₫43M</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-rose-700 font-semibold mb-1">Difference</p>
                    <p className="text-sm font-bold text-rose-600 bg-rose-100 px-2 py-0.5 rounded w-max">+₫5M</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-700 font-semibold mb-1">Reason (AI derived)</p>
                    <p className="text-xs font-medium text-gray-800">Additional service line not found in PO</p>
                  </div>
               </div>
            </div>
            <div className="mt-4 flex justify-end">
               <button className="text-sm font-bold border border-rose-300 bg-white text-rose-600 px-4 py-1.5 rounded hover:bg-rose-50 transition">Route to Exception Review</button>
            </div>
          </div>

        </div>

        {/* AI Decision and Action Sidebar */}
        <div className="flex-1 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-emerald-500 ring-1 ring-emerald-500/20 overflow-hidden text-center relative">
            <div className="p-6 border-b border-gray-100 relative z-10 flex flex-col items-center pb-4">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-emerald-500" />
                AI Decision Summary
              </h3>
              
              <div className="relative w-28 h-28 mb-1">
                 <svg className="w-full h-full transform -rotate-90">
                   <circle cx="56" cy="56" r="48" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-100" />
                   <circle cx="56" cy="56" r="48" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="301.6" strokeDashoffset="9.0" className="text-emerald-500" />
                 </svg>
                 <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-2xl font-black text-gray-900">97%</span>
                 </div>
              </div>
              <p className="text-sm font-semibold text-gray-500">Match Confidence</p>
            </div>
            
            <div className="p-5 border-b border-gray-100 text-left space-y-3 bg-white">
              <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-widest text-center mb-3">AI Evidence</h4>
              {[
                "Invoice total extracted with OCR from page 1",
                "Goods receipt photo matched to PO line item",
                "Vendor tax ID matched to vendor master",
                "No same invoice number submitted in last 365 days"
              ].map((ev, i) => (
                <div key={i} className="flex gap-2.5 items-start">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-xs text-gray-600 leading-snug">{ev}</span>
                </div>
              ))}
            </div>

            <div className="p-5 border-b border-gray-100 bg-blue-50/50 text-left flex gap-3">
               <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
               </div>
               <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-0.5">Spend Forecast</h4>
                  <p className="text-xs text-gray-600 leading-snug">This payment keeps monthly vehicle maintenance spend within forecast range.</p>
               </div>
            </div>
            
            <div className="p-4 bg-emerald-50/50">
               <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1.5">Action</p>
               <h4 className="text-base font-bold text-gray-900">Auto-approve for payment.</h4>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h4 className="font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-3">Payment Details</h4>
            <div className="space-y-4 text-sm">
               <div className="flex justify-between">
                 <span className="text-gray-500 font-medium">Invoice Date</span>
                 <span className="text-gray-900 font-bold">May 18, 2026</span>
               </div>
               <div className="flex justify-between">
                 <span className="text-gray-500 font-medium">Due Date</span>
                 <span className="text-gray-900 font-bold">Jun 17, 2026</span>
               </div>
               <div className="flex justify-between">
                 <span className="text-gray-500 font-medium">Bank Account</span>
                 <div className="text-right">
                   <span className="text-gray-900 font-mono font-bold block">**** **** 1234</span>
                   <span className="text-xs text-gray-500">Vietcombank - CN HCM</span>
                 </div>
               </div>
               <div className="pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                     <span className="text-gray-500 font-medium tracking-wide text-xs uppercase">Action</span>
                     <button className="flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold py-2.5 px-6 rounded-md shadow-sm transition">
                       <CheckCircle2 className="w-5 h-5" />
                       Auto-Approve
                     </button>
                  </div>
               </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
