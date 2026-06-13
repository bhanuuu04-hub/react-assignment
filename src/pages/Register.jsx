import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  return (
    <div className="mobile-app register-page">
      <div className="register-container">
        <h1>
          Create your
          <br />
          PopX account
        </h1>

        <input
          type="text"
          placeholder="Full Name*"
        />

        <input
          type="text"
          placeholder="Phone Number*"
        />

        <input
          type="email"
          placeholder="Email Address*"
        />

        <input
          type="password"
          placeholder="Password*"
        />

        <input
          type="text"
          placeholder="Company Name"
        />

        <div className="agency-section">
          <p>Are you an Agency?*</p>

          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="agency"
                defaultChecked
              />
              Yes
            </label>

            <label>
              <input
                type="radio"
                name="agency"
              />
              No
            </label>
          </div>
        </div>

        <button
          className="create-account-btn"
          onClick={() => navigate("/account")}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Register;