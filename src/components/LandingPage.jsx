import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      <div className="landing-content">
        <h1>Paradise Nursery</h1>
        <p>
          We provide premium indoor plants that beautify your home and improve
          air quality. Bring nature closer to you.
        </p>
        <button className="btn" onClick={() => navigate("/products")}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default LandingPage;
