
import { useCallback, useRef, useState } from 'react';

import LoanForm from './components/LoanForm';
import EmiResult from './components/EmiResult';
import ToastNotification from './components/ToastNotification';
import { calculateEmi } from './utils/emiCalculator';

import './App.css';

function App() {
  // Store loan input values
  const [loanAmount, setLoanAmount] = useState('500000');
  const [interestRate, setInterestRate] = useState('10');
  const [tenure, setTenure] = useState('5');

  // Store EMI calculation result
  const [result, setResult] = useState(null);
  const [calculationError, setCalculationError] = useState('');
  const [toast, setToast] = useState(null);
  const toastIdRef = useRef(0);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  // Handle EMI calculation
  const handleCalculate = () => {
    const principal = Number(loanAmount.trim());
    const calculatedResult = calculateEmi(
      principal,
      Number(interestRate.trim()),
      Number(tenure.trim())
    );

    if (
      !Number.isFinite(calculatedResult.emi) ||
      !Number.isFinite(calculatedResult.totalInterest) ||
      !Number.isFinite(calculatedResult.totalPayment)
    ) {
      return false;
    }

    setCalculationError('');
    setResult({ ...calculatedResult, principal });
    toastIdRef.current += 1;
    setToast({
      id: toastIdRef.current,
      message: 'Value updated successfully.',
    });
    return true;
  };

  const handleInvalidCalculation = () => {
    setResult(null);
    setToast(null);
    setCalculationError('Enter valid loan details to calculate your EMI.');
  };

  return (
    <div className="app-container">
      <ToastNotification toast={toast} onDismiss={dismissToast} />

      {/* Application Header */}
      <header className="app-header">
        <h1>Loan EMI Calculator</h1>
        <p>Calculate your monthly loan payments easily.</p>
      </header>

      {/* Calculator Section */}
      <main className="calculator-container">

        {/* Loan Input Form */}
        <LoanForm
          loanAmount={loanAmount}
          setLoanAmount={setLoanAmount}
          interestRate={interestRate}
          setInterestRate={setInterestRate}
          tenure={tenure}
          setTenure={setTenure}
          onCalculate={handleCalculate}
          onInvalid={handleInvalidCalculation}
        />

        {/* Calculation Results */}
        {(result || calculationError) && (
          <EmiResult
            result={result}
            loanAmount={result?.principal}
            errorMessage={calculationError}
          />
        )}

      </main>
    </div>
  );
}

export default App;
