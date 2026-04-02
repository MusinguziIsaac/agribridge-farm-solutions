import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sprout, BarChart, ShoppingCart, ArrowRight, ShieldCheck, MapPin } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navbar View */}
      <header className="absolute inset-x-0 top-0 z-50">
        <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
          <div className="flex lg:flex-1">
            <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-2">
              <Sprout className="h-8 w-8 text-emerald-600" />
              <span className="font-bold text-xl tracking-tight text-emerald-950">AgriBridge</span>
            </Link>
          </div>
          <div className="hidden lg:flex lg:gap-x-12">
            <Link href="#features" className="text-sm font-semibold leading-6 text-gray-900 hover:text-emerald-600 transition">Services</Link>
            <Link href="#market" className="text-sm font-semibold leading-6 text-gray-900 hover:text-emerald-600 transition">Marketplace</Link>
            <Link href="#impact" className="text-sm font-semibold leading-6 text-gray-900 hover:text-emerald-600 transition">Our Impact</Link>
          </div>
          <div className="flex flex-1 justify-end items-center gap-4">
            <Link href="/auth/login" className="text-sm font-semibold leading-6 text-gray-900 hidden sm:block hover:text-emerald-600">
              Log in
            </Link>
            <Button asChild className="rounded-full">
              <Link href="/auth/register">Get Started</Link>
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <div className="relative isolate px-6 pt-14 lg:px-8 overflow-hidden">
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#86efac] to-[#059669] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" />
        </div>
        
        <div className="mx-auto max-w-4xl py-32 sm:py-48 lg:py-56 text-center">
          <div className="hidden sm:mb-8 sm:flex sm:justify-center">
            <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-600 ring-1 ring-gray-900/10 hover:ring-gray-900/20 shadow-sm bg-white/50 backdrop-blur-sm">
              Announcing our new Market Linkage program. <Link href="#" className="font-semibold text-emerald-600"><span className="absolute inset-0" aria-hidden="true" />Read more <span aria-hidden="true">&rarr;</span></Link>
            </div>
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-7xl">
            Empowering <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-500">Farmers,</span><br/> Connecting Markets.
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
            AgriBridge Farm Solutions provides expert agricultural advisory, dynamic farm planning, and direct market linkage for farmers across Uganda.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button size="lg" className="rounded-full text-md h-12 px-8 flex items-center gap-2">
              Join the Network <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" className="rounded-full text-md h-12 px-8 border-gray-300 text-gray-700 hover:text-emerald-700 hover:border-emerald-600 bg-white">
              Explore Marketplace
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="py-24 bg-slate-50 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-emerald-600">Comprehensive Solutions</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Everything you need to scale your farm</p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Our digital platform brings agronomic expertise and market access directly to your fingertips.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {[
                {
                  title: 'Farm Planning & Advisory',
                  description: 'Get tailored seasonal plans, crop recommendations, and timeline management from expert extension officers.',
                  icon: BarChart,
                },
                {
                  title: 'Market Linkage',
                  description: 'List your produce and connect directly with verified buyers, eliminating middlemen and increasing profits.',
                  icon: ShoppingCart,
                },
                {
                  title: 'Training & Outreach',
                  description: 'Access digital training materials, attend workshops, and improve your farming techniques.',
                  icon: ShieldCheck,
                },
              ].map((feature) => (
                <div key={feature.title} className="flex flex-col items-start bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="rounded-2xl bg-emerald-100 p-4 mb-6">
                    <feature.icon className="h-6 w-6 text-emerald-700" aria-hidden="true" />
                  </div>
                  <dt className="text-xl font-semibold leading-7 text-gray-900">
                    {feature.title}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">{feature.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </main>
  );
}
