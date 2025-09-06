import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  styled
} from '@mui/material';
import Delivery from './../Assets/delivery boy.png';
import ContactSection from './Contactsection';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(5),
  borderRadius: theme.spacing(1),
  boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
}));

const StyledButton = styled(Button)(({ theme }) => ({
  display: 'block',
  margin: '30px auto 0',
  padding: '12px 30px',
  color: '#ff4500',
  border: '2px solid #ff4500',
  backgroundColor: 'transparent',
  fontWeight: 'bold',
  borderRadius: '10px',
  '&:hover': {
    backgroundColor: '#ff4500',
    color: 'white',
  },
}));

const OrangeLine = styled(Box)({
  width: '100%',
  height: '5px',
  backgroundColor: '#FF4500',
  margin: '20px 0'
});

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    const savedFormData = localStorage.getItem('contactFormData');
    if (savedFormData) {
      setFormData(JSON.parse(savedFormData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('contactFormData', JSON.stringify(formData));
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    localStorage.removeItem('contactFormData');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        backgroundColor: '#f5f5f5',
        minHeight: '100vh',
      }}
    >
      <ContactSection />
      <Container maxWidth="xl">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'flex-start',
            gap: 5,
            m: 4
          }}
        >
          {/* Left Side */}
          <Box sx={{ flex: 1 }}>
            <StyledPaper sx={{ height: '100%' }}>
              <Box component="img"
                src={Delivery}
                alt="Customer Service"
                sx={{
                  width: '100%',
                  height: { xs: '250px', md: 'auto' },
                  objectFit: 'cover',
                  mb: 3,
                  borderRadius: 2,
                }}
              />
              <Box>
                <Typography variant="h6" gutterBottom fontWeight="500">
                  Address
                </Typography>
                <Typography color="text.secondary" gutterBottom>
                  India | Qatar | UAE
                </Typography>

                <Typography variant="h6" gutterBottom fontWeight="500">
                  Phone
                </Typography>
                <Typography color="text.secondary" gutterBottom>
                  +91 6390874765
                </Typography>

                <Typography variant="h6" gutterBottom fontWeight="500">
                  Email Address
                </Typography>
                <Typography color="text.secondary">
                  support@FoodieFinds.com
                </Typography>
              </Box>
            </StyledPaper>
          </Box>

          {/* Right Side */}
          <Box sx={{ flex: 1 }}>
            <StyledPaper sx={{ height: '100%' }}>
              <Typography
                variant="h4"
                gutterBottom
                fontWeight="bold"
                sx={{ mb: 4 }}
              >
                How can we improve your experience?
              </Typography>

              <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 3,
                  flexGrow: 1,
                }}
              >
                <TextField
                  fullWidth
                  required
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  sx={{
                    '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#ff4500',
                    },
                    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#ff4500',
                    },
                  }}
                />

                <TextField
                  fullWidth
                  required
                  name="email"
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  sx={{
                    '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#ff4500',
                    },
                    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#ff4500',
                    },
                  }}
                />

                <TextField
                  fullWidth
                  required
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  sx={{
                    '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#ff4500',
                    },
                    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#ff4500',
                    },
                  }}
                />

                <TextField
                  fullWidth
                  required
                  name="message"
                  multiline
                  rows={4}
                  placeholder="Message"
                  value={formData.message}
                  onChange={handleChange}
                  sx={{
                    '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#ff4500',
                    },
                    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#ff4500',
                    },
                  }}
                />

                <StyledButton
                  type="submit"
                  variant="outlined"
                  sx={{ mt: 'auto' }}
                >
                  SEND MESSAGE
                </StyledButton>
              </Box>
            </StyledPaper>
          </Box>
        </Box>
        <OrangeLine />
      </Container>
    </Box>
  );
};

export default ContactPage;
