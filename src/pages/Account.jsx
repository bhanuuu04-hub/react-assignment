function Account() {
  return (
    <div className="mobile-app account-page">
      <div className="account-header">
        <h2>Account Settings</h2>
      </div>

      <div className="profile-section">
        <img
          src="https://i.pravatar.cc/100"
          alt="Profile"
          className="profile-image"
        />

        <div>
          <h3>Marry Doe</h3>
          <p>marry@gmail.com</p>
        </div>
      </div>

      <div className="account-description">
        <p>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
          Dolore Magna Aliquyam Erat, Sed Diam.
        </p>
      </div>
    </div>
  );
}

export default Account;