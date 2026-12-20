
import "./Navbar.css";

function Navbar() {
  const isLoggedIn = Boolean(localStorage.getItem('token'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');

    window.location.href = '/login';
  };

  return (
    <nav className="navbar">
      <h2 className="logo">SocialConnect</h2>

      <div className="nav-links">
        <a href="/">Home</a>

        {isLoggedIn ? (
          <>
            <a href="/create">Create Post</a>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <a href="/login">Login</a>
            <a href="/signup">Signup</a>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
