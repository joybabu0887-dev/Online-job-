import React from "react";
import { Share2, Copy, Check, Users, Award, Gift, Sparkles, AlertCircle } from "lucide-react";
import { User } from "../types";

interface ReferralProps {
  currentUser: User | null;
  onOpenAuth: () => void;
}

export default function Referral({ currentUser, onOpenAuth }: ReferralProps) {
  const [copied, setCopied] = React.useState<boolean>(false);

  // Generate Referral URL based on current origin
  const refLink = currentUser
    ? `${window.location.origin}/?ref=${currentUser.referralCode}`
    : `${window.location.origin}/?ref=DEMO123`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(refLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-md">
        <div className="absolute top-0 right-0 w-36 h-36 bg-white/10 rounded-full blur-2xl transform translate-x-12 -translate-y-12"></div>
        <div className="relative space-y-2 max-w-2xl">
          <span className="bg-purple-800/60 text-purple-100 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
            Refer & Earn Program
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">বন্ধুদের ইনভাইট করুন এবং আনলিমিটেড আয় করুন! 🎁</h1>
          <p className="text-xs sm:text-sm text-purple-50 leading-relaxed font-semibold">
            প্রতিটি সফল আমন্ত্রণে আপনি এবং আপনার বন্ধু উভয়েই ১০ টাকা করে ক্যাশ বোনাস পাবেন। আপনার লিংক যত শেয়ার করবেন তত বেশি আয় হবে!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Card: Earnings Metric & Copier */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-1.5">
              <Gift className="h-5 w-5 text-purple-600" />
              আপনার ইউনিক রেফারেল লিংক
            </h2>

            {currentUser ? (
              <div className="space-y-6">
                
                {/* Stats row */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-center">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">মোট রেফারেল সংখ্যা</span>
                    <div className="flex items-center justify-center gap-2">
                      <Users className="h-5 w-5 text-indigo-500" />
                      <span className="text-xl font-extrabold text-slate-900 font-mono">
                        {Math.floor(currentUser.referralEarnings / 10)}
                      </span>
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-center">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">রেফার থেকে সর্বমোট আয়</span>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-xl font-extrabold text-emerald-600 font-sans">
                        {currentUser.referralEarnings} ৳
                      </span>
                    </div>
                  </div>
                </div>

                {/* Copier Panel */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 block">শেয়ার করার জন্য লিংক কপি করুন:</label>
                  <div className="flex bg-slate-50 border border-slate-200 rounded-2xl p-2 items-center justify-between">
                    <span className="text-xs text-slate-400 font-mono truncate mr-3 select-all pl-2 font-medium">
                      {refLink}
                    </span>
                    <button
                      onClick={handleCopyLink}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                        copied
                          ? "bg-emerald-600 text-white shadow-xs"
                          : "bg-purple-600 hover:bg-purple-700 text-white shadow-xs"
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" />
                          কপি হয়েছে!
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          কপি লিংক
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Quick Social Share guides */}
                <div className="space-y-2 pt-2">
                  <p className="text-xs font-bold text-slate-700">সোশ্যাল মিডিয়ায় তাড়াতাড়ি শেয়ার করুন:</p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                        `হ্যালো ফ্রেন্ডস! মোবাইল দিয়ে কোনো ইনভেস্ট ছাড়া প্রতিদিন সরাসরি বিকাশ বা নগদে ৩০০-৫০০ টাকা আয় করতে নিচের লিংকে ক্লিক করে ফ্রী একাউন্ট খুলুন: \n${refLink}`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 border border-slate-200 hover:border-emerald-500 rounded-xl text-xs font-bold text-slate-700 hover:text-emerald-700 hover:bg-emerald-50/50 flex items-center gap-1.5 transition-all"
                    >
                      🟢 WhatsApp এ শেয়ার
                    </a>
                    
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(refLink)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 border border-slate-200 hover:border-blue-500 rounded-xl text-xs font-bold text-slate-700 hover:text-blue-700 hover:bg-blue-50/50 flex items-center gap-1.5 transition-all"
                    >
                      🔵 Facebook এ শেয়ার
                    </a>
                  </div>
                </div>

              </div>
            ) : (
              <div className="text-center py-6 space-y-4">
                <AlertCircle className="h-10 w-10 text-amber-500 mx-auto" />
                <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                  আপনার রেফারেল কোড এবং শেয়ারিং লিংক দেখতে প্রথমে একটি অ্যাকাউন্ট তৈরি করুন।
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
        </div>

        {/* Right Card: Dynamic Guideline */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Award className="h-5 w-5 text-amber-500" />
              রেফারেলের টাকা কিভাবে যুক্ত হয়?
            </h3>
            
            <div className="space-y-4 text-xs sm:text-sm font-semibold text-slate-600 leading-relaxed">
              <div className="flex gap-3">
                <div className="h-7 w-7 rounded-full bg-purple-100 text-purple-700 font-bold flex items-center justify-center shrink-0">
                  ১
                </div>
                <p className="pt-0.5">
                  <span className="font-bold text-slate-800">লিংক শেয়ার করুন:</span> আপনার কপি করা রেফারেল লিংক আপনার ফেসবুক গ্রুপ বা মেসেঞ্জার বন্ধুদের পাঠান।
                </p>
              </div>

              <div className="flex gap-3">
                <div className="h-7 w-7 rounded-full bg-purple-100 text-purple-700 font-bold flex items-center justify-center shrink-0">
                  ২
                </div>
                <p className="pt-0.5">
                  <span className="font-bold text-slate-800">ফ্রি রেজিস্ট্রেশন:</span> আপনার লিংক ক্লিক করে বন্ধুরা ফ্রী সাইন আপ করলেই তাদের একাউন্টে ১০ টাকা সাথে সাথে যোগ হবে।
                </p>
              </div>

              <div className="flex gap-3">
                <div className="h-7 w-7 rounded-full bg-purple-100 text-purple-700 font-bold flex items-center justify-center shrink-0">
                  ৩
                </div>
                <p className="pt-0.5">
                  <span className="font-bold text-slate-800">১ম অফার কমপ্লিট:</span> আপনার ইনভাইট করা বন্ধু অফার ওয়াল থেকে যেকোনো "১টি অফার" সফলভাবে শেষ করলেই আপনার একাউন্টে ইনস্ট্যান্ট ১০ টাকা পেমেন্ট বোনাস ক্রেডিট হয়ে যাবে!
                </p>
              </div>
            </div>

            <div className="bg-purple-50 rounded-2xl p-4 flex gap-3 items-center border border-purple-100">
              <Sparkles className="h-6 w-6 text-purple-600 shrink-0" />
              <p className="text-xs text-purple-900 font-bold">
                কমিশনের কোনো সর্বোচ্চ লিমিট বা সীমা নেই! আপনি যত বেশি রেফার করবেন, আপনার প্রতিদিনের উপার্জন তত বৃদ্ধি পাবে।
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
