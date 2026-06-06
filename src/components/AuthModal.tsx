import React from "react";
import { X, Lock, Mail, User, Smartphone, Gift, AlertCircle, CheckCircle } from "lucide-react";

interface AuthModalProps {
  onClose: () => void;
  onLoginSuccess: (userData: any) => void;
  onRegisterSuccess: (userData: any) => void;
  initialReferralCode?: string;
}

export default function AuthModal({
  onClose,
  onLoginSuccess,
  onRegisterSuccess,
  initialReferralCode = "",
}: AuthModalProps) {
  const [activeTab, setActiveTab] = React.useState<"login" | "register">("login");
  
  // Registration Form State
  const [regName, setRegName] = React.useState("");
  const [regEmail, setRegEmail] = React.useState("");
  const [regPhone, setRegPhone] = React.useState("");
  const [regMethod, setRegMethod] = React.useState<"bKash" | "Nagad" | "Rocket">("bKash");
  const [regAccount, setRegAccount] = React.useState("");
  const [regPassword, setRegPassword] = React.useState("");
  const [regReferral, setRegReferral] = React.useState(initialReferralCode);

  // Login Form State
  const [logEmail, setLogEmail] = React.useState("");
  const [logPassword, setLogPassword] = React.useState("");

  // Feedback states
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [successMsg, setSuccessMsg] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (initialReferralCode) {
      setRegReferral(initialReferralCode);
      setActiveTab("register");
    }
  }, [initialReferralCode]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!logEmail || !logPassword) {
      setErrorMsg("দয়া করে ইমেইল এবং পাসওয়ার্ড সরবরাহ করুন!");
      return;
    }

    // Load registered users from localStorage
    const savedUsersStr = localStorage.getItem("cpa_users");
    const usersList: any[] = savedUsersStr ? JSON.parse(savedUsersStr) : [];

    const foundUser = usersList.find(u => u.email.toLowerCase() === logEmail.toLowerCase());

    if (!foundUser) {
      setErrorMsg("এই ইমেইল দিয়ে কোনো অ্যাকাউন্ট খুঁজে পাওয়া যায়নি! অনুগ্রহ করে সাইন আপ করুন।");
      return;
    }

    if (foundUser.password !== logPassword) {
      setErrorMsg("ভুল পাসওয়ার্ড! অনুগ্রহ করে আবার চেষ্টা করুন।");
      return;
    }

    setSuccessMsg("সফলভাবে লগইন হয়েছে! ড্যাশবোর্ডে রিডায়রেক্ট করা হচ্ছে...");
    setTimeout(() => {
      onLoginSuccess(foundUser);
      onClose();
    }, 1000);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!regName || !regEmail || !regPhone || !regAccount || !regPassword) {
      setErrorMsg("অনুগ্রহ করে সব কয়টি ইনপুট যথাযথভাবে পূরণ করুন!");
      return;
    }

    // Email validation
    if (!regEmail.includes("@")) {
      setErrorMsg("দয়া করে একটি সঠিক ও সক্রিয় ইমেইল ঠিকানা দিন!");
      return;
    }

    // Phone & Account validation
    if (regPhone.length < 11 || regAccount.length < 11) {
      setErrorMsg("মোবাইল নম্বর অবশ্যই সঠিক ১১ সংখ্যার বা ততোধিক হতে হবে!");
      return;
    }

    // Load registered users from localStorage
    const savedUsersStr = localStorage.getItem("cpa_users");
    const usersList: any[] = savedUsersStr ? JSON.parse(savedUsersStr) : [];

    // Check duplicate email
    if (usersList.some(u => u.email.toLowerCase() === regEmail.toLowerCase())) {
      setErrorMsg("এই ইমেইলটি ইতিমধ্যে ব্যবহার করা হয়েছে! লগইন করার চেষ্টা করুন।");
      return;
    }

    // Create unique id and referral code
    const userId = "u-" + Math.random().toString(36).substr(2, 9);
    const userReferralCode = "BD" + Math.random().toString(36).substr(2, 5).toUpperCase();

    // Check if referral code is valid and award bonuses
    let appliedReferralBy: string | undefined = undefined;
    let initialBalance = 0; // Default flat bonus

    if (regReferral.trim()) {
      const cleanedRefCode = regReferral.trim().toUpperCase();
      const referrerIndex = usersList.findIndex(u => u.referralCode.toUpperCase() === cleanedRefCode);
      
      if (referrerIndex !== -1) {
        appliedReferralBy = usersList[referrerIndex].id;
        initialBalance = 10; // New user gets 10 BDT welcome bonus for using referral code!
        
        // Award 10 BDT referral earnings to the referrer immediately (or track as referralEarnings)
        usersList[referrerIndex].referralEarnings += 10;
        usersList[referrerIndex].balance += 10;
        localStorage.setItem("cpa_users", JSON.stringify(usersList));
      }
    }

    const newUser = {
      id: userId,
      name: regName,
      email: regEmail,
      phone: regPhone,
      paymentMethod: regMethod,
      accountNumber: regAccount,
      balance: initialBalance,
      completedOffers: [],
      referredBy: appliedReferralBy,
      referralCode: userReferralCode,
      referralEarnings: 0,
      password: regPassword, // Stored safely for mock client-side demonstration auth
    };

    const updatedUsers = [...usersList, newUser];
    localStorage.setItem("cpa_users", JSON.stringify(updatedUsers));

    setSuccessMsg(`অ্যাকাউন্ট তৈরি সফল হয়েছে! ${initialBalance > 0 ? "আপনি ১০৳ রেফার বোনাস পেয়েছেন।" : ""} লগইন করা হচ্ছে...`);
    
    setTimeout(() => {
      onRegisterSuccess(newUser);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-slate-100 shadow-2xl relative space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 bg-slate-50 hover:bg-slate-100 rounded-full transition-colors cursor-pointer text-sm font-bold w-8 h-8 flex items-center justify-center"
        >
          ✕
        </button>

        {/* Tab selector */}
        <div className="flex bg-slate-50 p-1 rounded-2xl border border-slate-100">
          <button
            onClick={() => {
              setActiveTab("login");
              setErrorMsg(null);
            }}
            className={`w-1/2 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === "login" ? "bg-white text-slate-950 shadow-xs" : "text-slate-500 hover:text-slate-900"
            }`}
          >
            লগইন করুন (SignIn)
          </button>
          
          <button
            onClick={() => {
              setActiveTab("register");
              setErrorMsg(null);
            }}
            className={`w-1/2 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === "register" ? "bg-white text-slate-950 shadow-xs" : "text-slate-500 hover:text-slate-900"
            }`}
          >
            নতুন একাউন্ট খুলুন
          </button>
        </div>

        {/* Messaging Feedback */}
        {errorMsg && (
          <div className="flex gap-2 bg-red-50 text-red-800 text-xs font-semibold p-3.5 rounded-xl border border-red-100 items-start">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="flex gap-2 bg-emerald-50 text-emerald-950 text-xs font-semibold p-3.5 rounded-xl border border-emerald-100 items-start">
            <CheckCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Form rendering */}
        {activeTab === "login" ? (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            
            {/* Email */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">আপনার নিবন্ধিত ইমেইল</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <Mail className="h-4.5 w-4.5" />
                </span>
                <input
                  type="email"
                  required
                  value={logEmail}
                  onChange={e => setLogEmail(e.target.value)}
                  placeholder="যেমন: joy@gmail.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">পাসওয়ার্ড</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <Lock className="h-4.5 w-4.5" />
                </span>
                <input
                  type="password"
                  required
                  value={logPassword}
                  onChange={e => setLogPassword(e.target.value)}
                  placeholder="আপনার গোপন পাসওয়ার্ড দিন"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer pt-3 pb-3"
            >
              ড্যাশবোর্ডে প্রবেশ করুন 🚀
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="space-y-4 max-h-[420px] overflow-y-auto custom-scrollbar pr-1">
            
            {/* Full Name */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">আপনার সম্পূর্ণ নাম (Full Name)</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <User className="h-4.5 w-4.5" />
                </span>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={e => setRegName(e.target.value)}
                  placeholder="যেমন: জয়া বাবু"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">ইমেইল ঠিকানা</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <Mail className="h-4.5 w-4.5" />
                </span>
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={e => setRegEmail(e.target.value)}
                  placeholder="যেমন: joy@gmail.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Phone Number */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">মোবাইল ফোন নম্বর</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <Smartphone className="h-4.5 w-4.5" />
                </span>
                <input
                  type="text"
                  required
                  value={regPhone}
                  maxLength={11}
                  onChange={e => setRegPhone(e.target.value)}
                  placeholder="যেমন: 018XXXXXXXX"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Payment select */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">উইথড্র মেথড</label>
                <select
                  value={regMethod}
                  onChange={e => setRegMethod(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="bKash">bKash (বিকাশ) 🌸</option>
                  <option value="Nagad">Nagad (নগদ) 🍊</option>
                  <option value="Rocket">Rocket (রকেট) 🚀</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block font-sans">পেমেন্ট নম্বর</label>
                <input
                  type="text"
                  required
                  value={regAccount}
                  maxLength={11}
                  onChange={e => setRegAccount(e.target.value)}
                  placeholder="যেমন: 017XXXXXXXX"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">পাসওয়ার্ড নির্ধারণ করুন</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <Lock className="h-4.5 w-4.5" />
                </span>
                <input
                  type="password"
                  required
                  value={regPassword}
                  onChange={e => setRegPassword(e.target.value)}
                  placeholder="নিরাপদ সর্বনিম্ন ৬ সংখ্যার পাসওয়ার্ড"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Referral input link */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">রেফারেল কোড (যদি থাকে - ১০৳ বোনাস পাবেন)</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <Gift className="h-4.5 w-4.5 text-indigo-500" />
                </span>
                <input
                  type="text"
                  value={regReferral}
                  onChange={e => setRegReferral(e.target.value)}
                  placeholder="অপশনাল: যেমন BDXXXXX"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#059669] hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer pt-3 pb-3"
            >
              নিবন্ধন করুন এবং বোনাস নিন 🎁
            </button>
          </form>
        )}

        <div className="text-center text-[10px] text-slate-400 font-medium">
          নিবন্ধন করার মাধ্যমে আপনি আমাদের সেবা নীতি এবং একাউন্ট ব্যবহারের নির্দেশাবলী মেনে নিচ্ছেন।
        </div>
      </div>
    </div>
  );
}
