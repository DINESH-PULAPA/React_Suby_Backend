import React, { useState, useEffect } from 'react'
import NavBar from '../components/NavBar'
import SideBar from '../components/SideBar'
import Login from '../components/forms/Login'
import Register from '../components/forms/Register'
import AddFirm from '../components/forms/AddFirm'
import AddProduct from '../components/forms/AddProduct'
import Welcome from '../components/Welcome'
import AllProducts from '../components/AllProducts'

const LandingPage = () => {
  const [showLogin, setShowLogin] = useState(true); // Show login by default
  const [showRegister, setShowRegister] = useState(false);
  const [showFirm, setShowFirm] = useState(false);
  const [showProduct, setShowProduct] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [showLogOut, setShowLogOut] = useState(false);
  const [showFirmTitle, setShowFirmTitle] = useState(true); // to show add firm only if no firm is added

  // Show Welcome if flag is set in localStorage (after login reload)
  useEffect(() => {
    if (localStorage.getItem('showWelcome') === 'true') {
      setShowWelcome(true);
      setShowLogin(false);
      setShowRegister(false);
      setShowFirm(false);
      setShowProduct(false);
      setShowAllProducts(false);
      localStorage.removeItem('showWelcome');
    }
  }, []);
  useEffect(() => {
    const loginToken = localStorage.getItem("loginToken");
    if (loginToken) {
      setShowLogOut(true);
    }
  }, [])

  useEffect(() => {
    const firmName = localStorage.getItem("firmName");
    if (firmName) {
      setShowFirmTitle(false);
    }
  }, [])

  const logOutHandler = () => {
    confirm("Are you sure you want to logout?")
    localStorage.removeItem("loginToken");
    localStorage.removeItem("firmId");
    localStorage.removeItem("firmName");
    setShowLogOut(false);
    setShowFirmTitle(true);

  }

  const showLoginHandler = () => {
    setShowLogin(true);
    setShowRegister(false);
    setShowFirm(false);
    setShowProduct(false);
    setShowWelcome(false);
    setShowAllProducts(false);
  }

  const showRegisterHandler = () => {
    setShowRegister(true);
    setShowLogin(false);
    setShowFirm(false);
    setShowProduct(false);
    setShowWelcome(false);
    setShowAllProducts(false);
  }

  const showFirmHandler = () => {
    if (showLogOut) {
      setShowFirm(true);
      setShowLogin(false);
      setShowRegister(false);
      setShowProduct(false);
      setShowWelcome(false);
      setShowAllProducts(false);
    } else {
      alert("Please login first to add firm");
      setShowLogin(true);
      setShowRegister(false);
    }
  }

  const showProductHandler = () => {
    if (showLogOut) {
      setShowProduct(true);
      setShowFirm(false);
      setShowLogin(false);
      setShowRegister(false);
      setShowWelcome(false);
      setShowAllProducts(false);
    } else {
      alert("Please login first to add product");
      setShowLogin(true);
      setShowRegister(false);
    }
  }

  const showWelcomeHandler = () => {
    setShowWelcome(true);
    setShowProduct(false);
    setShowFirm(false);
    setShowLogin(false);
    setShowRegister(false);
    setShowAllProducts(false);
  }

  const showAllProductsHandler = () => {
    if (showLogOut) {
      setShowAllProducts(true);
      setShowWelcome(false);
      setShowProduct(false);
      setShowFirm(false);
      setShowLogin(false);
      setShowRegister(false);
    } else {
      alert("Please login first to view products");
      setShowLogin(true);
      setShowRegister(false);
    }
  }
  return (
    <>
      <section className='landingSection'>
        <NavBar showLoginHandler={showLoginHandler} showRegisterHandler={showRegisterHandler}
          showLogOut={showLogOut} logOutHandler={logOutHandler} showWelcomeHandler={showWelcomeHandler} />

        <div className="collectionSection">
          <SideBar showFirmHandler={showFirmHandler} showProductHandler={showProductHandler} showAllProductsHandler={showAllProductsHandler}
            showFirmTitle={showFirmTitle} />
          {showLogin && <Login showWelcomeHandler={showWelcomeHandler} />}
          {showRegister && <Register showLoginHandler={showLoginHandler} />}
          {showFirm && showLogOut && <AddFirm />}
          {showProduct && showLogOut && <AddProduct />}
          {showWelcome && <Welcome />}
          {showAllProducts && showLogOut && <AllProducts />}

        </div>

      </section>
    </>
  )
}

export default LandingPage