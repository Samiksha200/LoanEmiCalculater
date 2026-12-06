
function EmiResult({ result, loanAmount, errorMessage }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    }).format(amount);
  };

  if (errorMessage || !result) {
    return (
      <div className="emi-result">
        <h2>Calculation Results</h2>
        <p className="result-placeholder">
          {errorMessage || 'Enter valid loan details to calculate your EMI.'}
        </p>
      </div>
    );
  }

  return (
    <div className="emi-result">
      <h2>Calculation Results</h2>

      <div className="emi-highlight">
        <p>Monthly EMI</p>
        <h1>{formatCurrency(result.emi)}</h1>
      </div>

      <div className="result-row">
        <span>Principal Amount</span>
        <strong>{formatCurrency(loanAmount)}</strong>
      </div>

      <div className="result-row">
        <span>Total Interest</span>
        <strong>{formatCurrency(result.totalInterest)}</strong>
      </div>

      <div className="result-row">
        <span>Total Payment</span>
        <strong>{formatCurrency(result.totalPayment)}</strong>
      </div>
    </div>
  );
}

export default EmiResult;
