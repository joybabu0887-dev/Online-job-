import React from "react";
import { Database, Check, X, Coins, PlusCircle, User as UserIcon, Tag, ListFilter, Trash2, FileText, Settings, Key } from "lucide-react";
import { User, Submission, Withdrawal, DefaultOffer } from "../types";

interface AdminPanelProps {
  users: User[];
  submissions: Submission[];
  withdrawals: Withdrawal[];
  offers: DefaultOffer[];
  onApproveSubmission: (subId: string) => void;
  onRejectSubmission: (subId: string) => void;
  onApproveWithdrawal: (withdrawId: string) => void;
  onRejectWithdrawal: (withdrawId: string) => void;
  onAddCustomOffer: (newOffer: Omit<DefaultOffer, "id">) => void;
  onDeleteOffer: (offerId: string) => void;
}

export default function AdminPanel({
  users,
  submissions,
  withdrawals,
  offers,
  onApproveSubmission,
  onRejectSubmission,
  onApproveWithdrawal,
  onRejectWithdrawal,
  onAddCustomOffer,
  onDeleteOffer,
}: AdminPanelProps) {
  // Tabs for administrative focus
  const [adminTab, setAdminTab] = React.useState<"submissions" | "withdrawals" | "users" | "offers" | "add-offer">("submissions");

  // New Custom Offer Form State
  const [offerTitle, setOfferTitle] = React.useState("");
  const [offerCategory, setOfferCategory] = React.useState<"survey" | "download" | "video" | "visit">("visit");
  const [offerPayout, setOfferPayout] = React.useState("");
  const [offerInstructions, setOfferInstructions] = React.useState("");
  const [offerUrl, setOfferUrl] = React.useState("");
  const [offerDuration, setOfferDuration] = React.useState("15");
  const [feedbackMsg, setFeedbackMsg] = React.useState<string | null>(null);

  const handleCreateOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!offerTitle || !offerPayout || !offerUrl || !offerInstructions) {
      setFeedbackMsg("দয়া করে সব কয়টি ইনপুট নিখুঁতভাবে পূরণ করুন!");
      return;
    }

    onAddCustomOffer({
      title: offerTitle,
      category: offerCategory,
      payout: parseFloat(offerPayout) || 10,
      instructions: offerInstructions,
      url: offerUrl,
      durationSeconds: parseInt(offerDuration) || 10,
    });

    setFeedbackMsg("নতুন আর্নিং অফার সফলভাবে অফার ওয়ালে যুক্ত হয়েছে! 🎉");
    setOfferTitle("");
    setOfferPayout("");
    setOfferInstructions("");
    setOfferUrl("");
    setOfferDuration("15");

    setTimeout(() => {
      setFeedbackMsg(null);
      setAdminTab("offers");
    }, 1500);
  };

  return (
    <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-xs space-y-8 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="inline-flex items-center gap-1 bg-amber-100 text-amber-900 text-xs font-bold px-2 py-0.5 rounded-full mb-1">
            <Key className="h-3 w-3" />
            সিমুলেটর ডেমো মোড
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-800">অ্যাডমিন কন্ট্রোল সেন্ট্রাল (Admin Panel)</h1>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">
            আপনার প্ল্যাটফর্মে ইউজারদের জমা দেওয়া কাজ ও পেমেন্ট রিকোয়েস্ট যাচাই-বাছাই করুন।
          </p>
        </div>

        {/* Quick analytics stats */}
        <div className="flex gap-4">
          <div className="bg-slate-50 border border-slate-200/60 rounded-2xl px-4 py-2 text-center text-xs">
            <p className="text-slate-400 font-bold uppercase text-[9px]">মোট কাজ জমা</p>
            <p className="font-extrabold text-slate-800 text-base font-mono">{submissions.length}</p>
          </div>
          <div className="bg-slate-50 border border-slate-200/60 rounded-2xl px-4 py-2 text-center text-xs">
            <p className="text-slate-400 font-bold uppercase text-[9px]">পেমেন্ট রিকোয়েস্ট</p>
            <p className="font-extrabold text-slate-800 text-base font-mono">{withdrawals.length}</p>
          </div>
        </div>
      </div>

      {/* Admin tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-3 overflow-x-auto custom-scrollbar">
        <button
          onClick={() => setAdminTab("submissions")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            adminTab === "submissions"
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
          }`}
        >
          জমা কাজের রিভিউ ({submissions.filter(s => s.status === "pending").length}) 📥
        </button>

        <button
          onClick={() => setAdminTab("withdrawals")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            adminTab === "withdrawals"
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
          }`}
        >
          ক্যাশআউট রিকোয়েস্ট ({withdrawals.filter(w => w.status === "pending").length}) ৳
        </button>

        <button
          onClick={() => setAdminTab("users")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            adminTab === "users"
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
          }`}
        >
          ব্যবহারকারী তালিকা ({users.length}) 👤
        </button>

        <button
          onClick={() => setAdminTab("offers")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            adminTab === "offers"
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
          }`}
        >
          অফার লিস্ট ({offers.length}) 📋
        </button>

        <button
          onClick={() => setAdminTab("add-offer")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            adminTab === "add-offer"
              ? "bg-indigo-600 text-white shadow-xs"
              : "text-indigo-600 hover:bg-indigo-50"
          }`}
        >
          নতুন অফার যোগ করুন ➕
        </button>
      </div>

      {/* Admin Content Area */}
      <div id="admin-content" className="space-y-6">

        {/* Tab 1: Submissions review */}
        {adminTab === "submissions" && (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-800">জমা দেওয়া সিপিএ কাজের তালিকা:</h3>
            
            {submissions.length > 0 ? (
              <div className="overflow-x-auto custom-scrollbar border border-slate-100 rounded-3xl">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-xs font-bold uppercase">
                      <th className="py-3 px-4">ইউজার আইডি</th>
                      <th className="py-3 px-4">অফারের নাম</th>
                      <th className="py-3 px-4">পেমেন্ট</th>
                      <th className="py-3 px-4">ইউজারের প্রুফ/আইডি</th>
                      <th className="py-3 px-4">তারিখ</th>
                      <th className="py-3 px-4 text-right">ম্যানেজ অ্যাকশন</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700 text-xs font-semibold">
                    {submissions.map(sub => {
                      const user = users.find(u => u.id === sub.userId);
                      return (
                        <tr key={sub.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                          <td className="py-4 px-4 font-mono text-[10px] text-slate-500">
                            {user ? user.name : "Unknown User"} <br />
                            <span className="text-[9px] text-slate-400">{sub.userId}</span>
                          </td>
                          <td className="py-4 px-4 font-bold text-slate-800 max-w-xs truncate">{sub.offerTitle}</td>
                          <td className="py-4 px-4 font-mono font-extrabold text-[#059669] text-base">{sub.payout} ৳</td>
                          <td className="py-4 px-4">
                            <span className="text-xs bg-slate-100 px-2.5 py-1.5 rounded-lg border border-slate-200 max-w-[160px] inline-block truncate select-all">
                              {sub.proof || "Done"}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-slate-400 font-mono text-[10px]">
                            {new Date(sub.submittedAt).toLocaleDateString("bn-BD")}
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center justify-end gap-1.5">
                              {sub.status === "pending" ? (
                                <>
                                  <button
                                    onClick={() => onApproveSubmission(sub.id)}
                                    className="p-1 px-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-[10px] font-bold flex items-center gap-0.5 shadow-xs cursor-pointer transition-colors"
                                  >
                                    <Check className="h-3 w-3" /> অনুমোদন করুন
                                  </button>
                                  <button
                                    onClick={() => onRejectSubmission(sub.id)}
                                    className="p-1 px-2.5 bg-red-500 hover:bg-red-600 text-white rounded-lg text-[10px] font-bold flex items-center gap-0.5 shadow-xs cursor-pointer transition-colors"
                                  >
                                    <X className="h-3 w-3" /> বাতিল করুন
                                  </button>
                                </>
                              ) : (
                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                                  sub.status === "approved" ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"
                                }`}>
                                  {sub.status === "approved" ? "অনুমোদিত ও পেইড" : "প্রত্যাখ্যাত স্প্যাম"}
                                </span>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12 border border-dashed border-slate-200 rounded-3xl">
                <FileText className="h-8 w-8 text-slate-300 mx-auto" />
                <p className="text-xs font-bold text-slate-400 mt-2 uppercase">কোনো কাজের প্রমাণ জমা পড়েনি</p>
                <p className="text-xs text-slate-400 font-medium">অফার ওয়াল থেকে ইউজাররা কাজ কমপ্লিট করলে তা এখানে রিভিউয়ের জন্য আসবে।</p>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Withdrawal Requests */}
        {adminTab === "withdrawals" && (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-800">বিকাশ/নগদ/রকেট মোবাইল পেইং রিকোয়েস্ট:</h3>

            {withdrawals.length > 0 ? (
              <div className="overflow-x-auto custom-scrollbar border border-slate-100 rounded-3xl">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-xs font-bold uppercase">
                      <th className="py-3 px-4">ইউজার ও ফোন</th>
                      <th className="py-3 px-4">লেনদেন মাধ্যম (Wallet)</th>
                      <th className="py-3 px-4">মোবাইল নম্বর</th>
                      <th className="py-3 px-4">ইনস্ট্যান্ট পরিমাণ</th>
                      <th className="py-3 px-4">তারিখ</th>
                      <th className="py-3 px-4 text-right">অ্যাকশন</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700 text-xs font-semibold">
                    {withdrawals.map(w => (
                      <tr key={w.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                        <td className="py-4 px-4">
                          <p className="font-bold text-slate-850">{w.userName}</p>
                          <span className="text-[10px] text-slate-400 font-mono">ID: {w.userId}</span>
                        </td>
                        <td className="py-4 px-4 font-extrabold text-slate-800">
                          <span className={`px-2.5 py-1 rounded-lg text-xs leading-none inline-block ${
                            w.method === "bKash"
                              ? "bg-pink-50 text-pink-700 border border-pink-100"
                              : w.method === "Nagad"
                                ? "bg-orange-50 text-orange-700 border border-orange-100"
                                : "bg-purple-50 text-purple-700 border border-purple-100"
                          }`}>
                            {w.method}
                          </span>
                        </td>
                        <td className="py-4 px-4 font-mono select-all text-slate-600 font-bold text-sm bg-slate-50 inline-block px-3 py-1 rounded-xl my-2">
                          {w.accountNumber}
                        </td>
                        <td className="py-4 px-4 font-mono font-extrabold text-[#059669] text-base">{w.amount} BDT</td>
                        <td className="py-4 px-4 text-slate-400 font-mono text-[10px]">
                          {new Date(w.requestedAt).toLocaleDateString("bn-BD")}
                        </td>
                        <td className="py-4 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {w.status === "pending" ? (
                              <>
                                <button
                                  onClick={() => onApproveWithdrawal(w.id)}
                                  className="p-1 px-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-[10px] font-bold flex items-center shadow-xs cursor-pointer transition-colors"
                                >
                                  <Check className="h-3.5 w-3.5 mr-0.5" /> পেমেন্ট পাঠান
                                </button>
                                <button
                                  onClick={() => onRejectWithdrawal(w.id)}
                                  className="p-1 px-3 bg-red-500 hover:bg-red-600 text-white rounded-lg text-[10px] font-bold flex items-center shadow-xs cursor-pointer transition-colors"
                                >
                                  <X className="h-3.5 w-3.5 mr-0.5" /> বাতিল করুন
                                </button>
                              </>
                            ) : (
                              <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                                w.status === "approved" ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"
                              }`}>
                                {w.status === "approved" ? "পেইড (কমপ্লিট)" : "বাতিল ও রিফান্ড"}
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12 border border-dashed border-slate-200 rounded-3xl">
                <Coins className="h-8 w-8 text-slate-300 mx-auto" />
                <p className="text-xs font-bold text-slate-400 mt-2 uppercase">কোনো ক্যাশআউট রিকোয়েস্ট নেই</p>
                <p className="text-xs text-slate-400 font-medium">ইউজাররা ৫০ টাকা পুর্ণ করে উইথড্র দিলে তা এখানে পে করার সুবিধা পাবেন।</p>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Users Accounts database */}
        {adminTab === "users" && (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-800">প্লাটফর্মে নিবন্ধিত ব্যবহারকারী তালিকা:</h3>
            
            <div className="overflow-x-auto custom-scrollbar border border-slate-100 rounded-3xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-xs font-bold uppercase">
                    <th className="py-3 px-4">ইউজার আইডি</th>
                    <th className="py-3 px-4">নাম</th>
                    <th className="py-3 px-4">ইমেইল</th>
                    <th className="py-3 px-4">পেমেন্ট মেথড ও নম্বর</th>
                    <th className="py-3 px-4">ব্যালেন্স</th>
                    <th className="py-3 px-4">রেফারেল কোড</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700 text-xs font-semibold">
                  {users.map(user => (
                    <tr key={user.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                      <td className="py-3.5 px-4 font-mono text-[10px] text-slate-400">{user.id}</td>
                      <td className="py-3.5 px-4 font-bold text-slate-800">{user.name}</td>
                      <td className="py-3.5 px-4 text-slate-500 font-mono">{user.email}</td>
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-slate-850">{user.paymentMethod}</span> <br />
                        <span className="text-[11px] text-slate-400 font-mono">{user.accountNumber}</span>
                      </td>
                      <td className="py-3.5 px-4 text-base font-extrabold text-[#059669]">{user.balance.toFixed(2)} ৳</td>
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-400">{user.referralCode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 4: Offers database */}
        {adminTab === "offers" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-800">সক্রিয় বিজ্ঞাপন বা সিপিএ কাজ সমুহ:</h3>
              <button
                onClick={() => setAdminTab("add-offer")}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                নতুন অফার ➕
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {offers.map(off => (
                <div key={off.id} className="border border-slate-150 rounded-2xl p-4 flex justify-between items-center">
                  <div className="space-y-2">
                    <span className="text-[10px] bg-slate-100 text-slate-800 px-2 py-0.5 rounded-full font-extrabold uppercase">
                      {off.category}
                    </span>
                    <h4 className="text-sm font-bold text-slate-800 leading-snug">{off.title}</h4>
                    <p className="text-[11px] text-slate-500 font-semibold">লিংক: <span className="font-mono">{off.url}</span></p>
                    <p className="text-[11px] text-[#059669] font-bold">পুরস্কার: {off.payout} BDT / কাউন্ট: {off.durationSeconds} সেকেন্ড</p>
                  </div>
                  <button
                    onClick={() => onDeleteOffer(off.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all cursor-pointer border border-transparent hover:border-red-100"
                    title="মুছে ফেলুন"
                  >
                    <Trash2 className="h-4.5 w-4.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Create custom offer */}
        {adminTab === "add-offer" && (
          <div className="bg-slate-50 border border-slate-100 p-6 rounded-3xl space-y-6">
            <h3 className="text-base font-bold text-slate-850 flex items-center gap-1.5">
              <PlusCircle className="h-5 w-5 text-indigo-600" />
              আপনার ইচ্ছামত নতুন সিপিএ/সিপিএম কাজ যোগ করুন
            </h3>

            {feedbackMsg && (
              <div className="bg-emerald-100 border border-emerald-200 text-emerald-800 font-bold p-3 rounded-xl text-xs sm:text-sm">
                {feedbackMsg}
              </div>
            )}

            <form onSubmit={handleCreateOffer} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">কাজ বা অফারের শিরোনাম (Title)</label>
                <input
                  type="text"
                  value={offerTitle}
                  onChange={e => setOfferTitle(e.target.value)}
                  placeholder="যেমন: ১টি সম্পূর্ণ বিজ্ঞাপন ভিডিও ভিউ টাস্ক"
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block font-sans">কাজের ক্যাটাগরি (Category)</label>
                <select
                  value={offerCategory}
                  onChange={e => setOfferCategory(e.target.value as any)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="visit">লিঙ্ক ভিজিট 🌐</option>
                  <option value="survey">কুইজ ও জরিপ 📝</option>
                  <option value="video">ভিডিও ভিউ 📺</option>
                  <option value="download">অ্যাপ ডাউনলোড 📱</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">পেমেন্ট রিওয়ার্ড (BDT টাকা)</label>
                <input
                  type="number"
                  min={1}
                  value={offerPayout}
                  onChange={e => setOfferPayout(e.target.value)}
                  placeholder="যেমন: ৩০"
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">টাইমার বা ওয়েটিং সময় (সেকেন্ডে)</label>
                <input
                  type="number"
                  min={5}
                  value={offerDuration}
                  onChange={e => setOfferDuration(e.target.value)}
                  placeholder="যেমন: ১৫"
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-bold text-slate-700 block">স্পনসর বা ল্যান্ডিং পেইজ লিংক (Target Link)</label>
                <input
                  type="url"
                  value={offerUrl}
                  onChange={e => setOfferUrl(e.target.value)}
                  placeholder="https://example.com/cpa-offer"
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-bold text-slate-700 block">ব্যবহারকারী কিভাবে কাজটি শেষ করবে তার নির্দেশাবলী</label>
                <textarea
                  value={offerInstructions}
                  rows={3}
                  onChange={e => setOfferInstructions(e.target.value)}
                  placeholder="যেমন: লিংকে ক্লিক করে পৃষ্ঠাটি ২০ সেকেন্ডের জন্য স্ক্রোল করুন এবং শেষে মতামত লিখে দিন।"
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                ></textarea>
              </div>

              <div className="md:col-span-2 pt-2">
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1 shadow-md cursor-pointer"
                >
                  যোগ করুন এবং পাবলিশ করুন 🚀
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
