
import { useRef, useState } from 'react';

const DECIMAL_PATTERN = /^[+-]?(\d+(\.\d*)?|\.\d+)$/;

function parseNumericValue(value) {
  const trimmed = value.trim();
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return Number.NaN;
  }
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : Number.NaN;
}

const MAX_TENURE_YEARS = 50;

function LoanForm({
  loanAmount,
  setLoanAmount,
  interestRate,
  setInterestRate,
  tenure,
  setTenure,
  onCalculate,
  onInvalid,
}) {
  const [errors, setErrors] = useState({});
  const inputRefs = {
    loanAmount: useRef(null),
    interestRate: useRef(null),
    tenure: useRef(null),
  };

  const fields = [
    {
      id: 'loanAmount',
      label: 'Loan Amount (₹)',
      value: loanAmount,
      onValueChange: setLoanAmount,
      placeholder: 'Enter loan amount',
      enterKeyHint: 'next',
      validate: (val) =>
        Number.isFinite(val) && val > 0
          ? ''
          : 'Please enter a valid loan amount greater than 0.',
    },
    {
      id: 'interestRate',
      label: 'Annual Interest Rate (%)',
      value: interestRate,
      onValueChange: setInterestRate,
      placeholder: 'Enter annual interest rate',
      enterKeyHint: 'next',
      validate: (val) =>
        Number.isFinite(val) && val >= 0
          ? ''
          : 'Please enter a valid interest rate (0 or greater).',
    },
    {
      id: 'tenure',
      label: 'Loan Tenure (Years)',
      value: tenure,
      onValueChange: setTenure,
      placeholder: 'Enter tenure in years',
      enterKeyHint: 'done',
      validate: (val) => {
        if (!Number.isFinite(val) || val <= 0) {
          return 'Please enter a valid tenure greater than 0.';
        }
        if (val > MAX_TENURE_YEARS) {
          return `Please enter a valid loan tenure (maximum ${MAX_TENURE_YEARS} years).`;
        }
        return '';
      },
    },
  ];

  const updateFieldError = (fieldId, errorMessage) => {
    setErrors((prev) => {
      if (!errorMessage && !prev[fieldId]) {
        return prev;
      }
      if (!errorMessage) {
        const updated = { ...prev };
        delete updated[fieldId];
        return updated;
      }
      if (prev[fieldId] === errorMessage) {
        return prev;
      }
      return { ...prev, [fieldId]: errorMessage };
    });
  };

  const handleFieldChange = (field, nextValue) => {
    field.onValueChange(nextValue);
    if (errors[field.id]) {
      const errorMessage = field.validate(parseNumericValue(nextValue));
      updateFieldError(field.id, errorMessage);
    }
  };

  const handleFieldBlur = (field) => {
    const errorMessage = field.validate(parseNumericValue(field.value));
    updateFieldError(field.id, errorMessage);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    let firstInvalidId = null;

    for (const field of fields) {
      const errorMessage = field.validate(parseNumericValue(field.value));
      if (errorMessage) {
        newErrors[field.id] = errorMessage;
        if (!firstInvalidId) {
          firstInvalidId = field.id;
        }
      }
    }

    setErrors(newErrors);

    if (firstInvalidId) {
      onInvalid?.();
      inputRefs[firstInvalidId].current?.focus();
      return;
    }

    if (onCalculate() === false) {
      onInvalid?.();
      setErrors({
        loanAmount: 'Entered values are too large to calculate. Please use smaller numbers.',
      });
      inputRefs.loanAmount.current?.focus();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="loan-form" noValidate>
      <h2>Loan Details</h2>

      {fields.map((field) => {
        const error = errors[field.id];
        const errorId = `${field.id}-error`;

        return (
          <div className="form-group" key={field.id}>
            <label htmlFor={field.id}>{field.label}</label>
            <input
              ref={inputRefs[field.id]}
              id={field.id}
              name={field.id}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint={field.enterKeyHint}
              value={field.value}
              onChange={(e) => handleFieldChange(field, e.target.value)}
              onBlur={() => handleFieldBlur(field)}
              placeholder={field.placeholder}
              aria-invalid={error ? 'true' : undefined}
              aria-describedby={error ? errorId : undefined}
            />
            {error && (
              <p id={errorId} className="error-message" role="alert">
                {error}
              </p>
            )}
          </div>
        );
      })}

      <button type="submit" className="calculate-button">
        Calculate EMI
      </button>
    </form>
  );
}

export default LoanForm;
