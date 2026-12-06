
import { useState } from 'react';

import LoanForm from './components/LoanForm';
import EmiResult from './components/EmiResult';
import { calculateEmi } from './utils/emiCalculator';

import './App.css';

function App() {
  // Store loan input values
  const [loanAmount, setLoanAmount] = useState('500000');
  const [interestRate, setInterestRate] = useState('10');
  const [tenure, setTenure] = useState('5');

  // Store EMI calculation result
  const [result, setResult] = useState(null);

  // Handle EMI calculation
  const handleCalculate = () => {
    const principal = Number(loanAmount.trim());
    const calculatedResult = calculateEmi(
      principal,
      Number(interestRate.trim()),
      Number(tenure.trim())
    );

    setResult({ ...calculatedResult, principal });
  };

  return (
    <div className="app-container">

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
        />

        {/* Calculation Results */}
        {result && (
          <EmiResult
            result={result}
            loanAmount={result.principal}
          />
        )}

      </main>
    </div>
  );
}

export default App;
