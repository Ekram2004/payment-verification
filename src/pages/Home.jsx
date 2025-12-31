import React from "react";
import { ShieldCheck, Smartphone, Zap, CheckCircle } from "lucide-react";

const LandingPage = () => {
  return (
    <div className="bg-white text-gray-900 font-sans">
      {/* Hero Section */}
      <section className="px-6 py-16 text-center bg-gradient-to-b from-blue-50 to-white">
        <div className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-bold mb-6">
          Now Live in Ethiopia 🇪🇹
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
          Stop Payment Scams with{" "}
          <span className="text-blue-600">Verified Pay</span>
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          The easiest way for Ethiopian small businesses to share Telebirr and
          CBE details. Zero typos, 100% trust.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg hover:bg-blue-700 transition">
            Get Your Verified QR
          </button>
          <button className="bg-white border-2 border-gray-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-50 transition">
            View Demo
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-3 gap-12 text-center">
        <div className="space-y-4">
          <div className="bg-pink-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto text-pink-600">
            <ShieldCheck size={32} />
          </div>
          <h3 className="text-xl font-bold">Trusted Verification</h3>
          <p className="text-gray-500">
            Customers see your photo and official business name before they pay.
          </p>
        </div>
        <div className="space-y-4">
          <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto text-blue-600">
            <Zap size={32} />
          </div>
          <h3 className="text-xl font-bold">One-Tap Copy</h3>
          <p className="text-gray-500">
            No more manual typing. Customers copy your account number with one
            click.
          </p>
        </div>
        <div className="space-y-4">
          <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto text-green-600">
            <Smartphone size={32} />
          </div>
          <h3 className="text-xl font-bold">No App Needed</h3>
          <p className="text-gray-500">
            Works directly in the mobile browser. Your customers scan and verify
            instantly.
          </p>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
