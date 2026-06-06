import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Coins, CheckCircle, Smartphone, ArrowRight, Award, Flame, Users, Wallet, HelpCircle, ChevronRight, ChevronDown, Trophy } from "lucide-react";
import { FAQS, MOCK_NOTIFICATIONS, STATS } from "../data/defaultData";
import { LiveNotification } from "../types";

interface LandingHeroProps {
  onStartEarning: () => void;
  onOpenAuth: () => void;
  currentUser: any;
  liveNotifications: LiveNotification[];
}

export default function LandingHero({ onStartEarning, onOpenAuth, currentUser, liveNotifications }: LandingHeroProps) {
  const [activeFaq, setActiveFaq] = React.useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  return (
    <div id="landing-container" className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-500/10 via-teal-50/50 to-transparent py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Headline and Call-to-actions */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 hover:bg-emerald-200/80 transition-all rounded-full text-emerald-800 text-xs font-bold"
              >
                <Flame className="h-4.5 w-4.5 text-orange-500 fill-orange-500 animate-pulse" />
                <span>১০০% বিশ্বস্ত ও দ্রুত পেমেন্ট প্ল্যাটফর্ম</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight"
              >
                মোবাইল দিয়ে ঘরে বসে <br />
                <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                  প্রতিদিন ৩০০-১০০০৳
                </span>{" "}
                আয় করুন!
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-slate-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium"
              >
                কোনো অভিজ্ঞতা ছাড়াই সহজ কুইজ, বিজ্ঞাপন ভিডিও দেখা, এবং বিভিন্ন সিপিএ স্পনসর অফার সম্পন্ন করে সরাসরি বিকাশ, নগদ বা রকেটে পেমেন্ট বুঝে নিন।
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4"
              >
                <button
                  onClick={onStartEarning}
                  className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl text-base font-bold shadow-lg shadow-emerald-600/20 transition-all transform hover:-translate-y-0.5 cursor-pointer"
                >
                  কাজে লেগে পড়ুন
                  <ArrowRight className="h-5 w-5" />
                </button>
                
                {!currentUser && (
                  <button
                    onClick={onOpenAuth}
                    className="flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-4 rounded-2xl text-base font-bold shadow-xs transition-all cursor-pointer"
                  >
                    নতুন একাউন্ট খুলুন 👤
                  </button>
                )}
              </motion.div>

              {/* Security features */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="pt-4 flex flex-wrap justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-slate-500 font-semibold"
              >
                <span className="flex items-center gap-1">✅ কোনো ইনভেস্টমেন্ট প্রয়োজন নেই</span>
                <span className="flex items-center gap-1">⏰ প্রতিদিনের পেমেন্ট প্রতিদিন</span>
                <span className="flex items-center gap-1">⭐ ১০৳ বোনাস রেফারে</span>
              </motion.div>
            </div>

            {/* Right Column: Dynamic Live Withdrawal Ticker & UI Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-emerald-500/10 rounded-3xl blur-2xl transform rotate-3 scale-95"></div>
              
              <div className="relative bg-white border border-slate-100 rounded-3xl p-6 shadow-xl space-y-6">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-amber-500 fill-amber-100" />
                    <span className="text-sm font-bold text-slate-800">লাইভ পেমেন্ট উইথড্রয়াল প্রুফ</span>
                  </div>
                  <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                    সক্রিয়
                  </span>
                </div>

                {/* Notifications Ticker */}
                <div className="space-y-3 max-h-[280px] overflow-y-auto custom-scrollbar pr-1">
                  <AnimatePresence initial={false}>
                    {liveNotifications.map((notif, index) => (
                      <motion.div
                        key={notif.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex justify-between items-center p-3 bg-slate-50 hover:bg-emerald-50/50 border border-slate-100 hover:border-emerald-100 rounded-2xl transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`h-10 w-10 flex items-center justify-center rounded-xl font-bold text-white text-xs ${
                            notif.method === "bKash" 
                              ? "bg-[#e2125d]" 
                              : notif.method === "Nagad" 
                                ? "bg-[#f57224]" 
                                : "bg-purple-600"
                          }`}>
                            {notif.method}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-800">{notif.userName}</p>
                            <p className="text-[10px] text-slate-400 font-semibold">{notif.timeAgo}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-slate-900 font-mono">+{notif.amount} ৳</p>
                          <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                            সফল
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Conversion Boost Indicator */}
                <div className="bg-emerald-50 hover:bg-emerald-100/70 cursor-pointer transition-all border border-emerald-100 p-4 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 bg-emerald-200 rounded-xl flex items-center justify-center text-emerald-800 font-bold">
                      ৳
                    </div>
                    <div>
                      <p className="text-xs font-bold text-emerald-900">আজকের সর্বোচ্চ আয়কারী</p>
                      <p className="text-[11px] text-slate-500">কামাল হাসান — ৯৮৩ টাকা আয়</p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-emerald-600" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STATS.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-100 rounded-2xl p-4 sm:p-6 text-center shadow-xs transition-all hover:shadow-md"
            >
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-sans">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">
                {stat.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">কিভাবে কাজ শুরু করবেন?</h2>
          <p className="text-slate-600 text-sm font-medium">
            ৩টি সহজ ধাপে কোনো জটিলতা ছাড়াই টাকা আয় করুন এবং নিজের মোবাইলে উইথড্র নিন।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="bg-white border border-slate-100 rounded-3xl p-8 text-center space-y-4 hover:shadow-lg transition-all relative">
            <div className="absolute top-4 right-4 text-slate-200 font-mono text-5xl font-extrabold">০১</div>
            <div className="h-14 w-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mx-auto">
              <Users className="h-7 w-7" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">ফ্রি একাউন্ট তৈরি করুন</h3>
            <p className="text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
              আপনার সঠিক নাম, মোবাইল নাম্বার এবং ইমেইল দিয়ে মাত্র ৩০ সেকেন্ডে একটি সম্পূর্ণ ফ্রি একাউন্ট তৈরি করুন।
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white border border-slate-100 rounded-3xl p-8 text-center space-y-4 hover:shadow-lg transition-all relative">
            <div className="absolute top-4 right-4 text-slate-200 font-mono text-5xl font-extrabold">০২</div>
            <div className="h-14 w-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mx-auto">
              <Smartphone className="h-7 w-7" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">অফার বা কাজ সম্পন্ন করুন</h3>
            <p className="text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
              আমাদের অফার ওয়ালে থাকা কুইজ, ইউটিউব বিজ্ঞাপন বা অ্যাপ টাস্ক নির্দেশিকা অনুযায়ী যথাযথভাবে সম্পন্ন করুন।
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white border border-slate-100 rounded-3xl p-8 text-center space-y-4 hover:shadow-lg transition-all relative">
            <div className="absolute top-4 right-4 text-slate-200 font-mono text-5xl font-extrabold">০৩</div>
            <div className="h-14 w-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mx-auto">
              <Wallet className="h-7 w-7" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">বিকাশ বা নগদে টাকা বুঝে নিন</h3>
            <p className="text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
              মিনিমাম ব্যালেন্স ৫০ টাকা পুর্ণ হলেই নিজের বিকাশ বা নগদ নাম্বারে সরাসরি উইথড্র দিন। পেমেন্ট পাবেন ২৪ ঘন্টায়।
            </p>
          </div>
        </div>
      </section>

      {/* Referral Info Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-800 to-teal-700 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent)]"></div>
          
          <div className="lg:col-span-8 space-y-4 relative">
            <div className="inline-block bg-teal-100/10 text-teal-200 text-xs font-bold px-3 py-1 rounded-full border border-teal-500/20">
              রেফারেল কমিশন অফার 🎉
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">আপনার বন্ধুদের আমন্ত্রণ জানান এবং রেফার করে উর্পাজন শুরু করুন!</h2>
            <p className="text-teal-100 font-medium text-sm sm:text-base max-w-2xl leading-relaxed">
              আপনার রেফারেল লিংক ব্যবহার করে যেকোনো বন্ধু আমাদের সাইটে রেজিস্টার হয়ে প্রথম অফার সম্পন্ন করলেই ও পাবেন ১০৳ বোনাস এবং আপনি পাবেন ১০৳ সরাসরি ব্যালেন্সে!
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end relative">
            <button
              onClick={onStartEarning}
              className="bg-white hover:bg-slate-50 text-emerald-900 px-8 py-4 rounded-2xl font-extrabold shadow-md transition-all cursor-pointer text-center"
            >
              লিংক শেয়ার করতে যান 🔗
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">সচরাচর জিজ্ঞাসিত প্রশ্নসমূহ (FAQs)</h2>
          <p className="text-slate-500 text-sm font-medium">প্ল্যাটফর্ম সম্পর্কে যেকোনো প্রশ্নের উত্তর নিয়ে আমাদের এই সংক্ষিপ্ত নির্দেশিকা।</p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-100 rounded-2xl overflow-hidden transition-all shadow-xs hover:border-emerald-200"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex justify-between items-center p-5 text-left font-bold text-slate-800 hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base mr-3">{faq.question}</span>
                  {isOpen ? (
                    <ChevronDown className="h-5 w-5 text-emerald-600 shrink-0" />
                  ) : (
                    <ChevronRight className="h-5 w-5 text-slate-400 shrink-0" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="p-5 pt-0 border-t border-slate-50 text-slate-600 text-sm leading-relaxed whitespace-pre-line font-medium">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* User Reviews Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">আমাদের সফল মেম্বারদের প্রতিক্রিয়া</h2>
          <p className="text-slate-500 text-xs sm:text-sm font-semibold">সারা বাংলাদেশে ছড়িয়ে থাকা হাজারের বেশি সন্তুষ্ট ইউজারের ভালোবাসা।</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs space-y-3">
            <div className="flex items-center gap-1 text-amber-500">
              {"★".repeat(5)}
            </div>
            <p className="text-xs text-slate-600 italic font-medium">
              "আমি প্রথমে বিশ্বাস করতাম না। কিন্তু ৩টি সিম্পল সার্ভে আর ১টি অ্যাপ ডাউনলোড অফার শেষ করে মাত্র ৩ ঘন্টায় ১০০ টাকা ক্যাশআউট দিয়েছি। ১৫ মিনিটের ভেতর বিকাশে টাকা পেয়ে গেলাম। অসাধারণ সাইট!"
            </p>
            <div className="pt-2 border-t border-slate-100">
              <p className="text-xs font-bold text-slate-800">শরিফ হোসেন</p>
              <p className="text-[10px] text-slate-400 font-semibold">ঢাকা, বাড্ডা</p>
            </div>
          </div>

          <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs space-y-3">
            <div className="flex items-center gap-1 text-amber-500">
              {"★".repeat(5)}
            </div>
            <p className="text-xs text-slate-600 italic font-medium">
              "প্রতিদিন ক্লাসের ফাঁকে ফ্রী বসে না থেকে ২০-৩০ মিনিট কাজ করি। ফ্রেন্ডদের আমার লিংক দিয়ে রেফার করার পর ভালো বোনাস এসেছে। নগদে পেমেন্ট নিয়ে কোনো ঝামেলা হয়নি।"
            </p>
            <div className="pt-2 border-t border-slate-100">
              <p className="text-xs font-bold text-slate-800">মমতা সরকার</p>
              <p className="text-[10px] text-slate-400 font-semibold">রাজশাহী</p>
            </div>
          </div>

          <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs space-y-3">
            <div className="flex items-center gap-1 text-amber-500">
              {"★".repeat(5)}
            </div>
            <p className="text-xs text-slate-600 italic font-medium">
              "স্পনসর ভিডিওগুলো দেখার কাজ খুব সহজ। আমি নিজে মোবাইল রিচার্জ করার জন্য প্রতিদিন এখান থেকে ৫ মিনিট কাজ করেই উইথড্র মিনিমাম লিমিট করতে পারি। এই ওয়েবসাইট আসলেই প্রশংসনীয়।"
            </p>
            <div className="pt-2 border-t border-slate-100">
              <p className="text-xs font-bold text-slate-800">ইমরান তালুকদার</p>
              <p className="text-[10px] text-slate-400 font-semibold">চট্টগ্রাম</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Branding */}
      <footer className="text-center py-6 border-t border-slate-100 font-medium text-xs text-slate-400">
        <p>© 2026-2027 টাকা_আর্নিং প্ল্যাটফর্ম। সর্বস্বত্ব সংরক্ষিত।</p>
        <p className="mt-1 text-[10px]">এই সাইটটি সম্পূর্ণ ক্লায়েন্ট-সাইড প্রযুক্তি দ্বারা সুরক্ষিত ও পরিচালিত।</p>
      </footer>
    </div>
  );
}
