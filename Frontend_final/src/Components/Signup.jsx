import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Link,
  IconButton,
  InputAdornment,
  ThemeProvider,
  createTheme
} from '@mui/material';
import {
  Person,
  Email,
  Lock,
  Visibility,
  VisibilityOff,
  Restaurant
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import Burger from './../Assets/burger.png';

const theme = createTheme({
  palette: {
    primary: {
      main: '#FF6B35'
    }
  },
  typography: {
    fontFamily: 'Poppins, sans-serif'
  }
});

const StyledPaper = styled(Paper)(({ theme }) => ({
  overflow: 'hidden',
  borderRadius: 20,
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
  display: 'flex',
  flexDirection: 'row',
  maxHeight: '90vh',
  [theme.breakpoints.down('md')]: {
    flexDirection: 'column',
    maxHeight: 'none'
  }
}));

const FoodSide = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  padding: theme.spacing(5),
  width: '40%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  color: 'white',
  textAlign: 'center',
  [theme.breakpoints.down('md')]: {
    width: '100%',
    height: 'auto',
    padding: theme.spacing(4)
  }
}));

const FormSide = styled(Box)(({ theme }) => ({
  padding: theme.spacing(5),
  width: '60%',
  overflowY: 'auto',
  [theme.breakpoints.down('md')]: {
    width: '100%'
  }
}));

function SignupPage() {
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [showPassword, setShowPassword] = useState({
    password: false,
    confirmPassword: false
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const togglePasswordVisibility = (field) => {
    setShowPassword(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fullname) {
      newErrors.fullname = 'Full name is required';
    }

    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!emailPattern.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters long';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        const response = await fetch('http://localhost:3001/api/users/signup', { // Corrected URL
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });
  
        const data = await response.json();
  
        if (response.ok) {
          alert('✅ Account created successfully!');
          setFormData({
            fullname: '',
            email: '',
            password: '',
            confirmPassword: '',
          });
        } else {
          alert(`❌ ${data.message}`);
        }
      } catch (error) {
        console.error('Error submitting form:', error);
        alert('❌ Something went wrong. Please try again later.');
      }
    }
  };  
  

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="lg" sx={{ py: 4, height: '100vh', display: 'flex', alignItems: 'center' }}>
        <StyledPaper sx={{ width: '100%' }}>
          <FoodSide>
            <Typography variant="h4" gutterBottom>
              Join Our Food Community
            </Typography>
            <Typography variant="body1">
              Discover amazing recipes, share your culinary creations, and connect with food lovers around the world.
            </Typography>
            <Box
              component="img"
              src={Burger}
              alt="Food illustration"
              sx={{ maxWidth: '80%', mt: 4 }}
            />
          </FoodSide>

          <FormSide>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
              <Restaurant sx={{ fontSize: 30, color: 'primary.main', mr: 1 }} />
              <Typography variant="h5" fontWeight="bold">
                FoodieFinds
              </Typography>
            </Box>

            <Typography variant="h4" gutterBottom>
              Create Your Account
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              Join our food-loving community today
            </Typography>

            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                name="fullname"
                label="Full Name"
                value={formData.fullname}
                onChange={handleChange}
                error={!!errors.fullname}
                helperText={errors.fullname}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person />
                    </InputAdornment>
                  )
                }}
                sx={{ mb: 2 }}
              />

              <TextField
                fullWidth
                name="email"
                label="Email Address"
                value={formData.email}
                onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email />
                    </InputAdornment>
                  )
                }}
                sx={{ mb: 2 }}
              />

              <TextField
                fullWidth
                name="password"
                label="Password"
                type={showPassword.password ? 'text' : 'password'}
                value={formData.password}
                onChange={handleChange}
                error={!!errors.password}
                helperText={errors.password}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => togglePasswordVisibility('password')} edge="end">
                        {showPassword.password ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
                sx={{ mb: 2 }}
              />

              <TextField
                fullWidth
                name="confirmPassword"
                label="Confirm Password"
                type={showPassword.confirmPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={handleChange}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => togglePasswordVisibility('confirmPassword')} edge="end">
                        {showPassword.confirmPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
                sx={{ mb: 3 }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                sx={{
                  borderRadius: '30px',
                  textTransform: 'none',
                  py: 1.5,
                  mb: 3
                }}
              >
                Create Account
              </Button>

              <Typography variant="body2" align="center">
                Already have an account?{' '}
                <Link href="/login" underline="none">
                  Log in
                </Link>
              </Typography>
            </form>
          </FormSide>
        </StyledPaper>
      </Container>
    </ThemeProvider>
  );
}

export default SignupPage;
