import { useEffect, useState, type FormEvent } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Eye,
  EyeOff,
  Info,
  Loader2,
  Lock,
} from 'lucide-react';
import {
  DEMO_DEFAULT_CREDENTIALS,
  useAuth,
} from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { isValidEmail } from '../utils/format';

type AuthTab = 'login' | 'signup';

export function LoginPage() {
  const { user, authMode, login, signup } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const redirectTo =
    searchParams.get('redirect') ||
    (location.state as { from?: string } | null)?.from ||
    '/account';

  const [activeTab, setActiveTab] = useState<AuthTab>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      navigate(redirectTo, { replace: true });
    }
  }, [user, navigate, redirectTo]);

  const fillDemoCredentials = () => {
    setActiveTab('login');
    setEmail(DEMO_DEFAULT_CREDENTIALS.email);
    setPassword(DEMO_DEFAULT_CREDENTIALS.password);
    setError('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (activeTab === 'signup' && name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (activeTab === 'signup' && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      if (activeTab === 'login') {
        await login(email, password);
        showToast('Welcome back to LUXORA.');
      } else {
        await signup(name, email, password);
        showToast('Your LUXORA account has been created.');
      }
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Authentication failed. Please check your details.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const requiresCheckoutNotice = redirectTo.includes('checkout');

  return (
    <div className="bg-[#FAF8F5] min-h-[78vh] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-8">
          <p className="text-xs uppercase tracking-[0.16em] text-[#937542] font-medium">
            Client Access
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#141413]">
            {activeTab === 'login' ? 'Sign In to LUXORA' : 'Create Your Account'}
          </h1>
          <p className="mt-2 text-sm text-[#5C574F]">
            Access saved orders, faster checkout, and concierge care.
          </p>
        </div>

        {requiresCheckoutNotice && (
          <div className="mb-5 p-4 bg-[#F2EDE4] border border-[#B5945B] flex items-start gap-3 text-sm text-[#141413]">
            <Lock className="w-4 h-4 text-[#937542] shrink-0 mt-0.5" />
            <span>
              Please sign in or create an account to continue to protected
              checkout.
            </span>
          </div>
        )}

        {/* Clearly Labelled Demo Auth Banner */}
        <div className="mb-6 p-4 bg-white border border-[#E5DFD3] text-xs sm:text-sm text-[#5C574F] space-y-2.5">
          <div className="flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#937542] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-[#141413]">
                {authMode === 'firebase'
                  ? 'Firebase Authentication Active'
                  : 'Demo Authentication Mode (Practical Demonstration)'}
              </p>
              <p className="mt-0.5 leading-relaxed">
                {authMode === 'firebase'
                  ? 'Connected to Firebase Auth for live account authentication.'
                  : 'Firebase environment keys are not configured, so LUXORA is running its built-in local demo authentication system for evaluation.'}
              </p>
            </div>
          </div>

          {authMode === 'demo' && (
            <div className="pt-2 border-t border-[#E5DFD3] flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-[#5C574F]">
                Demo User:{' '}
                <span className="font-medium text-[#141413]">
                  {DEMO_DEFAULT_CREDENTIALS.email}
                </span>{' '}
                / Pass:{' '}
                <span className="font-medium text-[#141413]">
                  {DEMO_DEFAULT_CREDENTIALS.password}
                </span>
              </div>
              <button
                type="button"
                onClick={fillDemoCredentials}
                className="px-3 py-1.5 text-xs font-medium bg-[#F2EDE4] border border-[#D8D0C1] text-[#141413] hover:border-[#141413] transition-colors cursor-pointer"
              >
                Fill Demo Credentials
              </button>
            </div>
          )}
        </div>

        <div className="bg-white border border-[#E5DFD3] p-6 sm:p-8">
          {/* Login / Signup Tabs */}
          <div
            role="tablist"
            className="grid grid-cols-2 border border-[#E5DFD3] bg-[#FAF8F5] p-1 mb-6"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'login'}
              onClick={() => {
                setActiveTab('login');
                setError('');
              }}
              className={`py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'login'
                  ? 'bg-[#141413] text-[#FAF8F5]'
                  : 'text-[#5C574F] hover:text-[#141413]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'signup'}
              onClick={() => {
                setActiveTab('signup');
                setError('');
              }}
              className={`py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'signup'
                  ? 'bg-[#141413] text-[#FAF8F5]'
                  : 'text-[#5C574F] hover:text-[#141413]'
              }`}
            >
              Create Account
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 p-3.5 bg-red-50 border border-red-200 flex items-start gap-2.5 text-sm text-red-800"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {activeTab === 'signup' && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="block text-xs font-medium uppercase tracking-[0.08em] text-[#5C574F] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ananya Sharma"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] text-[#141413] focus:outline-none focus:border-[#141413]"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-xs font-medium uppercase tracking-[0.08em] text-[#5C574F] mb-1.5"
              >
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] text-[#141413] focus:outline-none focus:border-[#141413]"
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="block text-xs font-medium uppercase tracking-[0.08em] text-[#5C574F] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={
                    activeTab === 'login' ? 'current-password' : 'new-password'
                  }
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full pl-3.5 pr-11 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] text-[#141413] focus:outline-none focus:border-[#141413]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#5C574F] hover:text-[#141413] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {activeTab === 'signup' && (
              <div>
                <label
                  htmlFor="auth-confirm-password"
                  className="block text-xs font-medium uppercase tracking-[0.08em] text-[#5C574F] mb-1.5"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="auth-confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    className="w-full pl-3.5 pr-11 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] text-[#141413] focus:outline-none focus:border-[#141413]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={
                      showConfirmPassword
                        ? 'Hide confirm password'
                        : 'Show confirm password'
                    }
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#5C574F] hover:text-[#141413] cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-medium bg-[#141413] text-[#FAF8F5] hover:bg-[#2B2927] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>
                {submitting
                  ? 'Please wait...'
                  : activeTab === 'login'
                  ? 'Sign In'
                  : 'Create Account'}
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
