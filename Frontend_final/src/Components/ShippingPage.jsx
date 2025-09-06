import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  Paper,
  Divider,
  IconButton,
  Snackbar,
  Alert,
  Card,
  styled,
  Stepper,
  Step,
  StepLabel,
  CircularProgress,
  useMediaQuery,
  useTheme,
  InputAdornment,
  Avatar
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PersonIcon from '@mui/icons-material/Person';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import HomeIcon from '@mui/icons-material/Home';
import PlaceIcon from '@mui/icons-material/Place';
import PublicIcon from '@mui/icons-material/Public';
import MarkunreadMailboxIcon from '@mui/icons-material/MarkunreadMailbox';
import LoyaltyIcon from '@mui/icons-material/Loyalty';

// Styled components with enhanced UI design
const StyledButton = styled(Button)(({ theme }) => ({
  backgroundColor: '#e55347',
  color: 'white',
  padding: '12px 24px',
  fontWeight: 600,
  borderRadius: '8px',
  boxShadow: '0 4px 8px rgba(229, 83, 71, 0.25)',
  '&:hover': {
    backgroundColor: '#d0473f',
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 12px rgba(229, 83, 71, 0.3)',
  },
  '&:active': {
    transform: 'translateY(0)',
  },
  transition: 'all 0.3s ease'
}));

const OrderSummaryCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(3),
  backgroundColor: '#f9f9f9',
  borderRadius: '16px',
  boxShadow: '0 6px 16px rgba(0,0,0,0.08)',
  height: '100%',
  border: '1px solid #f0f0f0'
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  '& .MuiOutlinedInput-root': {
    borderRadius: '8px',
    transition: 'all 0.3s ease',
    '&:hover fieldset': {
      borderColor: '#e55347',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#e55347',
      boxShadow: '0 0 0 2px rgba(229, 83, 71, 0.1)',
    },
  },
  '& .MuiInputLabel-root.Mui-focused': {
    color: '#e55347',
  },
  '& .MuiInputAdornment-root': {
    color: '#9e9e9e',
  }
}));

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3.5),
  borderRadius: '16px',
  boxShadow: '0 8px 20px rgba(0,0,0,0.06)',
  backgroundColor: '#fff',
  height: '100%',
  border: '1px solid #f0f0f0',
  position: 'relative',
  overflow: 'hidden',
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '4px',
    background: 'linear-gradient(90deg, #e55347 0%, #ff7e6b 100%)'
  }
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  marginBottom: theme.spacing(3),
  display: 'flex',
  alignItems: 'center',
  position: 'relative',
  '&:after': {
    content: '""',
    position: 'absolute',
    bottom: -8,
    left: 0,
    width: '40px',
    height: '3px',
    backgroundColor: '#e55347',
    borderRadius: '2px'
  }
}));

const CartItem = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: theme.spacing(1.5),
  marginBottom: theme.spacing(1),
  backgroundColor: '#fff',
  borderRadius: '8px',
  boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
  transition: 'transform 0.2s ease',
  '&:hover': {
    transform: 'translateX(4px)',
    backgroundColor: '#fef8f7',
  }
}));

const ShippingPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');
  const [loading, setLoading] = useState(false);
  
  const [shippingDetails, setShippingDetails] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  useEffect(() => {
    // Check if cart exists
    const savedCart = JSON.parse(localStorage.getItem('cartItems')) || [];
    if (savedCart.length === 0) {
      navigate('/cart');
      return;
    }

    setCartItems(savedCart);
    const savedTotal = parseFloat(localStorage.getItem('cartTotal')) || 0;
    setTotalAmount(savedTotal);

    // Load saved shipping details if available
    const savedShippingDetails = JSON.parse(localStorage.getItem('shippingDetails'));
    if (savedShippingDetails) {
      setShippingDetails(savedShippingDetails);
    }
  }, [navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setOpenSnackbar(true);
  };

  const validateShippingDetails = () => {
    const { name, email, phone, address, city, state, pincode } = shippingDetails;
    
    if (!name || !email || !phone || !address || !city || !state || !pincode) {
      showSnackbar('Please fill in all required fields', 'error');
      return false;
    }
    
    if (!email.includes('@') || !email.includes('.')) {
      showSnackbar('Please enter a valid email address', 'error');
      return false;
    }
    
    if (phone.length < 10) {
      showSnackbar('Please enter a valid phone number', 'error');
      return false;
    }
    
    return true;
  };

  const handleProceedToPayment = async () => {
    if (validateShippingDetails()) {
      setLoading(true);

      try {
        const response = await fetch('http://localhost:3001/api/shipping', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(shippingDetails),
        });

        if (!response.ok) {
          throw new Error('Failed to save shipping details');
        }

        const data = await response.json();
        console.log(data.message);

        localStorage.setItem('shippingDetails', JSON.stringify(shippingDetails));
        navigate('/Paymentpage');
      } catch (error) {
        console.error('Error saving shipping details:', error);
        alert('Failed to save shipping details. Please try again.');
      } finally {
        setLoading(false);
      }
    } else {
      alert('Please fill in all fields.');
    }
  };
  

  // Calculate shipping based on total
  const shippingCost = totalAmount >= 500 ? 0 : 40;
  const finalTotal = totalAmount + shippingCost;

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 2, md: 4 } }}>
      {/* Checkout Progress */}
      <Box sx={{ mb: 4, px: { xs: 1, md: 0 } }}>
        <Stepper 
          activeStep={1} 
          alternativeLabel
          sx={{
            '& .MuiStepLabel-root .Mui-active': {
              color: '#e55347',
            },
            '& .MuiStepLabel-root .Mui-completed': {
              color: '#4caf50',
            }
          }}
        >
          <Step>
            <StepLabel>Shopping Cart</StepLabel>
          </Step>
          <Step>
            <StepLabel>Shipping Details</StepLabel>
          </Step>
          <Step>
            <StepLabel>Payment</StepLabel>
          </Step>
          <Step>
            <StepLabel>Order Complete</StepLabel>
          </Step>
        </Stepper>
      </Box>
      
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        mb: 4,
        backgroundColor: '#fff',
        padding: 2,
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
      }}>
        <IconButton 
          onClick={() => navigate('/cart')} 
          sx={{ 
            mr: 2,
            backgroundColor: 'rgba(229, 83, 71, 0.1)',
            '&:hover': {
              backgroundColor: 'rgba(229, 83, 71, 0.2)',
            }
          }}
        >
          <ArrowBackIcon sx={{ color: '#e55347' }} />
        </IconButton>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 600, color: '#333' }}>
          Shipping Details
        </Typography>
      </Box>

      {/* Main content container */}
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', md: 'row' }, 
        gap: { xs: 4, md: 4 },
        mb: 4
      }}>
        {/* Left side - Order Form */}
        <Box sx={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column',
          mb: { xs: 3, md: 0 }
        }}>
          {/* Space before Personal Information */}
          <Box sx={{ mb: 3 }}></Box>
          
          <StyledPaper>
            <SectionTitle variant="h6" gutterBottom>
              <PersonIcon sx={{ mr: 1, color: '#e55347' }} />
              Personal Information
            </SectionTitle>
            
            <Box sx={{ mt: 4 }}>
              <StyledTextField
                fullWidth
                label="Full Name"
                name="name"
                value={shippingDetails.name}
                onChange={handleInputChange}
                required
                placeholder="Enter your full name"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon />
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
              />
              
              <StyledTextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={shippingDetails.email}
                onChange={handleInputChange}
                required
                placeholder="your.email@example.com"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon />
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
              />
              
              <StyledTextField
                fullWidth
                label="Phone Number"
                name="phone"
                value={shippingDetails.phone}
                onChange={handleInputChange}
                required
                placeholder="Your contact number"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PhoneIcon />
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
              />
            </Box>
            
            <Divider sx={{ 
              my: 4, 
              borderStyle: 'dashed', 
              borderColor: 'rgba(0, 0, 0, 0.1)'
            }} />
            
            <SectionTitle variant="h6" gutterBottom>
              <LocationOnIcon sx={{ mr: 1, color: '#e55347' }} />
              Delivery Address
            </SectionTitle>
            
            <Box sx={{ mt: 4 }}>
              <StyledTextField
                fullWidth
                label="Address"
                name="address"
                multiline
                rows={2}
                value={shippingDetails.address}
                onChange={handleInputChange}
                required
                placeholder="Street address, apartment, suite, etc."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" sx={{ alignSelf: 'flex-start', mt: 1 }}>
                      <HomeIcon />
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
              />
              
              <StyledTextField
                fullWidth
                label="City"
                name="city"
                value={shippingDetails.city}
                onChange={handleInputChange}
                required
                placeholder="Your city"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PlaceIcon />
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
              />
              
              <StyledTextField
                fullWidth
                label="State"
                name="state"
                value={shippingDetails.state}
                onChange={handleInputChange}
                required
                placeholder="Your state"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PublicIcon />
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
              />
              
              <StyledTextField
                fullWidth
                label="Zip Code"
                name="pincode"
                value={shippingDetails.pincode}
                onChange={handleInputChange}
                required
                placeholder="Postal/Zip code"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <MarkunreadMailboxIcon />
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
                sx={{ mb: 0 }}
              />
            </Box>
          </StyledPaper>
        </Box>

        {/* Right side - Order Summary */}
        <Box sx={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column'
        }}>
          {/* Space before Order Summary */}
          <Box sx={{ mb: 3 }}></Box>
          
          <OrderSummaryCard>
            <SectionTitle variant="h6" gutterBottom>
              <ShoppingCartIcon sx={{ mr: 1, color: '#e55347' }} />
              Order Summary
            </SectionTitle>
            
            <Box sx={{ mt: 4 }}>
              <Typography 
                variant="subtitle1" 
                gutterBottom 
                sx={{ 
                  fontWeight: 600, 
                  display: 'flex', 
                  alignItems: 'center'
                }}
              >
                <LoyaltyIcon sx={{ mr: 1, fontSize: '1rem', color: '#e55347' }} />
                Items ({cartItems.length})
              </Typography>
              
              <Box sx={{ 
                maxHeight: '250px', 
                overflow: 'auto', 
                mb: 3,
                borderRadius: '10px',
                border: '1px solid #f0f0f0',
                padding: '8px',
                backgroundColor: '#fafafa'
              }}>
                {cartItems.map((item, index) => (
                  <CartItem key={`${item.id}-${index}`}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar 
                        src={item.image || ''} 
                        alt={item.name}
                        variant="rounded"
                        sx={{ 
                          width: 40, 
                          height: 40, 
                          mr: 2,
                          backgroundColor: !item.image ? '#e55347' : 'transparent'
                        }}
                      >
                        {!item.image && item.name?.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" fontWeight={500}>
                          {item.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Qty: {item.quantity}
                        </Typography>
                      </Box>
                    </Box>
                    <Typography variant="body2" fontWeight={600} color="#e55347">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </Typography>
                  </CartItem>
                ))}
              </Box>
            </Box>

            <Divider sx={{ my: 2 }} />
            
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              mb: 1,
              px: 1
            }}>
              <Typography variant="body2">Subtotal:</Typography>
              <Typography variant="body2" fontWeight={500}>
                ₹{totalAmount.toFixed(2)}
              </Typography>
            </Box>
            
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              mb: 1,
              px: 1
            }}>
              <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
                <LocalShippingIcon sx={{ fontSize: '1rem', mr: 0.5 }} />
                Shipping:
              </Typography>
              <Typography variant="body2" fontWeight={500} color={shippingCost === 0 ? 'success.main' : 'inherit'}>
                {shippingCost === 0 ? 'FREE' : `₹${shippingCost.toFixed(2)}`}
              </Typography>
            </Box>
            
            <Divider sx={{ my: 2 }} />
            
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              mb: 3,
              backgroundColor: '#f0f8ff',
              padding: 2,
              borderRadius: '8px',
            }}>
              <Typography variant="h6" fontWeight={600}>Total:</Typography>
              <Typography variant="h6" fontWeight={700} color="#e55347">
                ₹{finalTotal.toFixed(2)}
              </Typography>
            </Box>

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Button 
                  variant="outlined" 
                  fullWidth 
                  onClick={() => navigate('/cart')}
                  startIcon={<ArrowBackIcon />}
                  sx={{
                    borderColor: '#e55347',
                    color: '#e55347',
                    borderRadius: '8px',
                    padding: '10px',
                    '&:hover': {
                      borderColor: '#d0473f',
                      backgroundColor: 'rgba(229, 83, 71, 0.04)'
                    }
                  }}
                >
                  Back to Cart
                </Button>
              </Grid>
              <Grid item xs={6}>
                <StyledButton 
                  variant="contained" 
                  fullWidth 
                  onClick={handleProceedToPayment}
                  endIcon={loading ? null : <ArrowForwardIcon />}
                  disabled={loading}
                >
                  {loading ? <CircularProgress size={24} color="inherit" /> : "Continue"}
                </StyledButton>
              </Grid>
            </Grid>
            
            <Box sx={{ 
              mt: 3, 
              p: 2, 
              backgroundColor: '#f9f5f5', 
              borderRadius: '8px',
              border: '1px dashed #e0e0e0'
            }}>
              <Typography 
                variant="body2" 
                color="text.secondary" 
                align="center"
                sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <LocalShippingIcon sx={{ fontSize: '1rem', mr: 0.5, color: '#4caf50' }} />
                Free shipping for orders above ₹500
              </Typography>
            </Box>
          </OrderSummaryCard>
          
          {/* Space after Order Summary */}
          <Box sx={{ mb: 3 }}></Box>
        </Box>
      </Box>

      <Snackbar 
        open={openSnackbar} 
        autoHideDuration={3000} 
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={() => setOpenSnackbar(false)} 
          severity={snackbarSeverity}
          sx={{ 
            width: '100%',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
          }}
          elevation={6}
          variant="filled"
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default ShippingPage;
