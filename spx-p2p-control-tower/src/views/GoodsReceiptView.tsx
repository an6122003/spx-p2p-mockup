import React from "react";
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Camera,
  UploadCloud,
  FileText,
  Truck,
  MapPin,
  Package,
  User,
  CalendarDays,
  ChevronRight,
  ShieldCheck,
  ImageIcon,
  Clock,
} from "lucide-react";
import { cn } from "../lib/utils";

export function GoodsReceiptView() {
  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto">
      {/* PO Context Banner */}
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-brand-orange text-white p-2 rounded-md">
            <Package className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-sm">Linked Purchase Order: PO-2026-8891</h3>
            <p className="text-xs text-gray-500 font-medium mt-0.5 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-brand-orange" />
              Awaiting goods receipt confirmation to proceed with invoice matching.
            </p>
          </div>
        </div>
        <div className="text-right flex flex-col items-end">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded font-semibold text-xs bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3.5 h-3.5" />
            Awaiting Receipt
          </span>
        </div>
      </div>

      <div className="flex gap-6 items-start">
        {/* Left Column */}
        <div className="flex-1 min-w-0 space-y-6">

          {/* PO Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900 text-lg">PO Summary</h3>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-3 gap-x-6 gap-y-4">
                {[
                  { label: "PO Number", value: "PO-2026-8891", icon: FileText, color: "text-blue-600", bg: "bg-blue-50" },
                  { label: "Vendor", value: "Vendor A", icon: User, color: "text-indigo-600", bg: "bg-indigo-50" },
                  { label: "Category", value: "Vehicle Maintenance", icon: Truck, color: "text-brand-orange", bg: "bg-orange-50" },
                  { label: "Expected Service", value: "3 trucks", icon: Package, color: "text-emerald-600", bg: "bg-emerald-50" },
                  { label: "Location", value: "HCM Hub 03", icon: MapPin, color: "text-purple-600", bg: "bg-purple-50" },
                  { label: "Expected Date", value: "15 May 2026", icon: CalendarDays, color: "text-rose-600", bg: "bg-rose-50" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className={cn("p-2 rounded-lg", item.bg)}>
                      <item.icon className={cn("w-4 h-4", item.color)} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{item.label}</p>
                      <p className="text-sm font-bold text-gray-900 mt-0.5">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Upload Evidence */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 text-lg">Upload Evidence</h3>
              <p className="text-xs text-gray-500 font-medium">Photo, scan, or service report</p>
            </div>
            <div className="p-5">
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-center bg-gray-50/50 hover:bg-gray-50 hover:border-brand-orange/40 transition cursor-pointer group">
                <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <UploadCloud className="w-8 h-8 text-brand-orange" />
                </div>
                <p className="text-sm font-semibold text-gray-900 mb-1">Drag and drop files here or click to browse</p>
                <p className="text-xs text-gray-500 mb-4">JPG, PNG, PDF, HEIC — up to 10 MB per file</p>
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-brand-orange text-white text-sm font-semibold rounded-md hover:bg-brand-orange-hover transition shadow-sm">
                    <Camera className="w-4 h-4" />
                    Capture from Camera
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-700 text-sm font-semibold rounded-md hover:bg-gray-50 transition shadow-sm">
                    <UploadCloud className="w-4 h-4" />
                    Browse Files
                  </button>
                </div>
              </div>

              {/* Uploaded files */}
              <div className="mt-4 space-y-2">
                {[
                  { name: "Service_Report_HCM03.pdf", size: "2.4 MB", type: "pdf", img: `${import.meta.env.BASE_URL}invoice.jpg` },
                  { name: "IMG_20260515_truck1.jpg", size: "3.1 MB", type: "img", img: `${import.meta.env.BASE_URL}truck1.jpg` },
                  { name: "IMG_20260515_truck2.jpg", size: "2.8 MB", type: "img", img: `${import.meta.env.BASE_URL}truck2.jpg` },
                ].map((file, i) => (
                  <div key={i} className="flex items-center gap-3 border border-gray-200 rounded-lg p-3 bg-white shadow-sm group">
                    <div className="w-10 h-10 rounded-md overflow-hidden shrink-0 border border-gray-200">
                      <img src={file.img} alt={file.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-900 truncate">{file.name}</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">{file.size} &bull; Uploaded moments ago</p>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PO vs Goods Receipt Check */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900 text-lg">PO vs Goods Receipt Check</h3>
            </div>
            <div className="p-0">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    <th className="p-4 pl-6 border-b border-gray-100">Check</th>
                    <th className="p-4 border-b border-gray-100">Result</th>
                    <th className="p-4 border-b border-gray-100 pr-6">Details</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {[
                    { check: "Vendor match", result: "Matched", details: "Vendor A confirmed on receipt", ok: true },
                    { check: "Quantity / scope", result: "Matched", details: "3 trucks serviced = 3 expected", ok: true },
                    { check: "Amount vs PO", result: "Matched", details: "₫43,000,000 = PO amount", ok: true },
                    { check: "Service date", result: "Matched", details: "15 May 2026 within schedule", ok: true },
                    { check: "Missing evidence", result: "None", details: "All required documents attached", ok: true },
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50 transition">
                      <td className="p-4 pl-6 font-medium text-gray-900 flex items-center gap-3">
                        <div className={cn("p-1.5 rounded-md", row.ok ? "bg-emerald-50 text-emerald-500" : "bg-orange-50 text-orange-500")}>
                          {row.ok ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                        </div>
                        {row.check}
                      </td>
                      <td className="p-4">
                        <span className={cn(
                          "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded font-semibold text-xs border",
                          row.ok ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-orange-50 text-orange-700 border-orange-200"
                        )}>
                          {row.ok ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                          {row.result}
                        </span>
                      </td>
                      <td className="p-4 pr-6 text-gray-500 text-xs font-mono">{row.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Exception Alert */}
          <div className="bg-rose-50 rounded-xl shadow-sm border border-rose-200 p-5 relative">
            <div className="flex gap-4 items-start">
              <AlertTriangle className="w-6 h-6 text-rose-500 shrink-0" />
              <div className="flex-1 grid grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-rose-700 font-semibold mb-1">PO Scope</p>
                  <p className="text-lg font-bold text-rose-600">3 trucks</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-gray-400 uppercase">vs</span>
                  <div>
                    <p className="text-xs text-gray-500 font-semibold mb-1">Receipt Evidence</p>
                    <p className="text-lg font-bold text-gray-900">2 trucks</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-rose-700 font-semibold mb-1">Difference</p>
                  <p className="text-sm font-bold text-rose-600 bg-rose-100 px-2 py-0.5 rounded w-max">1 truck missing</p>
                </div>
                <div>
                  <p className="text-xs text-gray-700 font-semibold mb-1">AI Suggestion</p>
                  <p className="text-xs font-medium text-gray-800">Confirm partial receipt or request vendor clarification</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column — AI Sidebar */}
        <div className="w-[380px] shrink-0 space-y-4">

          {/* AI Extraction Result */}
          <div className="bg-gradient-to-b from-indigo-50/80 to-white rounded-xl border border-indigo-100 shadow-sm overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-100 rounded-bl-full opacity-30 pointer-events-none"></div>
            <div className="p-5 border-b border-indigo-100/50">
              <h3 className="font-semibold text-indigo-900 flex items-center gap-2 text-lg">
                <Sparkles className="w-5 h-5 text-indigo-500" />
                AI Extraction Result
              </h3>
            </div>

            <div className="p-5 space-y-4 relative z-10">
              {[
                { label: "Service date detected", value: "15 May 2026", icon: CalendarDays, color: "text-blue-600", bg: "bg-blue-100" },
                { label: "Vendor name matched", value: "Vendor A", icon: User, color: "text-emerald-600", bg: "bg-emerald-100" },
                { label: "Quantity detected", value: "3 trucks serviced", icon: Truck, color: "text-indigo-600", bg: "bg-indigo-100" },
                { label: "Receipt amount", value: "₫43,000,000", icon: FileText, color: "text-brand-orange", bg: "bg-orange-100" },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className={cn("mt-0.5 p-1.5 rounded-md", item.bg, item.color)}>
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 mb-0.5">{item.label}</p>
                    <p className="text-sm font-bold text-gray-900">{item.value}</p>
                  </div>
                </div>
              ))}

              {/* Confidence Score */}
              <div className="flex gap-4 items-start pt-3 border-t border-indigo-100">
                <div className="mt-0.5 bg-emerald-100 text-emerald-600 p-1.5 rounded-md">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-gray-500 mb-1.5">Extraction confidence</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: "94%" }}></div>
                    </div>
                    <span className="text-sm font-black text-emerald-600">94%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-indigo-50/50 border-t border-indigo-100 flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
              <p className="text-xs text-gray-600 leading-snug">
                <span className="font-semibold text-indigo-900">Photo/scan → AI extraction → GR auto-creation.</span>{" "}
                Discrepancies checked against PO for human confirmation.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 space-y-3">
            <h4 className="font-semibold text-gray-900 mb-3 border-b border-gray-100 pb-3">Actions</h4>
            <button className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white font-bold py-2.5 px-4 rounded-md shadow-sm transition flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              Confirm Goods Receipt
            </button>
            <button className="w-full bg-white border border-amber-300 text-amber-700 hover:bg-amber-50 font-semibold py-2.5 px-4 rounded-md shadow-sm transition text-sm flex items-center justify-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Confirm Partial Receipt
            </button>
            <div className="flex gap-3">
              <button className="flex-1 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold py-2 px-4 rounded-md shadow-sm transition text-sm">
                Request Clarification
              </button>
              <button className="flex-1 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold py-2 px-4 rounded-md shadow-sm transition text-sm flex items-center justify-center gap-1.5">
                Procurement Review
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
