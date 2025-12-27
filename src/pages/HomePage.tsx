function HomePage() {

  return (
    <div>
      <nav>
        {/* Add links to About Us and Contact */}
      </nav>

      <h1>Homepage</h1>
      <p>Welcome to our website! This is the homepage.</p>

      <div style={{ marginTop: '20px' }}>
        <h3>Programmatic Navigation using useNavigate:</h3>
        {/* Add button to navigate to /user/123 using useNavigate */}
      </div>

      <div style={{ marginTop: '20px' }}>
        <h3>Additional Navigation Examples using Link:</h3>
        <nav>
          {/* Add link to /user/456 using Link */}
        </nav>
      </div>

    </div>
  );
}

export default HomePage;

