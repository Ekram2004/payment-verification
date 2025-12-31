import React, { useState } from "react";
import {
  CheckCircle2,
  Copy,
  Check,
  ShieldCheck,
  CreditCard,
} from "lucide-react";

const VerifiedProfile = ({ merchant }) => {
  const [copiedId, setCopiedId] = useState(null);

  // Mock data - In production, this comes from your Supabase DB
  const data = merchant || {
    business_name: "Maru Coffee & Pastry",
    owner_name: "Abebe Kebede",
    profile_image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Abebe",
    is_verified: true,
    accounts: [
      { provider: "telebirr", number: "0911223344", name: "Abebe Kebede" },
      { provider: "cbe", number: "1000123456789", name: "Maru Coffee PLC" },
    ],
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center p-4 font-sans">
      <div className="max-w-md w-full space-y-6">
        {/* Header Section */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center relative overflow-hidden">
          {data.is_verified && (
            <div className="absolute top-0 right-0 bg-green-500 text-white px-4 py-1 rounded-bl-2xl flex items-center gap-1 text-xs font-bold">
              <ShieldCheck size={14} /> VERIFIED
            </div>
          )}

          <img
            src={data.profile_image}
            alt="Business"
            className="w-24 h-24 rounded-full mx-auto border-4 border-white shadow-md mb-4"
          />
          <h1 className="text-2xl font-bold text-gray-800">
            {data.business_name}
          </h1>
          <p className="text-gray-500 text-sm">Owner: {data.owner_name}</p>

          <div className="mt-4 flex items-center justify-center gap-2 text-green-600 font-semibold bg-green-50 py-2 rounded-full">
            <CheckCircle2 size={18} />
            Identity Confirmed
          </div>
        </div>

        {/* Payment Methods Section */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest px-2">
            Official Accounts
          </h2>

          {data.accounts.map((acc) => (
            <div
              key={acc.provider}
              className={`bg-white rounded-2xl p-5 border-l-8 shadow-sm flex items-center justify-between group
                ${
                  acc.provider === "telebirr"
                    ? "border-[#E61D8C]"
                    : "border-[#00339B]"
                }`}
            >
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase">
                  {acc.provider}
                </p>
                <p className="text-lg font-mono font-bold text-gray-800">
                  {acc.number}
                </p>
                <p className="text-sm text-gray-500">{acc.name}</p>
              </div>

              <button
                onClick={() => copyToClipboard(acc.number, acc.provider)}
                className={`p-4 rounded-xl transition-all active:scale-95 
                  ${
                    copiedId === acc.provider
                      ? "bg-green-100 text-green-600"
                      : "bg-gray-100 text-gray-600"
                  }`}
              >
                {copiedId === acc.provider ? (
                  <Check size={24} />
                ) : (
                  <Copy size={24} />
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Safety Note */}
        <div className="text-center p-6 text-gray-400 text-xs">
          <p>Verified Pay ensures you never send money to the wrong person.</p>
          <p className="mt-1">© 2025 Verified Pay Ethiopia</p>
        </div>
      </div>
    </div>
  );
};

export default VerifiedProfile;
