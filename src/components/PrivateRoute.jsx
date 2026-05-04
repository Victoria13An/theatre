import { Navigate } from 'react-router-dom';
import { isAuthenticated } from '../auth';
import '../App.css';

const PrivateRoute = ({ children }) => {
  const auth = isAuthenticated();
 
  if (!auth) {
    return <Navigate to="/auth" replace />;
  }

  return children;
};

export default PrivateRoute;