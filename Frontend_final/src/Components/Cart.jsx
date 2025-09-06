import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  Card, 
  CardMedia, 
  CardContent, 
  IconButton, 
  Divider,
  Grid,
  styled,
  Snackbar,
  Alert,
  TextField
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PaymentIcon from '@mui/icons-material/Payment';

// Styled components
const StyledCard = styled(Card)(({ theme }) => ({
  display: 'flex',
  marginBottom: theme.spacing(2),
  padding: theme.spacing(2),
  borderRadius: '12px',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
  }
}));

const StyledButton = styled(Button)(({ theme }) => ({
  backgroundColor: '#e55347',
  color: 'white',
  padding: '10px 20px',
  '&:hover': {
    backgroundColor: '#d0473f',
    transform: 'scale(1.02)',
  },
  transition: 'all 0.3s ease'
}));

const OrderSummaryCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(3),
  position: 'sticky',
  top: 20,
  backgroundColor: '#f8f8f8',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
}));

const CartPage = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cartItems')) || [];
    setCartItems(savedCart);
    const savedDiscount = parseInt(localStorage.getItem('cartDiscount')) || 0;
    setDiscount(savedDiscount);
    calculateTotal(savedCart, savedDiscount);
  }, []);

  const calculateTotal = (items, discountPercent) => {
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discountAmount = (subtotal * discountPercent) / 100;
    const total = subtotal - discountAmount;
    setTotalAmount(total);
  };

  const handleIncrement = (itemId) => {
    const updatedCart = cartItems.map(item =>
      item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
    );
    updateCart(updatedCart);
  };

  const handleDecrement = (itemId) => {
    const updatedCart = cartItems.map(item =>
      item.id === itemId && item.quantity > 1 
        ? { ...item, quantity: item.quantity - 1 } 
        : item
    ).filter(item => item.quantity > 0);
    updateCart(updatedCart);
  };

  const handleRemove = (itemId) => {
    const updatedCart = cartItems.filter(item => item.id !== itemId);
    updateCart(updatedCart);
    showSnackbar('Item removed from cart');
  };

  const updateCart = (updatedCart) => {
    setCartItems(updatedCart);
    localStorage.setItem('cartItems', JSON.stringify(updatedCart));
    calculateTotal(updatedCart, discount);
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setOpenSnackbar(true);
  };

  const handleCouponApply = () => {
    const coupons = {
      'SAVE10': 10,
      'SAVE20': 20,
      'FIRST50': 50
    };

    if (coupons[couponCode]) {
      const newDiscount = coupons[couponCode];
      setDiscount(newDiscount);
      localStorage.setItem('cartDiscount', newDiscount.toString());
      showSnackbar(`Coupon applied! ${newDiscount}% discount`);
      calculateTotal(cartItems, newDiscount);
    } else {
      showSnackbar('Invalid coupon code', 'error');
    }
  };

  const handleProceedToCheckout = () => {
    if (cartItems.length === 0) {
      showSnackbar('Your cart is empty', 'error');
      return;
    }
    
    // Save cart data to localStorage
    localStorage.setItem('cartTotal', totalAmount.toString());
    
    // Navigate to shipping page
    navigate('/ShippingPage');
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        mb: 4,
        backgroundColor: '#fff',
        padding: 2,
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
      }}>
        <IconButton onClick={() => navigate('/')} sx={{ mr: 2 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4" component="h1">
          Your Shopping Cart ({cartItems.length} items)
        </Typography>
      </Box>

      {cartItems.length === 0 ? (
        <Box sx={{ 
          textAlign: 'center', 
          py: 8,
          backgroundColor: '#f5f5f5',
          borderRadius: '12px',
          p: 4 
        }}>
          <ShoppingCartIcon sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h5" gutterBottom>
            Your cart is empty
          </Typography>
          <StyledButton 
            variant="contained" 
            onClick={() => navigate('/')}
            sx={{ mt: 2 }}
          >
            Continue Shopping
          </StyledButton>
        </Box>
      ) : (
        <Grid container spacing={4}>
          <Grid item xs={12} md={8}>
            {cartItems.map((item) => (
              <StyledCard key={item.id}>
                <CardMedia
                  component="img"
                  sx={{ 
                    width: 140, 
                    height: 140, 
                    objectFit: 'cover',
                    borderRadius: '8px'
                  }}
                  image={item.image}
                  alt={item.name}
                />
                <Box sx={{ 
                  display: 'flex', 
                  flexDirection: 'column',
                  flexGrow: 1,
                  ml: 2 
                }}>
                  <CardContent sx={{ flex: '1 0 auto', p: 0 }}>
                    <Typography variant="h6" gutterBottom>
                      {item.name}
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary">
                      ₹{item.price} per item
                    </Typography>
                  </CardContent>
                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    mt: 2 
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <IconButton 
                        onClick={() => handleDecrement(item.id)}
                        size="small"
                      >
                        <RemoveIcon />
                      </IconButton>
                      <Typography sx={{ mx: 2, minWidth: '40px', textAlign: 'center' }}>
                        {item.quantity}
                      </Typography>
                      <IconButton 
                        onClick={() => handleIncrement(item.id)}
                        size="small"
                      >
                        <AddIcon />
                      </IconButton>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Typography variant="h6" sx={{ mr: 2 }}>
                        ₹{item.price * item.quantity}
                      </Typography>
                      <IconButton 
                        onClick={() => handleRemove(item.id)}
                        color="error"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </Box>
                </Box>
              </StyledCard>
            ))}
          </Grid>

          <Grid item xs={12} md={4}>
            <OrderSummaryCard>
              <Typography variant="h6" gutterBottom>
                Order Summary
              </Typography>
              
              <Box sx={{ mb: 3 }}>
                <TextField
                  fullWidth
                  size="small"
                  label="Coupon Code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  sx={{ mb: 1 }}
                />
                <Button 
                  variant="outlined" 
                  fullWidth
                  onClick={handleCouponApply}
                >
                  Apply Coupon
                </Button>
              </Box>

              <Divider sx={{ my: 2 }} />
              
              <Box sx={{ mb: 2 }}>
                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  mb: 1 
                }}>
                  <Typography>Subtotal:</Typography>
                  <Typography>₹{cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}</Typography>
                </Box>
                {discount > 0 && (
                  <Box sx={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    mb: 1,
                    color: 'success.main'
                  }}>
                    <Typography>Discount ({discount}%):</Typography>
                    <Typography>
                      -₹{((cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0) * discount) / 100).toFixed(2)}
                    </Typography>
                  </Box>
                )}
              </Box>

              <Divider sx={{ my: 2 }} />
              
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                mb: 3,
                fontWeight: 'bold'
              }}>
                <Typography variant="h6">Total:</Typography>
                <Typography variant="h6">
                  ₹{totalAmount.toFixed(2)}
                </Typography>
              </Box>

              <StyledButton 
                variant="contained" 
                fullWidth 
                onClick={handleProceedToCheckout}
                startIcon={<PaymentIcon />}
              >
                Proceed to Checkout
              </StyledButton>
            </OrderSummaryCard>
          </Grid>
        </Grid>
      )}

      <Snackbar 
        open={openSnackbar} 
        autoHideDuration={3000} 
        onClose={() => setOpenSnackbar(false)}
      >
        <Alert 
          onClose={() => setOpenSnackbar(false)} 
          severity={snackbarSeverity}
          sx={{ width: '100%' }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default CartPage;
