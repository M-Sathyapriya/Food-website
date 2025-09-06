import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Grid,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Link,
  IconButton,
  ThemeProvider,
  createTheme
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Google, Facebook, LinkedIn } from '@mui/icons-material';
import burger from '../Assets/burger.png';
import { Navigate, useNavigate } from 'react-router-dom';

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
  borderRadius: '20px',
  overflow: 'hidden',
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
  width: '100%',
  display: 'flex',
  flexDirection: 'row',
  minHeight: '650px',
  [theme.breakpoints.down('md')]: {
    flexDirection: 'column',
  },
}));

const FoodSide = styled(Box)({
  background: '#FF6B35',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '40px',
  height: '100%',
  textAlign: 'center',
});

const FoodImage = styled('img')({
  width: '80%',
  maxWidth: '300px',
  marginBottom: '20px',
});

function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(() => {
    const savedData = localStorage.getItem('loginFormData');
    return savedData ? JSON.parse(savedData) : {
      email: '',
      password: '',
      remember: false
    };
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (formData.remember) {
      localStorage.setItem('loginFormData', JSON.stringify(formData));
    } else {
      localStorage.removeItem('loginFormData');
    }
  }, [formData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';

    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      try {
        const response = await fetch('http://localhost:3001/api/users/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password
          })
        });

        const data = await response.json();
        setLoading(false);

        if (!response.ok) {
          alert(data.message || 'Login failed');
        } else {
          alert('✅ Login successful!');
          console.log('User data:', data.user);
          navigate('/'); // ✅ Navigate to homepage
        }
      } catch (err) {
        setLoading(false);
        console.error(err);
        alert('❌ Something went wrong. Try again.');
      }
    } else {
      setErrors(newErrors);
    }
  };

  const handleChange = (e) => {
    const { name, value, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'remember' ? checked : value
    }));
  };

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <StyledPaper>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <FoodSide>
                <Typography variant="h4" sx={{ color: 'white', mb: 4 }}>
                  FoodieHub
                </Typography>
                <FoodImage src={burger} alt="Burger" />
                <Typography variant="h6" sx={{ color: 'white' }}>
                  Delicious food at your fingertips
                </Typography>
              </FoodSide>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ p: { xs: 3, sm: 4 }, height: '100%', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <Typography variant="h4" sx={{ mb: 2 }}>
                  Welcome Back
                </Typography>
                <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
                  Please login to continue
                </Typography>

                <form onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    variant="outlined"
                    margin="normal"
                    value={formData.email}
                    onChange={handleChange}
                    error={!!errors.email}
                    helperText={errors.email}
                  />

                  <TextField
                    fullWidth
                    label="Password"
                    name="password"
                    type="password"
                    variant="outlined"
                    margin="normal"
                    value={formData.password}
                    onChange={handleChange}
                    error={!!errors.password}
                    helperText={errors.password}
                  />

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', my: 2 }}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          name="remember"
                          checked={formData.remember}
                          onChange={handleChange}
                        />
                      }
                      label="Remember me"
                    />
                    <Link href="#" underline="none">Forgot Password?</Link>
                  </Box>

                  <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    type="submit"
                    sx={{
                      mt: 2,
                      mb: 3,
                      borderRadius: '50px',
                      height: '48px',
                      textTransform: 'none',
                      fontSize: '16px'
                    }}
                    disabled={loading}
                  >
                    {loading ? 'Logging in...' : 'Login'}
                  </Button>

                  <Box sx={{ textAlign: 'center', mb: 3 }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                      Or login with
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
                      <IconButton sx={{ border: '1px solid #ddd' }}>
                        <Google />
                      </IconButton>
                      <IconButton sx={{ border: '1px solid #ddd' }}>
                        <Facebook />
                      </IconButton>
                      <IconButton sx={{ border: '1px solid #ddd' }}>
                        <LinkedIn />
                      </IconButton>
                    </Box>
                  </Box>

                  <Typography variant="body2" align="center">
                    Don&apos;t have an account?{' '}
                    <Link href="/signup" underline="none">
                      Sign up
                    </Link>
                  </Typography>
                </form>
                <br/>
              </Box>
            </Grid>
          </Grid>
        </StyledPaper>
      </Container>
    </ThemeProvider>
  );
}

export default LoginPage;
