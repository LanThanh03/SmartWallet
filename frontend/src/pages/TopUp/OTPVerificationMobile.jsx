import React, { useState, useRef, useEffect } from 'react';

const OTPVerificationMobile = ({ onVerify }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = [useRef(), useRef(), useRef(), useRef(), useRef(), useRef()];

  useEffect(() => {
    inputRefs[0].current.focus();
  }, []);

  const handleChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);
    if (value && index < 5) {
      inputRefs[index + 1].current.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  const handleVerify = () => {
    const otpValue = otp.join('');
    if (otpValue.length < 6) {
      alert("Vui lòng nhập đầy đủ 6 số OTP");
      return;
    }
    onVerify(otpValue);
  };

  return (
    <div className="bg-white dark:bg-card-dark rounded-3xl shadow-2xl px-5 py-8 space-y-8 w-full max-w-sm mx-auto">
      <div className="text-center space-y-3 px-3">
        <h3 className="text-xl font-display font-bold text-text-light dark:text-text-dark">Enter Verification Code</h3>
        <p className="text-sm text-subtext-light dark:text-subtext-dark leading-relaxed">
          A 6-digit OTP has been sent to your registered phone number
        </p>
      </div>

      <div className="flex justify-center gap-2">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={inputRefs[index]}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className="w-10 h-12 sm:w-12 sm:h-14 border-2 border-gray-200 dark:border-gray-700 rounded-xl text-center text-xl font-bold focus:border-primary focus:ring-0 outline-none bg-white dark:bg-card-dark text-text-light dark:text-text-dark transition-all focus:scale-105"
          />
        ))}
      </div>

      <div className="space-y-6">
        <div className="text-center">
          <button className="text-sm font-semibold text-primary hover:text-blue-600 transition-colors">
            Resend Code
          </button>
        </div>
        <button 
          onClick={handleVerify}
          className="w-full bg-primary hover:bg-blue-700 text-white font-display font-bold py-3.5 rounded-xl shadow-lg shadow-blue-500/20 transition-all transform active:scale-[0.98] text-base"
        >
          Verify
        </button>
      </div>
    </div>
  );
};

export default OTPVerificationMobile;
