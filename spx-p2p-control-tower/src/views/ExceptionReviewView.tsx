import React from "react";
import { AlertOctagon, Flag, AlertTriangle, ShieldAlert, Sparkles, Filter, ChevronRight, Hash, Receipt, Calendar, CreditCard, ChevronDown, Building } from "lucide-react";

export function ExceptionReviewView() {
  return (
    <div className="flex flex-col gap-6 max-w-[1400px] mx-auto">
      {/* Top summary cards */}
      <div className="grid grid-cols-4 gap-4 mb-2">
        <div className="bg-white rounded-xl shadow-sm border border-red-200 p-4 flex items-center gap-4">
          <div className="p-3 rounded-lg bg-red-50 text-red-500"><AlertOctagon className="w-6 h-6" /></div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">14</h3>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">High Risk</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-orange-200 p-4 flex items-center gap-4">
          <div className="p-3 rounded-lg bg-orange-50 text-orange-500"><Flag className="w-6 h-6" /></div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">28</h3>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Medium Risk</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-yellow-200 p-4 flex items-center gap-4">
          <div className="p-3 rounded-lg bg-yellow-50 text-yellow-600"><AlertTriangle className="w-6 h-6" /></div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">37</h3>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Needs Review</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center gap-4 border-l-4 border-l-gray-300">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">79</h3>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Exceptions</p>
          </div>
        </div>
      </div>

      <div className="flex gap-6 items-start">
        {/* Table Area */}
        <div className="flex-[2] bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-[calc(100vh-270px)]">
          <div className="p-4 border-b border-gray-100 flex items-center gap-3">
             <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100">
               All Risk Types <ChevronDown className="w-4 h-4 text-gray-400" />
             </button>
             <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100">
               All Severities <ChevronDown className="w-4 h-4 text-gray-400" />
             </button>
             <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100">
               All Owners <ChevronDown className="w-4 h-4 text-gray-400" />
             </button>
             <div className="flex-1"></div>
             <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 px-2 py-1">
               <Filter className="w-4 h-4" /> Filters
             </button>
          </div>
          <div className="p-0 overflow-y-auto flex-1">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider sticky top-0 z-10 shadow-sm">
                  <th className="p-4 pl-6 border-b border-gray-100">Case</th>
                  <th className="p-4 border-b border-gray-100">Risk Type</th>
                  <th className="p-4 border-b border-gray-100">Severity</th>
                  <th className="p-4 border-b border-gray-100">AI Reason</th>
                  <th className="p-4 border-b border-gray-100">Owner</th>
                  <th className="p-4 border-b border-gray-100">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  { id: "INV-2034", type: "Amount mismatch", sev: "High", reason: "Invoice vs PO amount mismatch", owner: "Finance AP", status: "Investigating", active: false },
                  { id: "VND-7712", type: "Unregistered Vendor", sev: "High", reason: "Unregistered vendor tax ID", owner: "Procurement", status: "Open", active: false },
                  { id: "INV-1998", type: "Duplicate invoice", sev: "High", reason: "Duplicate invoice number flag", owner: "Finance AP", status: "Locked", active: true },
                  { id: "CT-2024-88", type: "Contract risk", sev: "Medium", reason: "Contract clause risk review", owner: "Legal", status: "Review", active: false },
                  { id: "RFQ-552", type: "Quote anomaly", sev: "Low", reason: "Delivery > 30d", owner: "Procurement", status: "Open", active: false },
                ].map((row, i) => (
                  <tr key={i} className={`border-b border-gray-50 hover:bg-gray-50/50 transition cursor-pointer group ${row.active ? 'bg-orange-50/20 border-l-2 border-l-brand-orange' : 'border-l-2 border-l-transparent'}`}>
                    <td className="p-4 pl-6">
                      <span className={`font-semibold text-brand-orange group-hover:underline ${row.active ? 'underline' : ''}`}>{row.id}</span>
                    </td>
                    <td className="p-4 font-medium text-gray-900">{row.type}</td>
                    <td className="p-4">
                      <span className="text-xs font-bold px-2 py-0.5 rounded uppercase" style={{
                        backgroundColor: row.sev === 'High' ? '#fee2e2' : '#ffedd5',
                        color: row.sev === 'High' ? '#dc2626' : '#ea580c'
                      }}>{row.sev}</span>
                    </td>
                    <td className="p-4 text-gray-500 max-w-[200px] truncate" title={row.reason}>{row.reason}</td>
                    <td className="p-4 text-gray-600">{row.owner}</td>
                    <td className="p-4">
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 bg-gray-100 px-2 py-1 rounded w-max border">
                        <div className={`w-1.5 h-1.5 rounded-full ${
                          row.status === 'Open' ? 'bg-emerald-500' :
                          row.status === 'Investigating' ? 'bg-blue-500' :
                          row.status === 'Needs review' ? 'bg-purple-500' : 'bg-red-500'
                        }`}></div>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-3 border-t border-gray-100 bg-gray-50 flex justify-between items-center text-xs text-gray-500 font-medium">
            <span>Showing 1 to 4 of 4</span>
            <div className="flex gap-1">
              <button className="px-2 py-1 rounded hover:bg-gray-200 disabled:opacity-50" disabled>&lt;</button>
              <button className="px-2 py-1 rounded bg-brand-orange text-white font-bold">1</button>
              <button className="px-2 py-1 rounded hover:bg-gray-200 disabled:opacity-50" disabled>&gt;</button>
            </div>
          </div>
        </div>

        {/* Action Panel */}
        <div className="flex-1 shrink-0 space-y-6 h-[calc(100vh-270px)] overflow-y-auto pr-2 pb-6">
          <div className="bg-white rounded-xl shadow-sm border border-brand-orange/30 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-3">
              <span className="bg-orange-100 text-brand-orange text-xs font-bold px-2.5 py-1 rounded-md border border-orange-200">Case: INV-1998</span>
            </div>
            <div className="p-6 border-b border-gray-100 bg-orange-50/10">
               <h3 className="font-semibold text-gray-900 flex items-center gap-2 text-lg">
                 <Sparkles className="w-5 h-5 text-brand-orange" />
                 AI Evidence
               </h3>
               <p className="text-sm font-bold text-red-600 flex items-center gap-1.5 mt-2 mb-4">
                 <AlertOctagon className="w-4 h-4" />
                 High Risk: Duplicate Invoice
               </p>
               
               <div className="bg-white p-3 rounded-lg border border-red-100 shadow-sm text-xs space-y-2.5">
                  <div className="flex justify-between items-center text-gray-700">
                     <span className="font-semibold">Source Document:</span>
                     <span className="font-mono text-gray-900">Invoice_May_Final.pdf</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-700">
                     <span className="font-semibold">Matched Data Field:</span>
                     <span className="font-mono text-gray-900">Invoice Number & Total Amount</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-700">
                     <span className="font-semibold">Confidence Score:</span>
                     <span className="font-bold text-red-600">99%</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-700">
                     <span className="font-semibold">Risk Rule Triggered:</span>
                     <span className="text-gray-900 font-medium">Duplicate Hash & Data Match</span>
                  </div>
               </div>
            </div>

            <div className="p-6 space-y-5">
              {[
                { label: "Matching invoice number", val: "INV-2031", icon: Hash },
                { label: "Same vendor tax ID", val: "98-7654321", icon: Building },
                { label: "Same PO reference", val: "PO-2024-198", icon: Receipt },
                { label: "Same amount", val: "₫420,000,000", icon: CreditCard },
                { label: "Submitted 2 days apart", val: "May 19 vs May 21", icon: Calendar },
              ].map((ev, i) => (
                <div key={i} className="flex justify-between items-center pb-4 border-b border-dashed border-gray-100 last:border-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded bg-gray-50 text-gray-400 border border-gray-200"><ev.icon className="w-4 h-4" /></div>
                    <span className="text-sm font-semibold text-gray-600">{ev.label}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-900 whitespace-nowrap">{ev.val}</p>
                    <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Confirmed</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-gray-50 p-6 border-t border-gray-100 space-y-4">
               <div className="flex justify-between items-center">
                 <h4 className="text-sm font-bold tracking-wider text-gray-500 uppercase flex items-center gap-2"><ShieldAlert className="w-4 h-4" /> Recommended Action</h4>
               </div>
               
               <div className="bg-red-50 p-3 rounded-md text-sm text-red-800 font-bold border border-red-200 text-center mb-4">
                 Reject Invoice & Flag Vendor
               </div>
               
               <div className="grid grid-cols-2 gap-3">
                 <button className="bg-white border border-rose-600 text-rose-600 hover:bg-rose-50 font-bold py-2 px-3 rounded shadow-sm text-sm transition">
                   Reject Invoice
                 </button>
                 <button className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 font-bold py-2 px-3 rounded shadow-sm text-sm transition">
                   Request Clarification
                 </button>
                 <button className="bg-white border border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-bold py-2 px-3 rounded shadow-sm text-sm transition">
                   Approve Exception
                 </button>
                 <button className="bg-white border border-orange-400 text-orange-600 hover:bg-orange-50 font-bold py-2 px-3 rounded shadow-sm text-sm transition flex items-center justify-center gap-1.5">
                   <AlertTriangle className="w-3.5 h-3.5" /> Escalate to Risk
                 </button>
               </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
             <h4 className="text-sm font-bold text-gray-900 mb-4">Audit Trail</h4>
             <div className="space-y-4 border-l-2 border-gray-100 ml-2 pl-4">
               <div className="relative">
                 <div className="absolute w-2.5 h-2.5 bg-brand-orange rounded-full -left-[21px] top-1 ring-4 ring-white"></div>
                 <p className="text-xs text-gray-400 font-medium font-mono mb-0.5">May 21, 09:28 AM</p>
                 <p className="text-sm text-gray-800">AI model flagged case as <strong>Duplicate invoice</strong></p>
                 <p className="text-xs text-brand-orange font-medium mt-0.5">by SPX AI Risk Engine</p>
               </div>
               <div className="relative">
                 <div className="absolute w-2 h-2 bg-gray-300 rounded-full -left-[20px] top-1"></div>
                 <p className="text-xs text-gray-400 font-medium font-mono mb-0.5">May 21, 09:30 AM</p>
                 <p className="text-sm text-gray-800">Case automatically assigned to <strong>Finance AP</strong></p>
                 <p className="text-xs text-gray-500 mt-0.5">by System</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
