import { useMemo, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LoanForm from "./components/LoanForm";
import ResultsSummary from "./components/ResultsSummary";
import SplitBar from "./components/SplitBar";
import PrepaymentPanel from "./components/PrepaymentPanel";
import AmortizationTable from "./components/AmortizationTable";
import { buildSchedule } from "./lib/emiMath";

export default function App() {
  const [principal, setPrincipal] = useState(500000);
  const [rate, setRate] = useState(10.5);
  const [years, setYears] = useState(5);
  const [extra, setExtra] = useState(0);

  const tenureMonths = Math.max(1, Math.round(years * 12));

  const baseline = useMemo(
    () => buildSchedule(principal, rate, tenureMonths, 0),
    [principal, rate, tenureMonths]
  );

  const withExtra = useMemo(
    () => buildSchedule(principal, rate, tenureMonths, extra),
    [principal, rate, tenureMonths, extra]
  );

  const active = extra > 0 ? withExtra : baseline;
  const maxExtra = Math.max(20000, Math.round((principal / tenureMonths) * 3));

  return (
    <div className="min-h-screen bg-paper">
      <Header />

      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-10 space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <LoanForm
            principal={principal}
            setPrincipal={setPrincipal}
            rate={rate}
            setRate={setRate}
            years={years}
            setYears={setYears}
            extra={extra}
            setExtra={setExtra}
          />
          <ResultsSummary
            emi={active.emi}
            totalInterest={active.totalInterest}
            totalPayment={active.totalPayment}
            principal={principal}
            monthsTaken={active.monthsTaken}
          />
        </div>

        <SplitBar principal={principal} totalInterest={active.totalInterest} />

        <PrepaymentPanel
          baseline={baseline}
          withExtra={withExtra}
          extra={extra}
          setExtra={setExtra}
          maxExtra={maxExtra}
        />

        <AmortizationTable schedule={active.schedule} hasExtra={extra > 0} />
      </main>

      <Footer />
    </div>
  );
}
