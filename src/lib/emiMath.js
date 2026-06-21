// Core loan math. Kept framework-free and pure so it's easy to verify/unit test.

/**
 * Standard reducing-balance EMI formula.
 * EMI = P * r * (1+r)^n / ((1+r)^n - 1), where r is the monthly rate.
 */
export function calculateEMI(principal, annualRatePct, tenureMonths) {
  if (principal <= 0 || tenureMonths <= 0) return 0;
  const r = annualRatePct / 12 / 100;
  if (r === 0) return principal / tenureMonths;
  const factor = Math.pow(1 + r, tenureMonths);
  return (principal * r * factor) / (factor - 1);
}

/**
 * Builds a full month-by-month amortization schedule.
 * Supports an optional flat extra payment applied to principal every month
 * (a "round up the EMI" style prepayment), which is the realistic way most
 * borrowers actually prepay.
 *
 * Returns { schedule, totalInterest, totalPayment, monthsTaken }
 */
export function buildSchedule(principal, annualRatePct, tenureMonths, extraMonthly = 0) {
  const r = annualRatePct / 12 / 100;
  const emi = calculateEMI(principal, annualRatePct, tenureMonths);

  let balance = principal;
  let totalInterest = 0;
  const schedule = [];
  let month = 0;

  // Safety cap so a pathological input (e.g. extra >= EMI with weird rates)
  // can't spin the loop forever.
  const maxMonths = tenureMonths + 1200;

  while (balance > 0.5 && month < maxMonths) {
    month += 1;
    const interest = balance * r;
    let principalPaid = emi - interest;
    let extra = extraMonthly;

    // Final-month clamp so we never overshoot the remaining balance.
    if (principalPaid + extra >= balance) {
      extra = Math.max(0, balance - principalPaid);
      if (principalPaid >= balance) {
        principalPaid = balance;
        extra = 0;
      }
    }

    balance = balance - principalPaid - extra;
    if (balance < 0) balance = 0;

    totalInterest += interest;

    schedule.push({
      month,
      interest,
      principalPaid,
      extra,
      totalPaid: interest + principalPaid + extra,
      balance,
    });
  }

  const totalPayment = principal + totalInterest;

  return {
    schedule,
    emi,
    totalInterest,
    totalPayment,
    monthsTaken: schedule.length,
  };
}

export function formatINR(amount) {
  if (!isFinite(amount)) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatINRPrecise(amount) {
  if (!isFinite(amount)) return "₹0.00";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
}

export function monthsToYearsMonths(totalMonths) {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts = [];
  if (years > 0) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (months > 0) parts.push(`${months} mo${months > 1 ? "s" : ""}`);
  return parts.length ? parts.join(" ") : "0 mo";
}
