import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function GoogleRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        const response = await axios.get(
          `http://localhost:1337/api/auth/google/callback${window.location.search}`
        );
        const { jwt, user } = response.data;
        localStorage.setItem('jwt', jwt);
        localStorage.setItem('user', JSON.stringify(user));
        navigate('/');
      } catch (error) {
        console.error('Google login error:', error);
        navigate('/login');
      }
    };

    handleCallback();
  }, [navigate]);

  return <div>Loading...</div>;
}

export default GoogleRedirect;