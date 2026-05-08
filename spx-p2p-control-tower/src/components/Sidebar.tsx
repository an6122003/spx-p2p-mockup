import React from "react";
import {
  FileText,
  Users,
  FileSignature,
  FileCheck2,
  PackageCheck,
  Receipt,
  LayoutDashboard,
  BarChart2,
  LineChart,
  Settings,
  ChevronLeft,
  Workflow,
  ShieldCheck,
  Database,
  AlertTriangle
} from "lucide-react";
import { cn } from "../lib/utils";

export type ViewType =
  | "overview"
  | "requests"
  | "vendors"
  | "rfq"
  | "contracts"
  | "po_lifecycle"
  | "invoices"
  | "exceptions";

interface SidebarProps {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
}

export function Sidebar({ currentView, setCurrentView }: SidebarProps) {
  const menuSections = [
    {
      items: [{ id: "overview", label: "Overview", icon: LayoutDashboard }],
    },
    {
      label: "PROCURE TO PAY",
      items: [
        { id: "requests", label: "Requests", icon: FileText },
        { id: "rfq", label: "RFQ & Quotes", icon: FileCheck2 },
        { id: "vendors", label: "Vendors", icon: Users },
        { id: "contracts", label: "Approvals & POs", icon: FileSignature },
        { id: "po_lifecycle", label: "Goods Receipt", icon: PackageCheck },
        { id: "invoices", label: "Invoices & Payments", icon: Receipt },
        { id: "exceptions", label: "Exceptions", icon: AlertTriangle },
      ],
    },
    {
      label: "ANALYTICS",
      items: [
        { id: "spend", label: "Spend Analysis", icon: BarChart2 },
        { id: "performance", label: "Performance", icon: LineChart },
      ],
    },
    {
      label: "CONFIGURATION",
      items: [
        { id: "workflows", label: "Workflows", icon: Workflow },
        { id: "policies", label: "Policies", icon: ShieldCheck },
        { id: "master", label: "Master Data", icon: Database },
      ],
    },
  ];

  return (
    <aside className="w-[260px] flex-shrink-0 bg-brand-dark min-h-screen flex flex-col text-gray-300">
      <div className="py-6 flex flex-col items-center justify-center border-b border-gray-800 relative">
        {/* Main Logo Container */}
        <div className="relative flex items-center justify-center w-full px-5 mb-1 mt-2">
          <div className="bg-white/95 w-full py-4 px-3 rounded-2xl flex flex-col items-center shadow-lg border border-white/20">
            <img src={`${import.meta.env.BASE_URL}main-logo.png`} alt="Main Logo" className="w-full max-w-[170px] h-auto object-contain" />
          </div>
        </div>
      </div>

      <div className="px-5 py-4 border-b border-gray-800 cursor-pointer hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
        <ChevronLeft className="w-4 h-4" />
        Back to Shopee Express
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
        {menuSections.map((sec, idx) => (
          <div key={idx}>
            {sec.label && (
              <p className="px-3 text-xs font-semibold text-gray-500 mb-2 tracking-wider">
                {sec.label}
              </p>
            )}
            <ul className="space-y-1">
              {sec.items.map((item) => {
                const isActive = currentView === item.id;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => setCurrentView(item.id as ViewType)}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                        isActive
                          ? "bg-brand-orange text-white"
                          : "hover:bg-gray-800 hover:text-white"
                      )}
                    >
                      <item.icon className={cn("w-4 h-4", isActive ? "text-white" : "text-gray-400")} />
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-gray-800">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-800 hover:text-white transition-colors">
          <Settings className="w-4 h-4 text-gray-400" />
          Settings
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-800 hover:text-white transition-colors">
          <ChevronLeft className="w-4 h-4 text-gray-400" />
          Collapse
        </button>
      </div>
    </aside>
  );
}
