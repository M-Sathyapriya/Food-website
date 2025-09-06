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
  Snackbar,
  Alert,
  Card,
  styled,
  Radio,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
  Avatar,
  Chip
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PaymentIcon from '@mui/icons-material/Payment';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SecurityIcon from '@mui/icons-material/Security';
import LockIcon from '@mui/icons-material/Lock';

// Styled components with improved design
const StyledButton = styled(Button)(({ theme }) => ({
  backgroundColor: '#e55347',
  color: 'white',
  padding: '12px 24px',
  borderRadius: '8px',
  fontWeight: 600,
  textTransform: 'none',
  fontSize: '1rem',
  boxShadow: '0 4px 8px rgba(229, 83, 71, 0.25)',
  '&:hover': {
    backgroundColor: '#d0473f',
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 12px rgba(229, 83, 71, 0.3)',
  },
  transition: 'all 0.3s ease'
}));

const OrderSummaryCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(3),
  backgroundColor: '#f9f9f9',
  borderRadius: '16px',
  boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
  height: '100%',
  display: 'flex',
  flexDirection: 'column'
}));

const StyledPaper = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  boxShadow: '0 6px 16px rgba(0,0,0,0.06)',
  padding: theme.spacing(3),
  backgroundColor: '#fff',
  transition: 'transform 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
  }
}));

const SecurePaymentBadge = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  backgroundColor: '#f0f9f4',
  color: '#2e7d32',
  padding: theme.spacing(1, 2),
  borderRadius: '8px',
  marginBottom: theme.spacing(3),
  '& svg': {
    marginRight: theme.spacing(1)
  }
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '8px',
    '&.Mui-focused fieldset': {
      borderColor: '#e55347',
    },
  },
  '& .MuiInputLabel-root.Mui-focused': {
    color: '#e55347',
  }
}));

const PaymentMethodCard = styled(Box)(({ theme, selected }) => ({
  border: `2px solid ${selected ? '#e55347' : '#e0e0e0'}`,
  borderRadius: '12px',
  padding: theme.spacing(2),
  display: 'flex',
  alignItems: 'center',
  cursor: 'pointer',
  backgroundColor: selected ? 'rgba(229, 83, 71, 0.05)' : '#fff',
  transition: 'all 0.2s ease',
  marginBottom: theme.spacing(2),
  '&:hover': {
    borderColor: selected ? '#e55347' : '#bdbdbd',
  }
}));

const AnimatedBox = styled(Box)(({ theme }) => ({
  transition: 'all 0.4s ease',
}));

const PaymentPage = () => {
  const navigate = useNavigate();
  
  const [cartItems, setCartItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [shippingDetails, setShippingDetails] = useState({});
  const [loading, setLoading] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [activeStep, setActiveStep] = useState(2); // Cart(0) -> Shipping(1) -> Payment(2)
  
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    paymentMethod: 'credit_card'
  });

  useEffect(() => {
    // Check if cart and shipping details exist
    const savedCart = JSON.parse(localStorage.getItem('cartItems')) || [];
    const savedShippingDetails = JSON.parse(localStorage.getItem('shippingDetails'));
    
    if (savedCart.length === 0) {
      navigate('/Cart');
      return;
    }
    
    if (!savedShippingDetails) {
      navigate('/ShippingPage');
      return;
    }

    setCartItems(savedCart);
    setShippingDetails(savedShippingDetails);
    const savedTotal = parseFloat(localStorage.getItem('cartTotal')) || 0;
    setTotalAmount(savedTotal);

    // Load saved payment method if available
    const savedPaymentMethod = localStorage.getItem('paymentMethod');
    if (savedPaymentMethod) {
      setPaymentDetails(prev => ({
        ...prev,
        paymentMethod: savedPaymentMethod
      }));
    }
  }, [navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPaymentDetails(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Save payment method choice immediately
    if (name === 'paymentMethod') {
      localStorage.setItem('paymentMethod', value);
    }
  };

  const formatCardNumber = (value) => {
    // Remove all non-digit characters
    const cleaned = value.replace(/\D/g, '');
    // Add space after every 4 digits
    const formatted = cleaned.replace(/(\d{4})(?=\d)/g, '$1 ');
    // Limit to 19 characters (16 digits + 3 spaces)
    return formatted.substring(0, 19);
  };

  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    setPaymentDetails(prev => ({
      ...prev,
      cardNumber: formatted
    }));
  };

  const formatExpiryDate = (value) => {
    // Remove all non-digit characters
    const cleaned = value.replace(/\D/g, '');
    // Format as MM/YY
    if (cleaned.length > 2) {
      return `${cleaned.substring(0, 2)}/${cleaned.substring(2, 4)}`;
    }
    return cleaned;
  };

  const handleExpiryDateChange = (e) => {
    const formatted = formatExpiryDate(e.target.value);
    setPaymentDetails(prev => ({
      ...prev,
      expiryDate: formatted
    }));
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setOpenSnackbar(true);
  };

  const validatePaymentDetails = () => {
    const { cardNumber, cardName, expiryDate, cvv, paymentMethod } = paymentDetails;
    
    if (paymentMethod === 'credit_card') {
      if (!cardNumber || !cardName || !expiryDate || !cvv) {
        showSnackbar('Please fill in all payment fields', 'error');
        return false;
      }
      
      // Basic card number validation
      if (cardNumber.replace(/\s/g, '').length < 16) {
        showSnackbar('Please enter a valid card number', 'error');
        return false;
      }
      
      // Basic CVV validation
      if (cvv.length < 3) {
        showSnackbar('Please enter a valid CVV', 'error');
        return false;
      }
      
      // Basic expiry date validation (MM/YY format)
      if (!/^\d{2}\/\d{2}$/.test(expiryDate)) {
        showSnackbar('Please enter expiry date in MM/YY format', 'error');
        return false;
      }
    }
    
    return true;
  };

  const handlePlaceOrder = async () => {
    if (!validatePaymentDetails()) return;
    
    setLoading(true);
    try {
      // Simulate order processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate order ID
      const generatedOrderId = `ORD${Math.random().toString(36).substr(2, 9)}`.toUpperCase();
      setOrderId(generatedOrderId);
      
      // Create order object
      const order = {
        items: cartItems,
        total: totalAmount,
        customerDetails: shippingDetails,
        paymentDetails: {
          method: paymentDetails.paymentMethod,
          // Don't store sensitive payment info in real app
          lastFour: paymentDetails.cardNumber ? paymentDetails.cardNumber.slice(-4) : null
        },
        orderId: generatedOrderId,
        orderDate: new Date().toISOString()
      };

      // Save order to localStorage
      const orders = JSON.parse(localStorage.getItem('orders')) || [];
      localStorage.setItem('orders', JSON.stringify([...orders, order]));

      // Clear cart
      localStorage.removeItem('cartItems');
      localStorage.removeItem('cartTotal');
      localStorage.removeItem('cartDiscount');
      
      setOrderComplete(true);
    } catch (error) {
      showSnackbar('Error processing order', 'error');
    } finally {
      setLoading(false);
    }
  };

  const selectPaymentMethod = (method) => {
    setPaymentDetails(prev => ({
      ...prev,
      paymentMethod: method
    }));
    localStorage.setItem('paymentMethod', method);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Checkout Progress */}
      <Stepper 
        activeStep={activeStep} 
        alternativeLabel 
        sx={{ 
          mb: 4,
          backgroundColor: '#fff',
          p: 2,
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
        }}
      >
        <Step>
          <StepLabel>Cart</StepLabel>
        </Step>
        <Step>
          <StepLabel>Shipping</StepLabel>
        </Step>
        <Step>
          <StepLabel>Payment</StepLabel>
        </Step>
      </Stepper>

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
        {/* Payment Method Section - Left Side */}
        <Box sx={{ flex: 1, width: { xs: '100%', md: '50%' } }}>
          <StyledPaper sx={{ height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <PaymentIcon sx={{ mr: 1, color: '#e55347', fontSize: 28 }} />
              <Typography variant="h5" fontWeight={600}>
                Payment Method
              </Typography>
            </Box>
            
            <SecurePaymentBadge>
              <LockIcon />
              <Typography variant="body2" fontWeight={500}>
                Secure Payment Processing
              </Typography>
            </SecurePaymentBadge>
            
            {/* Payment Method Selection */}
            <Box sx={{ mb: 3 }}>
              <PaymentMethodCard 
                selected={paymentDetails.paymentMethod === 'credit_card'}
                onClick={() => selectPaymentMethod('credit_card')}
              >
                <Radio 
                  checked={paymentDetails.paymentMethod === 'credit_card'} 
                  onChange={() => selectPaymentMethod('credit_card')}
                  sx={{
                    '&.Mui-checked': {
                      color: '#e55347',
                    },
                  }}
                />
                <CreditCardIcon sx={{ mx: 1, color: '#1976d2' }} />
                <Box>
                  <Typography variant="subtitle1" fontWeight={600}>
                    Credit/Debit Card
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Pay securely with your card
                  </Typography>
                </Box>
                <Box sx={{ ml: 'auto', display: 'flex', gap: 1 }}>
                  <img src="https://img.icons8.com/color/48/000000/visa.png" alt="Visa" height="24" />
                  <img src="https://img.icons8.com/color/48/000000/mastercard.png" alt="Mastercard" height="24" />
                  <img src="https://img.icons8.com/color/48/000000/amex.png" alt="Amex" height="24" />
                </Box>
              </PaymentMethodCard>
              
              <PaymentMethodCard 
                selected={paymentDetails.paymentMethod === 'cod'}
                onClick={() => selectPaymentMethod('cod')}
              >
                <Radio 
                  checked={paymentDetails.paymentMethod === 'cod'} 
                  onChange={() => selectPaymentMethod('cod')}
                  sx={{
                    '&.Mui-checked': {
                      color: '#e55347',
                    },
                  }}
                />
                <LocalShippingIcon sx={{ mx: 1, color: '#4caf50' }} />
                <Box>
                  <Typography variant="subtitle1" fontWeight={600}>
                    Cash on Delivery
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Pay when your order arrives
                  </Typography>
                </Box>
              </PaymentMethodCard>
            </Box>

            {paymentDetails.paymentMethod === 'credit_card' && (
              <AnimatedBox sx={{ 
                opacity: 1, 
                height: 'auto',
                overflow: 'hidden'
              }}>
                <Box sx={{ mt: 3 }}>
                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <StyledTextField
                        fullWidth
                        label="Card Number"
                        name="cardNumber"
                        value={paymentDetails.cardNumber}
                        onChange={handleCardNumberChange}
                        placeholder="1234 5678 9012 3456"
                        required
                        InputProps={{
                          startAdornment: (
                            <CreditCardIcon sx={{ color: 'action.active', mr: 1 }} />
                          ),
                        }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <StyledTextField
                        fullWidth
                        label="Name on Card"
                        name="cardName"
                        value={paymentDetails.cardName}
                        onChange={handleInputChange}
                        required
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <StyledTextField
                        fullWidth
                        label="Expiry Date"
                        name="expiryDate"
                        value={paymentDetails.expiryDate}
                        onChange={handleExpiryDateChange}
                        placeholder="MM/YY"
                        required
                        inputProps={{ maxLength: 5 }}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <StyledTextField
                        fullWidth
                        label="CVV"
                        name="cvv"
                        value={paymentDetails.cvv}
                        onChange={handleInputChange}
                        type="password"
                        required
                        inputProps={{ maxLength: 4 }}
                      />
                    </Grid>
                  </Grid>
                </Box>
              </AnimatedBox>
            )}

            <Box sx={{ mt: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <LocalShippingIcon sx={{ mr: 1, color: '#e55347', fontSize: 28 }} />
                <Typography variant="h5" fontWeight={600}>
                  Shipping Address
                </Typography>
              </Box>
              
              <Box sx={{ 
                backgroundColor: '#f9f9f9', 
                p: 2, 
                borderRadius: '8px',
                border: '1px solid #eee' 
              }}>
                <Typography variant="subtitle1" fontWeight={600}>
                  {shippingDetails.name}
                </Typography>
                <Typography variant="body1" sx={{ mt: 1 }}>
                  {shippingDetails.address}
                </Typography>
                <Typography variant="body1">
                  {shippingDetails.city}, {shippingDetails.state}, {shippingDetails.zipCode}
                </Typography>
                <Divider sx={{ my: 2 }} />
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Email
                    </Typography>
                    <Typography variant="body1">
                      {shippingDetails.email}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Phone
                    </Typography>
                    <Typography variant="body1">
                      {shippingDetails.phone}
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
              
              <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
                <Button 
                  startIcon={<ArrowBackIcon />}
                  onClick={() => navigate('/shipping')}
                  sx={{ color: '#e55347' }}
                >
                  Edit Address
                </Button>
              </Box>
            </Box>
          </StyledPaper>
        </Box>

        {/* Order Summary Section - Right Side */}
        <Box sx={{ flex: 1, width: { xs: '100%', md: '50%' } }}>
          <OrderSummaryCard>
            <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
              Order Summary
            </Typography>
            
            <Box sx={{ mt: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="subtitle1" fontWeight={500}>
                  Items ({cartItems.length})
                </Typography>
                <Button 
                  size="small" 
                  onClick={() => navigate('/cart')}
                  sx={{ color: '#e55347', p: 0 }}
                >
                  Edit
                </Button>
              </Box>
              
              <Box sx={{ 
                maxHeight: '250px', 
                overflow: 'auto', 
                mb: 2,
                pr: 1,
                '&::-webkit-scrollbar': {
                  width: '6px',
                },
                '&::-webkit-scrollbar-thumb': {
                  backgroundColor: '#e0e0e0',
                  borderRadius: '6px',
                },
              }}>
                {cartItems.map((item, index) => (
                  <Box 
                    key={item.id} 
                    sx={{ 
                      display: 'flex', 
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      mb: 2,
                      pb: index < cartItems.length - 1 ? 2 : 0,
                      borderBottom: index < cartItems.length - 1 ? '1px solid #eee' : 'none',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      {item.image && (
                        <Avatar 
                          src={item.image} 
                          alt={item.name}
                          variant="rounded"
                          sx={{ width: 40, height: 40, mr: 2 }}
                        />
                      )}
                      <Box>
                        <Typography variant="body1" fontWeight={500}>
                          {item.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Qty: {item.quantity}
                        </Typography>
                      </Box>
                    </Box>
                    <Typography variant="body1" fontWeight={500}>
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            <Divider sx={{ my: 2 }} />
            
            <Box sx={{ mb: 2 }}>
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                mb: 1
              }}>
                <Typography variant="body1" color="text.secondary">
                  Subtotal
                </Typography>
                <Typography variant="body1">
                  ₹{totalAmount.toFixed(2)}
                </Typography>
              </Box>
              
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                mb: 1
              }}>
                <Typography variant="body1" color="text.secondary">
                  Shipping
                </Typography>
                <Typography variant="body1">
                  ₹0.00
                </Typography>
              </Box>
              
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                mb: 1
              }}>
                <Typography variant="body1" color="text.secondary">
                  Tax
                </Typography>
                <Typography variant="body1">
                  ₹{(totalAmount * 0.05).toFixed(2)}
                </Typography>
              </Box>
            </Box>
            
            <Divider sx={{ my: 2 }} />
            
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              mb: 3,
              fontWeight: 'bold'
            }}>
              <Typography variant="h6" fontWeight={700}>
                Total:
              </Typography>
              <Typography variant="h6" fontWeight={700} color="#e55347">
                ₹{(totalAmount + (totalAmount * 0.05)).toFixed(2)}
              </Typography>
            </Box>

            <Box sx={{ mt: 'auto' }}>
              <StyledButton 
                variant="contained" 
                fullWidth 
                size="large"
                onClick={handlePlaceOrder}
                disabled={loading}
                sx={{ mb: 2 }}
              >
                {loading ? <CircularProgress size={24} sx={{ color: 'white' }} /> : 'Place Order'}
              </StyledButton>
              
              <Button 
                variant="outlined" 
                fullWidth
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate('/shipping')}
                sx={{ 
                  borderColor: '#e55347', 
                  color: '#e55347',
                  '&:hover': {
                    borderColor: '#d0473f',
                    backgroundColor: 'rgba(229, 83, 71, 0.04)',
                  }
                }}
              >
                Back to Shipping
              </Button>
              
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                mt: 3
              }}>
                <SecurityIcon sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                <Typography variant="caption" color="text.secondary">
                  Secure Checkout | SSL Encrypted
                </Typography>
              </Box>
            </Box>
          </OrderSummaryCard>
        </Box>
      </Box>

      {/* Order Confirmation Dialog */}
      <Dialog 
        open={orderComplete} 
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '16px',
            padding: 2,
            backgroundColor: '#fff'
          }
        }}
      >
        <DialogTitle sx={{ textAlign: 'center', pt: 4 }}>
          <Box sx={{ mb: 2 }}>
            <CheckCircleIcon 
              color="success" 
              sx={{ fontSize: 80 }} 
            />
          </Box>
          <Typography variant="h4" fontWeight={600}>
            Order Confirmed!
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ textAlign: 'center' }}>
            <Chip 
              label={`Order ID: ${orderId}`}
              variant="outlined"
              sx={{ mb: 3, px: 2, py: 3, borderColor: '#4caf50' }}
            />
            <Typography variant="h6" paragraph fontWeight={500}>
              Thank you for your order!
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              We've sent a confirmation email to {shippingDetails.email}.
              You'll receive updates about your order status.
            </Typography>
            
            <StyledPaper elevation={1} sx={{ p: 3, mt: 3, textAlign: 'left' }}>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                Delivery Information
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary">
                    Delivery Address
                  </Typography>
                  <Typography variant="body1" paragraph>
                    {shippingDetails.address}, {shippingDetails.city}, {shippingDetails.state}, {shippingDetails.zipCode}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary">
                    Estimated Delivery
                  </Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                  </Typography>
                </Grid>
              </Grid>
            </StyledPaper>
          </Box>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 4 }}>
          <StyledButton 
            variant="contained" 
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </StyledButton>
        </DialogActions>
      </Dialog>

      <Snackbar 
        open={openSnackbar} 
        autoHideDuration={3000} 
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={() => setOpenSnackbar(false)} 
          severity={snackbarSeverity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default PaymentPage;
