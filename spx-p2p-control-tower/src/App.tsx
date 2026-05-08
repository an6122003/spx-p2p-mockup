import React, { useState } from 'react';
import { Sidebar, type ViewType } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { DashboardView } from './views/DashboardView';
import { CreateRequestView } from './views/CreateRequestView';
import { VendorRecommendationView } from './views/VendorRecommendationView';
import { QuoteComparisonView } from './views/QuoteComparisonView';
import { ApprovalReviewView } from './views/ApprovalReviewView';
import { InvoiceMatchingView } from './views/InvoiceMatchingView';
import { ExceptionReviewView } from './views/ExceptionReviewView';

const VIEW_TITLES: Record<ViewType, string> = {
  overview: "SPX P2P Control Tower",
  requests: "Create Purchase Request",
  vendors: "Recommended Vendors",
  rfq: "RFQ & Quote Comparison",
  contracts: "Approval & PO Generation",
  po_lifecycle: "PO Lifecycle",
  invoices: "Invoice Matching Review",
  exceptions: "Exception Review Queue"
};

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('overview');

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#F4F6F8]">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title={VIEW_TITLES[currentView]} />
        <main className="flex-1 overflow-auto p-8 border-l border-gray-200 shadow-inner">
          <div className="mx-auto w-full max-w-7xl">
            {currentView === 'overview' && <DashboardView />}
            {currentView === 'requests' && <CreateRequestView />}
            {currentView === 'vendors' && <VendorRecommendationView />}
            {currentView === 'rfq' && <QuoteComparisonView />}
            {currentView === 'contracts' && <ApprovalReviewView />}
            {currentView === 'po_lifecycle' && <div className="text-center p-20 text-gray-400">PO Lifecycle tracking screen pending</div>}
            {currentView === 'invoices' && <InvoiceMatchingView />}
            {currentView === 'exceptions' && <ExceptionReviewView />}
          </div>
        </main>
      </div>
    </div>
  );
}


