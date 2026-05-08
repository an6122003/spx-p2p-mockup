import React from "react";
import { Sparkles, CheckCircle2, FileText, UploadCloud, Truck, Wrench, Shirt, AlertCircle, ShieldAlert, Plus, Trash2, GripVertical, Building2 } from "lucide-react";

export function CreateRequestView() {
  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto">
      {/* Progress */}
      <div className="flex items-center justify-center gap-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-brand-orange text-white text-xs font-bold flex items-center justify-center">1</div>
          <span className="font-semibold text-sm">Details</span>
        </div>
        <div className="w-32 h-[2px] bg-gray-200">
          <div className="w-1/2 h-full bg-brand-orange"></div>
        </div>
        <div className="flex items-center gap-2 text-gray-400">
          <div className="w-6 h-6 rounded-full bg-gray-200 text-gray-500 text-xs font-bold flex items-center justify-center">2</div>
          <span className="font-medium text-sm">Budget & Delivery</span>
        </div>
        <div className="w-32 h-[2px] bg-gray-200"></div>
        <div className="flex items-center gap-2 text-gray-400">
          <div className="w-6 h-6 rounded-full bg-gray-200 text-gray-500 text-xs font-bold flex items-center justify-center">3</div>
          <span className="font-medium text-sm">Review</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Form */}
        <div className="flex-1 min-w-0 bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-8">
          
          {/* Section 1: Basic Information */}
          <section>
            <div className="border-b border-gray-100 pb-2 mb-4">
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">1. Basic Information</h3>
            </div>
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2.5">Request Category <span className="text-red-500">*</span></label>
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { label: "Vehicle / Truck Rental", icon: Truck, active: false },
                    { label: "Equipment / Tools", icon: Wrench, active: false },
                    { label: "Uniforms / Devices", icon: Shirt, active: false },
                    { label: "Maintenance", icon: CheckCircle2, active: true },
                  ].map((type, i) => (
                    <div key={i} className={`border rounded-lg p-3 flex flex-col items-center justify-center text-center gap-2 cursor-pointer transition ${type.active ? 'border-brand-orange bg-orange-50/30 ring-1 ring-brand-orange relative text-brand-orange' : 'border-gray-200 hover:border-gray-300 bg-white text-gray-500'}`}>
                      <type.icon className={`w-5 h-5 ${type.active ? 'text-brand-orange' : 'text-gray-400'}`} />
                      <span className={`text-xs font-semibold ${type.active ? 'text-gray-900' : 'text-gray-500'}`}>{type.label}</span>
                      {type.active && <div className="absolute -bottom-2 -right-2 bg-brand-orange text-white rounded-full p-0.5"><CheckCircle2 className="w-3 h-3" /></div>}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-5">
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Request Title <span className="text-red-500">*</span></label>
                  <input type="text" defaultValue="Q3 Scheduled Fleet Maintenance - HCM Hub" className="w-full border border-gray-200 rounded-md p-2 text-sm outline-none focus:ring-1 focus:ring-brand-orange" placeholder="Enter a descriptive title" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Priority <span className="text-red-500">*</span></label>
                  <select className="w-full border border-gray-200 rounded-md p-2 text-sm outline-none focus:ring-1 focus:ring-brand-orange bg-white">
                    <option>Normal</option>
                    <option>High</option>
                    <option>Urgent</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Requesting Dept <span className="text-red-500">*</span></label>
                  <select className="w-full border border-gray-200 rounded-md p-2 text-sm outline-none focus:ring-1 focus:ring-brand-orange bg-gray-50">
                    <option>Linehaul Operations</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Target Location / Site <span className="text-red-500">*</span></label>
                  <select className="w-full border border-gray-200 rounded-md p-2 text-sm outline-none focus:ring-1 focus:ring-brand-orange bg-gray-50">
                    <option>HCM Hub 03</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Required By Date <span className="text-red-500">*</span></label>
                  <input type="date" defaultValue="2026-05-15" className="w-full border border-gray-200 rounded-md p-2 text-sm outline-none focus:ring-1 focus:ring-brand-orange bg-white" />
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Cost Allocation */}
          <section>
            <div className="border-b border-gray-100 pb-2 mb-4">
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">2. Cost Allocation</h3>
            </div>
            <div className="grid grid-cols-3 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Budget Type <span className="text-red-500">*</span></label>
                <select className="w-full border border-gray-200 rounded-md p-2 text-sm outline-none focus:ring-1 focus:ring-brand-orange bg-white">
                  <option>OPEX (Operational Expenditure)</option>
                  <option>CAPEX (Capital Expenditure)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Cost Center <span className="text-red-500">*</span></label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><Building2 className="w-4 h-4" /></span>
                  <input type="text" defaultValue="CC-LH-70192" className="w-full pl-9 border border-gray-200 rounded-md p-2 text-sm outline-none focus:ring-1 focus:ring-brand-orange bg-white" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Project Code (Optional)</label>
                <input type="text" placeholder="e.g. PRJ-2026-X" className="w-full border border-gray-200 rounded-md p-2 text-sm outline-none focus:ring-1 focus:ring-brand-orange bg-white" />
              </div>
            </div>
          </section>

          {/* Section 3: Line Items */}
          <section>
            <div className="border-b border-gray-100 pb-2 mb-4 flex items-center justify-between">
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">3. Line Items</h3>
              <button className="text-xs font-semibold text-brand-orange flex items-center gap-1 hover:bg-orange-50 px-2 py-1 rounded transition border border-orange-200 bg-orange-50/50">
                <Plus className="w-3.5 h-3.5" /> Add Item
              </button>
            </div>
            
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left bg-white">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200 text-xs text-gray-500 uppercase tracking-wider">
                      <th className="p-3 w-8"></th>
                      <th className="p-3 min-w-[200px]">Item / Description <span className="text-red-500">*</span></th>
                      <th className="p-3 min-w-[120px]">Category</th>
                      <th className="p-3 w-20">Qty <span className="text-red-500">*</span></th>
                      <th className="p-3 w-24">UOM <span className="text-red-500">*</span></th>
                      <th className="p-3 min-w-[130px]">Est. Unit Price</th>
                      <th className="p-3 min-w-[100px]">Tax</th>
                      <th className="p-3 min-w-[140px] text-right">Total (VND)</th>
                      <th className="p-3 w-10"></th>
                    </tr>
                  </thead>
                  <tbody className="text-sm divide-y divide-gray-100">
                    <tr className="group">
                      <td className="p-2 text-center text-gray-300 hover:text-gray-500 cursor-move"><GripVertical className="w-4 h-4 mx-auto" /></td>
                      <td className="p-2">
                        <textarea rows={1} className="w-full border border-gray-200 rounded p-1.5 text-xs outline-none focus:ring-1 focus:border-brand-orange resize-none" defaultValue="Comprehensive Engine Diagnostics & Repair"></textarea>
                      </td>
                      <td className="p-2">
                         <select className="w-full border border-gray-200 rounded p-1.5 text-xs outline-none focus:ring-1 bg-white focus:border-brand-orange text-gray-700">
                           <option>Maint. Service</option>
                         </select>
                      </td>
                      <td className="p-2">
                        <input type="number" defaultValue="3" className="w-full border border-gray-200 rounded p-1.5 text-xs outline-none focus:ring-1 focus:border-brand-orange text-gray-700" />
                      </td>
                      <td className="p-2">
                         <select className="w-full border border-gray-200 rounded p-1.5 text-xs outline-none focus:ring-1 bg-white focus:border-brand-orange text-gray-700">
                           <option>Unit(s)</option>
                           <option>Hour(s)</option>
                         </select>
                      </td>
                      <td className="p-2">
                        <input type="text" defaultValue="13,636,363" className="w-full border border-gray-200 rounded p-1.5 text-xs outline-none focus:ring-1 focus:border-brand-orange text-right text-gray-700" />
                      </td>
                      <td className="p-2">
                         <select className="w-full border border-gray-200 rounded p-1.5 text-xs outline-none focus:ring-1 bg-white focus:border-brand-orange text-gray-700">
                           <option>10% VAT</option>
                           <option>8% VAT</option>
                           <option>0%</option>
                         </select>
                      </td>
                      <td className="p-2 text-right font-medium text-gray-900 pr-3">
                        45,000,000
                      </td>
                      <td className="p-2 text-center text-red-300 hover:text-red-500 cursor-pointer">
                        <Trash2 className="w-4 h-4 mx-auto" />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="bg-gray-50 p-4 border-t border-gray-200 flex justify-end">
                <div className="w-72 space-y-2">
                   <div className="flex justify-between text-sm text-gray-600">
                     <span>Subtotal</span>
                     <span>40,909,089</span>
                   </div>
                   <div className="flex justify-between text-sm text-gray-600">
                     <span>Estimated Tax</span>
                     <span>4,090,911</span>
                   </div>
                   <div className="flex justify-between text-base font-bold text-gray-900 pt-3 mt-1 border-t border-gray-200">
                     <span>Total Estim. Budget</span>
                     <span className="text-brand-orange">₫45,000,000</span>
                   </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Justification & Compliance */}
          <section>
            <div className="border-b border-gray-100 pb-2 mb-4">
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">4. Justification & Preferences</h3>
            </div>
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Business Justification <span className="text-red-500">*</span></label>
                <textarea rows={3} className="w-full border border-gray-200 rounded-md p-3 text-sm outline-none focus:ring-1 focus:ring-brand-orange resize-none" defaultValue="Required to maintain 3x Hino 8-ton trucks for the upcoming high-season linehaul routes. Skipping maintenance will violate safety SLAs."></textarea>
                <p className="text-right text-xs text-gray-400 mt-1">134 / 500 characters</p>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Preferred Vendor (Optional)</label>
                  <input type="text" placeholder="e.g. ABC Fleet Services" className="w-full border border-gray-200 rounded-md p-2 text-sm outline-none focus:ring-1 focus:ring-brand-orange" />
                  <p className="text-xs text-gray-500 mt-1.5">Leave blank to let AI recommend best vendors.</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Delivery / Shipping Address</label>
                  <input type="text" defaultValue="HCM Hub 03 - 123 Logistics Way, District 9" className="w-full border border-gray-200 rounded-md p-2 text-sm outline-none focus:ring-1 focus:ring-brand-orange bg-gray-50" />
                </div>
              </div>
            </div>
          </section>

          {/* Section 5: Attachments */}
          <section>
            <div className="border-b border-gray-100 pb-2 mb-4">
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">5. Attachments</h3>
            </div>
            <div>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center text-center bg-gray-50/50 hover:bg-gray-50 transition cursor-pointer">
                <UploadCloud className="w-8 h-8 text-gray-400 mb-2" />
                <p className="text-sm font-medium text-brand-orange mb-1">Drag and drop files here or click to browse</p>
                <p className="text-xs text-gray-500">Quotes, Specs, Contracts (PDF, DOCX, XLSX, JPG up to 10MB)</p>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex items-center gap-3 border border-gray-200 rounded-md p-2 pr-3 bg-white shadow-sm w-max group">
                  <div className="bg-red-50 text-red-600 rounded p-1.5">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-900">Truck_Maintenance_Quote.pdf</p>
                    <p className="text-[10px] text-gray-500 mt-0.5">1.24 MB &bull; Uploaded moments ago</p>
                  </div>
                  <button className="text-gray-400 hover:text-red-500 ml-4 opacity-0 group-hover:opacity-100 transition"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          </section>

        </div>

        {/* AI Assist Sidebar */}
        <div className="w-[380px] shrink-0 space-y-4">
          <div className="bg-gradient-to-b from-indigo-50/80 to-white rounded-xl border border-indigo-100 shadow-sm overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-100 rounded-bl-full opacity-30 pointer-events-none"></div>
            <div className="p-5 border-b border-indigo-100/50">
               <h3 className="font-semibold text-indigo-900 flex items-center gap-2 text-lg">
                 <Sparkles className="w-5 h-5 text-indigo-500" />
                 AI Request Check
               </h3>
            </div>
            <div className="p-5 space-y-5 relative z-10">
              
              <div className="flex gap-4 items-start">
                <div className="mt-0.5 bg-indigo-100 text-indigo-600 p-1.5 rounded-md"><Truck className="w-4 h-4" /></div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-0.5">Category detected</p>
                  <p className="text-sm font-bold text-indigo-900">Vehicle Maintenance</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="mt-0.5 bg-emerald-100 text-emerald-600 p-1.5 rounded-md"><CheckCircle2 className="w-4 h-4" /></div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-0.5 flex justify-between">
                    Matching past request found
                    <span className="text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded font-bold">95% Match</span>
                  </p>
                  <p className="text-sm font-bold text-emerald-700 underline decoration-emerald-200 cursor-pointer mb-0.5">PR-2026-1184</p>
                  <p className="text-xs text-gray-500 leading-snug">Truck maintenance for HCM Hub 03</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="mt-0.5 bg-blue-100 text-blue-600 p-1.5 rounded-md"><FileText className="w-4 h-4" /></div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-0.5">Suggested budget code</p>
                  <p className="text-sm font-bold text-blue-600 underline decoration-blue-200 underline-offset-2 cursor-pointer">OPS-LH-MAINT</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="mt-0.5 bg-green-100 text-green-600 p-1.5 rounded-md"><CheckCircle2 className="w-4 h-4" /></div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-0.5">Budget pre-check</p>
                  <p className="text-sm font-bold text-green-700">Within approved spend limit.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="mt-0.5 bg-indigo-100 text-indigo-600 p-1.5 rounded-md"><CheckCircle2 className="w-4 h-4" /></div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-0.5">Duplicate / Conflict check</p>
                  <p className="text-sm font-medium text-indigo-900">No conflict found.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start pt-2 border-t border-indigo-100">
                 <div className="mt-0.5 bg-brand-orange/10 text-brand-orange p-1.5 rounded-md"><CheckCircle2 className="w-4 h-4" /></div>
                 <div>
                   <p className="text-xs font-semibold text-gray-500 mb-0.5">Approval route</p>
                   <p className="text-sm font-medium text-gray-800">
                     Linehaul Mgr &rarr; Procurement &rarr; Finance
                   </p>
                 </div>
              </div>

            </div>
          </div>
          
          {/* Warning Card */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex gap-3 shadow-sm relative overflow-hidden transition-opacity">
             <AlertCircle className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
             <div>
               <p className="text-xs font-bold text-yellow-800 mb-1">Potential Duplicate Detected</p>
               <p className="text-xs text-yellow-700 leading-snug">Similar request already submitted for HCM Hub 03 last week (PR-2026-1184). Please confirm this is a new request.</p>
             </div>
          </div>

          <div className="flex justify-end gap-3 mt-8">
            <button className="px-5 py-2.5 border border-gray-200 text-gray-700 font-semibold rounded-md shadow-sm hover:bg-gray-50 transition">Save Draft</button>
            <button className="px-6 py-2.5 bg-brand-orange text-white font-semibold rounded-md shadow-sm hover:bg-brand-orange-hover transition flex items-center gap-2">
              Continue
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Dummy ChevronRight since not imported easily above
function ChevronRight(props: any) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>; }
