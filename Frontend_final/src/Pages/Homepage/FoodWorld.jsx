import React, { useState, useEffect } from "react";
import { Box, Typography, Grid, Card, CardMedia, CardContent, Rating, IconButton, Button } from "@mui/material";
import { Add, Remove, FavoriteBorder, Favorite } from "@mui/icons-material";

import Biriyani from "./../../Assets/Biryani.png";
import Dosa from "./../../Assets/dosa.png";
import Pizza from "./../../Assets/pizza.png";
import Burger from "./../../Assets/burger.png";
import Parotta from "./../../Assets/parotta.png";
import Momos from "./../../Assets/momo.png";
import Idly from "./../../Assets/idli.png";
import Pasta from "./../../Assets/pasta.png";
import Cake from "./../../Assets/cake.png";
import Samosa from "./../../Assets/samosa.png";

const FoodWorld = ({ cartItems, setCartItems }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(savedFavorites);
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const foodItems = [
    { id: 1, name: "Biryani", price: 199, rating: 4.2, image: Biriyani },
    { id: 2, name: "Dosa", price: 50, rating: 3.5, image: Dosa },
    { id: 3, name: "Pizza", price: 299, rating: 4.0, image: Pizza },
    { id: 4, name: "Burger", price: 120, rating: 4.0, image: Burger },
    { id: 5, name: "Paratha", price: 50, rating: 4.2, image: Parotta },
    { id: 6, name: "Momos", price: 80,rating: 3.5, image: Momos },
    { id: 7, name: "Idly", price: 30, rating: 3.5, image: Idly },
    { id: 8, name: "Pasta", price: 40, rating: 3.5, image: Pasta },
    { id: 9, name: "Cake", price: 70 , rating: 3.5, image: Cake },
    { id: 10, name: "Samosa", price:25 , rating: 3.5, image: Samosa },
  ];

  const handleAddToCart = (foodItem) => {
    const existingItem = cartItems.find((item) => item.id === foodItem.id);
    let updatedCart;
    if (existingItem) {
      updatedCart = cartItems.map((item) =>
        item.id === foodItem.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [...cartItems, { ...foodItem, quantity: 1 }];
    }
    setCartItems(updatedCart);
  };

  const handleIncrement = (id) => {
    const updatedCart = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCartItems(updatedCart);
  };

  const handleDecrement = (id) => {
    const updatedCart = cartItems
      .map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      )
      .filter((item) => item.quantity > 0);
    setCartItems(updatedCart);
  };

  const getCartItem = (id) => cartItems.find((item) => item.id === id);

  const handleToggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favId) => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  return (
    <Box sx={{ padding: "30px", bgcolor: "#f9f9f9", minHeight: "100vh" }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold", mb: 3, fontFamily: 'Poppins' }}>
        Popular Food Items
      </Typography>
      <Grid container spacing={4} justifyContent="center">
        {foodItems.map((item) => {
          const cartItem = getCartItem(item.id);
          return (
            <Grid item key={item.id} xs={12} sm={6} md={4} lg={3}>
              <Card
                sx={{
                  width: 250,
                  height: 280,
                  margin: "auto",
                  borderRadius: 5,
                  boxShadow: 4,
                  transition: "transform 0.3s, box-shadow 0.3s",
                  ":hover": { transform: "scale(1.05)", boxShadow: 6 },
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  p: 2,
                  bgcolor: "white",
                  position: "relative",
                  mt: 4,
                }}
              >
                {/* Favorite icon */}
                <Box sx={{ position: "absolute", top: 8, right: 8, zIndex: 1 }}>
                  <IconButton
                    onClick={() => handleToggleFavorite(item.id)}
                    sx={{ bgcolor: "white", "&:hover": { bgcolor: "white" } }}
                  >
                    {favorites.includes(item.id) ? (
                      <Favorite sx={{ color: "#f15928" }} />
                    ) : (
                      <FavoriteBorder sx={{ color: "#f15928" }} />
                    )}
                  </IconButton>
                </Box>

                <CardMedia
                  component="img"
                  image={item.image}
                  alt={item.name}
                  sx={{
                    width: 150,
                    height: 150,
                    borderRadius: "50%",
                    objectFit: "cover",
                    marginBottom: 2,
                  }}
                />
                <CardContent sx={{ flexGrow: 1, width: "100%" }}>
                  {/* Name and Price */}
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                    <Typography variant="h6" sx={{ fontSize: "1rem", fontWeight: "bold", fontFamily: 'Poppins' }}>
                      {item.name}
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary" sx={{ fontFamily: 'Poppins' }}>
                      ₹{item.price}
                    </Typography>
                  </Box>

                  {/* Rating and Add/Increment */}
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 2 }}>
                    <Rating value={item.rating} precision={0.1} readOnly size="small" />

                    {cartItem ? (
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <IconButton size="small" onClick={() => handleDecrement(item.id)} sx={{ color: "#f15928" }}>
                          <Remove />
                        </IconButton>
                        <Typography variant="subtitle1" sx={{ mx: 1, fontFamily: 'Poppins' }}>
                          {cartItem.quantity}
                        </Typography>
                        <IconButton size="small" onClick={() => handleIncrement(item.id)} sx={{ color: "#f15928" }}>
                          <Add />
                        </IconButton>
                      </Box>
                    ) : (
                      <Button
                        variant="contained"
                        size="medium"
                        onClick={() => handleAddToCart(item)}
                        sx={{
                          textTransform: "none",
                          bgcolor: "#f15928",
                          borderRadius: "20px",
                          paddingX: 2,
                          "&:hover": { bgcolor: "#e55328" },
                          fontFamily: 'Poppins',
                        }}
                      >
                        Add
                      </Button>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default FoodWorld;
