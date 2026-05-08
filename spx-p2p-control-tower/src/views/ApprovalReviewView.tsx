import React from "react";
import { Sparkles, FileText, User, CheckCircle2, Clock, ShieldCheck, Check, Fingerprint, RefreshCcw } from "lucide-react";
import { cn } from "../lib/utils";

export function ApprovalReviewView() {
  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto">
      <div className="flex gap-6 items-start">
        
        {/* Main Content Area */}
        <div className="flex-1 min-w-0 space-y-6">
          
          {/* Request Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 text-gray-400" />
              Request Summary
            </h3>
            
            <div className="grid grid-cols-2 gap-y-6 gap-x-8">
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-1">Request ID</p>
                <p className="text-sm font-bold text-gray-900">PR-2026-2048</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-gray-50 text-gray-500 border border-gray-100 flex items-center justify-center"><Fingerprint className="w-5 h-5" /></div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-0.5">Category</p>
                  <p className="text-sm font-medium text-gray-900">Vehicle Maintenance</p>
                </div>
              </div>
              
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-1">Total Amount</p>
                <p className="text-lg font-bold text-brand-orange">₫43,000,000</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center"><CheckCircle2 className="w-5 h-5" /></div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-0.5">Budget Status</p>
                  <p className="text-sm font-bold text-emerald-600">Within Budget</p>
                </div>
              </div>
              
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-1">Target Vendor</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="w-6 h-6 rounded-sm bg-orange-100 flex items-center justify-center text-brand-orange font-bold text-xs">A</div>
                  <span className="text-sm font-medium text-gray-900">Vendor A</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center"><FileText className="w-5 h-5" /></div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-0.5">Contract Template</p>
                  <p className="text-sm font-medium text-gray-900">Standard Maintenance SLA</p>
                </div>
              </div>
            </div>
          </div>

          {/* Approval Chain */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 text-lg flex items-center gap-2">
                <User className="w-5 h-5 text-gray-400" />
                Approval Chain
              </h3>
            </div>
            <div className="p-0">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    <th className="p-4 pl-6 border-b border-gray-100 w-12">Step</th>
                    <th className="p-4 border-b border-gray-100">Approver / Role</th>
                    <th className="p-4 border-b border-gray-100">Status</th>
                    <th className="p-4 border-b border-gray-100 text-right pr-6">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {[
                    { step: 1, role: "Linehaul Manager", status: "Approved", time: "May 21, 08:58", done: true },
                    { step: 2, role: "Procurement Manager", status: "Approved", time: "May 21, 09:12", done: true },
                    { step: 3, role: "Finance Controller", status: "Pending", time: "Waiting", done: false, active: true },
                  ].map((row, i) => (
                    <tr key={i} className={`border-b border-gray-50 ${row.active ? 'bg-orange-50/20' : ''}`}>
                      <td className="p-4 pl-6">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border ${row.done ? 'bg-emerald-500 border-emerald-600 text-white' : 'bg-gray-100 border-gray-300 text-gray-500'}`}>
                          {row.done ? <Check className="w-3.5 h-3.5" /> : row.step}
                        </div>
                      </td>
                      <td className="p-4">
                        <p className="font-semibold text-gray-900">{row.role}</p>
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-semibold border ${
                          row.done ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-orange-50 text-orange-700 border-orange-200'
                        }`}>
                          {row.done ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                          {row.status}
                        </span>
                      </td>
                      <td className="p-4 pr-6 text-right text-gray-500 font-medium text-xs">
                        {row.time}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* PO Preview & Tracker */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 text-gray-400" />
              PO Lifecycle Preview
            </h3>
            
            <div className="w-full flex items-center justify-between relative mb-8">
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-100 -z-10 -translate-y-1/2 rounded-full"></div>
              <div className="absolute top-1/2 left-0 w-1/4 h-1 bg-brand-orange -z-10 -translate-y-1/2 rounded-l-full"></div>
              {[
                { s: "Draft", ok: true },
                { s: "Approved", ok: false },
                { s: "Sent to Vendor", ok: false },
                { s: "Partial Receipt", ok: false },
                { s: "Fulfilled", ok: false },
                { s: "Closed", ok: false },
              ].map((step, i) => (
                <div key={i} className="flex flex-col items-center gap-2 bg-white px-2">
                  <div className={cn("w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs border-2 transition", step.ok ? "border-brand-orange bg-brand-orange text-white" : i === 1 ? "border-brand-orange bg-white text-brand-orange" : "border-gray-200 bg-white text-gray-400")}>
                    {step.ok ? <Check className="w-3.5 h-3.5" /> : i + 1}
                  </div>
                  <span className={cn("text-xs font-semibold whitespace-nowrap", step.ok || i === 1 ? "text-gray-900" : "text-gray-400")}>{step.s}</span>
                </div>
              ))}
            </div>

            <div className="space-y-3 mt-8">
              <div className="flex gap-4">
                 <div className="mt-0.5 bg-yellow-50 text-yellow-600 p-1.5 rounded-md"><Clock className="w-4 h-4" /></div>
                 <div>
                   <h4 className="text-sm font-bold text-gray-900">Lifecycle alert simulation</h4>
                   <ul className="text-xs text-gray-500 mt-1 space-y-1 list-disc pl-4 marker:text-gray-300">
                     <li>PO will expire in 7 days if goods receipt is not recorded</li>
                     <li>Partial receipt detected: 2 of 3 trucks serviced</li>
                     <li>Vendor acknowledgment pending for 24h</li>
                   </ul>
                 </div>
              </div>
            </div>
            
            <p className="text-xs text-center text-gray-400 mt-6 flex justify-center items-center gap-1 border-t border-gray-100 pt-4">
              <RefreshCcw className="w-3.5 h-3.5" />
              Approving this step will generate PO-2026-0456 and advance status to Approved.
            </p>
          </div>

        </div>

        {/* AI Review Sidebar */}
        <div className="w-[380px] shrink-0 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-brand-orange ring-1 ring-brand-orange/20 relative overflow-hidden">
             
            <div className="p-6 border-b border-brand-orange/10 bg-orange-50/30">
               <h3 className="font-semibold text-gray-900 flex items-center gap-2 text-lg">
                 <Sparkles className="w-5 h-5 text-brand-orange" />
                 AI Contract & PO Check
               </h3>
            </div>
            
            <div className="p-6 space-y-5">
              {[
                { title: "Contract reviewed against SPX terms", desc: "Standard Maintenance Service Agreement.", icon: ShieldCheck, color: "text-emerald-500", bg: "bg-emerald-50" },
                { title: "Payment term complies with policy", desc: "Net 30 days falls within standard policy.", icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-50" },
                { title: "No abnormal liability clause detected", desc: "All extracted terms aligned with standard.", icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-50" },
                { title: "Service scope matches request", desc: "No scope creep detected.", icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-50" },
                { title: "PO draft auto-generated", desc: "Draft generated from signed contract data.", icon: FileText, color: "text-blue-500", bg: "bg-blue-50" },
              ].map((check, i) => (
                <div key={i} className="flex gap-4">
                  <div className={`mt-0.5 p-1.5 rounded-md ${check.bg} shrink-0 ${check.color}`}><check.icon className="w-4 h-4" /></div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 leading-snug">{check.title}</h4>
                    <p className="text-xs text-gray-500 mt-0.5 leading-snug">{check.desc}</p>
                  </div>
                </div>
              ))}
              
              <div className="bg-gray-50 p-4 border rounded-md">
                 <div className="flex justify-between items-center">
                   <p className="text-sm font-bold text-gray-700">Risk level:</p>
                   <span className="font-bold text-emerald-600 bg-emerald-100 px-2.5 py-0.5 rounded text-xs uppercase tracking-wide">Low</span>
                 </div>
                 <p className="text-xs text-gray-500 mt-1">No significant compliance or spend risk detected.</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <button className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white font-bold py-3.5 px-4 rounded-md shadow-sm transition flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              Approve & Generate PO
            </button>
            <div className="flex gap-3">
              <button className="flex-1 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 font-bold py-2.5 px-4 rounded-md shadow-sm transition text-sm">
                Request Changes
              </button>
              <button className="flex-1 bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 font-bold py-2.5 px-4 rounded-md shadow-sm transition text-sm">
                Reject
              </button>
            </div>
            <p className="text-center text-xs text-gray-400 flex items-center justify-center gap-1 mt-2">
              <ShieldCheck className="w-3.5 h-3.5" /> All actions are audit logged.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
