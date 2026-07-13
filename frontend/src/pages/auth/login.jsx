import {
  Mail,
  ChevronLeft,
  ShieldCheck,
  Lock,
  EyeOff,
  Eye,
  Loader2,
} from "lucide-react";
import { useState } from "react";
import api from "../../utils/axios";
import { useRef } from "react";

function Login({ close }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showForgotConfirmPassword, setShowForgotConfirmPassword] =
    useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [otpArray, setOtpArray] = useState(new Array(6).fill(""));
  const inputRefs = useRef([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError("Email & password are required");
      return;
    }

    setLoading(true);

    try {
      const { data } = await api.post("/user/login", {
        email: formData.email,
        password: formData.password,
      });
      console.log(data);
      window.location.reload();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleforgot = async (e) => {
    e.preventDefault();
    if (!formData.email) {
      setError("Email is required");
      return;
    }
    try {
      const { data } = await api.post("/user/forgot", {
        email: formData.email,
      });
      console.log(data);
      setStep(step + 1);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (value, index) => {
    if (isNaN(value)) return;
    const newOtpArray = [...otpArray];
    newOtpArray[index] = value;
    setOtpArray(newOtpArray);

    if (value !== "" && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otpArray[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();
    if (!/^\d{6}$/.test(pastedData)) return; // Ensure exactly 6 digits

    const digits = pastedData.split("");
    setOtpArray(digits);
    inputRefs.current[5].focus(); // Focus last input field
  };

  const handleforgotResendOtp = async (e) => {
    e.preventDefault();
    if (!formData.email) {
      setError("Email is Required");
      return;
    }
    try {
      await api.post("/user/again-send-otp", {
        email: formData.email,
      });
    } catch (error) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyForgotOtp = async (e) => {
    e.preventDefault();
    const enteredOtp = otpArray.join("");
    console.log(enteredOtp);
    if (!formData.email || !enteredOtp) {
      setError("Email & otp Required");
      return;
    }

    try {
      const { data } = await api.post("/user/verified", {
        email: formData.email,
        otp: enteredOtp,
      });
      console.log(data);
      setStep(step + 1);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSetPassword = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.confirmPassword || !formData.password) {
      setError("Email & Password are required");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }
    try {
      await api.post("/user/set-password", {
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      });
      window.location.reload();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 flex items-center justify-center bg-slate-900/40 backdrop-blur-md p-4 z-50 transition-all duration-300">
        <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-100/80 overflow-hidden flex flex-col transform tracking-normal">
          <div className="pt-6 sm:pt-8 pb-4 relative border-b border-slate-50">
            <button
              onClick={close}
              className="absolute left-6 top-7 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all cursor-pointer"
            >
              <ChevronLeft />
            </button>
            <div className="text-center">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {step === 1 && "Access Your Account"}
                {step === 2 && "Forgot Password"}
                {step === 3 && "Verify OTP"}
                {step === 4 && "Reset Password"}
              </h1>
            </div>
          </div>

          <div className="pb-6 px-6 sm:px-8 mt-2">
            {step === 1 && (
              <div className="space-y-4">
                <p className="text-sm text-center text-slate-500 mb-2">
                  Enter your email and password to continue.
                </p>

                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold tracking-wider text-slate-600">
                      Email Address
                    </label>
                    <div className="relative group">
                      <Mail
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-slate-600 transition-colors"
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 pl-12 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-slate-400 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold tracking-wider text-slate-600">
                      Password
                    </label>
                    <div className="relative group">
                      <Lock
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-slate-600 transition-colors"
                      />
                      <input
                        type={showLoginPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        className="w-full px-4 pl-12 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-slate-400 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword(!showLoginPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      >
                        {showLoginPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500">Secure Login</span>

                    <button
                      type="button"
                      onClick={() => setStep(step + 1)}
                      className="text-sm text-slate-600 hover:text-slate-900 hover:underline font-medium transition-colors cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full h-12 bg-slate-700 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all duration-200 active:scale-95 shadow-lg shadow-slate-200 flex items-center justify-center disabled:opacity-70 disabled:pointer-events-none cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin mr-2" />
                        Logging in...
                      </>
                    ) : (
                      "Login"
                    )}
                  </button>

                  {error && (
                    <div className="p-1 text-center border-red-200 text-red-600 text-sm">
                      {error}
                    </div>
                  )}
                </form>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <p className="text-sm text-center text-slate-500 mb-2">
                  Enter your email address to receive a verification code.
                </p>
                <form onSubmit={handleforgot} className="space-y-4">
                  <div className="space-y-1.5 mt-4">
                    <label className="block text-xs font-bold tracking-wider text-slate-600">
                      Email Address
                    </label>
                    <div className="relative group">
                      <Mail
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-slate-600 transition-colors"
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 pl-12 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-slate-400 transition-all"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full h-12 bg-slate-700 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all duration-200 active:scale-95 shadow-lg shadow-slate-200 flex items-center justify-center disabled:opacity-70 disabled:pointer-events-none cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin mr-2" />
                        Sending OTP...
                      </>
                    ) : (
                      "Send OTP"
                    )}
                  </button>
                  {error && (
                    <div className="p-1 text-center border-red-200 text-red-600 text-sm">
                      {error}
                    </div>
                  )}
                </form>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-sm text-slate-500 font-medium px-4 leading-relaxed">
                    We sent a 6-digit confirmation code to <br />
                    <span className="text-slate-900 font-bold break-all">
                      {formData.email || "your email"}
                    </span>
                  </p>
                </div>

                <form onSubmit={handleVerifyForgotOtp} className="space-y-5">
                  <div
                    className="flex justify-between gap-1.5 max-w-xs mx-auto"
                    onPaste={handleOtpPaste}
                  >
                    {otpArray.map((digit, index) => (
                      <input
                        key={index}
                        type="text"
                        maxLength={1}
                        inputMode="numeric"
                        pattern="[0-9]*"
                        value={digit}
                        ref={(el) => (inputRefs.current[index] = el)}
                        onChange={(e) => handleOtpChange(e.target.value, index)}
                        onKeyDown={(e) => handleOtpKeyDown(e, index)}
                        className="w-11 h-12 text-center text-xl font-bold rounded-xl border border-slate-200 bg-slate-50 text-slate-900 outline-none transition-all focus:border-green-600 focus:ring-4 focus:ring-green-50 focus:bg-white"
                      />
                    ))}
                  </div>
                  <div className="text-center text-xs text-slate-400">
                    Didn't get the code?{" "}
                    <button
                      type="button"
                      onClick={handleforgotResendOtp}
                      disabled={loading}
                      className="text-slate-600 font-semibold hover:underline bg-transparent border-none cursor-pointer disabled:opacity-50"
                    >
                      {loading ? "Sending..." : "Resend Code"}
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full h-12 bg-slate-700 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all duration-200 active:scale-95 shadow-lg shadow-slate-200 flex items-center justify-center disabled:opacity-70 disabled:pointer-events-none cursor-pointer"
                  >
                    {loading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      "Verify Code"
                    )}
                  </button>
                  {error && (
                    <div className="p-1 text-center border-red-200 text-red-600 text-sm">
                      {error}
                    </div>
                  )}
                </form>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <p className="text-sm text-center text-slate-500 mb-2">
                  Create a new secure password for your account.
                </p>

                <form onSubmit={handleSetPassword} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold tracking-wider text-slate-600">
                      Password
                    </label>
                    <div className="relative group">
                      <Lock
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-slate-600 transition-colors"
                      />
                      <input
                        type={showForgotPassword ? "text" : "password"}
                        name="password"
                        placeholder="Create new password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full px-4 pl-12 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-slate-400 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowForgotPassword(!showForgotPassword)
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      >
                        {showForgotPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold tracking-wider text-slate-600">
                      Confirm Password
                    </label>
                    <div className="relative group">
                      <ShieldCheck
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-slate-600 transition-colors"
                      />
                      <input
                        type={showForgotConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        placeholder="Create new password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="w-full px-4 pl-12 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-slate-400 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowForgotConfirmPassword(
                            !showForgotConfirmPassword,
                          )
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      >
                        {showForgotConfirmPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full h-12 bg-slate-700 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all duration-200 active:scale-95 shadow-lg shadow-slate-200 flex items-center justify-center disabled:opacity-70 disabled:pointer-events-none cursor-pointer"
                  >
                    {loading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      "Set Password"
                    )}
                  </button>
                  {error && (
                    <div className="p-1 text-center border-red-200 text-red-600 text-sm">
                      {error}
                    </div>
                  )}
                </form>
              </div>
            )}

            <p className="text-center text-sm text-slate-500 mt-6 pt-1 border-t border-slate-100">
              Don't have an account?{" "}
              <button
                type="button"
                onClick={close}
                className="text-slate-700 font-bold hover:text-slate-900 hover:underline cursor-pointer transition-colors"
              >
                Create Account
              </button>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
