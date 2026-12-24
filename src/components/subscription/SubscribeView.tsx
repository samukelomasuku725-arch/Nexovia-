/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * NEXOVIAN SUBSCRIBE VIEW (/subscribe)
 *
 * Protects Lessons, Quizzes, Study Guide, AI Tutor, Scan & Understand, and Voice Docs:
 * - Logged-out users: Start 7-Day Free Trial (no card needed -> /signup).
 * - Expired trial users: "Your 7-Day Free Trial ended" / "Continue unlimited in your language for R60/month" / [Subscribe R60/month].
 */

import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  Lock,
  ArrowRight,
  CreditCard,
  MessageCircle,
  Zap,
  Globe,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLearning } from '../../context/LearningContext';
import {
  getCachedPaystackStatus,
  startSevenDayFreeTrialCheckout
} from '../../services/paystackService';
import { supabase } from '../../supabase';
import { WHATSAPP_REMIND_URL } from '../../services/antiAbuseService';
import TestOneRandButton from '../payment/TestOneRandButton';

interface SubscribeViewProps {
  protectedFeature?: 'Study Guide' | 'AI Tutor' | 'Scan & Understand' | 'Voice Docs' | string;
}

export const SubscribeView: React.FC<SubscribeViewProps> = ({ protectedFeature }) => {
  const { user, isAuthenticated } = useAuth();
  const { setCurrentTab } = useLearning();
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const subRecord = user?.email ? getCachedPaystackStatus(user.email) : null;
  const trialEndIso = subRecord?.trial_end_date || (user as any)?.trial_end || null;
  const isPaidActive =
    Boolean(
      subRecord?.is_unlocked === true &&
        (subRecord?.subscription_status === 'active' || subRecord?.status === 'active')
    ) || (user as any)?.is_unlocked === true;
  const isTrialEnded = Boolean(
    isAuthenticated &&
      !isPaidActive &&
      trialEndIso &&
      Number.isFinite(new Date(trialEndIso).getTime()) &&
      new Date(trialEndIso).getTime() <= Date.now()
  );

  const handleAction = async () => {
    if (!isAuthenticated) {
      if (typeof window !== 'undefined') {
        const nextPath = encodeURIComponent(window.location.pathname || '/home');
        window.location.href = `/signup?next=${nextPath}`;
      } else {
        setCurrentTab('signup');
      }
      return;
    }

    const {
      data: { user: authUser }
    } = await supabase.auth.getUser();
    if (!authUser) {
      if (typeof window !== 'undefined') {
        window.location.href = '/login?next=' + encodeURIComponent(window.location.pathname);
      }
      return;
    }

    setIsRedirecting(true);
    setErrorMsg(null);
    try {
      const result = await startSevenDayFreeTrialCheckout({
        user: { id: authUser.id, email: authUser.email, name: user?.name },
        onRequireAuth: () => {
          if (typeof window !== 'undefined') {
            window.location.href = '/login?next=' + encodeURIComponent(window.location.pathname);
          } else {
            setCurrentTab('login');
          }
        }
      });
      if (!result.success && result.error) {
        setErrorMsg(result.error);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to connect to Paystack checkout.');
    } finally {
      setIsRedirecting(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-10 bg-gradient-to-b from-[#061128] via-[#0A1F44] to-[#050D1E] text-white overflow-x-hidden">
      <div className="w-full max-w-2xl bg-[#0D1E42] border-2 border-[#FFD400]/50 rounded-[28px] p-5 sm:p-10 shadow-2xl relative overflow-hidden space-y-6">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-[#FFD400]/10 blur-3xl rounded-full pointer-events-none" />

        {/* Badge & Status Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider font-mono border ${
              isTrialEnded
                ? 'bg-rose-500/20 text-rose-300 border-rose-400/40'
                : 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
            }`}
          >
            {isTrialEnded ? (
              <Lock className="w-3.5 h-3.5 text-rose-300" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
            )}
            <span>{isTrialEnded ? 'Trial Ended' : '7-DAY FREE TRIAL'}</span>
          </div>

          {isAuthenticated && (
            <button
              type="button"
              onClick={() => setCurrentTab('mySubscription')}
              className="text-xs text-[#FFD400] hover:underline font-semibold cursor-pointer"
            >
              Manage My Subscription &rarr;
            </button>
          )}
        </div>

        {/* Feature Notice */}
        {protectedFeature && (
          <div className="p-3.5 rounded-xl bg-[#061128] border border-[#FFD400]/40 text-amber-100 text-xs sm:text-sm font-medium flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-[#FFD400] shrink-0" />
            <span>
              {isAuthenticated
                ? `Your account, progress, and quiz scores are saved. Subscribe to keep using ${protectedFeature}.`
                : `Start your 7-Day Free Trial to unlock ${protectedFeature}. 7 days free, then R60/month. No card needed to start.`}
            </span>
          </div>
        )}

        {/* Main Title & Value Proposition */}
        <div className="text-center sm:text-left space-y-2">
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight leading-tight">
            {isTrialEnded
              ? 'Your 7-Day Free Trial ended'
              : '7-Day Free Trial'}
          </h1>
          <p className="text-sm text-slate-200 leading-relaxed">
            {isTrialEnded
              ? 'Continue unlimited in your language for R60/month. Your account, progress, and quiz scores are safely saved.'
              : '7 days free, then R60/month. No card needed to start.'}
          </p>
        </div>

        {/* Plan Pricing Card */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#061128] border-2 border-[#FFD400]/50 shadow-inner flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-[11px] font-mono text-emerald-400 font-bold uppercase tracking-widest block">
              One Price. Everyone Equal.
            </span>
            <div className="text-3xl sm:text-4xl font-black text-white font-display">
              R60 <span className="text-base sm:text-lg font-medium text-slate-300">/ month</span>
            </div>
            <p className="text-xs text-slate-300">
              {isAuthenticated
                ? 'Continue unlimited in your language for R60/month'
                : 'No card needed to start. Cancel anytime.'}
            </p>
          </div>

          <div className="flex flex-col items-center sm:items-end gap-1.5 shrink-0">
            <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-bold bg-emerald-950/60 border border-emerald-500/30 px-3 py-1 rounded-full font-mono">
              <Zap className="w-3.5 h-3.5" />
              <span>Instant Full Access</span>
            </span>
            <span className="text-[11px] text-slate-400 font-mono">
              Currency: ZAR (Paystack)
            </span>
          </div>
        </div>

        {/* Feature Check List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-3 border-y border-[#1E3A6E] text-xs sm:text-sm text-slate-100">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#FFD400] shrink-0" />
            <span>Unlimited lessons, past papers &amp; quizzes</span>
          </div>
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#FFD400] shrink-0" />
            <span>Explanations in all 11 official languages</span>
          </div>
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#FFD400] shrink-0" />
            <span>School, TVET, University &amp; Trade tracks</span>
          </div>
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#FFD400] shrink-0" />
            <span>Explain in My Language &amp; AI Tutor</span>
          </div>
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#FFD400] shrink-0" />
            <span>Progress &amp; quiz scores safely saved</span>
          </div>
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#FFD400] shrink-0" />
            <span>Cancel anytime in My Subscription</span>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Single Main Action Button */}
        <div className="space-y-3 pt-1">
          <button
            type="button"
            onClick={handleAction}
            disabled={isRedirecting}
            className="w-full min-h-[56px] px-4 rounded-2xl bg-[#FFD400] hover:bg-yellow-400 text-black font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-[#FFD400]/20 transition-all active:scale-95 cursor-pointer disabled:opacity-60"
          >
            <CreditCard className="w-5 h-5 shrink-0" />
            <span>
              {isRedirecting
                ? 'Connecting Paystack...'
                : isAuthenticated
                ? 'Subscribe R60/month'
                : 'Start 7-Day Free Trial'}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>

          <TestOneRandButton />

          {!isAuthenticated && (
            <p className="text-center text-xs text-slate-400">
              No card needed to start. Cancel anytime.
            </p>
          )}
        </div>

        {/* Footer Support Info */}
        <div className="pt-2 border-t border-[#1E3A6E] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-300">
          <div className="flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-[#FFD400]" />
            <span>NEXOVIAN (PTY) LTD &bull; Mpumalanga, South Africa</span>
          </div>

          <a
            href={WHATSAPP_REMIND_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-medium"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
            <span>Need help? WhatsApp 063 650 8381</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default SubscribeView;
