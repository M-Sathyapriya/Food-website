import React from 'react';
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import LoginPage from '../Components/Login';
import Home from '../Pages/Homepage/Home';
import CartPage from '../Components/Cart';
import AboutUs from '../Pages/Aboutpage/About';
import ContactPage from '../Components/ContactUs';
import Adminpanel from '../Pages/Adminpanel/Adminpanel';
import ReturnPolicy from '../Components/ReturnRefund';
import PrivacyPolicy from '../Components/PrivacyPolicy';
import TermsAndConditions from '../Components/TermsandConditions';
import FAQPage from '../Components/faq';
import SignupPage from '../Components/Signup';
import ShippingPage from '../Components/ShippingPage';
import PaymentPage from '../Components/PaymentPage';
import OrderConfirmationPage from '../Components/OrderConfirmationPage';
function AppRoutes() {
  const location = useLocation();
  const hideHeaderFooter = location.pathname === "/login" || location.pathname === "/signup";

  return (
    <>
      {!hideHeaderFooter && <Navbar />}
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path='/' element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/adminpanel" element={<Adminpanel/>}/>
        <Route path="/returnrefund" element={<ReturnPolicy />} />
        <Route path="/privacypolicy" element={<PrivacyPolicy />} />
        <Route path="/termsandconditions" element={<TermsAndConditions />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/ShippingPage" element={< ShippingPage/>}/>
        <Route path="/PaymentPage" element={<PaymentPage />}/>
        <Route path="/OrderConfirmationPage" element={<OrderConfirmationPage />}/>
      </Routes>
      {!hideHeaderFooter && <Footer />}
    </>
  );
}

export default AppRoutes;