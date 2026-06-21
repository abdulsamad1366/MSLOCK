import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Lock, ShieldAlert, KeyRound } from 'lucide-react';

export const Login = () => {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState('');

  // If already logged in as admin, redirect to admin
  React.useEffect(() => {
    if (user?.role === 'admin') {
      navigate('/admin');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    
    if (!username.trim() || !password.trim()) {
      setFormError("Both username and password fields are required.");
      return;
    }

    setLoading(true);
    const success = await login(username, password);
    setLoading(false);

    if (success) {
      const from = location.state?.from?.pathname || '/admin';
      navigate(from, { replace: true });
    } else {
      setFormError("Invalid operator credentials. (Hint: use admin / admin1972)");
    }
  };

  return (
    <main className="bg-surface-light min-h-[calc(100vh-80px)] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md bg-white border border-gray-200 shadow-xl p-8 relative">
        {/* Accent bar */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-brand-red" />

        {/* Heading */}
        <div className="text-center mb-8">
          <div className="mx-auto w-12 h-12 bg-brand-black/5 flex items-center justify-center mb-3">
            <Lock className="h-6 w-6 text-brand-red" />
          </div>
          <h1 className="font-heading font-bold text-xl uppercase tracking-wider text-brand-black">
            Operator Console Login
          </h1>
          <p className="text-2xs font-heading font-semibold text-brand-gold uppercase tracking-widest mt-1">
            Secure Entry Portal
          </p>
        </div>

        {/* Auth Error Banner */}
        {formError && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-brand-red text-xs font-body text-brand-red flex items-start space-x-2.5">
            <ShieldAlert className="h-4.5 w-4.5 shrink-0 mt-0.5" />
            <span>{formError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Operator ID / Username"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g. admin"
            autoComplete="username"
            required
          />

          <Input
            label="Secure Access Token / Password"
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="e.g. admin1972"
            autoComplete="current-password"
            required
          />

          <div className="bg-surface-light p-4 text-[10px] font-body text-gray-500 border border-gray-150 flex items-start space-x-2.5">
            <KeyRound className="h-4 w-4 text-brand-gold shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-brand-black block">Operational Access Only:</span>
              Use username <strong className="text-brand-red">admin</strong> and password <strong className="text-brand-red">admin1972</strong>. Unauthorized access attempts are flagged.
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            fullWidth
            className="py-3.5"
            disabled={loading}
          >
            {loading ? 'Authenticating Token...' : 'Authorize Secure Session'}
          </Button>
        </form>
      </div>
    </main>
  );
};
