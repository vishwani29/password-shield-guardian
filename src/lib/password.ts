// Password strength analysis utilities — runs entirely client-side
export type Strength = "Very Weak" | "Weak" | "Medium" | "Strong" | "Very Strong";

export interface Analysis {
  score: number; // 0-100
  strength: Strength;
  length: number;
  entropy: number; // bits
  crackTime: string;
  hasUpper: boolean;
  hasLower: boolean;
  hasNumber: boolean;
  hasSymbol: boolean;
  suggestions: string[];
  color: string;
}

const COMMON = new Set([
  "password", "123456", "12345678", "qwerty", "abc123", "111111", "password1",
  "letmein", "welcome", "admin", "iloveyou", "monkey", "dragon", "sunshine",
]);

export function analyzePassword(pw: string): Analysis {
  const length = pw.length;
  const hasUpper = /[A-Z]/.test(pw);
  const hasLower = /[a-z]/.test(pw);
  const hasNumber = /[0-9]/.test(pw);
  const hasSymbol = /[^A-Za-z0-9]/.test(pw);

  let charset = 0;
  if (hasLower) charset += 26;
  if (hasUpper) charset += 26;
  if (hasNumber) charset += 10;
  if (hasSymbol) charset += 32;
  const entropy = length > 0 ? Math.log2(Math.max(charset, 1)) * length : 0;

  // Score
  let score = 0;
  score += Math.min(40, length * 3);
  if (hasUpper) score += 12;
  if (hasLower) score += 8;
  if (hasNumber) score += 15;
  if (hasSymbol) score += 20;
  if (length >= 12) score += 5;
  if (length >= 16) score += 5;
  if (COMMON.has(pw.toLowerCase())) score = Math.min(score, 15);
  if (/^(.)\1+$/.test(pw)) score = Math.min(score, 10);
  score = Math.max(0, Math.min(100, score));

  let strength: Strength = "Very Weak";
  let color = "var(--danger)";
  if (score >= 85) { strength = "Very Strong"; color = "var(--neon)"; }
  else if (score >= 65) { strength = "Strong"; color = "var(--neon)"; }
  else if (score >= 45) { strength = "Medium"; color = "var(--warning)"; }
  else if (score >= 25) { strength = "Weak"; color = "var(--danger)"; }

  const crackTime = estimateCrackTime(entropy);

  const suggestions: string[] = [];
  if (length < 12) suggestions.push("Increase length to at least 12 characters");
  if (!hasUpper) suggestions.push("Add uppercase letters (A–Z)");
  if (!hasLower) suggestions.push("Add lowercase letters (a–z)");
  if (!hasNumber) suggestions.push("Add numbers (0–9)");
  if (!hasSymbol) suggestions.push("Add symbols (!@#$ …)");
  if (COMMON.has(pw.toLowerCase())) suggestions.push("Avoid common passwords");
  if (length >= 12 && hasUpper && hasLower && hasNumber && hasSymbol) {
    suggestions.push("Excellent! Consider rotating periodically.");
  }

  return { score, strength, length, entropy, crackTime, hasUpper, hasLower, hasNumber, hasSymbol, suggestions, color };
}

function estimateCrackTime(entropy: number): string {
  // 10 billion guesses/sec (offline attack)
  const guesses = Math.pow(2, entropy);
  const seconds = guesses / 1e10;
  if (seconds < 1e-3) return "Instant";
  if (seconds < 1) return "< 1 second";
  if (seconds < 60) return `${seconds.toFixed(1)} seconds`;
  if (seconds < 3600) return `${(seconds / 60).toFixed(1)} minutes`;
  if (seconds < 86400) return `${(seconds / 3600).toFixed(1)} hours`;
  if (seconds < 31536000) return `${(seconds / 86400).toFixed(1)} days`;
  const years = seconds / 31536000;
  if (years < 1000) return `${years.toFixed(1)} years`;
  if (years < 1e6) return `${(years / 1000).toFixed(1)} thousand years`;
  if (years < 1e9) return `${(years / 1e6).toFixed(1)} million years`;
  if (years < 1e12) return `${(years / 1e9).toFixed(1)} billion years`;
  return "Centuries beyond measurement";
}

export interface GenOpts {
  length: number;
  upper: boolean;
  lower: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeSimilar: boolean;
}

export function generatePassword(opts: GenOpts): string {
  let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let lower = "abcdefghijklmnopqrstuvwxyz";
  let nums = "0123456789";
  let syms = "!@#$%^&*()-_=+[]{};:,.<>?/";
  if (opts.excludeSimilar) {
    const similar = /[il1Lo0O]/g;
    upper = upper.replace(similar, "");
    lower = lower.replace(similar, "");
    nums = nums.replace(similar, "");
  }
  let pool = "";
  if (opts.upper) pool += upper;
  if (opts.lower) pool += lower;
  if (opts.numbers) pool += nums;
  if (opts.symbols) pool += syms;
  if (!pool) return "";

  const arr = new Uint32Array(opts.length);
  crypto.getRandomValues(arr);
  let out = "";
  for (let i = 0; i < opts.length; i++) out += pool[arr[i] % pool.length];
  return out;
}
