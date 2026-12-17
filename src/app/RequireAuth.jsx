import { Navigate, useLocation } from 'react-router-dom';
import { useAccount } from '../context/AccountContext.jsx';

/** Redirects to the login page (with a return path) when nobody is signed in. */
export default function RequireAuth({ children }) {
  const { isLoggedIn } = useAccount();
  const location = useLocation();
  if (!isLoggedIn) {
    const redirect = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/account/login?redirect=${redirect}`} replace />;
  }
  return children;
}
