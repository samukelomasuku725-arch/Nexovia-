/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * NEXOVIAN 7-DAY FREE TRIAL & SUBSCRIPTION BANNER
 * - Paid active subscribers: hidden (no banner clutter)
 * - Active 7-day trial: "Free Trial: X days left - R60/month after" (or "Trial ends today" on Day 7)
 * - Expired trial: "Your 7-Day Free Trial ended" + [Subscribe R60/month] button
 */

import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLearning } from '../../context/LearningContext';
import {
  getCachedPaystackStatus,
  isLastDayOfTrial,
  PaystackSubscriptionRecord,
  startSevenDayFreeTrialCheckout,
  syncSubscriptionStatus
} from '../../services/paystackService';
import { supabase } from '../../supabase';

export const SubscriptionBanner: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const { setCurrentTab } = useLearning();
  const [subState, setSubState] = useState<PaystackSubscriptionRecord | null>(() =>
    user?.email ? getCachedPaystackStatus(user.email) : null
  );

  useEffect(() => {
    let active = true;
    if (!isAuthenticated || !user?.email) {
      setSubState(null);
      return;
    }

    setSubState(getCachedPaystackStatus(user.email));
    syncSubscriptionStatus(user.email, user.id, user.createdAt)
      .then((fresh) => {
        if (active) setSubState(fresh);
      })
      .catch(() => {});

    const onUpdate = () => {
      if (active && user?.email) {
        setSubState(getCachedPaystackStatus(user.email));
      }
    };
    window.addEventListener('nexovian-subscription-updated', onUpdate);
    return () => {
      active = false;
      window.removeEventListener('nexovian-subscription-updated', onUpdate);
    };
  }, [isAuthenticated, user?.email, user?.id, user?.createdAt]);

  if (!isAuthenticated || !user?.email) return null;

  const handleSubscribe = async () => {
    const {
      data: { user: authUser }
    } = await supabase.auth.getUser();
    if (!authUser) {
      if (typeof window !== 'undefined') {
        window.location.href = '/login?next=' + encodeURIComponent(window.location.pathname);
      }
      return;
    }

    await startSevenDayFreeTrialCheckout({
      user: { id: authUser.id, email: authUser.email, name: user?.name },
      onRequireAuth: () => {
        if (typeof window !== 'undefined') {
          window.location.href = '/login?next=' + encodeURIComponent(window.location.pathname);
        } else {
          setCurrentTab('login');
        }
      }
    });
  };

  const status = subState?.status || 'none';
  const hasAccess = Boolean(subState?.has_access);

  // Paid monthly active subscribers don't need a banner cluttering their header
  if (status === 'active' && hasAccess) return null;

  // Active 7-Day Free Trial bar (non-blocking reminder)
  if (status === 'trial' && hasAccess) {
    const daysLeft = Math.max(0, subState?.days_remaining || 0);
    const endsToday = isLastDayOfTrial(subState?.trial_end_date) || daysLeft <= 1;

    return (
      <div className="bg-[#0F172A] border-b border-amber-400/30 text-white px-3 sm:px-4 py-1.5 text-xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-center sm:text-left">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="font-bold text-amber-300">
            {endsToday
              ? 'Trial ends today'
              : `Free Trial: ${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} left - R60/month after`}
          </span>
        </div>

        <button
          type="button"
          onClick={handleSubscribe}
          className="px-3 py-1 rounded-full bg-[#FFB612] hover:bg-yellow-400 text-black font-extrabold text-[11px] flex items-center gap-1 cursor-pointer shrink-0"
        >
          <span>Subscribe R60/month</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    );
  }

  // Expired / cancelled trial reminder bar
  return (
    <div className="bg-[#0F172A] border-b border-rose-500/40 text-white px-3 sm:px-4 py-2 text-xs flex flex-col sm:flex-row items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <Lock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
        <span className="font-medium text-slate-200">
          {status === 'cancelled'
            ? 'Subscription cancelled. Continue unlimited in your language for R60/month.'
            : 'Your 7-Day Free Trial ended — Continue unlimited in your language for R60/month'}
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => setCurrentTab('mySubscription')}
          className="px-3 py-1 rounded-full border border-slate-700 text-slate-300 hover:text-white text-[11px] font-semibold cursor-pointer"
        >
          My Subscription
        </button>
        <button
          type="button"
          onClick={handleSubscribe}
          className="px-3.5 py-1 rounded-full bg-[#FFB612] hover:bg-yellow-400 text-black font-extrabold text-[11px] flex items-center gap-1 cursor-pointer"
        >
          <span>Subscribe R60/month</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

export default SubscriptionBanner;
