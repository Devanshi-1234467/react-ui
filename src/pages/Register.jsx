import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="page-wrapper">
      <h3>Register 📝</h3>
      <p>Create a new account</p>

      <div className="page-content">
        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <input type="password" placeholder="Confirm Password" />
        <button>Register</button>
        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
