export interface DefaultOffer {
  id: string;
  title: string;
  category: "survey" | "download" | "video" | "visit";
  payout: number; // in BDT (টাকা)
  instructions: string;
  url: string;
  durationSeconds: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  paymentMethod: "bKash" | "Nagad" | "Rocket";
  accountNumber: string;
  balance: number;
  completedOffers: string[]; // completed offer IDs
  referredBy?: string;
  referralCode: string;
  referralEarnings: number;
}

export interface Submission {
  id: string;
  userId: string;
  offerId: string;
  offerTitle: string;
  payout: number;
  submittedAt: string;
  status: "pending" | "approved" | "rejected";
  proof?: string; // proof input by the user (optional)
}

export interface Withdrawal {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  method: "bKash" | "Nagad" | "Rocket";
  accountNumber: string;
  status: "pending" | "approved" | "rejected";
  requestedAt: string;
}

export interface LiveNotification {
  id: string;
  userName: string;
  amount: number;
  method: string;
  timeAgo: string;
}
