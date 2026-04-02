import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Search, 
  ShoppingCart, 
  Filter, 
  Star,
  MapPin,
  Sprout,
  Leaf
} from "lucide-react";

const PRODUCTS = [
  { id: 1, name: "Premium White Maize", price: "UGX 1,200", unit: "kg", farmer: "Kisuule Farms", location: "Wakiso, Uganda", rating: 4.8, available: "5 Tons", image: "corn" },
  { id: 2, name: "Fresh Green Beans", price: "UGX 2,500", unit: "kg", farmer: "Nalubega Co-op", location: "Mukono, Uganda", rating: 4.9, available: "200 kg", image: "beans" },
  { id: 3, name: "Organic Cassava", price: "UGX 800", unit: "kg", farmer: "Ochola Farmhouse", location: "Gulu, Uganda", rating: 4.5, available: "1.5 Tons", image: "cassava" },
  { id: 4, name: "Robusta Coffee Beans", price: "UGX 6,500", unit: "kg", farmer: "Kigezi Coffee", location: "Kabale, Uganda", rating: 5.0, available: "500 kg", image: "coffee" },
];

export default function Marketplace() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Marketplace Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-emerald-950">
            <Sprout className="h-6 w-6 text-emerald-600" />
            <span className="hidden sm:inline">AgriMarket</span>
          </Link>

          <div className="flex-1 max-w-2xl relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
            <input 
              type="text" 
              placeholder="Search for crops, farmers, or regions..." 
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all outline-none bg-slate-50 focus:bg-white text-sm"
            />
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" className="relative p-2 rounded-full hidden sm:flex">
              <ShoppingCart className="h-6 w-6 text-slate-700" />
              <span className="absolute top-1 right-1 bg-emerald-600 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">2</span>
            </Button>
            <Button className="rounded-full">Buyer Login</Button>
          </div>
        </div>
      </header>

      {/* Main Browse Section */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-8 w-full flex gap-8">
        {/* Filters Sidebar */}
        <aside className="w-64 hidden lg:block flex-shrink-0">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 sticky top-24">
            <h2 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Filter className="h-4 w-4" /> Filters
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-3">Categories</h3>
                <div className="space-y-2 text-sm text-slate-600">
                  <label className="flex items-center gap-2 hover:text-emerald-700 cursor-pointer"><input type="checkbox" className="rounded text-emerald-600 focus:ring-emerald-500" /> Cereals & Grains</label>
                  <label className="flex items-center gap-2 hover:text-emerald-700 cursor-pointer"><input type="checkbox" className="rounded text-emerald-600 focus:ring-emerald-500" /> Legumes</label>
                  <label className="flex items-center gap-2 hover:text-emerald-700 cursor-pointer"><input type="checkbox" className="rounded text-emerald-600 focus:ring-emerald-500" /> Root Tubers</label>
                  <label className="flex items-center gap-2 hover:text-emerald-700 cursor-pointer"><input type="checkbox" className="rounded text-emerald-600 focus:ring-emerald-500" /> Cash Crops</label>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <h3 className="text-sm font-semibold text-slate-900 mb-3">Region</h3>
                <select className="w-full p-2 border border-slate-300 rounded-lg text-sm text-slate-600 outline-none focus:border-emerald-500">
                  <option>All Regions</option>
                  <option>Central (Wakiso, Mukono)</option>
                  <option>Northern (Gulu, Lira)</option>
                  <option>Western (Kabale, Mbarara)</option>
                </select>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-slate-800">Available Produce</h1>
            <span className="text-sm text-slate-500">Showing {PRODUCTS.length} results</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group">
                <div className="h-48 bg-slate-100 relative overflow-hidden flex items-center justify-center">
                  {/* Placeholder for the real image */}
                  <div className="absolute inset-0 bg-emerald-900/5 group-hover:bg-transparent transition-colors z-10" />
                  <Leaf className="h-16 w-16 text-emerald-200 absolute" />
                  <span className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 flex items-center gap-1 rounded-md text-xs font-bold text-slate-700 z-20">
                    <Star className="h-3 w-3 text-amber-400 fill-amber-400" /> {product.rating}
                  </span>
                </div>
                
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-lg text-slate-900 mb-1">{product.name}</h3>
                  <div className="flex items-center gap-1 text-slate-500 text-xs mb-4">
                    <MapPin className="h-3 w-3" /> {product.location} • By {product.farmer}
                  </div>
                  
                  <div className="flex items-end justify-between mt-auto pt-4 border-t border-slate-100">
                    <div>
                      <p className="text-xs text-slate-500 font-medium mb-1">Available: <span className="text-slate-800">{product.available}</span></p>
                      <p className="font-bold text-emerald-700 text-xl">{product.price}<span className="text-sm text-slate-500 font-normal"> / {product.unit}</span></p>
                    </div>
                    <Button size="sm" className="rounded-xl flex items-center gap-2">
                      Buy <ShoppingCart className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
