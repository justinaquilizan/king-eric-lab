import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="home-title">Welcome to Student Info App</h1>
        <p className="home-description">
          This is a simple React application that demonstrates key concepts
          including:
        </p>
        <ul className="feature-list">
          <li>Component usage with props and state</li>
          <li>Client-side routing with React Router</li>
          <li>API data fetching with error handling</li>
          <li>Clean and organized folder structure</li>
        </ul>
        <div className="home-actions">
          <Link to="/students" className="primary-button">
            View Students
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
