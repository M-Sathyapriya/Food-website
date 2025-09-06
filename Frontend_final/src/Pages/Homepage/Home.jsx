import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import HeroSection from "./HeroSection";
import BrandSection from "./BrandSection";
import FoodWorld from "./FoodWorld";

// Styled Cart Badge
const CartCounterBadge = styled(Paper)(({ theme }) => ({
  position: "fixed",
  bottom: 60,
  right: 20,
  backgroundColor: "#f15928",
  color: "white",
  padding: "10px 20px",
  borderRadius: 30,
  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
  zIndex: 1000,
  display: "flex",
  alignItems: "center",
  cursor: "pointer",
}));

function Home() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  // Load cart from localStorage on first load
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
    setCartItems(savedCart);
  }, []);

  // Save cart to localStorage whenever cartItems change
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      {/* Floating Cart Badge */}
      <CartCounterBadge onClick={() => navigate("/cart")}>
        <ShoppingCartIcon sx={{ mr: 1 }} />
        Cart: {totalCartItems}
      </CartCounterBadge>

      {/* Page Sections */}
      <HeroSection />
      <BrandSection />

      {/* Passing cartItems and setCartItems into FoodWorld */}
      <FoodWorld cartItems={cartItems} setCartItems={setCartItems} />
    </>
  );
}

export default Home;
