/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Sidebar } from "./components/Sidebar";
import { MainContent } from "./components/MainContent";
import { Banner } from "./components/Banner";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8f8f8]">
      <Header />
      
      <div className="relative flex flex-col">
        {/* Banner - Full Width */}
        <Banner />
        
        {/* Main Content Container with Sidebar */}
        <div className="container mx-auto px-4 max-w-7xl relative">
             <div className="flex flex-col md:flex-row gap-6">
                 {/* Sidebar - Overlaps Banner on Desktop */}
                 <div className="w-full md:w-[280px] shrink-0 relative z-30 md:-mt-20">
                     <Sidebar />
                 </div>
                 
                 {/* Main Content */}
                 <div className="flex-1 min-w-0 pt-8">
                     <MainContent />
                 </div>
             </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
