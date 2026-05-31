'use client';
import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

export function useAdmin() {
  const [token, setToken]     = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const t = sessionStorage.getItem('admin_token');
    if (t) setToken(t);
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    setLoading(true);
    try {
      const res  = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      sessionStorage.setItem('admin_token', data.token);
      setToken(data.token);
      return true;
    } catch (e: unknown) {
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    await fetch('/api/admin/login', { method: 'DELETE' });
    sessionStorage.removeItem('admin_token');
    setToken(null);
    router.push('/admin/login');
  }, [router]);

  const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

  return { token, loading, login, logout, authHeader, isLoggedIn: !!token };
}
