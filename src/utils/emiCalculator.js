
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

  // Calculate EMI using 1 - (1 + r)^(-n) to avoid overflow to Infinity on large tenures
  const discountComplement = -Math.expm1(
    -numberOfMonths * Math.log1p(monthlyRate)
  );

  const emi =
    discountComplement === 0
      ? principal / numberOfMonths
      : (principal * monthlyRate) / discountComplement;

  // Calculate total payment and interest
  const totalPayment = emi * numberOfMonths;

  const totalInterest = totalPayment - principal;

  return {
    emi,
    totalInterest,
    totalPayment,
  };
};
