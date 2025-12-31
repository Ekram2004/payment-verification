import React, { useState } from "react";
import { ArrowRight, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom"; // Added for redirection
import { supabase } from "../services/supabaseClient"; // Added your supabase client

const AuthFlow = () => {
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(new Array(6).fill("")); // Array to hold the 6 digits
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Format phone to +251 format for Supabase
  const formattedPhone = `+251${phone.replace(/^0/, "")}`;

  // STEP 1: Request the OTP SMS
  const handleSendOTP = async () => {
    if (phone.length < 9) return alert("Please enter a valid phone number");

    setLoading(true);
    const { error } = await supabase.auth.signInWithOtp({
      phone: formattedPhone,
    });

    setLoading(false);
    if (error) {
      alert("Error: " + error.message);
    } else {
      setStep(2);
    }
  };

  // STEP 2: Verify the Code
  const handleVerifyOTP = async () => {
    const token = otp.join(""); // Combine the 6 boxes into one string
    if (token.length < 6) return alert("Please enter the full 6-digit code");

    setLoading(true);
    const {
      data: { session },
      error,
    } = await supabase.auth.verifyOtp({
      phone: formattedPhone,
      token,
      type: "sms",
    });

    if (error) {
      alert("Invalid code: " + error.message);
      setLoading(false);
      return;
    }

    if (session) {
      // Check if merchant profile already exists
      const { data: profile } = await supabase
        .from("merchants")
        .select("id")
        .eq("id", session.user.id)
        .single();

      if (profile) {
        navigate("/dashboard");
      } else {
        navigate("/onboarding");
      }
    }
  };

  // Helper to handle OTP input focus and value
  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return false;
    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    // Focus next input automatically
    if (element.nextSibling) {
      element.nextSibling.focus();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
        <div className="text-center mb-8">
          <div className="bg-blue-600 text-white w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Lock size={24} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">
            {step === 1 ? "Welcome to Verified Pay" : "Enter Code"}
          </h2>
          <p className="text-gray-500 mt-2 text-sm">
            {step === 1
              ? "Enter your phone number to get started"
              : `We sent a 6-digit code to +251${phone}`}
          </p>
        </div>

        {step === 1 ? (
          <div className="space-y-4">
            <div className="relative">
              <span className="absolute left-4 top-3.5 text-gray-400 font-medium">
                +251
              </span>
              <input
                type="tel"
                placeholder="911223344"
                className="w-full pl-16 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition"
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <button
              onClick={handleSendOTP}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send OTP"} <ArrowRight size={18} />
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-between gap-2">
              {otp.map((data, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength="1"
                  className="w-12 h-12 text-center text-xl font-bold bg-gray-50 border border-gray-200 rounded-xl focus:border-blue-500 outline-none"
                  value={data}
                  onChange={(e) => handleOtpChange(e.target, index)}
                  onFocus={(e) => e.target.select()}
                />
              ))}
            </div>
            <button
              onClick={handleVerifyOTP}
              disabled={loading}
              className="w-full bg-green-600 text-white py-4 rounded-2xl font-bold transition hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify & Continue"}
            </button>
            <button
              onClick={() => setStep(1)}
              className="w-full text-sm text-gray-400 font-medium"
            >
              Entered the wrong number? Change it
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthFlow;
