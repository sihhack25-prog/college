import { useState } from 'react';

const testCredentials = {
  student: { email: 'student@college.edu', password: 'student123' },
  company: { email: 'hr@google.com', password: 'google123' },
  admin: { email: 'admin@college.edu', password: 'admin123' }
};

export const useAuth = () => {
  const [user, setUser] = useState(null);

  const login = ({ email, password, role }) => {
    const testCred = testCredentials[role];
    if (email === testCred.email && password === testCred.password) {
      setUser({ email, role, name: getNameByRole(role) });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const getNameByRole = (role) => {
    switch (role) {
      case 'student': return 'Kishore Kumar';
      case 'company': return 'Google Inc.';
      case 'admin': return 'Kishore Admin';
      default: return 'Kishore';
    }
  };

  return { user, login, logout };
};