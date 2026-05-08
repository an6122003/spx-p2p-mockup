import React from "react";
import { Sparkles, ShieldCheck, CheckCircle2, AlertTriangle, AlertCircle, Eye, Info } from "lucide-react";
import { cn } from "../lib/utils";

export function VendorRecommendationView() {
  const vendors = [
    { name: "Vendor A", score: 92, orders: 18, sla: "2.1 days", price: "Within range", priceColor: "text-emerald-600", risk: "Low", riskColor: "text-emerald-600" },
    { name: "Vendor B", score: 84, orders: 9, sla: "2.8 days", price: "+6% above avg", priceColor: "text-orange-500", risk: "Low", riskColor: "text-emerald-600" },
    { name: "Vendor C", score: 71, orders: 3, sla: "4.5 days", price: "+15% above avg", priceColor: "text-red-500", risk: "Medium", riskColor: "text-orange-500" },
  ];

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
        <span>RFQ-2026-0418</span>
        <span>&bull;</span>
        <span>Vehicle Maintenance</span>
        <span>&bull;</span>
        <span>HCM Hub 03</span>
      </div>

      <div className="flex gap-6 items-start h-[calc(100vh-140px)]">
        {/* Main Content */}
        <div className="flex-1 min-w-0 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-0 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <th className="p-5 border-b border-gray-100">Vendor</th>
                  <th className="p-5 border-b border-gray-100">
                    <div className="flex items-center gap-1.5">Match Score <Info className="w-3.5 h-3.5 text-gray-400" /></div>
                  </th>
                  <th className="p-5 border-b border-gray-100">Past Orders</th>
                  <th className="p-5 border-b border-gray-100">
                    <div className="flex items-center gap-1.5">Avg Delivery SLA <Info className="w-3.5 h-3.5 text-gray-400" /></div>
                  </th>
                  <th className="p-5 border-b border-gray-100">
                    <div className="flex items-center gap-1.5">Price Benchmark <Info className="w-3.5 h-3.5 text-gray-400" /></div>
                  </th>
                  <th className="p-5 border-b border-gray-100">Risk</th>
                  <th className="p-5 border-b border-gray-100 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {vendors.map((v, i) => (
                  <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition">
                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded bg-gray-100 flex items-center justify-center font-bold text-gray-700 font-serif">
                          {v.name.charAt(7)}
                        </div>
                        <span className="font-semibold text-gray-900">{v.name}</span>
                      </div>
                    </td>
                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <span className={cn("font-bold", v.score > 90 ? "text-emerald-600" : v.score > 80 ? "text-emerald-500" : "text-orange-500")}>{v.score}%</span>
                        <div className="w-16 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className={cn("h-full rounded-full", v.score > 90 ? "bg-emerald-500" : v.score > 80 ? "bg-emerald-400" : "bg-orange-400")} style={{ width: `${v.score}%` }}></div>
                        </div>
                      </div>
                    </td>
                    <td className="p-5 font-medium text-gray-700">{v.orders}</td>
                    <td className="p-5 text-gray-600 font-medium">{v.sla}</td>
                    <td className="p-5">
                      <span className={cn("font-medium", v.priceColor)}>{v.price}</span>
                    </td>
                    <td className="p-5">
                      <div className="flex items-center gap-1.5">
                        <div className={cn("w-2 h-2 rounded-full", v.risk === 'Low' ? 'bg-emerald-500' : 'bg-orange-500')}></div>
                        <span className="font-medium text-gray-700">{v.risk}</span>
                      </div>
                    </td>
                    <td className="p-5 text-right">
                      <button className="px-3 py-1.5 border border-gray-200 rounded text-xs font-semibold text-gray-600 hover:bg-gray-50 transition">
                        View details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-5 bg-orange-50 flex items-start gap-4">
            <div className="bg-white p-2 rounded-lg shadow-sm mt-0.5"><Sparkles className="w-5 h-5 text-brand-orange" /></div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-1">AI recommends a vendor, but procurement decides.</h4>
              <p className="text-sm text-gray-600">Use the recommendation as a guide and select the vendor that best fits your needs. Scores are generated based on historical performance, compliance, price, and risk signals.</p>
            </div>
          </div>
        </div>

        {/* AI Recommendation Sidebar */}
        <div className="w-[380px] shrink-0 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-brand-orange ring-1 ring-brand-orange/20 p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3">
              <span className="bg-indigo-100 text-indigo-700 text-[10px] font-bold px-2 py-1 rounded">AI RECOMMENDED</span>
            </div>
            
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Top Vendor Choice</h3>
            
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
               <div className="w-14 h-14 rounded-lg bg-orange-100 text-brand-orange flex items-center justify-center font-bold text-2xl font-serif border border-orange-200 shadow-sm">
                 A
               </div>
               <div>
                 <h2 className="text-xl font-bold text-gray-900">Vendor A</h2>
                 <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded mt-1 inline-block border border-emerald-100">92% Match</span>
               </div>
            </div>

            <div className="space-y-4 mb-8">
              <p className="text-sm font-bold text-gray-900 flex items-center gap-2"><Sparkles className="w-4 h-4 text-brand-orange" /> Why Vendor A?</p>
              <div className="space-y-3">
                {[
                  "Best fit with request category and location",
                  "92% match based on past delivery, price, and quality",
                  "No COI match with employee records",
                  "No abnormal vendor preference pattern detected",
                  "Price within category benchmark"
                ].map((reason, i) => (
                  <div key={i} className="flex gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700 leading-snug">{reason}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <button className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white font-bold py-3 px-4 rounded-md shadow-sm transition">
                Select Vendor A
              </button>
              <button className="w-full bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 font-bold py-3 px-4 rounded-md shadow-sm transition">
                Request More Quotes
              </button>
              <button className="w-full bg-transparent text-gray-500 hover:text-gray-900 font-medium py-2 px-4 rounded-md transition text-sm">
                Override Recommendation
              </button>
            </div>
          </div>
          
          {/* Vendor Risk Signals Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gray-500" />
              <h3 className="font-semibold text-gray-900 text-sm">Vendor Risk Signals</h3>
            </div>
            <div className="p-0">
               <table className="w-full text-left text-sm">
                 <tbody className="divide-y divide-gray-100">
                   {[
                     { signal: "COI cross-check", status: "Clear", ok: true },
                     { signal: "Employee ownership match", status: "None found", ok: true },
                     { signal: "Price anomaly", status: "No anomaly", ok: true },
                     { signal: "Vendor preference pattern", status: "Normal", ok: true },
                     { signal: "Public/internal data score", status: "Strong", ok: true },
                   ].map((s, i) => (
                     <tr key={i}>
                       <td className="p-3 text-gray-600 font-medium pl-4">{s.signal}</td>
                       <td className="p-3 text-right pr-4">
                         <span className={cn("inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-semibold bg-emerald-50 text-emerald-700")}>
                           <CheckCircle2 className="w-3 h-3" /> {s.status}
                         </span>
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
            </div>
            <div className="p-3 bg-indigo-50 border-t border-gray-100 text-xs text-indigo-700 px-4 leading-snug">
               <strong>AI Note:</strong> Vendor score is built from internal purchase history, performance data, pricing behavior, and risk signals.
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
