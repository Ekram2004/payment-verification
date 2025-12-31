import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabaseClient";
import { useAuth } from "../context/AuthContext";
import { Store, Hash, CreditCard, Smartphone } from "lucide-react";

const Onboarding = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    businessName: "",
    slug: "",
    ownerName: "",
    telebirr: "",
    cbe: "",
  });

  // Automatically generate slug from business name
  const handleNameChange = (e) => {
    const name = e.target.value;
    const slug = name
      .toLowerCase()
      .replace(/ /g, "-")
      .replace(/[^\w-]+/g, "");
    setFormData({ ...formData, businessName: name, slug: slug });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Insert into 'merchants' table
      const { error: merchantError } = await supabase.from("merchants").insert([
        {
          id: user.id, // Linking to Auth ID
          name: formData.ownerName,
          business_name: formData.businessName,
          slug: formData.slug,
          is_verified: false,
        },
      ]);

      if (merchantError) throw merchantError;

      // 2. Insert payment accounts
      const accounts = [
        {
          merchant_id: user.id,
          provider: "telebirr",
          account_name: formData.ownerName,
          account_number: formData.telebirr,
        },
        {
          merchant_id: user.id,
          provider: "cbe",
          account_name: formData.businessName,
          account_number: formData.cbe,
        },
      ];

      const { error: accountsError } = await supabase
        .from("payment_accounts")
        .insert(accounts);

      if (accountsError) throw accountsError;

      navigate("/dashboard");
    } catch (error) {
      alert("Error saving profile: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto my-10 p-8 bg-white rounded-3xl shadow-sm border">
      <h1 className="text-2xl font-bold mb-6">Complete Your Profile</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-2">
            <Store size={16} /> Business Name
          </label>
          <input
            required
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="e.g. Maru Coffee"
            onChange={handleNameChange}
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-2">
            <Hash size={16} /> Your Public Link
          </label>
          <div className="flex items-center bg-gray-50 border rounded-xl px-3">
            <span className="text-gray-400 text-sm">vpay.et/v/</span>
            <input
              required
              className="bg-transparent p-3 outline-none flex-grow"
              value={formData.slug}
              onChange={(e) =>
                setFormData({ ...formData, slug: e.target.value })
              }
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-2">
              <Smartphone size={16} /> Telebirr Number
            </label>
            <input
              required
              placeholder="09..."
              className="w-full p-3 border rounded-xl outline-none"
              onChange={(e) =>
                setFormData({ ...formData, telebirr: e.target.value })
              }
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-2">
              <CreditCard size={16} /> CBE Account
            </label>
            <input
              required
              placeholder="1000..."
              className="w-full p-3 border rounded-xl outline-none"
              onChange={(e) =>
                setFormData({ ...formData, cbe: e.target.value })
              }
            />
          </div>
        </div>

        <button
          disabled={loading}
          className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Saving..." : "Create My Verified Page"}
        </button>
      </form>
    </div>
  );
};

export default Onboarding;
