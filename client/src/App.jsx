import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import SignUp from './components/SignUp';
import Login from './components/Login';
import Logout from './components/Logout';
import AddProduct from './components/AddProduct';
import Products from './components/Products';
import UpdateProduct from './components/UpdateProduct';
import './App.css';

const isLoggedIn = () => !!localStorage.getItem('user');

function RouteGuard({ children, isProtected }) {
  if (isProtected && !isLoggedIn()) {
    return <Navigate to="/login" />;
  }

  if (!isProtected && isLoggedIn()) {
    return <Navigate to="/" />;
  }

  return children;
}

const protect = (element, isProtected = true) => (
  <RouteGuard isProtected={isProtected}>{element}</RouteGuard>
);

const routes = [
  { path: '/', element: protect(<Products />) },
  { path: '/add', element: protect(<AddProduct />) },
  { path: '/update', element: protect(<UpdateProduct />) },
  { path: '/logout', element: protect(<Logout />) },
  { path: '/signup', element: protect(<SignUp />, false) },
  { path: '/login', element: protect(<Login />, false) },
];

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          {routes.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
