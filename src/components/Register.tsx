import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, CheckCircle2, XCircle } from 'lucide-react';
import { isEmailTaken, registerUser, rememberEmail } from '../utils/auth';

export function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [emailAvailable, setEmailAvailable] = useState<null | boolean>(null);
  const [error, setError] = useState('');
  const debounceRef = useRef<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const isEmailValid = useMemo(() => /.+@.+\..+/.test(form.email), [form.email]);
  const passwordStrength = useMemo(() => {
    const score = [
      /[a-z]/.test(form.password),
      /[A-Z]/.test(form.password),
      /\d/.test(form.password),
      /[^A-Za-z0-9]/.test(form.password),
      form.password.length >= 8,
    ].filter(Boolean).length;
    return score; // 0-5
  }, [form.password]);
  const passwordsMatch = form.password.length > 0 && form.password === form.confirm;
  const canSubmit =
    form.name.trim().length > 1 &&
    isEmailValid &&
    emailAvailable === true &&
    passwordStrength >= 3 &&
    passwordsMatch &&
    !isSubmitting;

  useEffect(() => {
    // Debounced email availability check
    if (!isEmailValid) {
      setEmailAvailable(null);
      return;
    }
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(() => {
      setEmailAvailable(!isEmailTaken(form.email));
    }, 300);
  }, [form.email, isEmailValid]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!canSubmit) return;
    setIsSubmitting(true);
    try {
      await new Promise(r => setTimeout(r, 300));
      registerUser({ name: form.name, email: form.email, password: form.password });
      rememberEmail(form.email);
      navigate('/login');
    } catch (err: any) {
      setError(err?.message || 'Registration failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Create your account</h1>
        <p className="text-gray-600 mb-6">Start managing your tasks professionally.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
            <input
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Jane Cooper"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="jane@example.com"
            />
            {form.email && !isEmailValid && (
              <p className="mt-1 text-xs text-red-600">Enter a valid email address.</p>
            )}
            {isEmailValid && emailAvailable === false && (
              <p className="mt-1 text-xs text-red-600 flex items-center"><XCircle className="w-4 h-4 mr-1" /> Email is already registered.</p>
            )}
            {isEmailValid && emailAvailable === true && (
              <p className="mt-1 text-xs text-green-700 flex items-center"><CheckCircle2 className="w-4 h-4 mr-1" /> Email is available.</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
              <input
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                value={form.password}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="••••••••"
                minLength={6}
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                onClick={() => setShowPassword(s => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <div className="mt-2 h-2 bg-gray-100 rounded">
              <div
                className={`h-2 rounded ${
                  passwordStrength <= 2 ? 'bg-red-500 w-1/5' : passwordStrength === 3 ? 'bg-yellow-500 w-2/5' : passwordStrength === 4 ? 'bg-green-500 w-3/5' : 'bg-green-600 w-4/5'
                }`}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Use 8+ chars, mix of letters, numbers, and symbols.</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm password</label>
            <div className="relative">
              <input
                name="confirm"
                type={showConfirm ? 'text' : 'password'}
                required
                value={form.confirm}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="••••••••"
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                onClick={() => setShowConfirm(s => !s)}
                aria-label={showConfirm ? 'Hide password' : 'Show password'}
              >
                {showConfirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {form.confirm && !passwordsMatch && (
              <p className="mt-1 text-xs text-red-600">Passwords do not match.</p>
            )}
          </div>
          {error && (
            <div className="bg-red-50 text-red-700 border border-red-200 rounded p-3 text-sm">{error}</div>
          )}
          <button
            type="submit"
            disabled={!canSubmit}
            className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Creating account…' : 'Create account'}
          </button>
        </form>
        <p className="text-sm text-gray-600 mt-4">
          Already have an account?{' '}
          <Link to="/login" className="text-indigo-600 hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}


