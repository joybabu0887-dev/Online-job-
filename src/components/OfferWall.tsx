import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Download, ExternalLink, Clock, Filter, CheckCircle2, AlertTriangle, Sparkles, Send, Check } from "lucide-react";
import { DefaultOffer, User, Submission } from "../types";

interface OfferWallProps {
  offers: DefaultOffer[];
  currentUser: User | null;
  onCompleteOffer: (offerId: string, payout: number, proofText?: string) => void;
  submissions: Submission[];
  onOpenAuth: () => void;
}

export default function OfferWall({
  offers,
  currentUser,
  onCompleteOffer,
  submissions,
  onOpenAuth,
}: OfferWallProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>("all");
  const [activeOffer, setActiveOffer] = React.useState<DefaultOffer | null>(null);
  
  // Timer and flow state
  const [timerSeconds, setTimerSeconds] = React.useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = React.useState<boolean>(false);
  const [hasVisitedLink, setHasVisitedLink] = React.useState<boolean>(false);
  const [proofInput, setProofInput] = React.useState<string>("");
  const [isSubmitted, setIsSubmitted] = React.useState<boolean>(false);

  // Filter offers based on category
  const filteredOffers = selectedCategory === "all"
    ? offers
    : offers.filter(o => o.category === selectedCategory);

  // Check if an offer is already submitted or approved
  const getOfferStatus = (offerId: string) => {
    if (!currentUser) return "not-completed";
    const userCompleted = currentUser.completedOffers.includes(offerId);
    if (userCompleted) return "approved";

    // Check in pending submissions
    const matchedSub = submissions.find(s => s.userId === currentUser.id && s.offerId === offerId);
    if (matchedSub) {
      return matchedSub.status; // pending, approved, or rejected
    }
    return "not-completed";
  };

  const handleStartOffer = (offer: DefaultOffer) => {
    setActiveOffer(offer);
    setTimerSeconds(offer.durationSeconds);
    setIsTimerRunning(false);
    setHasVisitedLink(false);
    setProofInput("");
    setIsSubmitted(false);
  };

  const handleVisitLink = () => {
    if (!activeOffer) return;
    // Open relative target URL in new tab safely
    window.open(activeOffer.url, "_blank", "noreferrer,noopener");
    setHasVisitedLink(true);
    setIsTimerRunning(true);
  };

  // Timer Countdown Side-Effect
  React.useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds(prev => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0 && isTimerRunning) {
      setIsTimerRunning(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timerSeconds]);

  const handleSubmitProof = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeOffer || !currentUser) return;

    onCompleteOffer(activeOffer.id, activeOffer.payout, proofInput || "কাজটি শেষ করেছি");
    setIsSubmitted(true);
    setTimeout(() => {
      setActiveOffer(null);
    }, 1500);
  };

  const categories = [
    { id: "all", label: "সব ধরনের অফার" },
    { id: "survey", label: "কুইজ ও জরিপ 📝" },
    { id: "video", label: "ভিডিও ভিউ 📺" },
    { id: "download", label: "অ্যাপ ডাউনলোড 📱" },
    { id: "visit", label: "লিঙ্ক ভিজিট 🌐" },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Banner / Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-500 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-md">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl transform translate-x-10 -translate-y-10"></div>
        <div className="relative space-y-2 max-w-2xl">
          <span className="bg-emerald-800/50 text-emerald-100 text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
            Sponsor Offer Wall
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">সবচেয়ে বেশি পে-আউটের অফারসমূহ</h1>
          <p className="text-xs sm:text-sm text-emerald-50 leading-relaxed font-semibold">
            প্রতিটি অফার সম্পূর্ণ ফ্রি। সঠিক পদ্ধতি এবং নির্দেশাবলি মেনে সঠিকভাবে কাজ জমা দিলে কোনো প্রকার কড়াকড়ি ছাড়াই ইনস্ট্যান্ট ব্যালেন্স যোগ হবে।
          </p>
        </div>
      </div>

      {/* Filter Category Tabs */}
      <div className="flex flex-wrap items-center gap-2 pb-2 overflow-x-auto custom-scrollbar">
        <div className="flex bg-white p-1 rounded-2xl border border-slate-100 shadow-xs">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === cat.id
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOffers.map(offer => {
          const status = getOfferStatus(offer.id);
          
          return (
            <div
              key={offer.id}
              id={`offer-card-${offer.id}`}
              className="bg-white border hover:border-emerald-200 rounded-3xl p-6 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Category & Status */}
                <div className="flex justify-between items-center">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                    offer.category === "survey"
                      ? "bg-blue-50 text-blue-800 border border-blue-100"
                      : offer.category === "video"
                        ? "bg-red-50 text-red-800 border border-red-100"
                        : offer.category === "download"
                          ? "bg-purple-50 text-purple-800 border border-purple-100"
                          : "bg-emerald-50 text-emerald-800 border border-emerald-100"
                  }`}>
                    {offer.category === "survey" && "কুইজ ও জরিপ"}
                    {offer.category === "video" && "ভিডিও দেখা"}
                    {offer.category === "download" && "অ্যাপ ডাউনলোড"}
                    {offer.category === "visit" && "লিঙ্ক ভিজিট"}
                  </span>

                  {status !== "not-completed" && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      status === "approved"
                        ? "bg-emerald-100 text-emerald-800"
                        : status === "pending"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-red-100 text-red-800"
                    }`}>
                      {status === "approved" && "অনুমোদিত"}
                      {status === "pending" && "যাচাইাধীন"}
                      {status === "rejected" && "প্রত্যাখ্যাত"}
                    </span>
                  )}
                </div>

                {/* Offer Title & Info */}
                <div className="space-y-2">
                  <h3 className="font-bold text-slate-800 text-base leading-snug hover:text-emerald-700 transition-colors">
                    {offer.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-semibold line-clamp-2">
                    {offer.instructions}
                  </p>
                </div>

                {/* Payout Metric */}
                <div className="bg-slate-50 rounded-2xl p-3 flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-slate-400" />
                    <span className="text-[11px] text-slate-500 font-bold">সময়: {offer.durationSeconds} সেকেন্ড</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-400 font-bold">পুরস্কার</span>
                    <p className="text-lg font-extrabold text-[#059669] font-sans -mt-1">{offer.payout} ৳</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-5 border-t border-slate-50 mt-5">
                {currentUser ? (
                  status === "approved" ? (
                    <button
                      disabled
                      className="w-full bg-slate-100 text-slate-400 py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-not-allowed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      এই অফারটি সম্পন্ন হয়েছে
                    </button>
                  ) : status === "pending" ? (
                    <button
                      disabled
                      className="w-full bg-slate-100 text-amber-600 py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-not-allowed"
                    >
                      <Clock className="h-4 w-4" />
                      অ্যামডিন রিভিউ এর জন্য অপেক্ষমান
                    </button>
                  ) : (
                    <button
                      onClick={() => handleStartOffer(offer)}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer transform active:scale-95 shadow-xs"
                    >
                      কাজটি শুরু করুন 🎉
                    </button>
                  )
                ) : (
                  <button
                    onClick={onOpenAuth}
                    className="w-full bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-600 py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                  >
                    লগইন করে অফার দেখুন 👤
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Offer Completion Countdown Popup Modal */}
      <AnimatePresence>
        {activeOffer && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-slate-100 shadow-2xl space-y-6 relative"
            >
              <button
                onClick={() => setActiveOffer(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 bg-slate-50 hover:bg-slate-100 rounded-full transition-colors cursor-pointer text-sm font-bold w-8 h-8 flex items-center justify-center"
              >
                ✕
              </button>

              <div className="space-y-2">
                <span className="inline-block bg-teal-50 text-teal-800 text-[10px] uppercase font-bold border border-teal-200 px-3 py-1 rounded-full">
                  সক্রিয় আর্নিং টাস্ক
                </span>
                <h3 className="text-xl font-bold text-slate-900 leading-snug">{activeOffer.title}</h3>
                <p className="text-xs text-slate-500 font-medium">নিজে দেওয়া নিয়মাবলি নিখুঁতভাবে শেষ করুন:</p>
              </div>

              {/* Instructions Detail */}
              <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100 text-emerald-950 space-y-2 text-xs sm:text-sm font-medium">
                <p className="font-bold">ধাপ সমূহ:</p>
                <p>১. নিচে দেওয়া নীল বাটনে ক্লিক করে স্পনসর লিঙ্কে চলে যান।</p>
                <p>২. যাওয়ার পর লিংকটি ক্লোজ বা রিফ্রেশ না করে কমপক্ষে <span className="font-bold underline">{activeOffer.durationSeconds} সেকেন্ড</span> অপেক্ষা করুন।</p>
                <p>৩. সময় শেষ হলে 'প্রুফ বা প্রমাণ' জমা দিয়ে টাস্কটি সম্পন্ন করুন!</p>
              </div>

              {/* Interaction Block */}
              <div className="space-y-4">
                {!hasVisitedLink ? (
                  <button
                    onClick={handleVisitLink}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
                  >
                    স্পনসর লিঙ্কে ভিজিট করুন <ExternalLink className="h-4.5 w-4.5" />
                  </button>
                ) : (
                  <div className="space-y-5 text-center p-4 border border-dashed border-slate-200 rounded-2xl">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">টাইমার কাউন্টডাউন</p>
                    
                    {timerSeconds > 0 ? (
                      <div className="flex flex-col items-center justify-center gap-2">
                        <div className="h-16 w-16 rounded-full border-4 border-slate-100 border-t-emerald-500 animate-spin flex items-center justify-center">
                          <span className="text-lg font-mono font-extrabold text-slate-700 select-none duration-75">
                            {timerSeconds}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-amber-600 flex items-center gap-1 mt-1 justify-center">
                          <Clock className="h-3.5 w-3.5" /> অফার পেজে অপেক্ষা করুন... অনুগ্রহ করে পৃষ্ঠা বন্ধ করবেন না।
                        </p>
                      </div>
                    ) : (
                      <div className="text-center space-y-2">
                        <div className="h-12 w-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto">
                          <CheckCircle2 className="h-6 w-6" />
                        </div>
                        <p className="text-sm font-bold text-emerald-800">সময় শেষ! আপনি প্রমাণ জমা দিতে পারবেন।</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Form Submission proof */}
              {hasVisitedLink && timerSeconds === 0 && (
                <form onSubmit={handleSubmitProof} className="space-y-3 pt-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block">
                      কাজের প্রমাণ লিখন (ঐচ্ছিক - মন্তব্য বা আইডি দিন)
                    </label>
                    <input
                      type="text"
                      value={proofInput}
                      onChange={e => setProofInput(e.target.value)}
                      placeholder="যেমন: Done / আপনার ইমেইল বা আইডি লিখে দিন"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#059669] hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    {isSubmitted ? (
                      <>
                        <Check className="h-4.5 w-4.5" />
                        প্রমাণ জমা নেওয়া হয়েছে!
                      </>
                    ) : (
                      <>
                        <Send className="h-4.5 w-4.5" />
                        কাজ জমা দিন এবং বোনাস বুঝে নিন
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
