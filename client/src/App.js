import React, { useState, useEffect } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import HeaderImage from './components/layout/header-image';
import Footer from './components/layout/footer';
import Signin from './components/user/signin';
import Create from './components/news/create';
import Readall from './components/news/read-all';
import Read from './components/news/read';
import Protected from './utils/protected';
import Update from './components/news/update';
import BottomUp from './components/layout/bottom-up';

const BASE_URL = process.env.REACT_APP_BASE_URL;

const App = () => {
  const [isLoggedin, setIsLoggedin] = useState();

  useEffect(() => {
    AOS.init();
    const fetchInitials = async () => {
      if (JSON.parse(localStorage.getItem("isAuthenticated")) === true) {
        setIsLoggedin(true);
      } else {
        setIsLoggedin(false);
      }

      const script = document.createElement('script');
      script.src = `${BASE_URL}/public/assets/js/main-client.js`;
      script.async = true;
      document.body.appendChild(script);
      return () => {
        document.body.removeChild(script);
      }
    };
    fetchInitials();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedin(false);
  };

  return (
    <>
      <Router>
        <div className="App">
          <HeaderImage />
          <nav className="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">
            <div className="container">
              {JSON.parse(localStorage.getItem("isAuthenticated")) ? (
                <a className="navbar-brand">News Editor</a>
              ) : (
                <a className="navbar-brand">News Reader</a>
              )}
              <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
              </button>
              <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                  <li className="nav-item">
                    {JSON.parse(localStorage.getItem("isAuthenticated") !== true) ? (
                      <Link className="btn btn-outline-secondary" style={{ marginRight: '1rem' }} to={'/read-all'}>
                        View All News
                      </Link>
                    ) : ''}
                  </li>
                  <li className="nav-item">
                    {JSON.parse(localStorage.getItem("isAuthenticated")) ? (
                      <Link className="btn btn-danger" to={'/create'}>
                        Create News
                      </Link>
                    ) : ''}
                  </li>
                </ul>
                {JSON.parse(localStorage.getItem("isAuthenticated")) ? (
                  <div className="d-flex">
                    <Link className="btn btn-secondary" onClick={handleLogout}>
                      Admin Logout
                    </Link>
                  </div>
                ) : (
                  <div className="d-flex">
                    <Link className="btn btn-danger" to={'/signin'} >
                      Admin Login
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </nav>
          <Routes>
            <Route path="/newsroom.html" element={<Navigate replace to="/read-all" />} />
            <Route path="/read-all" element={<Readall isLoggedin={isLoggedin} setIsLoggedin={setIsLoggedin} />} />
            <Route path="/read/:id" element={<Read isLoggedin={isLoggedin} setIsLoggedin={setIsLoggedin} />} />
            <Route path="/create"
              element={
                <Protected>
                  <Create />
                </Protected>
              }
            />
            <Route path="/update/:id"
              element={
                <Protected>
                  <Update />
                </Protected>
              }
            />
            <Route path="/signin" element={<Signin isLoggedin={isLoggedin} setIsLoggedin={setIsLoggedin} />} />
          </Routes>
          <Footer />
          <BottomUp />
        </div>
      </Router>
    </>
  )
}

export default App;