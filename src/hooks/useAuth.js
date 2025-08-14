export default function useAuth() {
  const register = async (nama_user) => {
    const response = await fetch('/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ nama_user }),
    });

    const data = await response.json();

    if (data.success) {
      return data;
    } else {
      throw new Error(data.message || 'Registration failed');
    }
  }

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
      return data;
    } else {
      throw new Error(data.message || 'Login failed');
    }
  };

  const logout = async () => {
    await fetch('/api/logout', {
      method: 'POST',
      credentials: 'include',
    });
  };

  const fetchWithAuth = async (url, options = {}) => {
    const response = await fetch(url, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) throw new Error('Request failed');
    return response.json();
  };

  return { login, register, logout, fetchWithAuth };
}