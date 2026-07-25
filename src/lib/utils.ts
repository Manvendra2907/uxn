import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { PincodeInfo } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

export function calculateGST(amount: number, ratePercentage: number = 18) {
  const gstAmount = Math.round((amount * ratePercentage) / 100);
  const subtotalBeforeGst = amount - gstAmount;
  return {
    subtotalBeforeGst,
    gstAmount,
    ratePercentage
  };
}

// Indian PIN Code checker simulator for Shiprocket / Delhivery
export function validateIndianPincode(pincode: string): PincodeInfo | null {
  const cleanPin = pincode.trim();
  if (!/^\d{6}$/.test(cleanPin)) {
    return null;
  }

  const prefix = cleanPin.substring(0, 2);
  let state = 'Maharashtra';
  let city = 'Mumbai';
  let deliveryDays = 3;
  let courier = 'Delhivery Express';

  if (['11', '12', '13'].includes(prefix)) {
    state = 'Delhi NCR';
    city = 'New Delhi';
    deliveryDays = 2;
    courier = 'Shiprocket / Air Express';
  } else if (['56', '57', '58'].includes(prefix)) {
    state = 'Karnataka';
    city = 'Bengaluru';
    deliveryDays = 3;
    courier = 'Delhivery Express';
  } else if (['40', '41', '42'].includes(prefix)) {
    state = 'Maharashtra';
    city = 'Mumbai';
    deliveryDays = 2;
    courier = 'Blue Dart Express';
  } else if (['60', '61', '62', '63'].includes(prefix)) {
    state = 'Tamil Nadu';
    city = 'Chennai';
    deliveryDays = 4;
    courier = 'DTDC Express';
  } else if (['70', '71', '72'].includes(prefix)) {
    state = 'West Bengal';
    city = 'Kolkata';
    deliveryDays = 4;
    courier = 'India Post Speed Post';
  } else if (['50', '51', '52', '53'].includes(prefix)) {
    state = 'Telangana';
    city = 'Hyderabad';
    deliveryDays = 3;
    courier = 'Delhivery Express';
  } else if (['38', '39'].includes(prefix)) {
    state = 'Gujarat';
    city = 'Ahmedabad';
    deliveryDays = 3;
    courier = 'Shiprocket / Xpressbees';
  }

  // Most active Indian PIN codes are COD enabled
  const codAvailable = !cleanPin.endsWith('999');

  return {
    pincode: cleanPin,
    city,
    state,
    codAvailable,
    deliveryDays,
    courier
  };
}

export function formatDate(dateString: string): string {
  try {
    const d = new Date(dateString);
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  } catch {
    return dateString;
  }
}
