import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="page-wrapper">
      <h3>Login 🔑</h3>
      <p>Enter your credentials</p>

      <div className="page-content">
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button>Login</button>
        <p>
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
