import { useState, useEffect } from 'react';
import { trpc } from './trpc';

export function useAuth() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const adminEmail = localStorage.getItem('adminEmail');
    if (adminEmail) {
      setUser({ email: adminEmail, role: 'admin', name: adminEmail.split('@')[0] });
    }
    setLoading(false);
  }, []);

  const logout = async () => {
    localStorage.removeItem('adminEmail');
    setUser(null);
  };

  return {
    user,
    loading,
    isAuthenticated: !!user,
    logout,
  };
}
