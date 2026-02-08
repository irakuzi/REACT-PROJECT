import { useNavigate } from 'react-router-dom'
import Footer from './Footer'

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <>
      <div className="login-page">
        <div className="login-form">
          <h2>WELCOME TO LOGIN</h2>
          <form onSubmit={handleLogin}>
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <button type="submit">Sign In</button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;
