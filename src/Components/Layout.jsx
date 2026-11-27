import React from 'react'
import Nav from './HomeThreeComponents/Nav'
import Nav2 from './RoutesCoponents/Nav2'
import { useLocation } from 'react-router-dom';
import useLoginLoggedout from '../../Hooks/useLoginLoggedout';

const Layout = () => {
  const location = useLocation();
  useLoginLoggedout("https://e-commerce-backend1-4xl3.onrender.com/user/isLoginOut", "User");

  const hideNav =
    location.pathname === "/Signin" ||
    location.pathname === "/Signup" ||
    location.pathname === "/ForgetPassword" ||
    location.pathname === "/Confimation" ||
    location.pathname === "/NewPassword" ||
    location.pathname === "/Thumbnail" ||
    location.pathname === "/AdminProfile" ||
    location.pathname === "/AdminSigninPanel" ||
    location.pathname === "/AdminSignupPanel" ||
    location.pathname === "/not-found";

  return (
    <div>
      {hideNav ? "" : (location.pathname === "/" ? <Nav /> : <Nav2 />)}
    </div>
  )
}

export default Layout
