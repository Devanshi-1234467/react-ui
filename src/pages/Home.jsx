import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="app-container">
      <div className="mobile-card">
        <h2 className="title">Home Page 🏠</h2>
        <p className="description">
          Welcome to your first page. Navigate easily to other pages below.
        </p>
        <div className="buttons">
          <Link to="/login">
            <button className="btn">Go to Login</button>
          </Link>
          <Link to="/register">
            <button className="btn">Go to Register</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
