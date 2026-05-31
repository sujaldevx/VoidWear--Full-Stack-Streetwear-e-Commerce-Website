import { clsx, type ClassValue } from 'clsx';

export const cn = (...inputs: ClassValue[]) => clsx(inputs);

/** Format paise → ₹ display string */
export const formatPrice = (paise: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(paise / 100);

/** Truncate text */
export const truncate = (str: string, n: number) =>
  str.length > n ? str.slice(0, n).trimEnd() + '…' : str;

/** Check if a string is a valid Mongo ObjectId */
export const isObjectId = (s: string) => /^[0-9a-fA-F]{24}$/.test(s);
