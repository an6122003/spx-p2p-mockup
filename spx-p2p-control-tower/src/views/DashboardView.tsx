import React from "react";
import { 
  FileText, UserCheck, ShoppingBag, AlertTriangle, BadgeDollarSign,
  ChevronRight, Sparkles, User, Clock, CheckCircle2, TrendingUp, AlertOctagon, TrendingDown 
} from "lucide-react";

export function DashboardView() {
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      {/* KPI Cards */}
      <div className="grid grid-cols-6 gap-4">
        {[
          { label: "Open Requests", value: "248", icon: FileText, change: "+12", trendUp: true, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Pending Approval", value: "37", icon: UserCheck, change: "-5", trendUp: false, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "PO Pending Vendor", value: "21", icon: ShoppingBag, change: "+2", trendUp: true, color: "text-indigo-600", bg: "bg-indigo-50" },
          { label: "Forecasted Spend", value: "₫8.4B", icon: TrendingUp, change: "On Track", neutral: true, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Risk Exposure", value: "₫620M", icon: AlertOctagon, change: "High", negative: true, color: "text-rose-600", bg: "bg-rose-50" },
          { label: "AI-Flagged Exceptions", value: "79", icon: AlertTriangle, change: "-12%", trendUp: false, positive: true, color: "text-orange-600", bg: "bg-orange-50" }
        ].map((kpi, i) => (
          <div key={i} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col relative overflow-hidden group hover:border-gray-200 transition">
            <div className={`p-2.5 rounded-lg ${kpi.bg} w-max mb-3 group-hover:scale-105 transition-transform`}>
              <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
            </div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">{kpi.label}</p>
            <div className="mt-2 flex items-baseline gap-2">
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">{kpi.value}</h2>
            </div>
            <p className="mt-2 text-xs font-medium flex items-center gap-1 text-gray-400">
               {kpi.neutral ? (
                 <span className="text-gray-500">{kpi.change}</span>
               ) : kpi.negative ? (
                 <span className="text-rose-500 font-semibold flex items-center"><TrendingUp className="w-3 h-3 mr-0.5" /> {kpi.change}</span>
               ) : kpi.positive ? (
                 <span className="text-emerald-500 font-semibold">{kpi.change}</span>
               ) : (
                 <span className={kpi.trendUp ? 'text-emerald-500' : 'text-gray-500'}>{kpi.change}</span>
               )}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* My Tasks */}
        <div className="col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 text-lg">My Tasks</h3>
            <button className="text-sm text-brand-orange font-medium hover:underline">View all tasks</button>
          </div>
          <div className="p-0 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <th className="p-4 border-b border-gray-100 pl-6">Task</th>
                  <th className="p-4 border-b border-gray-100">Owner</th>
                  <th className="p-4 border-b border-gray-100">Status</th>
                  <th className="p-4 border-b border-gray-100">SLA</th>
                  <th className="p-4 border-b border-gray-100 w-8"></th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  { task: "Approve truck maintenance request", req: "REQ-2024-0518", owner: "Linehaul", status: "Needs approval", sla: "6h left", prio: "High", icon: FileText },
                  { task: "Review vendor quote mismatch", req: "RFQ-2024-0342", owner: "Procurement", status: "Needs review", sla: "1 day", prio: "Med", icon: Search },
                  { task: "Resolve invoice discrepancy", req: "INV-2031", owner: "Finance AP", status: "Investigation", sla: "4h left", prio: "High", icon: AlertTriangle },
                  { task: "Approve PO with no contract", req: "PO-2024-1198", owner: "Procurement", status: "Needs approval", sla: "1 day", prio: "Med", icon: FileCheck },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50 transition">
                    <td className="p-4 pl-6 flex items-center gap-3">
                       <div className="p-2 bg-gray-50 rounded-md border text-gray-400">
                         {row.req.includes('INV') ? <AlertTriangle className="w-4 h-4 text-orange-400" /> : <FileText className="w-4 h-4" />}
                       </div>
                       <div>
                         <p className="font-semibold text-gray-900">{row.task}</p>
                         <p className="text-xs text-gray-500 font-mono mt-0.5">{row.req}</p>
                       </div>
                    </td>
                    <td className="p-4 text-gray-600 font-medium">{row.owner}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold ${
                        row.status.includes('approval') ? 'bg-blue-50 text-blue-600' :
                        row.status.includes('review') ? 'bg-orange-50 text-orange-600' :
                        'bg-purple-50 text-purple-600'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1.5 font-medium text-gray-600">
                        <Clock className={`w-3.5 h-3.5 ${row.prio === 'High' ? 'text-red-500' : 'text-gray-400'}`} />
                        <span className={row.prio === 'High' ? 'text-red-500 font-semibold' : ''}>{row.sla}</span>
                      </div>
                    </td>
                    <td className="p-4 text-gray-400 hover:text-gray-900 cursor-pointer text-right">
                      <ChevronRight className="w-4 h-4 inline" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Alerts */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col h-[400px]">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white">
            <h3 className="font-semibold text-gray-900 text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-orange" />
              AI Alerts
            </h3>
            <button className="text-sm text-brand-orange font-medium hover:underline">View all alerts</button>
          </div>
          <div className="p-5 space-y-4 overflow-y-auto">
            {[
              { title: "Duplicate invoice re-submitted", desc: "Same vendor submitted INV-2031 twice.", time: "10m ago", icon: AlertTriangle, color: "text-rose-500", bg: "bg-rose-50 border-rose-100" },
              { title: "Vendor quote 18% above benchmark", desc: "Category: Vehicle Maintenance. Vendor ABC.", time: "35m ago", icon: TrendingUp, color: "text-orange-500", bg: "bg-orange-50 border-orange-100" },
              { title: "Contract clause risk detected", desc: "Abnormal liability clause found for review.", time: "1h ago", icon: AlertOctagon, color: "text-yellow-600", bg: "bg-yellow-50 border-yellow-100" },
              { title: "PO nearing expiry without goods receipt", desc: "PO-8891 expires in 2 days. No receipt recorded.", time: "2h ago", icon: Clock, color: "text-blue-500", bg: "bg-blue-50 border-blue-100" },
              { title: "Spend forecast risk", desc: "Maintenance spend trending above monthly baseline.", time: "3h ago", icon: TrendingDown, color: "text-indigo-500", bg: "bg-indigo-50 border-indigo-100" },
            ].map((alert, i) => (
              <div key={i} className="flex gap-4 group cursor-pointer pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border shrink-0 mt-0.5 ${alert.bg}`}>
                  <alert.icon className={`w-4 h-4 ${alert.color}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold text-gray-900 text-sm group-hover:text-brand-orange transition-colors">{alert.title}</h4>
                    <span className="text-xs text-gray-400 whitespace-nowrap">{alert.time}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 leading-snug">{alert.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Dummy lucide icons not imported above
function Search(props: any) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>; }
function FileCheck(props: any) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/></svg>; }

