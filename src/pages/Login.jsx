import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="mobile-app login-page">
      <div className="form-container">
        <h1>
          Signin to your <br />
          PopX account
        </h1>

        <p>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit.
        </p>

        <input
          type="email"
          placeholder="Enter email address"
        />

        <input
          type="password"
          placeholder="Enter password"
        />

        <button
          className="login-btn"
          onClick={() => navigate("/account")}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;