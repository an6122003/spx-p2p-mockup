import React from "react";
import { Search, Bell, HelpCircle } from "lucide-react";

interface TopbarProps {
  title: string;
}

export function Topbar({ title }: TopbarProps) {
  return (
    <header className="h-16 bg-white flex items-center justify-between px-8 border-b shadow-sm shrink-0">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
      </div>

      <div className="flex flex-1 max-w-xl mx-8">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search requests, POs, invoices, vendors..."
            className="w-full bg-gray-50 border border-gray-200 text-sm rounded-md pl-10 pr-16 py-2 outline-none focus:ring-1 focus:ring-brand-orange focus:border-brand-orange transition-all"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-400 bg-white border px-1.5 py-0.5 rounded shadow-sm">
            Ctrl + K
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4">
          <button className="relative text-gray-500 hover:text-gray-700 transition">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-brand-orange text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              12
            </span>
          </button>
          <button className="text-gray-500 hover:text-gray-700 transition">
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>
        <div className="h-8 w-px bg-gray-200"></div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-sm font-semibold text-gray-900 leading-tight">Nguyen Quoc An</div>
            <div className="text-xs text-brand-orange font-medium leading-tight">Procurement Manager</div>
          </div>
          <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden border">
            <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=f4f6f8`} alt="User avatar" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </header>
  );
}
