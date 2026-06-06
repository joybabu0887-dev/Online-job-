import React from "react";
import { Wallet, Smartphone, History, CheckCircle2, AlertCircle, XCircle, DollarSign, Send, Landmark } from "lucide-react";
import { User, Withdrawal as WithdrawalType } from "../types";

interface WithdrawalProps {
  currentUser: User | null;
  withdrawals: WithdrawalType[];
  onAddWithdrawal: (amount: number, method: "bKash" | "Nagad" | "Rocket", accountNum: string) => boolean;
  onOpenAuth: () => void;
}

export default function Withdrawal({
  currentUser,
  withdrawals,
  onAddWithdrawal,
  onOpenAuth,
}: WithdrawalProps) {
  const [method, setMethod] = React.useState<"bKash" | "Nagad" | "Rocket">("bKash");
  const [accountNum, setAccountNum] = React.useState<string>("");
  const [amountInput, setAmountInput] = React.useState<string>("");
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [successMessage, setSuccessMessage] = React.useState<string | null>(null);

  // Filter withdrawals belonging to the current user
  const userWithdrawals = currentUser
    ? withdrawals.filter(w => w.userId === currentUser.id)
    : [];

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    setErrorMessage(null);
    setSuccessMessage(null);

    const amount = parseFloat(amountInput);

    if (isNaN(amount) || amount <= 0) {
      setErrorMessage("দয়া করে সঠিক টাকার পরিমাণ লিখুন!");
      return;
    }

    if (amount < 50) {
      setErrorMessage("দুঃখিত, সর্বনিম্ন উইথড্রয়াল লিমিট মাত্র ৫০ টাকা!");
      return;
    }

    if (amount > currentUser.balance) {
      setErrorMessage("আপনার একাউন্টে পর্যাপ্ত টাকা নেই! কাজ শেষ করে টাকা উপার্জন করুন।");
      return;
    }

    const cleanedAccount = accountNum.trim();
    if (cleanedAccount.length < 11 || !/^\d+$/.test(cleanedAccount)) {
      setErrorMessage("দয়া করে সঠিক ১১ ডিজিটের মোবাইল ব্যাংকিং নম্বর দিন!");
      return;
    }

    const success = onAddWithdrawal(amount, method, cleanedAccount);
    if (success) {
      setSuccessMessage("আপনার উইথড্র রিকোয়েস্ট অ্যাডমিনের কাছে পাঠানো হয়েছে! শীঘ্রই পেমেন্ট সম্পন্ন হবে।");
      setAmountInput("");
      setAccountNum("");
    } else {
      setErrorMessage("একটি ত্রুটি ঘটেছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-600 to-indigo-600 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-md">
        <div className="absolute top-0 right-0 w-36 h-36 bg-white/10 rounded-full blur-2xl transform translate-x-12 -translate-y-12"></div>
        <div className="relative space-y-2 max-w-2xl">
          <span className="bg-teal-800/60 text-teal-100 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
            Payout Center
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">সহজ ও নিরাপদ পেমেন্ট উইথড্রয়াল</h1>
          <p className="text-xs sm:text-sm text-teal-50 leading-relaxed font-semibold">
            বিকাশ, নগদ ও রকেটের মাধ্যমে টাকা সরাসরি আপনার একাউন্টে পৌঁছে যাবে। আমাদের মিনিমাম পে-আউট মাত্র ৫০ টাকা।
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Form: Submit Request */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-6">
            <h2 className="text-lg font-bold text-slate-800">পেমেন্ট রিকোয়েস্ট ফর্ম 📝</h2>

            {currentUser ? (
              <form onSubmit={handleWithdrawSubmit} className="space-y-4">
                
                {/* Balance Display inside form */}
                <div className="bg-slate-50 rounded-2xl p-4 flex justify-between items-center border border-slate-100">
                  <div>
                    <span className="text-[11px] text-slate-400 font-bold uppercase">উত্তোলনযোগ্য ব্যালেন্স</span>
                    <p className="text-2xl font-extrabold text-slate-900 font-mono">{currentUser.balance.toFixed(2)} ৳</p>
                  </div>
                  <Wallet className="h-8 w-8 text-emerald-500" />
                </div>

                {/* Error/Success Feedback */}
                {errorMessage && (
                  <div className="flex gap-2 bg-red-50 text-red-800 text-xs font-bold p-3 rounded-xl border border-red-100 items-start">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {successMessage && (
                  <div className="flex gap-2 bg-emerald-50 text-emerald-900 text-xs font-bold p-3 rounded-xl border border-emerald-100 items-start">
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{successMessage}</span>
                  </div>
                )}

                {/* Method selector */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 block">উইথড্র করার মাধ্যম নির্বাচন করুন</label>
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => setMethod("bKash")}
                      className={`py-3.5 px-2 rounded-2xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                        method === "bKash"
                          ? "border-[#e2125d] bg-[#e2125d]/5 text-[#e2125d]"
                          : "border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <span className="text-sm font-extrabold">bKash</span>
                      <span className="text-[9px] opacity-70">বিকাশ পার্সোনাল</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setMethod("Nagad")}
                      className={`py-3.5 px-2 rounded-2xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                        method === "Nagad"
                          ? "border-[#f57224] bg-[#f57224]/5 text-[#f57224]"
                          : "border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <span className="text-sm font-extrabold">Nagad</span>
                      <span className="text-[9px] opacity-70">নগদ পার্সোনাল</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setMethod("Rocket")}
                      className={`py-3.5 px-2 rounded-2xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                        method === "Rocket"
                          ? "border-purple-600 bg-purple-50 text-purple-700"
                          : "border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <span className="text-sm font-extrabold">Rocket</span>
                      <span className="text-[9px] opacity-70">রকেট পার্সোনাল</span>
                    </button>
                  </div>
                </div>

                {/* Account Number Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 block">মোবাইল ওয়ালেট নম্বর</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                      <Smartphone className="h-4.5 w-4.5" />
                    </span>
                    <input
                      type="text"
                      maxLength={11}
                      value={accountNum}
                      onChange={e => setAccountNum(e.target.value)}
                      placeholder="যেমন: 01712345678"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                {/* Amount Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 block">টাকার পরিমাণ (মিনিমাম ৫০৳)</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-xs font-extrabold text-slate-400">
                      ৳
                    </span>
                    <input
                      type="number"
                      min={50}
                      value={amountInput}
                      onChange={e => setAmountInput(e.target.value)}
                      placeholder="কত টাকা তুলতে চান লিখুন"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3.5 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer pt-3 pb-3"
                >
                  <Send className="h-4.5 w-4.5" />
                  উইথড্র রিকোয়েস্ট পাঠান
                </button>
              </form>
            ) : (
              <div className="text-center py-6 space-y-4">
                <AlertCircle className="h-10 w-10 text-amber-500 mx-auto" />
                <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                  উইথড্রয়াল ফর্ম ফিলাপ করতে প্রথমে একাউন্টে লগইন করুন বা ফ্রিতে একাউন্ট তৈরি করুন।
                </p>
                <button
                  onClick={onOpenAuth}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
                >
                  সাইন ইন / সাইন আপ 👤
                </button>
              </div>
            )}
          </div>

          {/* Rules / Guideline Card */}
          <div className="bg-amber-50/50 border border-amber-100 rounded-3xl p-5 space-y-3">
            <h3 className="text-xs font-extrabold text-amber-900 uppercase">⚠️ পেমেন্ট পাওয়ার জরুরি নিয়মাবলি:</h3>
            <ul className="text-xs text-amber-950 font-semibold space-y-1.5 list-disc pl-4 leading-relaxed">
              <li>সবসময় ব্যক্তিগত (Personal) নম্বর ব্যবহার করবেন, এজেন্ট নম্বর গ্রহণযোগ্য নয়।</li>
              <li>পেমেন্ট রিকোয়েস্ট পর্যালোচনার পর সর্বোচ্চ ১২ ঘন্টার মধ্যে আপনার নির্দিষ্ট নাম্বারে টাকা চলে যাবে।</li>
              <li>ভুল বা স্প্যাম প্রমাণ দিয়ে টাস্ক জমা দিয়ে টাকা ব্যালেন্স করার চেষ্টা করলে একাউন্ট সাময়িকভাবে বাতিল বা ব্লক হতে পারে।</li>
            </ul>
          </div>
        </div>

        {/* Right Table: Withdrawal History */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <History className="h-5 w-5 text-slate-500" />
                <h2 className="text-lg font-bold text-slate-800">উইথড্রয়াল ইতিহাস (Withdrawal Logs)</h2>
              </div>
              <span className="text-[11px] font-bold text-slate-400">মোট: {userWithdrawals.length} টি</span>
            </div>

            {userWithdrawals.length > 0 ? (
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-400 text-xs font-bold uppercase">
                      <th className="py-3 px-2">তারিখ</th>
                      <th className="py-3 px-2">উইথড্রয়াল মেথড</th>
                      <th className="py-3 px-2">মোবাইল নম্বর</th>
                      <th className="py-3 px-2">টাকা (BDT)</th>
                      <th className="py-3 px-2 text-right">স্ট্যাটাস</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700 text-xs font-semibold">
                    {userWithdrawals.map(w => (
                      <tr key={w.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                        <td className="py-3.5 px-2 text-slate-400 font-mono text-[10px]">
                          {new Date(w.requestedAt).toLocaleDateString("bn-BD")}
                        </td>
                        <td className="py-3.5 px-2 font-bold text-slate-800">{w.method}</td>
                        <td className="py-3.5 px-2 font-mono text-slate-500">{w.accountNumber}</td>
                        <td className="py-3.5 px-2 text-slate-900 text-sm font-bold font-mono">{w.amount} ৳</td>
                        <td className="py-3.5 px-2 text-right">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold ${
                            w.status === "approved"
                              ? "bg-emerald-100 text-emerald-800"
                              : w.status === "pending"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-red-100 text-red-800"
                          }`}>
                            {w.status === "approved" && "কমপ্লিট"}
                            {w.status === "pending" && "যাচাইাধীন"}
                            {w.status === "rejected" && "বাতিল"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12 text-slate-400 space-y-2">
                <Wallet className="h-10 w-10 mx-auto text-slate-300" />
                <p className="text-xs font-bold uppercase text-slate-500 tracking-wider">কোনো উইথড্রয়াল ডেটা নেই</p>
                <p className="text-xs text-slate-400 font-semibold max-w-xs mx-auto">
                  উইথড্র করার পর তালিকাটি এখানে যোগ হবে। ৫০ টাকা হলে এখনই আপনার প্রথম পেমেন্ট পাঠান!
                </p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
