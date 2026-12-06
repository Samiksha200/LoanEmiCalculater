
export const calculateEmi = (
  principal,
  annualInterestRate,
  tenureYears
) => {
  const monthlyRate = annualInterestRate / (12 * 100);

  const numberOfMonths = tenureYears * 12;

  // Special case: Zero interest rate
  if (monthlyRate === 0) {
    const emi = principal / numberOfMonths;

    return {
      emi,
      totalInterest: 0,
      totalPayment: principal,
    };
  }

  // Calculate EMI
  const power = Math.pow(1 + monthlyRate, numberOfMonths);

  const emi =
    (principal * monthlyRate * power) / (power - 1);

  // Calculate total payment and interest
  const totalPayment = emi * numberOfMonths;

  const totalInterest = totalPayment - principal;

  return {
    emi,
    totalInterest,
    totalPayment,
  };
};
