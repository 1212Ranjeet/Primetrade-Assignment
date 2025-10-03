import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Cookies from 'js-cookie';

export default function ProtectedRoute({ children }) {
  const router = useRouter();
  useEffect(() => {
    const token = Cookies.get('token');
    if (!token) router.push('/login');
  }, []);
  return children;
}
