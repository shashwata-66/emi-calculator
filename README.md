# Ledger — EMI & Loan Calculator

A free, fully working EMI (Equated Monthly Installment) and loan calculator built as a trial task for **Digital Heroes**.

**Live app:** _add your Vercel URL here after deploying_

![Built with React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![Built with Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38BDF8?logo=tailwindcss&logoColor=white)

## What it does

Most EMI calculators stop at "here's your monthly payment." This one goes further:

- **Instant EMI calculation** using the standard reducing-balance formula, for any loan amount, interest rate, and tenure.
- **Full month-by-month amortization schedule** — exactly how much of each payment is interest vs. principal, and what's left to pay.
- **Principal vs. interest breakdown** — see what fraction of the total cost is actually interest.
- **Prepayment simulator** — add an extra monthly payment and instantly see how many months and how much interest you'd save, with a side-by-side balance chart comparing the two payoff paths.

Everything recalculates live as you move the sliders — there's no "Calculate" button to click, because the answer should never lag behind the question.

## Why I personally use something like this

I've used EMI calculators while comparing financing options for personal purchases, and the thing that's always missing is the "what if I pay a bit extra" question — most calculators only show the plain schedule. This tool answers both questions in one place.

## Tech stack

- **React 19** + **Vite** — component structure, fast dev/build
- **Tailwind CSS** — utility-first styling, custom design tokens
- **Recharts** — the balance-over-time comparison chart
- All math is in [`src/lib/emiMath.js`](./src/lib/emiMath.js) — a small, framework-free, pure module that computes EMI and builds amortization schedules (with optional monthly prepayment). It's deliberately decoupled from the UI so it's easy to verify independently.

## Design

The visual language is a bank-passbook / accounting-ledger aesthetic — ruled lines, a navy "ink" palette, green-bar table striping (the old computer-printout accounting paper), and tabular monospace numerals for anything financial, so figures actually line up the way they would on a real statement. The "Built for Digital Heroes" requirement is implemented as an ink-stamp button in the header, doubling as both the mandatory link and the page's signature design element.

## Running locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── components/
│   ├── Header.jsx           # title + stamp button
│   ├── StampButton.jsx      # "Built for Digital Heroes" link
│   ├── LoanForm.jsx         # loan amount / rate / tenure / extra payment inputs
│   ├── ResultsSummary.jsx   # EMI, total interest, total payment
│   ├── SplitBar.jsx         # principal vs. interest visual split
│   ├── PrepaymentPanel.jsx  # prepayment simulator + comparison chart
│   ├── AmortizationTable.jsx# full month-by-month schedule
│   └── Footer.jsx           # name + contact
├── lib/
│   └── emiMath.js           # EMI formula + amortization schedule builder
├── App.jsx                  # state + composition
└── main.jsx                 # entry point
```

## Built for Digital Heroes

This project was built as a free trial task for the Digital Heroes internship selection process. ₹0 spent — Vite, React, Tailwind, and Recharts are all open source; hosting is on Vercel's free Hobby plan.

---

**Shashwata Barman**
shashwatabarman9@gmail.com
