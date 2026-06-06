import { DefaultOffer, LiveNotification } from "../types";

export const INITIAL_OFFERS: DefaultOffer[] = [
  {
    id: "offer-1",
    title: "বিকাশ অ্যাপ রেফারেল কুইজ ও অফার",
    category: "survey",
    payout: 45,
    instructions: "নিচের লিঙ্কে ক্লিক করে কুইজে অংশ নিন এবং ৫টি সাধারণ প্রশ্নের উত্তর দিন। শেষে একটি স্ক্রিনশট বা মতামত দিন।",
    url: "https://www.bkash.com",
    durationSeconds: 15
  },
  {
    id: "offer-2",
    title: "ইউটিউব মার্কেটিং ভিডিও দেখে আয়",
    category: "video",
    payout: 25,
    instructions: "ভিডিওটি ৩০ সেকেন্ডের জন্য মনোযোগ দিয়ে দেখুন এবং লাইক ও সাবস্ক্রাইব করুন। পৃষ্ঠা বন্ধ করবেন না।",
    url: "https://www.youtube.com",
    durationSeconds: 10
  },
  {
    id: "offer-3",
    title: "নগদ একাউন্ট খোলার সঠিক নিয়ম ও অফার",
    category: "visit",
    payout: 35,
    instructions: "নিচের লিঙ্কে ক্লিক করে নগদের অফার পৃষ্ঠাটি ভিজিট করুন এবং ২৫ সেকেন্ড অপেক্ষা করুন।",
    url: "https://www.nogod.com.bd",
    durationSeconds: 25
  },
  {
    id: "offer-4",
    title: "মোবাইল গেমিং অ্যাপ ডাউনলোড ও ১ মিনিট খেলা",
    category: "download",
    payout: 80,
    instructions: "গেমিং সাইট বা অ্যাপ ভিজিট করে ১ মিনিট গেম খেলুন। সঠিক আইডি দিয়ে ক্লেম করুন।",
    url: "https://play.google.com",
    durationSeconds: 30
  },
  {
    id: "offer-5",
    title: "টেলিগ্রাম আর্নিং গ্রুপ জয়েন এবং চ্যানেল সাবস্ক্রিপশন",
    category: "visit",
    payout: 20,
    instructions: "আমাদের অফিসিয়াল স্পনসর চ্যানেলটি ভিজিট করুন এবং ২৫ সেকেন্ডের জন্য কনটেন্ট পড়ুন।",
    url: "https://telegram.org",
    durationSeconds: 15
  }
];

export const MOCK_NOTIFICATIONS: LiveNotification[] = [
  { id: "n1", userName: "রহমান শেখ", amount: 250, method: "bKash", timeAgo: "৩ মিনিট আগে" },
  { id: "n2", userName: "সাদিয়া আক্তার", amount: 500, method: "Nagad", timeAgo: "৫ মিনিট আগে" },
  { id: "n3", userName: "আরিফুল ইসলাম", amount: 320, method: "bKash", timeAgo: "৭ মিনিট আগে" },
  { id: "n4", userName: "তাসনিম জাহান", amount: 150, method: "Rocket", timeAgo: "১০ মিনিট আগে" },
  { id: "n5", userName: "আব্দুল্লাহ আল নোমান", amount: 450, method: "Nagad", timeAgo: "১২ মিনিট আগে" }
];

export const FAQS = [
  {
    question: "সিপিএম (CPM) ও সিপিএ (CPA) মার্কেটিং কি?",
    answer: "সিপিএম মানে হলো 'Cost Per Mille' বা প্রতি হাজার ভিউতে আয়। সিপিএ মানে হলো 'Cost Per Action' অর্থাৎ প্রতিটি কাজের জন্য নির্দিষ্ট আয়। আমাদের এই প্ল্যাটফর্মে কাজ সম্পন্ন করে আপনি বিকাশ, নগদ ও রকেট এর মাধ্যমে টাকা তুলতে পারবেন।"
  },
  {
    question: "একটি অফার কতবার সম্পন্ন করা যাবে?",
    answer: "প্রতিটি ইউনিক অফার একজন ইউজার সাধারণত একবারই সম্পন্ন করতে পারবেন। তবে নতুন নতুন অফার প্রতিনিয়ত ড্যাশবোর্ডে যোগ করা হয়।"
  },
  {
    question: "পেমেন্ট পেতে কত সময় লাগে?",
    answer: "উইথড্র রিকোয়েস্ট দেওয়ার পর আমাদের অ্যাডমিন প্যনেল তা যাচাই-বাছাই করে সর্বোচ্চ ২৪ থেকে ৪৮ ঘন্টার মধ্যে আপনার বিকাশ, নগদ বা রকেটে পেমেন্ট পাঠিয়ে দেয়।"
  },
  {
    question: "রেফারেল কমিশন কিভাবে কাজ করে?",
    answer: "আপনার রেফারেল লিংক ব্যবহার করে কেউ সাইন আপ করলে এবং কোনো অফার প্রথমবার সঠিকভাবে সম্পন্ন করলে আপনি প্রতি রেফারে ১০ টাকা সরাসরি বোনাস পাবেন!"
  },
  {
    question: "আমি কি একাধিক একাউন্ট খুলতে পারি?",
    answer: "না। একটি ডিভাইস বা একটি আইপি অ্যাড্রেস থেকে কেবল একটি একাউন্টই খোলার অনুমতি রয়েছে। একাধিক একাউন্ট খুললে আপনার সকল একাউন্ট সতর্কবার্তা ছাড়াই ব্যান করা হতে পারে।"
  }
];

export const STATS = [
  { title: "মোট সক্রিয় ইউজার", value: "১২,৪০০+", color: "from-blue-500 to-indigo-600" },
  { title: "আজকের মোট কাজ", value: "৩,৫০০+", color: "from-emerald-500 to-teal-600" },
  { title: "মোট পেমেন্ট পরিশোধ", value: "৩,৮৫,০০০ ৳", color: "from-pink-500 to-rose-600" },
  { title: "প্রতি রেফারে আয়", value: "১০ টাকা", color: "from-amber-500 to-orange-600" }
];
