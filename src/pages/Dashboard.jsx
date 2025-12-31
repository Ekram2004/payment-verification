import React, { useEffect, useState, useRef } from "react";
import { supabase } from "../services/supabaseClient";
import { useAuth } from "../context/AuthContext";
import { QRCodeCanvas } from "qrcode.react";
import {
  Download,
  Copy,
  ExternalLink,
  ShieldCheck,
  RefreshCcw,
} from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();
  const [merchant, setMerchant] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const qrRef = useRef();

  useEffect(() => {
    fetchMerchantData();
  }, [user]);

  const fetchMerchantData = async () => {
    try {
      setLoading(true);
      // 1. Fetch merchant profile
      const { data: profile, error: pError } = await supabase
        .from("merchants")
        .select("*")
        .eq("id", user.id)
        .single();

      if (pError) throw pError;
      setMerchant(profile);

      // 2. Fetch linked payment accounts
      const { data: payAccounts, error: aError } = await supabase
        .from("payment_accounts")
        .select("*")
        .eq("merchant_id", user.id);

      if (aError) throw aError;
      setAccounts(payAccounts);
    } catch (error) {
      console.error("Error fetching data:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const downloadQR = () => {
    const canvas = qrRef.current.querySelector("canvas");
    const pngUrl = canvas.toDataURL("image/png");
    const downloadLink = document.createElement("a");
    downloadLink.href = pngUrl;
    downloadLink.download = `${merchant.slug}-vpay-qr.png`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen font-bold text-blue-600">
        Loading Dashboard...
      </div>
    );

  const publicUrl = `${window.location.origin}/v/${merchant.slug}`;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Top Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              {merchant.business_name}
            </h1>
            <p className="text-sm text-gray-500">
              Welcome back, {merchant.name}
            </p>
          </div>
          {merchant.is_verified && (
            <div className="flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
              <ShieldCheck size={14} /> VERIFIED MERCHANT
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Account Management */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
                Your Payment Accounts
              </h2>
              <div className="space-y-4">
                {accounts.map((acc) => (
                  <div
                    key={acc.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">
                        {acc.provider}
                      </span>
                      <p className="font-mono font-bold text-gray-800">
                        {acc.account_number}
                      </p>
                      <p className="text-xs text-gray-500">
                        {acc.account_name}
                      </p>
                    </div>
                    <button className="text-blue-600 p-2 hover:bg-blue-50 rounded-lg">
                      <RefreshCcw size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Analytics Placeholder */}
            <div className="bg-blue-600 text-white rounded-3xl p-6 shadow-lg">
              <h3 className="font-semibold opacity-80 mb-1">
                Total Scans Today
              </h3>
              <p className="text-4xl font-bold">0</p>
              <p className="text-xs mt-4 opacity-70">
                Analytics are updated in real-time.
              </p>
            </div>
          </div>

          {/* Right: QR Code Generator */}
          <div className="bg-white rounded-3xl p-8 shadow-md border-2 border-blue-50 text-center">
            <h3 className="font-bold text-gray-800 mb-6">
              Your Verified QR Code
            </h3>

            <div
              ref={qrRef}
              className="bg-white p-4 inline-block rounded-2xl border-2 border-gray-100 mb-6"
            >
              <QRCodeCanvas
                value={publicUrl}
                size={200}
                level={"H"} // High error correction
                includeMargin={true}
              />
            </div>

            <div className="space-y-3">
              <button
                onClick={downloadQR}
                className="w-full bg-gray-900 text-white py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-black transition"
              >
                <Download size={18} /> Download for Print
              </button>

              <button
                onClick={() => navigator.clipboard.writeText(publicUrl)}
                className="w-full border-2 border-gray-200 text-gray-600 py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition"
              >
                <Copy size={18} /> Copy Link
              </button>

              <a
                href={`/v/${merchant.slug}`}
                target="_blank"
                className="inline-flex items-center gap-1 text-sm text-blue-600 mt-4 hover:underline"
              >
                Preview Public Page <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
