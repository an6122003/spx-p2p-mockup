import React from "react";
import { Sparkles, FileText, FileSpreadsheet, Mail, Image as ImageIcon, AlertTriangle, Trophy, Search, CheckCircle2, ChevronRight, UploadCloud } from "lucide-react";
import { cn } from "../lib/utils";

export function QuoteComparisonView() {
  const sources = [
    { type: "PDF Quotation", name: "VendorA_Quote.pdf", by: "Nguyen Quoc An", icon: FileText, color: "text-red-500", bg: "bg-red-50" },
    { type: "Excel Quotation", name: "VendorB_Quote.xlsx", by: "Nguyen Quoc An", icon: FileSpreadsheet, color: "text-green-600", bg: "bg-green-50" },
    { type: "Email Body Quote", name: "Re: RFQ-2024-0518", by: "Nguyen Quoc An", icon: Mail, color: "text-blue-500", bg: "bg-blue-50" },
    { type: "Image Attachment", name: "VendorC_Quote.jpg", by: "Nguyen Quoc An", icon: ImageIcon, color: "text-purple-500", bg: "bg-purple-50" },
  ];

  return (
    <div className="flex flex-col gap-6 max-w-[1400px] mx-auto">
      {/* RFQ Context Banner */}
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-brand-orange text-white p-2 rounded-md">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-sm">Linked Request: PR-2026-1184</h3>
            <p className="text-xs text-brand-orange font-medium mt-0.5 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" />
              Request exceeds threshold (₫100M+). RFQ Quote Comparison & Approval required.
            </p>
          </div>
        </div>
        <div className="text-right flex flex-col items-end">
          <span className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-0.5">Estimated Budget</span>
          <span className="font-bold text-gray-900 text-lg">₫145,000,000</span>
        </div>
      </div>

      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold text-gray-900">Vendor quotes normalized by AI</h2>
        <button className="flex items-center gap-2 text-sm text-brand-orange font-medium hover:underline">
          <UploadCloud className="w-4 h-4" /> Add more quotes
        </button>
      </div>

      {/* Source Cards */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-widest">Accepted Input Sources</h3>
          <p className="text-xs text-brand-orange font-medium flex items-center gap-1 bg-orange-50 px-3 py-1.5 rounded-full border border-orange-100">
            <Sparkles className="w-3.5 h-3.5" />
            New vendor quote can be uploaded without portal registration. AI normalizes into SPX format.
          </p>
        </div>
        <div className="grid grid-cols-5 gap-4">
          {[
            { label: "PDF Quotation", icon: FileText, active: true },
            { label: "Excel File", icon: FileSpreadsheet, active: true },
            { label: "Email Body", icon: Mail, active: true },
            { label: "Image / Scanned", icon: ImageIcon, active: true },
            { label: "Public Vendor Data", icon: Search, active: true }
          ].map((src, i) => (
            <div key={i} className={`border ${src.active ? 'border-gray-200 bg-white hover:border-brand-orange' : 'border-gray-100 bg-gray-50 opacity-50'} rounded-lg p-3 flex flex-col items-center justify-center text-center gap-2 cursor-pointer transition`}>
              <src.icon className="w-5 h-5 text-gray-400" />
              <p className="text-xs font-semibold text-gray-600">{src.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-6 items-start">
        {/* Table Area */}
        <div className="flex-1 min-w-0 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
            <div className="p-0 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    <th className="p-5 border-b border-gray-100">Vendor</th>
                    <th className="p-5 border-b border-gray-100">Confidence</th>
                    <th className="p-5 border-b border-gray-100">Total Price</th>
                    <th className="p-5 border-b border-gray-100">Delivery</th>
                    <th className="p-5 border-b border-gray-100">Payment Term</th>
                    <th className="p-5 border-b border-gray-100">Status</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {[
                    { vendor: "Vendor A", conf: 96, price: "₫43M", priceVal: 43, del: "2 days", pt: "30 days", status: "Ready", sColor: "bg-emerald-50 text-emerald-700 border border-emerald-200" },
                    { vendor: "Vendor B", conf: 89, price: "₫46M", priceVal: 46, del: "3 days", pt: "30 days", status: "Ready", sColor: "bg-emerald-50 text-emerald-700 border border-emerald-200" },
                    { vendor: "Vendor C", conf: 72, price: "₫39M", priceVal: 39, del: "5 days", pt: "50% upfront", status: "Review needed", sColor: "bg-orange-50 text-orange-700 border border-orange-200", warn: true },
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition">
                      <td className="p-5 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-orange-100 text-brand-orange flex items-center justify-center font-bold text-sm">
                          {row.vendor.charAt(7)}
                        </div>
                        <span className="font-semibold text-gray-900">{row.vendor}</span>
                      </td>
                      <td className="p-5">
                        <div className="flex flex-col gap-1.5 w-32">
                          <span className={cn("font-bold text-xs", row.conf >= 90 ? "text-emerald-600" : row.conf >= 80 ? "text-emerald-500" : "text-orange-500")}>{row.conf}%</span>
                          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className={cn("h-full rounded-full", row.conf >= 90 ? "bg-emerald-500" : row.conf >= 80 ? "bg-emerald-400" : "bg-orange-400")} style={{ width: `${row.conf}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="p-5 font-bold text-brand-orange text-lg">{row.price}</td>
                      <td className="p-5 text-gray-700 font-medium">{row.del}</td>
                      <td className="p-5 text-gray-700 font-medium">{row.pt}</td>
                      <td className="p-5">
                        <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded font-semibold text-xs", row.sColor)}>
                          {row.warn ? <AlertTriangle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 bg-indigo-50/50 flex items-center gap-4 border-t border-gray-100">
              <Sparkles className="w-5 h-5 text-indigo-500" />
              <p className="text-sm text-gray-700">
                <span className="font-semibold text-indigo-900 mr-2">AI adapts to vendors, not vendors to the portal.</span>
                Extracted and normalized data from any format so you can compare apples to apples.
              </p>
            </div>
          </div>

          {/* AI Comparison Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-brand-orange/30 p-6 flex gap-6">
            <div className="w-48 shrink-0 border-r border-gray-100 pr-6 flex flex-col items-center justify-center text-center">
              <Trophy className="w-10 h-10 text-brand-orange mb-2" />
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1">Best Overall Value</h4>
              <h2 className="text-xl font-black text-gray-900">Vendor A</h2>
            </div>
            <div className="flex-1 flex flex-col justify-center space-y-3">
              <p className="text-gray-700 leading-relaxed text-sm">
                <strong className="text-gray-900">Vendor A</strong> offers the best overall value with the optimal balance of price, delivery time, and payment term.
              </p>
              <div className="flex items-start gap-2 bg-rose-50 text-rose-700 p-2.5 rounded text-sm w-max">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                <p><strong>Vendor C</strong> requires human review due to low extraction confidence on warranty.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Evidence Preview Sidebar */}
        <div className="w-[380px] shrink-0 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col sticky top-0 overflow-hidden h-[calc(100vh-200px)]">
          <div className="p-5 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
            <Search className="w-5 h-5 text-gray-500" />
            <h3 className="font-semibold text-gray-900">Extraction Evidence</h3>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {[
              {
                vendor: "Vendor A", char: "A",
                items: [
                  "Price extracted from Vendor A PDF, page 1",
                  "Line items matched to Request specifications"
                ],
                ok: true
              },
              {
                vendor: "Vendor B", char: "B",
                items: [
                  "Payment term extracted from Vendor B Excel, cell C5",
                  "Total matched to row 42 calculation"
                ],
                ok: true
              },
              {
                vendor: "Vendor C", char: "C", warn: true,
                items: [
                  "Warranty term unclear in Vendor C image quote",
                  "Low-confidence fields sent for human review"
                ]
              }
            ].map((ev, i) => (
              <div key={i} className="relative">
                {i !== 2 && <div className="absolute left-4 top-10 bottom-[-24px] w-px bg-gray-200"></div>}
                <div className="flex items-center gap-3 mb-3">
                  <div className={cn("w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border z-10 bg-white", ev.warn ? "border-orange-300 text-orange-600" : "border-emerald-300 text-emerald-600")}>
                    {ev.warn ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                  </div>
                  <h4 className="font-semibold text-gray-900">{ev.vendor}</h4>
                </div>
                <div className="pl-11 space-y-2">
                  <ul className="list-disc pl-4 text-xs text-gray-600 space-y-1.5 marker:text-gray-300">
                    {ev.items.map((item, j) => (
                      <li key={j} className={item.includes('unclear') || item.includes('review') ? 'text-orange-600 font-medium' : ''}>{item}</li>
                    ))}
                  </ul>
                  <button className="text-xs font-semibold text-brand-orange hover:underline flex items-center gap-1 mt-2">
                    View document <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="p-5 border-t border-gray-100 bg-gray-50 space-y-3">
            <button className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white font-bold py-2.5 px-4 rounded-md shadow-sm transition">
              Send RFQ for Approval
            </button>
            <div className="flex gap-3">
              <button className="flex-1 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold py-2 px-4 rounded-md shadow-sm transition text-sm">
                Export
              </button>
              <button className="flex-1 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold py-2 px-4 rounded-md shadow-sm transition text-sm">
                Clarify
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
