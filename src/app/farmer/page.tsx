import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Sprout, 
  MapPin, 
  CloudRain, 
  Leaf, 
  ArrowRight,
  TrendingUp,
  Store,
  BookOpen
} from "lucide-react";

export default function FarmerDashboard() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar sidebar placeholder */}
      <aside className="w-64 bg-emerald-900 text-slate-50 p-6 hidden md:flex flex-col gap-8 shadow-2xl z-10">
        <div className="flex items-center gap-3 font-bold text-xl tracking-tight">
          <Sprout className="h-8 w-8 text-emerald-400" />
          AgriBridge
        </div>
        <nav className="flex flex-col gap-2">
          <Link href="/farmer" className="p-3 rounded-lg bg-emerald-800/50 flex items-center gap-3 text-emerald-100 hover:bg-emerald-800 transition">
            <TrendingUp className="h-5 w-5" /> Overview
          </Link>
          <Link href="/farmer/farm-plan" className="p-3 rounded-lg flex items-center gap-3 text-emerald-200 hover:bg-emerald-800 transition">
            <Leaf className="h-5 w-5" /> Farm Plan
          </Link>
          <Link href="/farmer/market" className="p-3 rounded-lg flex items-center gap-3 text-emerald-200 hover:bg-emerald-800 transition">
            <Store className="h-5 w-5" /> My Products
          </Link>
          <Link href="/farmer/training" className="p-3 rounded-lg flex items-center gap-3 text-emerald-200 hover:bg-emerald-800 transition">
            <BookOpen className="h-5 w-5" /> Training
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 lg:p-12 overflow-y-auto">
        <header className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Welcome back, Kisuule.</h1>
            <p className="text-slate-500 mt-1 flex items-center gap-2">
              <MapPin className="h-4 w-4" /> Wakiso, Uganda • Your farm is looking healthy today.
            </p>
          </div>
          <Button variant="default" className="hidden sm:flex gap-2 rounded-xl">
            <CloudRain className="h-4 w-4" /> Check Weather
          </Button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            { label: "Active Crops", value: "3", desc: "Maize, Beans, Cassava" },
            { label: "Est. Harvest Revenue", value: "UGX 4.2M", desc: "+12% from last season" },
            { label: "Pending Market Orders", value: "2", desc: "Require your confirmation" },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-3xl p-6 shadow-sm border border-emerald-100/50 hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-emerald-50 opacity-50 group-hover:scale-150 transition-transform duration-700 ease-out" />
              <p className="text-emerald-700 font-semibold mb-1 relative z-10">{stat.label}</p>
              <p className="text-3xl font-bold text-slate-800 mb-2 relative z-10">{stat.value}</p>
              <p className="text-sm text-slate-500 relative z-10">{stat.desc}</p>
            </div>
          ))}
        </div>

        {/* Action Widgets */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upcoming Advisory */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 relative overflow-hidden">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Leaf className="h-5 w-5 text-emerald-500" /> Current Action Plan
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
                <div className="bg-white p-2 rounded-xl shadow-sm text-emerald-600 font-bold">Today</div>
                <div>
                  <h4 className="font-semibold text-slate-800">Apply Organic Fertilizer</h4>
                  <p className="text-slate-600 text-sm mt-1">Recommended by Extension Officer Namukasa.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="bg-white p-2 rounded-xl shadow-sm text-slate-500 font-bold">12 May</div>
                <div>
                  <h4 className="font-semibold text-slate-800">Weeding Session - Block A</h4>
                  <p className="text-slate-600 text-sm mt-1">Prepare your maize plot before the heavy rains.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Training & Updates */}
          <div className="bg-gradient-to-br from-slate-900 to-emerald-950 rounded-3xl p-8 shadow-lg text-white">
            <h3 className="text-xl font-bold mb-2">Upcoming Workshop</h3>
            <p className="text-emerald-200 text-sm mb-6">Post-Harvest Handling & Storage</p>
            
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 mb-6 border border-white/20">
              <p className="text-sm">Learn modern techniques to protect your grain from pests and mold, ensuring premium prices on the marketplace.</p>
            </div>
            
            <Button variant="outline" className="w-full rounded-xl bg-transparent border-emerald-400 text-emerald-300 hover:bg-emerald-400 hover:text-emerald-950">
              Register for Virtual Event <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
