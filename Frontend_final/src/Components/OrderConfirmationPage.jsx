import React, { useEffect, useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Paper,
  Button,
  Grid,
  Divider,
  styled,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import ReceiptIcon from '@mui/icons-material/Receipt';
import HomeIcon from '@mui/icons-material/Home';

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

const OrderConfirmationPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    // Try to get order from location state
    if (location.state && location.state.order) {
      setOrder(location.state.order);
    } else {
      // Try to get last order from localStorage
      const orders = JSON.parse(localStorage.getItem('orders')) || [];
      if (orders.length > 0) {
        setOrder(orders[orders.length - 1]);
      } else {
        // No order found, redirect to home
        navigate('/');
      }
    }
  }, [location.state, navigate]);

  if (!order) {
    return null; // Or a loading spinner
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper 
        elevation={2} 
        sx={{ 
          p: 4, 
          borderRadius: '12px',
          backgroundColor: '#fff',
          textAlign: 'center',
          mb: 4
        }}
      >
        <CheckCircleIcon 
          color="success" 
          sx={{ fontSize: 80, mb: 2 }} 
        />
        <Typography variant="h4" gutterBottom>
          Order Confirmed!
        </Typography>
        <Typography variant="subtitle1" gutterBottom>
          Order ID: {order.orderId}
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Thank you for your order. We've sent a confirmation email to {order.customerDetails.email}.
        </Typography>

        <Grid container spacing={2} justifyContent="center" sx={{ mt: 2 }}>
          <Grid item>
            <StyledButton 
              variant="contained" 
              onClick={() => navigate('/')}
              startIcon={<HomeIcon />}
            >
              Continue Shopping
            </StyledButton>
          </Grid>
        </Grid>
      </Paper>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Paper 
            elevation={1} 
            sx={{ 
              p: 3, 
              borderRadius: '12px',
              backgroundColor: '#fff' 
            }}
          >
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
              <ReceiptIcon sx={{ mr: 1 }} /> Order Details
            </Typography>
            
            <TableContainer sx={{ mt: 2 }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Item</TableCell>
                    <TableCell align="right">Quantity</TableCell>
                    <TableCell align="right">Price</TableCell>
                    <TableCell align="right">Total</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {order.items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell component="th" scope="row">
                        {item.name}
                      </TableCell>
                      <TableCell align="right">{item.quantity}</TableCell>
                      <TableCell align="right">₹{item.price.toFixed(2)}</TableCell>
                      <TableCell align="right">₹{(item.price * item.quantity).toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                  <TableRow>
                    <TableCell colSpan={2} />
                    <TableCell align="right"><strong>Total</strong></TableCell>
                    <TableCell align="right"><strong>₹{order.total.toFixed(2)}</strong></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
          
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <Paper 
                elevation={1} 
                sx={{ 
                  p: 3, 
                  borderRadius: '12px',
                  height: '100%'
                }}
              >
                <Typography variant="h6" gutterBottom>
                  Shipping Details
                </Typography>
                <Typography variant="body1">
                  {order.customerDetails.name}
                </Typography>
                <Typography variant="body2">
                  {order.customerDetails.address}
                </Typography>
                <Typography variant="body2">
                  {order.customerDetails.city}, {order.customerDetails.state}, {order.customerDetails.zipCode}
                </Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Email: {order.customerDetails.email}
                </Typography>
                <Typography variant="body2">
                  Phone: {order.customerDetails.phone}
                </Typography>
              </Paper>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Paper 
                elevation={1} 
                sx={{ 
                  p: 3, 
                  borderRadius: '12px',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <Typography variant="h6" gutterBottom>
                  Payment Information
                </Typography>
                <Typography variant="body1">
                  Payment Method: {order.paymentDetails.method === 'credit_card' ? 'Credit/Debit Card' : 'Cash on Delivery'}
                </Typography>
                {order.paymentDetails.lastFour && (
                  <Typography variant="body2">
                    Card ending in: ****{order.paymentDetails.lastFour}
                  </Typography>
                )}
                
                <Box sx={{ mt: 'auto', pt: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Order Date: {new Date(order.orderDate).toLocaleDateString()}
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Paper 
            elevation={1} 
            sx={{ 
              p: 3, 
              borderRadius: '12px',
              backgroundColor: '#f8f8f8'
            }}
          >
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
              <LocalShippingIcon sx={{ mr: 1 }} /> Delivery Information
            </Typography>
            
            <Box sx={{ 
              p: 2, 
              border: '1px dashed #ccc', 
              borderRadius: '8px',
              mt: 2,
              backgroundColor: '#fff'
            }}>
              <Typography variant="subtitle2" gutterBottom>
                Estimated Delivery
              </Typography>
              <Typography variant="h6" color="primary">
                {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()}
              </Typography>
            </Box>
            
            <Divider sx={{ my: 3 }} />
            
            <Typography variant="subtitle2" gutterBottom>
              Need Help?
            </Typography>
            <Typography variant="body2" paragraph>
              If you have any questions about your order, please contact our customer support.
            </Typography>
            <Button variant="outlined" fullWidth>
              Contact Support
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default OrderConfirmationPage;
