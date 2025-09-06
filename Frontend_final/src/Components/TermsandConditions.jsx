import React from 'react';
import {
  Container,
  Typography,
  Box,
  Link,
  Paper,
  List,
  ListItem,
  ListItemText,
  styled,
  Divider,
  Grid,
  Card
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Termsection from './Termsection';

// Theme configuration
const theme = createTheme({
  palette: {
    primary: {
      main: '#ff6600',
      light: '#ff8533',
      dark: '#cc5200',
    },
    secondary: {
      main: '#2c3e50',
      light: '#34495e',
      dark: '#1a252f',
    },
    background: {
      default: '#f8f9fa',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Poppins", "Roboto", "Arial", sans-serif',
    h1: {
      fontSize: '38px',
      fontWeight: 700,
      marginBottom: '30px',
      color: '#2c3e50',
      textAlign: 'center',
      '@media (max-width:768px)': {
        fontSize: '30px',
      },
    },
    h2: {
      fontSize: '26px',
      fontWeight: 600,
      marginTop: '0px',
      marginBottom: '20px',
      color: '#ff6600',
      textAlign: 'left',
      // Removed the borderBottom property here
      paddingBottom: '8px',
      '@media (max-width:768px)': {
        fontSize: '22px',
      },
    },
    body1: {
      fontSize: '17px',
      lineHeight: 1.8,
      color: '#444',
      marginBottom: '15px',
      '@media (max-width:768px)': {
        fontSize: '16px',
      },
    },
  },
  components: {
    MuiContainer: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
          minHeight: '100vh',
          padding: '0',
          maxWidth: '100% !important',
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: '#ff6600',
          textDecoration: 'none',
          '&:hover': {
            textDecoration: 'underline',
          },
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          margin: '30px 0',
          backgroundColor: '#e0e0e0',
        },
      },
    },
  },
});

const ContentPaper = styled(Paper)(({ theme }) => ({
  width: '100%',
  margin: '0 auto',
  padding: '60px',
  backgroundColor: '#fff',
  boxShadow: 'none',
  borderRadius: '0',
  [theme.breakpoints.down('sm')]: {
    padding: '30px 20px',
  },
}));

const StyledListItem = styled(ListItem)({
  paddingRight: 0,
  marginBottom: '12px',
  position: 'relative',
  paddingLeft: '24px',
  '&::before': {
    content: '"•"',
    position: 'absolute',
    left: '0',
    color: '#ff6600',
    fontSize: '18px',
    fontWeight: 'bold',
  },
});

const Section = styled(Box)(({ theme }) => ({
  marginBottom: '50px',
  padding: '20px 0',
  borderRadius: '10px',
  [theme.breakpoints.down('sm')]: {
    padding: '15px 0',
  },
}));

const TermsAndConditions = () => {
  return (
    <ThemeProvider theme={theme}>
      <Termsection/>
      <Container>
        <ContentPaper>
          <Typography variant="h1">
            Terms and Conditions
          </Typography>
          
          

          <Section id="introduction">
            <Typography variant="h2">1. Introduction</Typography>
            <Typography variant="body1">
              Welcome to FoodieFinds! These Terms and Conditions ("Terms") govern your access to and use of our website and services. By accessing our website or placing an order through FoodieFinds, you agree to comply with these Terms. If you do not agree, please refrain from using our services.
            </Typography>
          </Section>

          <Divider />

          <Section id="user-account">
            <Typography variant="h2">2. User Account</Typography>
            <Typography variant="body1">
              To enjoy the full range of FoodieFinds' services, you may be required to create an account. By doing so, you agree to provide accurate and truthful information during registration.
            </Typography>
            <List disablePadding>
              <StyledListItem>
                <ListItemText primary="You are responsible for maintaining the confidentiality of your login details." />
              </StyledListItem>
              <StyledListItem>
                <ListItemText primary="FoodieFinds reserves the right to suspend or terminate accounts that violate our Terms of Service." />
              </StyledListItem>
              <StyledListItem>
                <ListItemText primary="Users must be 18 years or older to place an order through our website." />
              </StyledListItem>
            </List>
          </Section>

          <Divider />

          <Section id="ordering-payment">
            <Typography variant="h2">3. Ordering and Payment</Typography>
            <Typography variant="body1">
              When you place an order on FoodieFinds, you are making a request to purchase the items from us. We will confirm your order via email or other means, subject to product availability.
            </Typography>
            <List disablePadding>
              <StyledListItem>
                <ListItemText primary="Orders are subject to the availability of items and delivery locations." />
              </StyledListItem>
              <StyledListItem>
                <ListItemText primary="We accept payments via credit/debit cards, digital wallets, and other methods as indicated on our website." />
              </StyledListItem>
              <StyledListItem>
                <ListItemText primary="You are responsible for paying the full price of your order, including delivery charges and applicable taxes." />
              </StyledListItem>
            </List>
          </Section>

          <Divider />

          <Section id="delivery">
            <Typography variant="h2">4. Delivery</Typography>
            <Typography variant="body1">
              We strive to deliver your order in a timely manner. Delivery times may vary based on the location and weather conditions. Here are our general delivery guidelines:
            </Typography>
            <List disablePadding>
              <StyledListItem>
                <ListItemText primary="You are responsible for providing accurate delivery information." />
              </StyledListItem>
              <StyledListItem>
                <ListItemText primary="If an order cannot be delivered due to incorrect information, we will attempt to contact you for a resolution." />
              </StyledListItem>
              <StyledListItem>
                <ListItemText primary="In some cases, delays may occur due to factors beyond our control." />
              </StyledListItem>
            </List>
          </Section>

          <Divider />

          <Section id="cancellation">
            <Typography variant="h2">5. Cancellation and Refunds</Typography>
            <Typography variant="body1">
              If you wish to cancel an order, you can do so only before the order is processed. Refunds will be issued according to the following conditions:
            </Typography>
            <List disablePadding>
              <StyledListItem>
                <ListItemText primary="Full refunds will be provided if the cancellation is requested before the order is dispatched." />
              </StyledListItem>
              <StyledListItem>
                <ListItemText primary="Refund requests for orders that have been dispatched will be considered on a case-by-case basis." />
              </StyledListItem>
              <StyledListItem>
                <ListItemText primary="Refunds will be processed to the original payment method, and may take 5-7 business days to reflect in your account." />
              </StyledListItem>
            </List>
          </Section>

          <Divider />

          <Section id="user-responsibilities">
            <Typography variant="h2">6. User Responsibilities</Typography>
            <Typography variant="body1">
              By using FoodieFinds, you agree to use the service responsibly. This includes:
            </Typography>
            <List disablePadding>
              <StyledListItem>
                <ListItemText primary="Providing accurate and complete information during registration and ordering." />
              </StyledListItem>
              <StyledListItem>
                <ListItemText primary="Not engaging in fraudulent, harmful, or unlawful activities on the website." />
              </StyledListItem>
              <StyledListItem>
                <ListItemText primary="Ensuring that your use of our services does not violate any local, state, or national laws." />
              </StyledListItem>
            </List>
          </Section>

          <Divider />

          <Section id="limitation">
            <Typography variant="h2">7. Limitation of Liability</Typography>
            <Typography variant="body1">
              FoodieFinds is not responsible for any indirect, incidental, or consequential damages arising from your use of our website or services. Our liability is limited to the total amount paid for the order in question.
            </Typography>
            <Box sx={{ p: 3, bgcolor: '#fff8f0', borderRadius: '8px', borderLeft: '4px solid #ff6600', mt: 3 }}>
              <Typography variant="body1" sx={{ mb: 0 }}>
                <strong>Note:</strong> Some jurisdictions do not allow the exclusion or limitation of liability for consequential or incidental damages, so the above limitation may not apply to you.
              </Typography>
            </Box>
          </Section>

          <Divider />

          <Section id="privacy">
            <Typography variant="h2">8. Privacy and Data Collection</Typography>
            <Typography variant="body1">
              Your privacy is important to us. Please refer to our{' '}
              <Link href="/privacy-policy" color="primary">
                Privacy Policy
              </Link>{' '}
              for detailed information on how we collect, use, and protect your personal data.
            </Typography>
          </Section>

          <Divider />

          <Section id="changes">
            <Typography variant="h2">9. Changes to Terms</Typography>
            <Typography variant="body1">
              FoodieFinds reserves the right to modify these Terms and Conditions at any time. You will be notified of any significant changes through an updated version posted on this page.
            </Typography>
          </Section>

          <Divider />

          <Section id="contact">
            <Typography variant="h2">10. Contact Information</Typography>
            <Typography variant="body1">
              If you have any questions or concerns regarding these Terms and Conditions, please contact us using the information below:
            </Typography>
            <Card sx={{ p: 4, mt: 3, bgcolor: '#f9f9f9', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
              <Box component="address" sx={{ 
                fontStyle: 'normal',
                '& > p': { marginBottom: '10px' }
              }}>
                <Typography variant="h2" sx={{ color: '#ff6600', borderBottom: 'none', fontSize: '24px', marginTop: 0 }}>FoodieFinds</Typography>
                <Grid container spacing={4} sx={{ mt: 1 }}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body1">
                      <strong>Email:</strong>{' '}
                      <Link href="mailto:contact@foodiefinds.com" color="primary">
                        contact@foodiefinds.com
                      </Link>
                    </Typography>
                    <Typography variant="body1"><strong>Phone:</strong> +1-800-123-4567</Typography>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body1">
                      <strong>Address:</strong> 123 Culinary Avenue, Foodie City, FC 12345
                    </Typography>
                    <Typography variant="body1">
                      <strong>Hours:</strong> Monday-Friday, 9am-5pm EST
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
            </Card>
          </Section>
          
          <Box sx={{ mt: 5, pt: 3, borderTop: '1px solid #eaeaea', textAlign: 'center' }}>
            <Typography variant="body2" color="textSecondary">
              © 2025 FoodieFinds. All rights reserved.
            </Typography>
          </Box>
        </ContentPaper>
      </Container>
    </ThemeProvider>
  );
};

export default TermsAndConditions;
