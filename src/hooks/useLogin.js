import { useEffect, useState } from "react";

export default function useLogin() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  const login = async (nama_user) => {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ nama_user }),
    });

    const data = await response.json();

    if (data.success) {
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setUser(data.data);
      return data;
    } else {
      throw new Error(data.message || 'Login failed');
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
  };

  const fetchWithAuth = async (url, options = {}) => {
    if (!token) throw new Error('Not authenticated');

    const response = await fetch(url, {
      ...options,
      headers: {
        ...options.headers,
        Authorization: `Bearer ${token}`,
      },
    });
    return response.json();
  };

  return { login, logout, fetchWithAuth, token, user };
}