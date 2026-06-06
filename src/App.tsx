import React from "react";
import Navbar from "./components/Navbar";
import LandingHero from "./components/LandingHero";
import OfferWall from "./components/OfferWall";
import Withdrawal from "./components/Withdrawal";
import Referral from "./components/Referral";
import AdminPanel from "./components/AdminPanel";
import AuthModal from "./components/AuthModal";

import { User, DefaultOffer, Submission, Withdrawal as WithdrawalType, LiveNotification } from "./types";
import { INITIAL_OFFERS, MOCK_NOTIFICATIONS } from "./data/defaultData";
import { Coins, LogIn, Sparkles, TrendingUp, Users, Wallet } from "lucide-react";

export default function App() {
  // Navigation Tabs: 'home' | 'offers' | 'withdraw' | 'referral'
  const [currentTab, setCurrentTab] = React.useState<string>("home");
  
  // Auth control
  const [currentUser, setCurrentUser] = React.useState<User | null>(null);
  const [isAuthOpen, setIsAuthOpen] = React.useState<boolean>(false);
  const [refParam, setRefParam] = React.useState<string>("");

  // Sandbox State (All persisted in LocalStorage)
  const [users, setUsers] = React.useState<User[]>([]);
  const [offers, setOffers] = React.useState<DefaultOffer[]>([]);
  const [submissions, setSubmissions] = React.useState<Submission[]>([]);
  const [withdrawals, setWithdrawals] = React.useState<WithdrawalType[]>([]);
  const [liveNotifications, setLiveNotifications] = React.useState<LiveNotification[]>(MOCK_NOTIFICATIONS);

  // View as Admin mode toggle
  const [isAdmin, setIsAdmin] = React.useState<boolean>(false);

  // Initialize Data from LocalStorage/Defaults on Mount
  React.useEffect(() => {
    // Determine if there is an active referral query param
    const params = new URLSearchParams(window.location.search);
    const refCode = params.get("ref");
    if (refCode) {
      setRefParam(refCode);
      setIsAuthOpen(true); // Open auth instantly to prompt register with referee code!
    }

    // 1. Load Custom/Preset Offers
    const savedOffers = localStorage.getItem("cpa_offers_list");
    if (savedOffers) {
      setOffers(JSON.parse(savedOffers));
    } else {
      setOffers(INITIAL_OFFERS);
      localStorage.setItem("cpa_offers_list", JSON.stringify(INITIAL_OFFERS));
    }

    // 2. Load Registered Users DB
    const savedUsers = localStorage.getItem("cpa_users");
    let parsedUsers: User[] = [];
    if (savedUsers) {
      parsedUsers = JSON.parse(savedUsers);
      setUsers(parsedUsers);
    } else {
      // Seed a sample admin user & test earner
      const seedUsers: User[] = [
        {
          id: "seed-user-1",
          name: "জসিম উদ্দিন",
          email: "jasim@example.com",
          phone: "01712345678",
          paymentMethod: "bKash",
          accountNumber: "01712345678",
          balance: 140.00,
          completedOffers: ["offer-1"],
          referralCode: "BDJASIM",
          referralEarnings: 20
        },
        {
          id: "seed-user-2",
          name: "আফসানা মিমি",
          email: "mimi@example.com",
          phone: "01998765432",
          paymentMethod: "Nagad",
          accountNumber: "01998765432",
          balance: 20.00,
          completedOffers: [],
          referralCode: "BDMIMI",
          referralEarnings: 0
        }
      ];
      parsedUsers = seedUsers;
      setUsers(seedUsers);
      localStorage.setItem("cpa_users", JSON.stringify(seedUsers));
    }

    // 3. Load Task Submissions DB
    const savedSubmissions = localStorage.getItem("cpa_submissions");
    if (savedSubmissions) {
      setSubmissions(JSON.parse(savedSubmissions));
    } else {
      const defaultSubmissions: Submission[] = [
        {
          id: "sub-1",
          userId: "seed-user-1",
          offerId: "offer-1",
          offerTitle: "বিকাশ অ্যাপ রেফারেল কুইজ ও অফার",
          payout: 45,
          submittedAt: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
          status: "approved",
          proof: "Done, and i liked the app."
        }
      ];
      setSubmissions(defaultSubmissions);
      localStorage.setItem("cpa_submissions", JSON.stringify(defaultSubmissions));
    }

    // 4. Load Cashouts DB
    const savedWithdrawals = localStorage.getItem("cpa_withdrawals");
    if (savedWithdrawals) {
      setWithdrawals(JSON.parse(savedWithdrawals));
    } else {
      const defaultWithdrawals: WithdrawalType[] = [
        {
          id: "w-1",
          userId: "seed-user-1",
          userName: "জসিম উদ্দিন",
          amount: 100,
          method: "bKash",
          accountNumber: "01712345678",
          status: "approved",
          requestedAt: new Date(Date.now() - 3600000 * 1).toISOString() // 1 hour ago
        }
      ];
      setWithdrawals(defaultWithdrawals);
      localStorage.setItem("cpa_withdrawals", JSON.stringify(defaultWithdrawals));
    }

    // 5. Restore current session if possible
    const activeSession = localStorage.getItem("cpa_current_user");
    if (activeSession) {
      const parsedSessUser = JSON.parse(activeSession);
      // Double check from master list to synchronize balance
      const matched = parsedUsers.find(u => u.id === parsedSessUser.id);
      if (matched) {
        setCurrentUser(matched);
      } else {
        setCurrentUser(parsedSessUser);
      }
    }
  }, []);

  // Periodic simulated live notifications effect (simulating traffic/withdrawals)
  React.useEffect(() => {
    const names = [
      "হাসান রাজা", "রিফাত হোসাইন", "ফারজানা ইসলাম", "বিপ্লব রায়", "নুসরাত জাহান", 
      "আরিফ চৌধুরী", "নিঝুম আক্তার", "তানভীর রহমান", "মেহেদী হাসান", "সুরাইয়া পারভীন"
    ];
    const methods: ("bKash" | "Nagad" | "Rocket")[] = ["bKash", "Nagad", "Rocket"];
    const amounts = [100, 150, 200, 300, 450, 500];

    const interval = setInterval(() => {
      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomMethod = methods[Math.floor(Math.random() * methods.length)];
      const randomAmount = amounts[Math.floor(Math.random() * amounts.length)];
      
      const newNotification: LiveNotification = {
        id: "notif-" + Date.now(),
        userName: randomName,
        amount: randomAmount,
        method: randomMethod,
        timeAgo: "এখনই"
      };

      setLiveNotifications(prev => [newNotification, ...prev.slice(0, 4)]);
    }, 18000); // Trigger clean mockup BDT alerts every 18 seconds!

    return () => clearInterval(interval);
  }, []);

  // Sync user state to localStorage and update state
  const syncUsersList = (updatedList: User[]) => {
    setUsers(updatedList);
    localStorage.setItem("cpa_users", JSON.stringify(updatedList));

    // Also update currently active user session if matched
    if (currentUser) {
      const freshUser = updatedList.find(u => u.id === currentUser.id);
      if (freshUser) {
        setCurrentUser(freshUser);
        localStorage.setItem("cpa_current_user", JSON.stringify(freshUser));
      }
    }
  };

  // Sign out handler
  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("cpa_current_user");
    setCurrentTab("home");
  };

  // Auth response handlers
  const handleAuthLogin = (userData: User) => {
    setCurrentUser(userData);
    localStorage.setItem("cpa_current_user", JSON.stringify(userData));
    // Save updated users database if needed
    const updatedUsers = users.map(u => u.id === userData.id ? userData : u);
    setUsers(updatedUsers);
    setCurrentTab("offers"); // Route to offer wall right after login!
  };

  const handleAuthRegister = (userData: User) => {
    setCurrentUser(userData);
    localStorage.setItem("cpa_current_user", JSON.stringify(userData));
    
    // Refresh local lists
    const saved = localStorage.getItem("cpa_users");
    if (saved) {
      setUsers(JSON.parse(saved));
    }
    setCurrentTab("offers");
  };

  // Interactive Offer Handlers
  const handleCompleteOffer = (offerId: string, payout: number, proofText?: string) => {
    if (!currentUser) return;

    const targetOffer = offers.find(o => o.id === offerId);
    if (!targetOffer) return;

    // Create a new submission request in pending state
    const newSub: Submission = {
      id: "sub-" + Math.random().toString(36).substr(2, 9),
      userId: currentUser.id,
      offerId: offerId,
      offerTitle: targetOffer.title,
      payout: payout,
      submittedAt: new Date().toISOString(),
      status: "pending",
      proof: proofText || "কাজ সম্পন্ন করেছি।"
    };

    const updatedSubs = [newSub, ...submissions];
    setSubmissions(updatedSubs);
    localStorage.setItem("cpa_submissions", JSON.stringify(updatedSubs));
  };

  // Interactive Cashout Handler
  const handleAddWithdrawal = (amount: number, method: "bKash" | "Nagad" | "Rocket", accountNum: string) => {
    if (!currentUser) return false;

    // Deduct balance from user immediately (to avoid double withdraw, standard practice in CPA)
    const updatedUsers = users.map(u => {
      if (u.id === currentUser.id) {
        return {
          ...u,
          balance: u.balance - amount
        };
      }
      return u;
    });
    syncUsersList(updatedUsers);

    // Create Withdrawal Record
    const newWithdrawal: WithdrawalType = {
      id: "w-" + Math.random().toString(36).substr(2, 9),
      userId: currentUser.id,
      userName: currentUser.name,
      amount: amount,
      method: method,
      accountNumber: accountNum,
      status: "pending",
      requestedAt: new Date().toISOString()
    };

    const updatedWithdrawals = [newWithdrawal, ...withdrawals];
    setWithdrawals(updatedWithdrawals);
    localStorage.setItem("cpa_withdrawals", JSON.stringify(updatedWithdrawals));
    return true;
  };

  // --- ADMIN PANEL ACTION PROPAGATORS ---

  // 1. Approve completion of a user CPA submission
  const handleApproveSubmission = (subId: string) => {
    const updatedSubmissions = submissions.map(sub => {
      if (sub.id === subId) {
        // Find corresponding user in the master list and pay them!
        const targetUserId = sub.userId;
        const matchingUser = users.find(u => u.id === targetUserId);
        
        if (matchingUser && sub.status === "pending") {
          const alreadyCompleted = matchingUser.completedOffers.includes(sub.offerId);
          const completedList = alreadyCompleted 
            ? matchingUser.completedOffers 
            : [...matchingUser.completedOffers, sub.offerId];

          const updatedUsers = users.map(u => {
            if (u.id === targetUserId) {
              return {
                ...u,
                balance: u.balance + sub.payout,
                completedOffers: completedList
              };
            }
            return u;
          });
          syncUsersList(updatedUsers);
        }
        
        return { ...sub, status: "approved" as const };
      }
      return sub;
    });

    setSubmissions(updatedSubmissions);
    localStorage.setItem("cpa_submissions", JSON.stringify(updatedSubmissions));
  };

  // 2. Reject CPA Submission
  const handleRejectSubmission = (subId: string) => {
    const updatedSubmissions = submissions.map(sub => {
      if (sub.id === subId) {
        return { ...sub, status: "rejected" as const };
      }
      return sub;
    });
    setSubmissions(updatedSubmissions);
    localStorage.setItem("cpa_submissions", JSON.stringify(updatedSubmissions));
  };

  // 3. Approve BDT Cashout Withdrawal
  const handleApproveWithdrawal = (withdrawId: string) => {
    const updatedWithdrawals = withdrawals.map(w => {
      if (w.id === withdrawId) {
        return { ...w, status: "approved" as const };
      }
      return w;
    });
    setWithdrawals(updatedWithdrawals);
    localStorage.setItem("cpa_withdrawals", JSON.stringify(updatedWithdrawals));
  };

  // 4. Reject and refund BDT Cashout Withdrawal
  const handleRejectWithdrawal = (withdrawId: string) => {
    const updatedWithdrawals = withdrawals.map(w => {
      if (w.id === withdrawId) {
        // Refund back to user's balance
        const targetUserId = w.userId;
        const updatedUsers = users.map(u => {
          if (u.id === targetUserId) {
            return {
              ...u,
              balance: u.balance + w.amount
            };
          }
          return u;
        });
        syncUsersList(updatedUsers);

        return { ...w, status: "rejected" as const };
      }
      return w;
    });
    setWithdrawals(updatedWithdrawals);
    localStorage.setItem("cpa_withdrawals", JSON.stringify(updatedWithdrawals));
  };

  // 5. Add Custom CPM/CPA Offer dynamically online
  const handleAddCustomOffer = (newOfferData: Omit<DefaultOffer, "id">) => {
    const uniqueId = "offer-" + Date.now();
    const newOfferInstance: DefaultOffer = {
      id: uniqueId,
      ...newOfferData
    };

    const updatedOffers = [newOfferInstance, ...offers];
    setOffers(updatedOffers);
    localStorage.setItem("cpa_offers_list", JSON.stringify(updatedOffers));
  };

  const handleDeleteOffer = (offerId: string) => {
    const updatedOffers = offers.filter(o => o.id !== offerId);
    setOffers(updatedOffers);
    localStorage.setItem("cpa_offers_list", JSON.stringify(updatedOffers));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fdfdfd] antialiased">
      {/* Target Navigation bar */}
      <Navbar
        currentUser={currentUser}
        onLogout={handleLogout}
        isAdmin={isAdmin}
        onToggleAdmin={() => setIsAdmin(!isAdmin)}
        currentTab={currentTab}
        onChangeTab={setCurrentTab}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Render interactive admin mode alert block if currently toggled on */}
        {isAdmin && (
          <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1">
              <h3 className="text-sm font-black text-amber-900 flex items-center gap-1">
                ⭐ আপনি বর্তমানে অ্যাডমিন ডেমো মোডে আছেন
              </h3>
              <p className="text-xs text-amber-800 leading-relaxed font-semibold">
                এই প্যানেল ব্যবহার করে আপনি গ্রাহক হিসেবে জমাকৃত কাজের প্রমাণ অনুমোদন, নতুন অফার প্রকাশ, কিংবা উইথড্র রিকোয়েস্ট পাস করতে পারবেন।
              </p>
            </div>
            <button
              onClick={() => setCurrentTab("admin")}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-5 rounded-2xl text-xs shrink-0 cursor-pointer shadow-xs"
            >
              অ্যাডমিন কন্ট্রোল সেন্টারে যান 📊
            </button>
          </div>
        )}

        {/* Auth profile dashboard banner state if registered user logged in */}
        {currentUser && currentTab !== "admin" && (
          <div className="mb-8 p-6 bg-slate-900 text-white rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.15),transparent)]"></div>
            
            <div className="space-y-2 relative">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span className="text-[10px] text-emerald-400 font-extrabold uppercase tracking-wider">
                  user dashboard is active
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight">স্বাগতম, {currentUser.name}! 👋</h1>
              <p className="text-xs text-slate-300 font-semibold max-w-lg">
                আপনার রেফারেল কোড: <span className="text-emerald-300 font-mono font-bold font-sans">{currentUser.referralCode}</span>। বন্ধুরা প্রথম অফার শেষ করলেই আপনারা দুজনেই ১০ টাকা কুইক বোনাস পাবেন।
              </p>
            </div>

            {/* Balances widgets */}
            <div className="flex gap-4 w-full md:w-auto relative">
              <div className="bg-white/5 border border-white/15 p-4 rounded-2xl text-left shrink-0 min-w-[120px] bg-slate-800/50">
                <span className="text-[9px] text-slate-400 font-bold uppercase block mb-1">মোট আর্নিং ব্যালেন্স</span>
                <p className="text-lg font-mono font-extrabold text-emerald-400 leading-none">{currentUser.balance.toFixed(2)} ৳</p>
              </div>

              <div className="bg-white/5 border border-white/15 p-4 rounded-2xl text-left shrink-0 min-w-[120px] bg-slate-800/50">
                <span className="text-[9px] text-slate-400 font-bold uppercase block mb-1">সম্পন্ন করা কাজ</span>
                <p className="text-lg font-mono font-extrabold leading-none text-white">{currentUser.completedOffers.length} টি</p>
              </div>
            </div>
          </div>
        )}

        {/* Central Router logic */}
        {currentTab === "home" && (
          <LandingHero
            currentUser={currentUser}
            onStartEarning={() => {
              if (currentUser) {
                setCurrentTab("offers");
              } else {
                setIsAuthOpen(true);
              }
            }}
            onOpenAuth={() => setIsAuthOpen(true)}
            liveNotifications={liveNotifications}
          />
        )}

        {currentTab === "offers" && (
          <OfferWall
            offers={offers}
            currentUser={currentUser}
            onCompleteOffer={handleCompleteOffer}
            submissions={submissions}
            onOpenAuth={() => setIsAuthOpen(true)}
          />
        )}

        {currentTab === "withdraw" && (
          <Withdrawal
            currentUser={currentUser}
            withdrawals={withdrawals}
            onAddWithdrawal={handleAddWithdrawal}
            onOpenAuth={() => setIsAuthOpen(true)}
          />
        )}

        {currentTab === "referral" && (
          <Referral
            currentUser={currentUser}
            onOpenAuth={() => setIsAuthOpen(true)}
          />
        )}

        {currentTab === "admin" && (
          <AdminPanel
            users={users}
            submissions={submissions}
            withdrawals={withdrawals}
            offers={offers}
            onApproveSubmission={handleApproveSubmission}
            onRejectSubmission={handleRejectSubmission}
            onApproveWithdrawal={handleApproveWithdrawal}
            onRejectWithdrawal={handleRejectWithdrawal}
            onAddCustomOffer={handleAddCustomOffer}
            onDeleteOffer={handleDeleteOffer}
          />
        )}

      </main>

      {/* Auth Register/Login Modal state */}
      {isAuthOpen && (
        <AuthModal
          initialReferralCode={refParam}
          onClose={() => setIsAuthOpen(false)}
          onLoginSuccess={handleAuthLogin}
          onRegisterSuccess={handleAuthRegister}
        />
      )}
    </div>
  );
}
