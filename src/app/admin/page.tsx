import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  BarChart3, 
  Users, 
  Settings, 
  LogOut,
  Target,
  Tractor,
  Activity,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-50 p-6 hidden md:flex flex-col gap-6 shadow-xl z-10 border-r border-slate-800">
        <div className="flex items-center gap-3 font-bold text-xl tracking-tight mb-4">
          <Settings className="h-6 w-6 text-indigo-400" />
          HQ Admin
        </div>
        <nav className="flex flex-col gap-2 flex-1">
          <Link href="/admin" className="p-3 rounded-xl bg-slate-800 flex items-center gap-3 text-white transition">
            <BarChart3 className="h-5 w-5" /> Analytics
          </Link>
          <Link href="/admin/users" className="p-3 rounded-xl flex items-center gap-3 text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition">
            <Users className="h-5 w-5" /> Manage Users
          </Link>
          <Link href="/admin/farms" className="p-3 rounded-xl flex items-center gap-3 text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition">
            <Tractor className="h-5 w-5" /> Registry
          </Link>
          <Link href="/admin/market" className="p-3 rounded-xl flex items-center gap-3 text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition">
            <Target className="h-5 w-5" /> Market Traffic
          </Link>
        </nav>
        <button className="p-3 rounded-xl flex items-center gap-3 text-red-400 hover:bg-red-950/30 transition mt-auto">
          <LogOut className="h-5 w-5" /> Sign Out
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10">
        <header className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">System Overview</h1>
          <div className="flex flex-col text-right">
            <span className="text-sm font-semibold text-slate-500">AgriBridge Admin</span>
            <span className="text-xs text-slate-400">Live Data Sync Active</span>
          </div>
        </header>

        {/* Admin KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: "Total Farmers", value: "1,248", change: "+12%", up: true },
            { label: "Active Buyers", value: "84", change: "+4%", up: true },
            { label: "Market Volume", value: "UGX 450M", change: "+24%", up: true },
            { label: "Pending Issues", value: "3", change: "-2", up: false, isNegativeMetric: true },
          ].map((kpi, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between">
              <p className="text-slate-500 text-sm font-medium mb-4">{kpi.label}</p>
              <div className="flex justify-between items-end">
                <span className="text-3xl font-black text-slate-800">{kpi.value}</span>
                <span className={`text-sm font-bold flex items-center gap-1 
                  ${kpi.up && !kpi.isNegativeMetric ? 'text-emerald-500' : 'text-slate-400'}
                  ${!kpi.up && kpi.isNegativeMetric ? 'text-emerald-500' : ''}
                  ${kpi.up && kpi.isNegativeMetric ? 'text-red-500' : ''}
                `}>
                  {kpi.up ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                  {kpi.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Split Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Regional Activity */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <Activity className="h-5 w-5 text-indigo-500" /> Platform Activity
              </h3>
              <Button variant="outline" size="sm" className="rounded-lg">View Full Report</Button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-semibold">
                  <tr>
                    <th className="px-4 py-3 rounded-tl-lg">Event</th>
                    <th className="px-4 py-3">Region</th>
                    <th className="px-4 py-3">Time</th>
                    <th className="px-4 py-3 rounded-tr-lg">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="px-4 py-4 font-medium text-slate-900">10 Tons Maize Listed</td>
                    <td className="px-4 py-4">Gulu</td>
                    <td className="px-4 py-4">10 min ago</td>
                    <td className="px-4 py-4"><span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-md text-xs font-bold">Processed</span></td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-slate-900">New Buyer Registration</td>
                    <td className="px-4 py-4">Kampala</td>
                    <td className="px-4 py-4">1 hour ago</td>
                    <td className="px-4 py-4"><span className="bg-amber-100 text-amber-700 px-2 py-1 rounded-md text-xs font-bold">Pending Auth</span></td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-slate-900">Training Session Completed</td>
                    <td className="px-4 py-4">Wakiso</td>
                    <td className="px-4 py-4">Yesterday</td>
                    <td className="px-4 py-4"><span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-md text-xs font-bold">Processed</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
            <h3 className="text-xl font-bold text-slate-800 mb-6">Quick Actions</h3>
            <div className="space-y-3">
              <Button className="w-full justify-start rounded-xl font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 shadow-none">
                <Users className="mr-3 h-5 w-5" /> Add Extension Officer
              </Button>
              <Button className="w-full justify-start rounded-xl font-semibold bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200 shadow-none">
                <BarChart3 className="mr-3 h-5 w-5" /> Generate Market Report
              </Button>
              <Button className="w-full justify-start rounded-xl font-semibold bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200 shadow-none">
                <Settings className="mr-3 h-5 w-5" /> System Settings
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
