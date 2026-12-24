/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * NEXOVIAN PAYSTACK 7-DAY FREE TRIAL & SUBSCRIPTION SERVICE
 *
 * Uses Paystack LIVE public key (pk_live_... via VITE_PAYSTACK_PUBLIC_KEY / NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY / /api/paystack/public-key)
 * with PaystackPop.setup inline checkout (amount: 6000 ZAR cents, currency: 'ZAR', ref: 'NEXOVIAN-' + timestamp),
 * updates Supabase `public.profiles` (`is_unlocked: true`, `subscription_status: 'active'`, `trial_end`, `paystack_ref`) in the payment callback,
 * stores `nexovian_paid = 'true'` in localStorage, and verifies `public.profiles.is_unlocked` on login & page load.
 */

import { supabase } from '../supabase';
import {
  checkFastTrialState,
  recordPaymentSuccess,
  TrialStateResult,
  TrialTimelineInfo,
  PREMIUM_TRIAL_ENDS_AT_ISO,
  PREMIUM_TRIAL_ENDS_AT
} from './antiAbuseService';

export const SUBSCRIPTION_PLAN_NAME = 'Nexovian Monthly';
export const PAYSTACK_SUCCESS_URL =
  typeof window !== 'undefined' ? `${window.location.origin}/success` : 'https://nexovian.group/success';
export const SUBSCRIPTION_AMOUNT_CENTS = 6000; // R60 in cents
export const SUBSCRIPTION_AMOUNT_ZAR = 60;
export const TEST_R1_EMAIL = 'samukelomasuku17@gmail.com';
export const TRIAL_DAYS = 7;
export const TRIAL_MS = TRIAL_DAYS * 24 * 60 * 60 * 1000;
const TRIAL_RECORD_PREFIX = 'nexovian_trial_record_v7_';

export function isTestR1Account(email?: string | null): boolean {
  return String(email || '').trim().toLowerCase() === TEST_R1_EMAIL;
}

export const PENDING_TRIAL_STORAGE_KEY = 'nexovian_pending_trial';

export interface PaystackSubscriptionRecord {
  status: 'none' | 'trial' | 'active' | 'cancelled' | 'expired' | 'anonymous';
  has_access: boolean;
  is_unlocked?: boolean;
  subscription_status?: string;
  trial_end_date: string | null;
  next_payment_date: string | null;
  subscription_code: string | null;
  days_remaining: number;
  hours_remaining: number;
  is_admin?: boolean;
  cancelled_at?: string | null;
}

export interface SubscriptionStatus {
  isSubscribed: boolean;
  isTrialActive: boolean;
  isTrialExpired: boolean;
  hoursRemainingInTrial: number;
  trialExpiresAt: Date;
  subscriptionPlan: string;
  reference?: string;
  showYellowBox: boolean;
  actualTrialEndDate: string;
  smartBlockMessage?: string;
  timelineInfo: TrialTimelineInfo;
  isAdmin?: boolean;
}

// Authoritative in-memory store populated strictly from Supabase `profiles` / `users` / server verification
const verifiedAccessByEmail = new Map<string, PaystackSubscriptionRecord>();

function normalizeEmail(email?: string | null): string {
  return String(email || '').trim().toLowerCase();
}

function isFutureDate(isoDate?: string | null): boolean {
  if (!isoDate) return false;
  const ms = new Date(isoDate).getTime();
  return Number.isFinite(ms) && ms > Date.now();
}

function getRemainingTime(isoDate?: string | null): { days: number; hours: number } {
  if (!isoDate) return { days: 0, hours: 0 };
  const diffMs = Math.max(0, new Date(isoDate).getTime() - Date.now());
  const hours = Math.ceil(diffMs / (1000 * 60 * 60));
  const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  return { days, hours };
}

export function isLastDayOfTrial(isoDate?: string | null): boolean {
  if (!isoDate) return false;
  const endMs = new Date(isoDate).getTime();
  if (!Number.isFinite(endMs)) return false;
  const diffMs = endMs - Date.now();
  if (diffMs <= 0) return false;
  if (diffMs <= 24 * 60 * 60 * 1000) return true;
  const now = new Date();
  const end = new Date(endMs);
  return (
    now.getFullYear() === end.getFullYear() &&
    now.getMonth() === end.getMonth() &&
    now.getDate() === end.getDate()
  );
}

export interface LocalTrialRecord {
  trial_start: string;
  trial_end: string;
}

export function getLocalTrialRecord(email?: string | null): LocalTrialRecord | null {
  if (typeof window === 'undefined') return null;
  const norm = normalizeEmail(email);
  if (!norm) return null;
  try {
    const raw = localStorage.getItem(`${TRIAL_RECORD_PREFIX}${norm}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.trial_start && parsed?.trial_end) {
      return { trial_start: String(parsed.trial_start), trial_end: String(parsed.trial_end) };
    }
  } catch {
    // Ignore storage errors
  }
  return null;
}

export function saveLocalTrialRecord(email?: string | null, trialStartIso?: string, trialEndIso?: string): LocalTrialRecord | null {
  const norm = normalizeEmail(email);
  if (!norm) return null;
  const startIso = trialStartIso || new Date().toISOString();
  const startMs = new Date(startIso).getTime();
  const computedEndIso = trialEndIso || new Date((Number.isFinite(startMs) ? startMs : Date.now()) + TRIAL_MS).toISOString();
  const existing = getLocalTrialRecord(norm);
  // Never shorten an existing trial window
  let finalStart = startIso;
  let finalEnd = computedEndIso;
  if (existing) {
    const existingStartMs = new Date(existing.trial_start).getTime();
    const existingEndMs = new Date(existing.trial_end).getTime();
    const candidateStartMs = new Date(startIso).getTime();
    const candidateEndMs = new Date(computedEndIso).getTime();
    if (Number.isFinite(existingStartMs) && (!Number.isFinite(candidateStartMs) || existingStartMs < candidateStartMs)) {
      finalStart = existing.trial_start;
    }
    if (Number.isFinite(existingEndMs) && (!Number.isFinite(candidateEndMs) || existingEndMs > candidateEndMs)) {
      finalEnd = existing.trial_end;
    }
  }
  const record: LocalTrialRecord = { trial_start: finalStart, trial_end: finalEnd };
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(`${TRIAL_RECORD_PREFIX}${norm}`, JSON.stringify(record));
    } catch {
      // Ignore storage errors
    }
  }
  return record;
}

/**
 * Computes the effective 7-day trial window for an unpaid user.
 * - New users get trial_start = today, trial_end = today + 7 days.
 * - Existing trial users with less than 7 days from their signup date are extended to 7 days total.
 * - Never shortens anyone who already has a later trial_end.
 */
export function computeEffectiveTrialWindow(
  signupDateIso?: string | null,
  existingTrialEndIso?: string | null
): {
  trialStartIso: string;
  trialEndIso: string;
  wasExtended: boolean;
  isExpired: boolean;
  daysRemaining: number;
  hoursRemaining: number;
} {
  const nowMs = Date.now();
  const parsedStartMs = signupDateIso ? new Date(signupDateIso).getTime() : NaN;
  const startMs = Number.isFinite(parsedStartMs) ? parsedStartMs : nowMs;
  const trialStartIso = new Date(startMs).toISOString();

  const sevenDaysFromStartMs = startMs + TRIAL_MS;
  const parsedExistingEndMs = existingTrialEndIso ? new Date(existingTrialEndIso).getTime() : NaN;
  const hasExistingEnd = Number.isFinite(parsedExistingEndMs);
  const effectiveEndMs = hasExistingEnd ? Math.max(parsedExistingEndMs, sevenDaysFromStartMs) : sevenDaysFromStartMs;
  const wasExtended = !hasExistingEnd || parsedExistingEndMs < sevenDaysFromStartMs;

  const trialEndIso = new Date(effectiveEndMs).toISOString();
  const isExpired = effectiveEndMs <= nowMs;
  const remaining = getRemainingTime(trialEndIso);

  return {
    trialStartIso,
    trialEndIso,
    wasExtended,
    isExpired,
    daysRemaining: isExpired ? 0 : remaining.days,
    hoursRemaining: isExpired ? 0 : remaining.hours
  };
}

export function getCachedPaystackStatus(email?: string | null): PaystackSubscriptionRecord | null {
  const norm = normalizeEmail(email);
  if (!norm) return null;
  const record = verifiedAccessByEmail.get(norm);
  if (!record) return null;

  const now = Date.now();
  if (record.status === 'trial' && record.trial_end_date && now > new Date(record.trial_end_date).getTime()) {
    return { ...record, status: 'expired', has_access: false };
  }
  if (
    record.status === 'active' &&
    record.next_payment_date &&
    now > new Date(record.next_payment_date).getTime()
  ) {
    return { ...record, status: 'expired', has_access: false };
  }
  return record;
}

export function saveCachedPaystackStatus(email: string, state: PaystackSubscriptionRecord): void {
  const normEmail = normalizeEmail(email);
  if (!normEmail) return;

  if (state.has_access && state.status === 'active') {
    verifiedAccessByEmail.set(normEmail, state);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('nexovian_paid', 'true');
        if (state.trial_end_date) {
          localStorage.setItem('nexovian_trial_end', state.trial_end_date);
        }
        localStorage.setItem('nexovian_paid_email', normEmail);
      } catch {
        // Ignore storage errors
      }
    }
  } else if (state.has_access && state.status === 'trial') {
    verifiedAccessByEmail.set(normEmail, state);
    if (state.trial_end_date) {
      saveLocalTrialRecord(normEmail, undefined, state.trial_end_date);
    }
    if (typeof window !== 'undefined') {
      try {
        if (state.trial_end_date) {
          localStorage.setItem('nexovian_trial_end', state.trial_end_date);
        }
        localStorage.setItem('nexovian_paid_email', normEmail);
      } catch {
        // Ignore storage errors
      }
    }
  } else {
    verifiedAccessByEmail.set(normEmail, { ...state, has_access: false });
    clearCachedPaystackFlags(undefined, normEmail, false);
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('nexovian-subscription-updated', { detail: state }));
  }
}

export function clearCachedPaystackFlags(userId?: string, email?: string, clearMemory = true): void {
  if (clearMemory) {
    if (email) {
      verifiedAccessByEmail.delete(normalizeEmail(email));
    } else {
      verifiedAccessByEmail.clear();
    }
  }

  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem('nexovian_paystack_active');
    localStorage.removeItem('nexovian_paid');
    localStorage.removeItem('nexovian_trial_end');
    localStorage.removeItem('nexovian_paid_email');
    localStorage.removeItem('isPremium');
    localStorage.removeItem('nexovian_premium');
    localStorage.removeItem('nexovian_unlocked');
    localStorage.removeItem('nexovian_subscription');
    if (userId) {
      localStorage.removeItem(`nexovian_sub_${userId}`);
    }
    if (email) {
      const normEmail = normalizeEmail(email);
      localStorage.removeItem(`nexovian_paid_status_${normEmail}`);
      localStorage.removeItem(`nexovian_paystack_sub_${normEmail}`);
    }
  } catch {
    // Ignore storage errors
  }
}

/**
 * Resolves the Paystack LIVE public key (`pk_...`) from existing env vars or runtime `/api/paystack/public-key`.
 * Never hardcodes secrets or switches to a test key.
 */
async function resolvePaystackPublicKey(): Promise<string> {
  const env = ((import.meta as any)?.env || {}) as Record<string, string | undefined>;
  const buildTimeKey = (
    env.VITE_PAYSTACK_PUBLIC_KEY ||
    env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY ||
    env.PAYSTACK_PUBLIC_KEY ||
    ''
  ).trim();

  if (buildTimeKey.startsWith('pk_')) {
    return buildTimeKey;
  }

  try {
    const res = await fetch('/api/paystack/public-key');
    if (res.ok) {
      const data = await res.json();
      const serverKey = String(data?.publicKey || '').trim();
      if (serverKey.startsWith('pk_')) {
        return serverKey;
      }
    }
  } catch {
    // Ignore fetch error
  }

  return '';
}

/**
 * Ensures `window.PaystackPop` from https://js.paystack.co/v1/inline.js is ready before opening checkout.
 */
async function ensurePaystackPop(): Promise<any | null> {
  if (typeof window === 'undefined') return null;
  if ((window as any).PaystackPop) {
    return (window as any).PaystackPop;
  }

  await new Promise<void>((resolve) => {
    const existing = document.querySelector('script[src*="js.paystack.co/v1/inline.js"]');
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => resolve(), { once: true });
      setTimeout(() => resolve(), 3000);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://js.paystack.co/v1/inline.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => resolve();
    document.head.appendChild(script);
    setTimeout(() => resolve(), 4000);
  });

  return (window as any).PaystackPop || null;
}

/**
 * Persists a verified Paystack payment into Supabase `public.profiles`
 * (`id`, `email`, `is_unlocked: true`, `subscription_status: 'active'`, `trial_end`, `paystack_ref`)
 * and `localStorage.nexovian_paid = 'true'`.
 */
export async function savePaidProfileToSupabase({
  userId,
  email,
  paystackRef,
  trialEndIso
}: {
  userId?: string | null;
  email?: string | null;
  paystackRef: string;
  trialEndIso?: string;
}): Promise<{ success: boolean; trialEnd: string; error?: string }> {
  const trialEnd = trialEndIso || new Date(Date.now() + TRIAL_MS).toISOString();

  let currentUserId = String(userId || '').trim();
  let currentEmail = normalizeEmail(email);

  try {
    const {
      data: { user: authUser }
    } = await supabase.auth.getUser();
    if (authUser?.id) currentUserId = authUser.id;
    if (authUser?.email) currentEmail = normalizeEmail(authUser.email);
  } catch {
    // Use provided userId / email
  }

  if (!currentEmail && !currentUserId) {
    const msg = 'Cannot update Supabase profiles: missing user email and user id.';
    console.log(msg);
    if (typeof window !== 'undefined' && typeof window.alert === 'function') {
      window.alert(msg);
    }
    return { success: false, trialEnd, error: msg };
  }

  let upsertError: any = null;

  try {
    if (currentUserId) {
      const { error } = await supabase.from('profiles').upsert(
        {
          id: currentUserId,
          email: currentEmail,
          is_unlocked: true,
          subscription_status: 'active',
          trial_end: trialEnd,
          paystack_ref: paystackRef
        },
        { onConflict: 'id' }
      );
      upsertError = error;

      // Retry without optional trial_end/paystack_ref or on email conflict if schema/constraint differs
      if (upsertError) {
        const errMsg = String(upsertError.message || '').toLowerCase();
        if (errMsg.includes('email') || errMsg.includes('unique') || upsertError.code === '23505') {
          const { error: retryErr } = await supabase.from('profiles').upsert(
            {
              id: currentUserId,
              email: currentEmail,
              is_unlocked: true,
              subscription_status: 'active',
              trial_end: trialEnd,
              paystack_ref: paystackRef
            },
            { onConflict: 'email' }
          );
          upsertError = retryErr;
        }
        if (upsertError) {
          const { error: minimalErr } = await supabase.from('profiles').upsert(
            {
              id: currentUserId,
              email: currentEmail,
              is_unlocked: true,
              subscription_status: 'active'
            },
            { onConflict: 'email' }
          );
          upsertError = minimalErr;
        }
      }
    } else {
      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('id')
        .eq('email', currentEmail)
        .maybeSingle();

      const resolvedId =
        existingProfile?.id ||
        (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : undefined);

      const profilePayload: Record<string, any> = {
        email: currentEmail,
        is_unlocked: true,
        subscription_status: 'active',
        trial_end: trialEnd,
        paystack_ref: paystackRef
      };
      if (resolvedId) {
        profilePayload.id = resolvedId;
      }

      const { error } = await supabase
        .from('profiles')
        .upsert(profilePayload, { onConflict: 'email' });
      upsertError = error;

      if (upsertError) {
        const minimalPayload: Record<string, any> = {
          email: currentEmail,
          is_unlocked: true,
          subscription_status: 'active'
        };
        if (resolvedId) {
          minimalPayload.id = resolvedId;
        }
        const { error: minimalErr } = await supabase
          .from('profiles')
          .upsert(minimalPayload, { onConflict: 'email' });
        upsertError = minimalErr;
      }
    }
  } catch (err: any) {
    upsertError = err;
  }

  if (upsertError) {
    const errText = upsertError?.message || JSON.stringify(upsertError);
    console.log('Supabase profiles upsert error:', upsertError);
    if (typeof window !== 'undefined' && typeof window.alert === 'function') {
      window.alert(`Payment received (Ref: ${paystackRef}), but Supabase unlock failed: ${errText}`);
    }
    return { success: false, trialEnd, error: errText };
  }

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('nexovian_paid', 'true');
      localStorage.setItem('nexovian_trial_end', trialEnd);
      if (currentEmail) {
        localStorage.setItem('nexovian_paid_email', currentEmail);
      }
    } catch {
      // Ignore storage errors
    }
  }

  if (currentEmail) {
    const remaining = getRemainingTime(trialEnd);
    saveCachedPaystackStatus(currentEmail, {
      status: 'active',
      has_access: true,
      is_unlocked: true,
      subscription_status: 'active',
      trial_end_date: trialEnd,
      next_payment_date: trialEnd,
      subscription_code: paystackRef,
      days_remaining: remaining.days || TRIAL_DAYS,
      hours_remaining: remaining.hours || TRIAL_DAYS * 24
    });
  }

  return { success: true, trialEnd };
}

/**
 * Checks authoritative payment unlock directly via:
 * 1) supabase.auth.getUser() -> Supabase `profiles` table (`is_unlocked`, `subscription_status`, `trial_end`, `paystack_ref`)
 * 2) Fallback: Supabase `users` table (`is_unlocked`, `subscription_status`, `plan`) if no `profiles` row exists yet
 */
export async function checkSupabasePaidAccess(
  fallbackEmail?: string | null,
  fallbackUserId?: string | null,
  fallbackCreatedAt?: string | null
): Promise<{
  isUnlocked: boolean;
  isTrialActive?: boolean;
  subscriptionStatus: string;
  plan: string;
  email: string | null;
  trialEnd: string | null;
  paystackRef: string | null;
  createdAt?: string | null;
  hasProfileRow?: boolean;
  expired?: boolean;
}> {
  let targetUserId = String(fallbackUserId || '').trim();
  let targetEmail = normalizeEmail(fallbackEmail);
  let targetCreatedAt = fallbackCreatedAt || null;

  try {
    const { data: authData } = await supabase.auth.getUser();
    if (authData?.user?.id) {
      targetUserId = authData.user.id;
    }
    if (authData?.user?.email) {
      targetEmail = normalizeEmail(authData.user.email);
    }
    if (authData?.user?.created_at && !targetCreatedAt) {
      targetCreatedAt = authData.user.created_at;
    }
  } catch {
    // Continue with fallback credentials if getUser() has no active Supabase token yet
  }

  if (!targetEmail && typeof window !== 'undefined') {
    try {
      targetEmail = normalizeEmail(localStorage.getItem('nexovian_paid_email'));
    } catch {
      // Ignore
    }
  }

  if (!targetEmail && !targetUserId) {
    return {
      isUnlocked: false,
      subscriptionStatus: 'locked',
      plan: 'free',
      email: null,
      trialEnd: null,
      paystackRef: null
    };
  }

  // 1. Check authoritative `public.profiles` table (`is_unlocked` + `subscription_status`)
  try {
    let profileRow: any = null;

    if (targetUserId) {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, email, is_unlocked, subscription_status, trial_end, paystack_ref, created_at')
        .eq('id', targetUserId)
        .maybeSingle();
      if (!error && data) {
        profileRow = data;
      } else if (error) {
        const { data: fallbackData, error: fallbackErr } = await supabase
          .from('profiles')
          .select('id, email, is_unlocked, subscription_status, trial_end, paystack_ref')
          .eq('id', targetUserId)
          .maybeSingle();
        if (!fallbackErr && fallbackData) {
          profileRow = fallbackData;
        } else {
          const { data: minData, error: minErr } = await supabase
            .from('profiles')
            .select('id, email, is_unlocked, subscription_status')
            .eq('id', targetUserId)
            .maybeSingle();
          if (!minErr && minData) {
            profileRow = minData;
          }
        }
      }
    }

    if (!profileRow && targetEmail) {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, email, is_unlocked, subscription_status, trial_end, paystack_ref, created_at')
        .eq('email', targetEmail)
        .maybeSingle();
      if (!error && data) {
        profileRow = data;
      } else if (error) {
        const { data: fallbackData, error: fallbackErr } = await supabase
          .from('profiles')
          .select('id, email, is_unlocked, subscription_status, trial_end, paystack_ref')
          .eq('email', targetEmail)
          .maybeSingle();
        if (!fallbackErr && fallbackData) {
          profileRow = fallbackData;
        } else {
          const { data: minData, error: minErr } = await supabase
            .from('profiles')
            .select('id, email, is_unlocked, subscription_status')
            .eq('email', targetEmail)
            .maybeSingle();
          if (!minErr && minData) {
            profileRow = minData;
          }
        }
      }
    }

    if (profileRow) {
      const resolvedEmail = normalizeEmail(profileRow.email) || targetEmail || null;
      const isUnlocked = profileRow.is_unlocked === true;
      const subStatus = String(profileRow.subscription_status || (isUnlocked ? 'active' : 'locked')).toLowerCase();
      const createdAtIso = profileRow.created_at || targetCreatedAt || null;
      const validPaidAccess = isUnlocked && (subStatus === 'active' || !profileRow.trial_end || isFutureDate(profileRow.trial_end));

      // Never alter or reset paid active subscribers
      if (validPaidAccess) {
        return {
          isUnlocked: true,
          subscriptionStatus: subStatus,
          plan: subStatus || 'active',
          email: resolvedEmail,
          trialEnd: profileRow.trial_end || null,
          paystackRef: profileRow.paystack_ref || null,
          createdAt: createdAtIso,
          hasProfileRow: true
        };
      }

      // Cancelled users stay locked without deleting data
      if (subStatus === 'cancelled') {
        return {
          isUnlocked: false,
          isTrialActive: false,
          subscriptionStatus: 'cancelled',
          plan: 'free',
          email: resolvedEmail,
          trialEnd: profileRow.trial_end || null,
          paystackRef: profileRow.paystack_ref || null,
          createdAt: createdAtIso,
          hasProfileRow: true,
          expired: true
        };
      }

      // Unpaid / trial users: grant 7-day free trial from signup & extend existing trial users to at least 7 days
      const localTrial = resolvedEmail ? getLocalTrialRecord(resolvedEmail) : null;
      const effectiveSignupIso = createdAtIso || localTrial?.trial_start || null;
      const candidateEndIso =
        profileRow.trial_end && localTrial?.trial_end
          ? new Date(profileRow.trial_end).getTime() >= new Date(localTrial.trial_end).getTime()
            ? profileRow.trial_end
            : localTrial.trial_end
          : profileRow.trial_end || localTrial?.trial_end || null;

      if (effectiveSignupIso || candidateEndIso) {
        const trialWindow = computeEffectiveTrialWindow(effectiveSignupIso, candidateEndIso);
        if (resolvedEmail) {
          saveLocalTrialRecord(resolvedEmail, trialWindow.trialStartIso, trialWindow.trialEndIso);
        }

        // Best-effort extend trial_end in Supabase profiles (never touches paid rows or shortens anyone)
        if (trialWindow.wasExtended && !isUnlocked && (profileRow.id || resolvedEmail)) {
          try {
            const matchCol = profileRow.id ? 'id' : 'email';
            const matchVal = profileRow.id || resolvedEmail;
            await supabase
              .from('profiles')
              .update({
                trial_end: trialWindow.trialEndIso,
                subscription_status: trialWindow.isExpired ? 'expired' : 'trial'
              })
              .eq(matchCol, matchVal)
              .eq('is_unlocked', false);
          } catch {
            // Non-blocking if RLS or column differs
          }
        }

        return {
          isUnlocked: false,
          isTrialActive: !trialWindow.isExpired,
          subscriptionStatus: trialWindow.isExpired ? 'expired' : 'trial',
          plan: trialWindow.isExpired ? 'free' : 'trial',
          email: resolvedEmail,
          trialEnd: trialWindow.trialEndIso,
          paystackRef: profileRow.paystack_ref || null,
          createdAt: trialWindow.trialStartIso,
          hasProfileRow: true,
          expired: trialWindow.isExpired
        };
      }

      return {
        isUnlocked: false,
        isTrialActive: false,
        subscriptionStatus: subStatus || 'locked',
        plan: 'free',
        email: resolvedEmail,
        trialEnd: profileRow.trial_end || null,
        paystackRef: profileRow.paystack_ref || null,
        createdAt: createdAtIso,
        hasProfileRow: true,
        expired: Boolean(isUnlocked && !validPaidAccess)
      };
    }
  } catch (err) {
    console.log('Supabase profiles check warning:', err);
  }

  // 2. Fallback check on `users` table if no `profiles` row exists
  if (targetEmail) {
    try {
      const { data: userRow, error } = await supabase
        .from('users')
        .select('is_unlocked, subscription_status, plan, paystack_reference, paid_at')
        .eq('email', targetEmail)
        .maybeSingle();

      if (!error && userRow?.is_unlocked === true) {
        const plan = String(userRow.subscription_status || userRow.plan || 'active');
        const paidAtMs = userRow.paid_at ? new Date(userRow.paid_at).getTime() : Date.now();
        const defaultEnd =
          plan === 'active' || plan === 'monthly'
            ? new Date(paidAtMs + 30 * 24 * 60 * 60 * 1000).toISOString()
            : new Date(paidAtMs + TRIAL_MS).toISOString();

        return {
          isUnlocked: isFutureDate(defaultEnd),
          subscriptionStatus: plan,
          plan,
          email: targetEmail,
          trialEnd: defaultEnd,
          paystackRef: userRow.paystack_reference || null,
          createdAt: targetCreatedAt,
          hasProfileRow: false
        };
      }
    } catch {
      // Fall through to server-verified status check
    }
  }

  return {
    isUnlocked: false,
    subscriptionStatus: 'locked',
    plan: 'free',
    email: targetEmail || null,
    trialEnd: null,
    paystackRef: null,
    createdAt: targetCreatedAt,
    hasProfileRow: false
  };
}

export async function syncSubscriptionStatus(
  email?: string | null,
  userId?: string | null,
  createdAt?: string | null
): Promise<PaystackSubscriptionRecord> {
  const supabaseCheck = await checkSupabasePaidAccess(email, userId, createdAt);
  const targetEmail = supabaseCheck.email || normalizeEmail(email);

  if (!targetEmail) {
    return {
      status: 'anonymous',
      has_access: false,
      is_unlocked: false,
      subscription_status: 'locked',
      trial_end_date: null,
      next_payment_date: null,
      subscription_code: null,
      days_remaining: 0,
      hours_remaining: 0
    };
  }

  // 1. Confirmed paid subscriber -> untouched full access
  if (supabaseCheck.isUnlocked) {
    const isMonthly =
      supabaseCheck.plan === 'active' ||
      supabaseCheck.plan === 'monthly' ||
      supabaseCheck.subscriptionStatus === 'active';
    const remaining = getRemainingTime(supabaseCheck.trialEnd);
    const record: PaystackSubscriptionRecord = {
      status: isMonthly ? 'active' : 'trial',
      has_access: true,
      is_unlocked: true,
      subscription_status: supabaseCheck.subscriptionStatus || 'active',
      trial_end_date: supabaseCheck.trialEnd,
      next_payment_date: supabaseCheck.trialEnd,
      subscription_code: supabaseCheck.paystackRef,
      days_remaining: remaining.days || (isMonthly ? 30 : TRIAL_DAYS),
      hours_remaining: remaining.hours || (isMonthly ? 720 : TRIAL_DAYS * 24)
    };
    saveCachedPaystackStatus(targetEmail, record);
    return record;
  }

  // 2. Active 7-day free trial from Supabase profile signup / extended trial_end
  if (supabaseCheck.isTrialActive && supabaseCheck.trialEnd) {
    const remaining = getRemainingTime(supabaseCheck.trialEnd);
    const trialRecord: PaystackSubscriptionRecord = {
      status: 'trial',
      has_access: true,
      is_unlocked: false,
      subscription_status: 'trial',
      trial_end_date: supabaseCheck.trialEnd,
      next_payment_date: null,
      subscription_code: supabaseCheck.paystackRef,
      days_remaining: remaining.days,
      hours_remaining: remaining.hours
    };
    saveCachedPaystackStatus(targetEmail, trialRecord);
    return trialRecord;
  }

  // 3. Profile row exists and trial expired or cancelled -> lock premium content (keep account & progress saved)
  if (supabaseCheck.hasProfileRow) {
    const lockedProfileRecord: PaystackSubscriptionRecord = {
      status: supabaseCheck.subscriptionStatus === 'cancelled' ? 'cancelled' : 'expired',
      has_access: false,
      is_unlocked: false,
      subscription_status: supabaseCheck.subscriptionStatus || 'expired',
      trial_end_date: supabaseCheck.trialEnd,
      next_payment_date: null,
      subscription_code: supabaseCheck.paystackRef,
      days_remaining: 0,
      hours_remaining: 0
    };
    saveCachedPaystackStatus(targetEmail, lockedProfileRecord);
    return lockedProfileRecord;
  }

  // 4. Server status fallback check (also handles paid accounts verified via Paystack webhook)
  try {
    const params = new URLSearchParams({ email: targetEmail });
    if (userId) params.set('userId', userId);
    const res = await fetch(`/api/paystack/status?${params.toString()}`);
    if (res.ok) {
      const data = await res.json();
      const endDate = data.trial_end_date || data.next_payment_date || null;
      const serverUnlocked = Boolean(data.is_unlocked || data.has_access) && (!endDate || isFutureDate(endDate));
      if (serverUnlocked) {
        const serverStatus: PaystackSubscriptionRecord['status'] =
          data.status && data.status !== 'none'
            ? data.status
            : data.plan === 'active' || data.subscription_status === 'active'
              ? 'active'
              : 'trial';
        const remaining = getRemainingTime(endDate);
        const record: PaystackSubscriptionRecord = {
          status: serverStatus,
          has_access: true,
          is_unlocked: true,
          subscription_status: data.subscription_status || 'active',
          trial_end_date: data.trial_end_date || null,
          next_payment_date: data.next_payment_date || null,
          subscription_code: data.subscription_code || null,
          days_remaining: Number(data.days_remaining || remaining.days || 0),
          hours_remaining: Number(data.hours_remaining || remaining.hours || 0),
          is_admin: Boolean(data.is_admin),
          cancelled_at: data.record?.cancelled_at || null
        };
        saveCachedPaystackStatus(targetEmail, record);
        return record;
      }
      if (data.status === 'cancelled') {
        const cancelledRecord: PaystackSubscriptionRecord = {
          status: 'cancelled',
          has_access: false,
          is_unlocked: false,
          subscription_status: 'cancelled',
          trial_end_date: endDate,
          next_payment_date: null,
          subscription_code: data.subscription_code || null,
          days_remaining: 0,
          hours_remaining: 0,
          cancelled_at: data.record?.cancelled_at || null
        };
        saveCachedPaystackStatus(targetEmail, cancelledRecord);
        return cancelledRecord;
      }
    }
  } catch (err) {
    console.warn('[Paystack Status Sync Warning]:', err);
  }

  // 5. Fallback no-card 7-day trial computed from user signup date or saved local trial record
  const localTrial = getLocalTrialRecord(targetEmail);
  const signupStart = createdAt || supabaseCheck.createdAt || localTrial?.trial_start || new Date().toISOString();
  const trialWindow = computeEffectiveTrialWindow(signupStart, localTrial?.trial_end || null);
  saveLocalTrialRecord(targetEmail, trialWindow.trialStartIso, trialWindow.trialEndIso);

  if (!trialWindow.isExpired) {
    const activeTrialRecord: PaystackSubscriptionRecord = {
      status: 'trial',
      has_access: true,
      is_unlocked: false,
      subscription_status: 'trial',
      trial_end_date: trialWindow.trialEndIso,
      next_payment_date: null,
      subscription_code: null,
      days_remaining: trialWindow.daysRemaining,
      hours_remaining: trialWindow.hoursRemaining
    };
    saveCachedPaystackStatus(targetEmail, activeTrialRecord);
    return activeTrialRecord;
  }

  const expiredRecord: PaystackSubscriptionRecord = {
    status: 'expired',
    has_access: false,
    is_unlocked: false,
    subscription_status: 'expired',
    trial_end_date: trialWindow.trialEndIso,
    next_payment_date: null,
    subscription_code: null,
    days_remaining: 0,
    hours_remaining: 0
  };
  saveCachedPaystackStatus(targetEmail, expiredRecord);
  return expiredRecord;
}

/**
 * Starts the 7-Day Free Trial / R60 Paystack flow.
 * - Checks supabase.auth.getUser() first: if unauthenticated, redirects to /login?next=<pathname> and returns early.
 * - Opens PaystackPop.setup with LIVE public key (amount: 6000 cents = R60, currency: 'ZAR', ref: 'NEXOVIAN-' + timestamp).
 * - On Paystack payment success callback: upserts Supabase `public.profiles` (`id`, `email`, `is_unlocked: true`, `subscription_status: 'active'`, `trial_end`, `paystack_ref`),
 *   saves `nexovian_paid = 'true'` to localStorage, and reloads the page to display unlocked content.
 */
export async function startSevenDayFreeTrialCheckout({
  user
}: {
  user?: { id?: string; email?: string; name?: string } | null;
  onRequireAuth?: () => void;
} = {}): Promise<{ success: boolean; redirectedToAuth?: boolean; error?: string }> {
  const {
    data: { user: authUser }
  } = await supabase.auth.getUser();

  if (!authUser) {
    if (typeof window !== 'undefined') {
      const nextTarget = `${window.location.pathname}${window.location.search || ''}` || '/';
      window.location.href = `/login?next=${encodeURIComponent(nextTarget)}`;
    }
    return { success: false, redirectedToAuth: true };
  }

  const email = (authUser.email || user?.email || '').trim().toLowerCase();
  const userId = (authUser.id || user?.id || '').trim();
  if (!email) {
    if (typeof window !== 'undefined') {
      const nextTarget = `${window.location.pathname}${window.location.search || ''}` || '/';
      window.location.href = `/login?next=${encodeURIComponent(nextTarget)}`;
    }
    return { success: false, redirectedToAuth: true };
  }

  // Primary path: PaystackPop Inline Live Checkout (amount: 6000 = R60, ZAR, NEXOVIAN- + timestamp)
  const [publicKey, PaystackPop] = await Promise.all([resolvePaystackPublicKey(), ensurePaystackPop()]);

  if (publicKey && PaystackPop) {
    const reference = `NEXOVIAN-${Date.now()}`;

    return await new Promise<{ success: boolean; error?: string }>((resolve) => {
      try {
        const handler = PaystackPop.setup({
          key: publicKey,
          email,
          amount: 6000,
          currency: 'ZAR',
          ref: reference,
          metadata: {
            user_id: userId,
            email,
            custom_fields: [
              {
                display_name: 'Subscription',
                variable_name: 'subscription',
                value: 'Nexovian 7-Day Free Trial / R60'
              }
            ]
          },
          callback: function (response: { reference?: string }) {
            void (async () => {
              const paystackRef = response?.reference || reference;
              const trialEndIso = new Date(Date.now() + TRIAL_MS).toISOString();

              const saveResult = await savePaidProfileToSupabase({
                userId,
                email,
                paystackRef,
                trialEndIso
              });

              if (!saveResult.success) {
                resolve({ success: false, error: saveResult.error });
                return;
              }

              // Sync server verify route non-blockingly so backend records match
              try {
                await fetch(
                  `/api/paystack/verify?reference=${encodeURIComponent(paystackRef)}&email=${encodeURIComponent(email)}&userId=${encodeURIComponent(userId)}`
                );
              } catch {
                // Non-blocking
              }

              if (typeof window !== 'undefined') {
                sessionStorage.removeItem(PENDING_TRIAL_STORAGE_KEY);
                window.location.reload();
              }
              resolve({ success: true });
            })();
          },
          onClose: function () {
            resolve({ success: false });
          }
        });

        handler.openIframe();
      } catch (err: any) {
        const errMsg = err?.message || 'Unable to open Paystack checkout.';
        console.log('PaystackPop.setup error:', err);
        resolve({ success: false, error: errMsg });
      }
    });
  }

  // Fallback path if only server-side secret key is configured
  const {
    data: { session }
  } = await supabase.auth.getSession();
  const accessToken = session?.access_token || '';
  if (!accessToken) {
    if (typeof window !== 'undefined') {
      const nextTarget = `${window.location.pathname}${window.location.search || ''}` || '/';
      window.location.href = `/login?next=${encodeURIComponent(nextTarget)}`;
    }
    return { success: false, redirectedToAuth: true };
  }

  const targetCallback =
    typeof window !== 'undefined' ? `${window.location.origin}/success` : PAYSTACK_SUCCESS_URL;

  try {
    const res = await fetch('/api/paystack/subscribe', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`
      },
      body: JSON.stringify({
        email,
        userId,
        callbackUrl: targetCallback
      })
    });

    const data = await res.json();
    if (res.status === 401) {
      if (typeof window !== 'undefined') {
        const nextTarget = `${window.location.pathname}${window.location.search || ''}` || '/';
        window.location.href = `/login?next=${encodeURIComponent(nextTarget)}`;
      }
      return { success: false, redirectedToAuth: true };
    }

    if (!res.ok || !data?.authorization_url) {
      return {
        success: false,
        error: data?.error || 'Could not start Paystack 7-day free trial checkout. Please try again.'
      };
    }

    if (typeof window !== 'undefined') {
      sessionStorage.removeItem(PENDING_TRIAL_STORAGE_KEY);
      window.location.href = data.authorization_url;
    }
    return { success: true };
  } catch (err: any) {
    return {
      success: false,
      error: err?.message || 'Network error while connecting to Paystack.'
    };
  }
}

export const startTwoDayFreeTrialCheckout = startSevenDayFreeTrialCheckout;

export async function startPaystackCheckout({
  user,
  onRequireAuth
}: {
  user?: { id?: string; email?: string; name?: string } | null;
  returnUrl?: string;
  onRequireAuth?: () => void;
} = {}): Promise<{ success: boolean; redirectedToAuth?: boolean; error?: string }> {
  return startSevenDayFreeTrialCheckout({ user, onRequireAuth });
}

/**
 * Restricted R1 one-time test checkout strictly for samukelomasuku17@gmail.com.
 * Charges R1 (100 ZAR cents) once without a subscription plan and triggers the same
 * charge.success webhook unlock at /api/paystack-webhook.
 */
export async function startTestOneRandCheckout({
  user
}: {
  user?: { id?: string; email?: string; name?: string } | null;
} = {}): Promise<{ success: boolean; error?: string }> {
  const {
    data: { user: authUser }
  } = await supabase.auth.getUser();

  const email = normalizeEmail(authUser?.email || user?.email);
  const userId = String(authUser?.id || user?.id || '').trim();

  if (!authUser || email !== TEST_R1_EMAIL) {
    return {
      success: false,
      error: 'Test Pay R1 is restricted to the authorized test account.'
    };
  }

  const [publicKey, PaystackPop] = await Promise.all([resolvePaystackPublicKey(), ensurePaystackPop()]);

  if (publicKey && PaystackPop) {
    const reference = `NEXOVIAN-TESTR1-${Date.now()}`;

    return await new Promise<{ success: boolean; error?: string }>((resolve) => {
      try {
        const handler = PaystackPop.setup({
          key: publicKey,
          email,
          amount: 100, // R1 once (100 cents), NOT a subscription
          currency: 'ZAR',
          ref: reference,
          metadata: {
            type: 'test_r1_one_time',
            one_time_test: true,
            user_id: userId,
            email,
            custom_fields: [
              {
                display_name: 'Payment Type',
                variable_name: 'payment_type',
                value: 'Test Pay R1 (One-Time)'
              }
            ]
          },
          callback: function (response: { reference?: string }) {
            void (async () => {
              const paystackRef = response?.reference || reference;
              const trialEndIso = new Date(Date.now() + TRIAL_MS).toISOString();

              const saveResult = await savePaidProfileToSupabase({
                userId,
                email,
                paystackRef,
                trialEndIso
              });

              if (!saveResult.success) {
                resolve({ success: false, error: saveResult.error });
                return;
              }

              try {
                await fetch(
                  `/api/paystack/verify?reference=${encodeURIComponent(paystackRef)}&email=${encodeURIComponent(email)}&userId=${encodeURIComponent(userId)}`
                );
              } catch {
                // Non-blocking
              }

              if (typeof window !== 'undefined') {
                window.location.reload();
              }
              resolve({ success: true });
            })();
          },
          onClose: function () {
            resolve({ success: false });
          }
        });

        handler.openIframe();
      } catch (err: any) {
        resolve({ success: false, error: err?.message || 'Unable to open Paystack R1 test checkout.' });
      }
    });
  }

  // Fallback to server-side R1 one-time initialization if public key isn't exposed on client
  const {
    data: { session }
  } = await supabase.auth.getSession();
  const accessToken = session?.access_token || '';
  if (!accessToken) {
    return { success: false, error: 'Please log in as samukelomasuku17@gmail.com first.' };
  }

  const targetCallback =
    typeof window !== 'undefined' ? `${window.location.origin}/success` : PAYSTACK_SUCCESS_URL;

  try {
    const res = await fetch('/api/paystack/test-r1', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`
      },
      body: JSON.stringify({ callbackUrl: targetCallback })
    });
    const data = await res.json();
    if (!res.ok || !data?.authorization_url) {
      return { success: false, error: data?.error || 'Could not start R1 test checkout.' };
    }
    if (typeof window !== 'undefined') {
      window.location.href = data.authorization_url;
    }
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Network error starting R1 test checkout.' };
  }
}

export async function cancelUserSubscription(
  email: string,
  userId?: string
): Promise<{ success: boolean; message: string }> {
  const res = await fetch('/api/paystack/cancel', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, userId })
  });
  const data = await res.json();
  if (!res.ok || !data?.success) {
    return {
      success: false,
      message: data?.error || data?.message || 'Unable to cancel subscription right now.'
    };
  }

  try {
    await supabase
      .from('profiles')
      .update({ is_unlocked: false, subscription_status: 'cancelled' })
      .eq('email', normalizeEmail(email));
  } catch {
    // Non-blocking
  }

  clearCachedPaystackFlags(userId, email);
  saveCachedPaystackStatus(email, {
    status: 'cancelled',
    has_access: false,
    trial_end_date: data.record?.trial_end_date || null,
    next_payment_date: null,
    subscription_code: data.record?.paystack_subscription_code || null,
    days_remaining: 0,
    hours_remaining: 0,
    cancelled_at: data.record?.cancelled_at || new Date().toISOString()
  });

  return {
    success: true,
    message: data.message || 'Subscription cancelled. R0 will be charged.'
  };
}

export async function markUserSubscribed(
  userId: string,
  reference: string,
  email?: string,
  status: 'trial' | 'active' = 'trial',
  trialEndDate?: string | null,
  nextPaymentDate?: string | null,
  subscriptionCode?: string | null
): Promise<void> {
  if (email) {
    saveCachedPaystackStatus(email, {
      status,
      has_access: true,
      trial_end_date: trialEndDate || null,
      next_payment_date: nextPaymentDate || trialEndDate || null,
      subscription_code: subscriptionCode || null,
      days_remaining: status === 'trial' ? TRIAL_DAYS : 30,
      hours_remaining: status === 'trial' ? TRIAL_DAYS * 24 : 720
    });
    if (status === 'active') {
      await recordPaymentSuccess(email, reference, userId);
    }
  }
}

export function checkUserSubscription(
  user: { id: string; email?: string; createdAt?: string } | null
): SubscriptionStatus {
  const trialState: TrialStateResult = checkFastTrialState(user);
  const cached = user?.email ? getCachedPaystackStatus(user.email) : null;
  const trialExpiresAt = cached?.trial_end_date
    ? new Date(cached.trial_end_date)
    : new Date(PREMIUM_TRIAL_ENDS_AT_ISO);

  if (cached) {
    return {
      isSubscribed: cached.status === 'active' && cached.has_access,
      isTrialActive: cached.status === 'trial' && cached.has_access,
      isTrialExpired: cached.status === 'expired' || cached.status === 'cancelled',
      hoursRemainingInTrial: cached.hours_remaining || 0,
      trialExpiresAt,
      subscriptionPlan: SUBSCRIPTION_PLAN_NAME,
      showYellowBox: cached.status === 'expired',
      actualTrialEndDate: cached.trial_end_date || PREMIUM_TRIAL_ENDS_AT,
      smartBlockMessage: trialState.smartMessage,
      timelineInfo: trialState.timelineInfo,
      isAdmin: false
    };
  }

  return {
    isSubscribed: false,
    isTrialActive: false,
    isTrialExpired: false,
    hoursRemainingInTrial: 0,
    trialExpiresAt,
    subscriptionPlan: SUBSCRIPTION_PLAN_NAME,
    showYellowBox: false,
    actualTrialEndDate: '',
    smartBlockMessage: '',
    timelineInfo: trialState.timelineInfo,
    isAdmin: false
  };
}

/**
 * Authoritative access check for protected routes: Study Guide, AI Tutor, Scan & Understand, Voice Docs.
 * Strictly checks confirmed Supabase `profiles` (`is_unlocked === true`).
 * On reload before async Supabase sync completes, checks `localStorage.nexovian_paid === 'true'` and non-expired `nexovian_trial_end`.
 */
export function isUserActive(user?: any): boolean {
  if (typeof window === 'undefined') return false;

  if (user?.email) {
    const verified = getCachedPaystackStatus(user.email);
    if (verified) {
      if (verified.status === 'active' && verified.has_access) {
        return !verified.next_payment_date || Date.now() < new Date(verified.next_payment_date).getTime();
      }
      if (verified.status === 'trial' && verified.has_access) {
        return !verified.trial_end_date || Date.now() < new Date(verified.trial_end_date).getTime();
      }
      if (verified.status === 'expired' || verified.status === 'cancelled') {
        return false;
      }
    }
  }

  if (user?.is_unlocked === true) {
    return true;
  }

  if (user?.email) {
    const localTrial = getLocalTrialRecord(user.email);
    if (localTrial?.trial_end) {
      return Date.now() < new Date(localTrial.trial_end).getTime();
    }
  }

  if (user?.createdAt && user?.subscription_status !== 'cancelled') {
    const trialWindow = computeEffectiveTrialWindow(user.createdAt, user?.trial_end || null);
    if (!trialWindow.isExpired) {
      return true;
    }
  }

  try {
    if (localStorage.getItem('nexovian_paid') === 'true') {
      const storedTrialEnd = localStorage.getItem('nexovian_trial_end');
      if (!storedTrialEnd || Date.now() < new Date(storedTrialEnd).getTime()) {
        return true;
      }
      localStorage.removeItem('nexovian_paid');
      localStorage.removeItem('nexovian_trial_end');
    }
  } catch {
    // Ignore storage errors
  }

  return false;
}
