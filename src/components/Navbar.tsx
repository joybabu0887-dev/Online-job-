import React from "react";
import { Coins, LogOut, Shield, Menu, User, Sparkles, HelpCircle } from "lucide-react";
import { User as UserType } from "../types";

interface NavbarProps {
  currentUser: UserType | null;
  onLogout: () => void;
  isAdmin: boolean;
  onToggleAdmin: () => void;
  currentTab: string;
  onChangeTab: (tab: string) => void;
  onOpenAuth: () => void;
}

export default function Navbar({
  currentUser,
  onLogout,
  isAdmin,
  onToggleAdmin,
  currentTab,
  onChangeTab,
  onOpenAuth,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <nav id="app-navbar" className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => onChangeTab("home")}
              className="flex items-center gap-2 cursor-pointer hover:opacity-90 transition-all text-left"
            >
              <div className="p-2 bg-gradient-to-tr from-emerald-500 to-teal-500 rounded-xl text-white shadow-xs">
                <Coins className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent tracking-tight">
                  টাকা_আর্নিং
                </span>
                <span className="block text-[9px] text-slate-400 font-medium tracking-widest uppercase -mt-1">
                  CPM/CPA PLATFORM
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => onChangeTab("home")}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                currentTab === "home"
                  ? "bg-emerald-50 text-emerald-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              হোম পৃষ্ঠা
            </button>
            <button
              onClick={() => onChangeTab("offers")}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                currentTab === "offers"
                  ? "bg-emerald-50 text-emerald-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              অফার ওয়াল 🌟
            </button>
            <button
              onClick={() => onChangeTab("withdraw")}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                currentTab === "withdraw"
                  ? "bg-emerald-50 text-emerald-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              উইথড্র করুন
            </button>
            <button
              onClick={() => onChangeTab("referral")}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                currentTab === "referral"
                  ? "bg-emerald-50 text-emerald-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              রেফার ও আয়
            </button>
          </div>

          {/* Right Area: Balance & Profile / Login & Admin Mock Trigger */}
          <div className="hidden md:flex items-center gap-3">
            {/* Simulation/Admin Toggle */}
            <button
              onClick={onToggleAdmin}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                isAdmin
                  ? "bg-amber-500 text-white border-amber-600 shadow-xs"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <Shield className="h-3.5 w-3.5" />
              {isAdmin ? "অ্যাডমিন বন্ধ করুন" : "অ্যাডমিন প্যানেল"}
            </button>

            {currentUser ? (
              <div className="flex items-center gap-3">
                <div className="bg-emerald-50 border border-emerald-100 px-4 py-1.5 rounded-2xl flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-sm font-semibold text-emerald-800">
                    ব্যালেন্স: <span className="font-mono text-base font-bold">{currentUser.balance.toFixed(2)}</span> ৳
                  </span>
                </div>

                <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                  <div className="text-right">
                    <p className="text-xs font-bold text-slate-800">{currentUser.name}</p>
                    <p className="text-[10px] text-slate-400">{currentUser.phone}</p>
                  </div>
                  <button
                    onClick={onLogout}
                    title="লগআউট"
                    className="p-1 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-all cursor-pointer"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-xl text-sm font-semibold transition-all shadow-xs cursor-pointer"
              >
                <User className="h-4 w-4" />
                লগইন / সাইন আপ
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={onToggleAdmin}
              className={`flex items-center p-1.5 rounded-lg text-[11px] font-semibold border transition-all ${
                isAdmin
                  ? "bg-amber-500 text-white border-amber-600"
                  : "bg-slate-50 text-slate-700 border-slate-200"
              }`}
            >
              <Shield className="h-3.5 w-3.5 mr-0.5" />
              {isAdmin ? "অ্যাডমিন" : "অ্যাডমিন"}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 transition-all"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-2">
          {currentUser && (
            <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl mb-3 flex justify-between items-center">
              <div>
                <p className="text-xs text-slate-500 font-medium">{currentUser.name}</p>
                <p className="text-sm font-bold text-emerald-800">ব্যালেন্স: {currentUser.balance.toFixed(2)} ৳</p>
              </div>
              <button
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-1.5 text-xs text-red-600 bg-red-50 px-3 py-1.5 rounded-lg hover:bg-red-100 transition-all font-semibold"
              >
                <LogOut className="h-4.5 w-4.5" /> log out
              </button>
            </div>
          )}

          <button
            onClick={() => {
              onChangeTab("home");
              setMobileMenuOpen(false);
            }}
            className={`block w-full text-left px-3 py-2 rounded-md text-base font-semibold ${
              currentTab === "home" ? "bg-emerald-50 text-emerald-700" : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            হোম পৃষ্ঠা
          </button>
          <button
            onClick={() => {
              onChangeTab("offers");
              setMobileMenuOpen(false);
            }}
            className={`block w-full text-left px-3 py-2 rounded-md text-base font-semibold ${
              currentTab === "offers" ? "bg-emerald-50 text-emerald-700" : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            অফার ওয়াল 🌟
          </button>
          <button
            onClick={() => {
              onChangeTab("withdraw");
              setMobileMenuOpen(false);
            }}
            className={`block w-full text-left px-3 py-2 rounded-md text-base font-semibold ${
              currentTab === "withdraw" ? "bg-emerald-50 text-emerald-700" : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            উইথড্র করুন
          </button>
          <button
            onClick={() => {
              onChangeTab("referral");
              setMobileMenuOpen(false);
            }}
            className={`block w-full text-left px-3 py-2 rounded-md text-base font-semibold ${
              currentTab === "referral" ? "bg-emerald-50 text-emerald-700" : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            রেফার ও আয়
          </button>

          {!currentUser && (
            <button
              onClick={() => {
                onOpenAuth();
                setMobileMenuOpen(false);
              }}
              className="mt-2 w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-lg font-semibold transition-all"
            >
              <User className="h-4.5 w-4.5" />
              লগইন / সাইন আপ
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
