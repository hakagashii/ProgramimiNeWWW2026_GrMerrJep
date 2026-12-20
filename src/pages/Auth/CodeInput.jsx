import { useRef } from 'react';

// Gjashtë kuti për kodin e verifikimit. digits: array me 6 shifra (string).
// Me useRef mbajmë referenca te input-et, që fokusi të kalojë vetë te kutia tjetër.
function CodeInput({ digits, onChange, hasError }) {
  const inputsRef = useRef([]);

  function handleChange(index, value) {
    const digit = value.replace(/\D/g, '').slice(-1); // vetëm shifra, maksimumi 1
    const newDigits = [...digits];
    newDigits[index] = digit;
    onChange(newDigits);
    if (digit && index < digits.length - 1) {
      inputsRef.current[index + 1].focus();
    }
  }

  function handleKeyDown(index, event) {
    // Backspace në një kuti bosh kthen fokusin te kutia e mëparshme
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  }

  // Ngjitja (paste) e gjithë kodit njëherësh, p.sh. "123456"
  function handlePaste(event) {
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, digits.length);
    if (pasted.length === 0) return;
    event.preventDefault();
    const newDigits = digits.map((digit, index) => pasted[index] || '');
    onChange(newDigits);
    inputsRef.current[Math.min(pasted.length, digits.length - 1)].focus();
  }

  return (
    <div className="code-input" onPaste={handlePaste}>
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(element) => (inputsRef.current[index] = element)}
          className={`code-input__box ${hasError ? 'code-input__box--error' : ''}`}
          value={digit}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          inputMode="numeric"
          autoComplete="one-time-code"
          aria-label={`Shifra ${index + 1}`}
          autoFocus={index === 0}
        />
      ))}
    </div>
  );
}

export default CodeInput;
