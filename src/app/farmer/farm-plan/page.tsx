"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Sprout, 
  Leaf, 
  Calendar,
  CheckCircle2,
  Circle,
  Plus
} from "lucide-react";

export default function FarmPlan() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar sidebar placeholder (Simplified for this file) */}
      <aside className="w-64 bg-emerald-900 text-slate-50 p-6 hidden md:flex flex-col gap-6 shadow-2xl z-10 border-r border-emerald-800">
        <div className="flex items-center gap-3 font-bold text-xl tracking-tight mb-8">
          <Sprout className="h-8 w-8 text-emerald-400" />
          AgriBridge
        </div>
        <nav className="flex flex-col gap-2">
          <Link href="/farmer" className="p-3 rounded-lg text-emerald-200 hover:bg-emerald-800 transition">Overview</Link>
          <Link href="/farmer/farm-plan" className="p-3 rounded-lg bg-emerald-800/50 text-emerald-100 font-semibold flex flex-col gap-1 transition">
            Farm Plan
            <span className="text-xs text-emerald-400 font-normal">Season 26B Active</span>
          </Link>
          <Link href="/farmer/market" className="p-3 rounded-lg text-emerald-200 hover:bg-emerald-800 transition">My Products</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 lg:p-12 overflow-y-auto">
        <header className="flex justify-between items-end mb-10 border-b border-slate-200 pb-6">
          <div>
            <span className="text-emerald-600 font-bold tracking-wider text-xs uppercase mb-1 block">Active Plan</span>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Maize Cultivation - Season 26B</h1>
            <p className="text-slate-500 mt-2">Target Yield: 4,000 kg • Assigned Officer: Juliet N.</p>
          </div>
          <Button variant="default" className="hidden sm:flex gap-2 rounded-xl h-11 px-6 shadow-md border border-emerald-500">
            <Plus className="h-4 w-4" /> Log New Activity
          </Button>
        </header>

        {/* Timeline View */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 mb-8 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Calendar className="w-64 h-64 text-emerald-900" />
          </div>
          
          <h3 className="text-xl font-bold text-slate-800 mb-8 relative z-10">Cultivation Timeline</h3>
          
          <div className="relative pl-6 sm:pl-8 border-l-[3px] border-emerald-100 space-y-8 z-10">
            
            {/* Step 1: Completed */}
            <div className="relative">
              <span className="absolute -left-[45px] sm:-left-[53px] bg-emerald-500 text-white rounded-full p-1 ring-4 ring-white">
                <CheckCircle2 className="w-5 h-5" />
              </span>
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 block">Week 1-2 (Completed)</span>
                <h4 className="text-lg font-bold text-slate-800">Land Preparation & Tilling</h4>
                <p className="text-slate-600 mt-1 flex-1">Cleared weed and deep-tilled the secondary block. Added initial organic compost layer.</p>
              </div>
            </div>

            {/* Step 2: In Progress */}
            <div className="relative">
              <span className="absolute -left-[45px] sm:-left-[53px] bg-emerald-100 text-emerald-600 rounded-full p-1 ring-4 ring-white shadow-sm border-2 border-emerald-500">
                <Circle className="w-5 h-5 fill-emerald-500/20" />
              </span>
              <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-100 mt-[-12px]">
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-1 block">Week 3-4 (Current)</span>
                <h4 className="text-lg font-bold text-slate-900">Seed Spacing & Planting</h4>
                <p className="text-emerald-800/80 mt-1 text-sm">Action required: Ensure 75cm between rows and 30cm between plants. Use drought-resistant Longe 5 maize variety.</p>
                <div className="mt-4 flex gap-3">
                  <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">Mark as Completed</Button>
                  <Button size="sm" variant="outline" className="border-emerald-200 text-emerald-700 bg-white">Ask Officer</Button>
                </div>
              </div>
            </div>

            {/* Step 3: Upcoming */}
            <div className="relative opacity-60">
              <span className="absolute -left-[45px] sm:-left-[53px] bg-slate-100 text-slate-400 rounded-full p-1 ring-4 ring-white">
                <Circle className="w-5 h-5" />
              </span>
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 block">Week 6-8 (Upcoming)</span>
                <h4 className="text-lg font-bold text-slate-800">Top Dressing & Weeding</h4>
                <p className="text-slate-600 mt-1 flex-1">First application of Nitrogen-rich fertilizer and manual weeding to reduce resource competition.</p>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
