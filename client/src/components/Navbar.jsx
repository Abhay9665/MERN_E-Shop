import { Link, NavLink, useLocation } from 'react-router-dom';
import './css/Navbar.css';

const getUserData = () => {
  const savedUser = localStorage.getItem('user');
  const user = savedUser ? JSON.parse(savedUser) : null;
  return user?.data;
};

const Navbar = () => {
  useLocation();
  const userData = getUserData();
  const loggedIn = !!userData;

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        MERN<span>Shop Products</span>
      </Link>

      {loggedIn ? (
        <>
          <ul className="nav-ui">
            <li>
              <NavLink to="/" end>
                Products
              </NavLink>
            </li>
            <li>
              <NavLink to="/add">Add Product</NavLink>
            </li>
            <li>
              <NavLink to="/update">Update Product</NavLink>
            </li>
          </ul>

          <div className="navbar-profile">
            <div className="navbar-profile-avatar" aria-hidden="true">
              {userData.name?.charAt(0).toUpperCase()}
            </div>
            <div className="navbar-profile-info">
              <span className="navbar-profile-name">{userData.name}</span>
              <span className="navbar-profile-email">{userData.email}</span>
            </div>
            <NavLink to="/logout" className="navbar-logout-btn">
              Logout
            </NavLink>
          </div>
        </>
      ) : (
        <ul className="nav-ui nav-ui-guest">
          <li>
            <NavLink to="/login">Login</NavLink>
          </li>
          <li>
            <NavLink to="/signup">SignUp</NavLink>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
