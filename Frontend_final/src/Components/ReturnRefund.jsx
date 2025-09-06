// ReturnPolicy.jsx
import React from 'react';
import {
  Typography,
  Box,
  List,
  ListItem,
  ThemeProvider,
  createTheme,
  Divider,
  Paper,
  Grid,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import WarningIcon from '@mui/icons-material/Warning';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import CachedIcon from '@mui/icons-material/Cached';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import VerifiedIcon from '@mui/icons-material/Verified';
import Returnsection from './Returnsection';

const theme = createTheme({
  palette: {
    primary: {
      main: '#ff7043',
      light: '#ffab91',
      dark: '#e64a19',
    },
    secondary: {
      main: '#4caf50',
      light: '#81c784',
      dark: '#388e3c',
    },
    background: {
      default: '#f9f9f9',
      paper: '#ffffff'
    }
  },
  typography: {
    fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '3rem',
      fontWeight: 700,
      marginBottom: '2rem',
      color: '#ff7043',
      textAlign: 'center',
      '@media (max-width:600px)': {
        fontSize: '2rem',
      },
    },
    h2: {
      fontSize: '1.8rem',
      fontWeight: 600,
      marginBottom: '1rem',
      color: '#333',
      '@media (max-width:600px)': {
        fontSize: '1.5rem',
      },
    },
    h3: {
      fontSize: '1.5rem',
      fontWeight: 500,
      color: '#555',
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.7,
      color: '#555'
    },
    button: {
      fontWeight: 600,
      textTransform: 'none',
    }
  },
  components: {
    MuiContainer: {
      styleOverrides: {
        root: {
          backgroundColor: '#f9f9f9',
          paddingTop: '2rem',
          paddingBottom: '4rem'
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
        }
      }
    },
    MuiListItem: {
      styleOverrides: {
        root: {
          padding: '10px 0',
          display: 'flex',
          alignItems: 'flex-start',
        }
      }
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          margin: '10px 0',
          borderRadius: '8px',
          '&:before': {
            display: 'none',
          },
          boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        }
      }
    },
   MuiAccordionSummary: {
      styleOverrides: {
        root: {
          padding: '0 16px',
          '&.Mui-expanded': {
            backgroundColor: 'rgba(255, 112, 67, 0.05)',
            borderTopLeftRadius: '8px',
            borderTopRightRadius: '8px',
          }
        },
        content: {
          margin: '12px 0'
        }
      }
    }
  }
});

function ReturnPolicy() {
  return (
    <ThemeProvider theme={theme}>
      <Returnsection/>
      <Box width="100%" sx={{ backgroundColor: '#f9f9f9', paddingTop: '2rem', paddingBottom: '4rem' }}>
        <Paper elevation={0} sx={{ p: { xs: 2, md: 5 }, mb: 4, borderRadius: '16px' }}>
          <Typography variant="h1" gutterBottom>
            Food Return and Refund Policy
          </Typography>
          
          <Typography variant="body1" sx={{ textAlign: 'center', mb: 4, maxWidth: '700px', mx: 'auto' }}>
            At FoodWorld, we prioritize food safety and customer satisfaction. Please review our comprehensive food return and refund policy below.
          </Typography>

          <Box sx={{ mb: 4 }}>
            <Divider sx={{ mb: 4 }} />
            
            <Accordion defaultExpanded>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1a-content"
                id="panel1a-header"
              >
                <Box display="flex" alignItems="center">
                  <LocalShippingIcon sx={{ mr: 2, color: 'primary.main' }} />
                  <Typography variant="h2" sx={{ fontSize: '1.5rem' }}>1. Food Returns Process</Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Typography paragraph>
                  Due to the perishable nature of food products, we have specific guidelines for returns:
                </Typography>
                <List sx={{ pl: 2 }}>
                  <ListItem>
                    <Typography variant="body1">• Returns must be initiated within 24 hours of delivery</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Food items must be unopened and in original packaging</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Temperature-sensitive items must not have been compromised</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• A valid receipt or proof of purchase is required</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Photos of damaged packaging or spoiled food may be required</Typography>
                  </ListItem>
                </List>
              </AccordionDetails>
            </Accordion>

            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel2a-content"
                id="panel2a-header"
              >
                <Box display="flex" alignItems="center">
                  <WarningIcon sx={{ mr: 2, color: 'primary.main' }} />
                  <Typography variant="h2" sx={{ fontSize: '1.5rem' }}>2. Non-Returnable Food Items</Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Typography paragraph>
                  The following food items cannot be returned:
                </Typography>
                <List sx={{ pl: 2 }}>
                  <ListItem>
                    <Typography variant="body1">• Opened food packages</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Partially consumed food items</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Items past their expiration date</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Custom food orders or catering services</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Alcoholic beverages (where applicable by law)</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Sale or clearance food items marked as "final sale"</Typography>
                  </ListItem>
                </List>
              </AccordionDetails>
            </Accordion>

            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel7a-content"
                id="panel7a-header"
              >
                <Box display="flex" alignItems="center">
                  <RestaurantIcon sx={{ mr: 2, color: 'primary.main' }} />
                  <Typography variant="h2" sx={{ fontSize: '1.5rem' }}>3. Food Safety & Quality</Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Typography paragraph>
                  We take food safety seriously:
                </Typography>
                <List sx={{ pl: 2 }}>
                  <ListItem>
                    <Typography variant="body1">• If you receive food that appears spoiled or damaged, do not consume it</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Report quality issues within 24 hours with photos of the product</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Keep packaging and batch/lot numbers for all quality complaints</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Full refunds are provided for verified quality or safety issues</Typography>
                  </ListItem>
                </List>
              </AccordionDetails>
            </Accordion>

            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel8a-content"
                id="panel8a-header"
              >
                <Box display="flex" alignItems="center">
                  <AccessTimeIcon sx={{ mr: 2, color: 'primary.main' }} />
                  <Typography variant="h2" sx={{ fontSize: '1.5rem' }}>4. Delivery Issues</Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Typography paragraph>
                  For food delivery problems:
                </Typography>
                <List sx={{ pl: 2 }}>
                  <ListItem>
                    <Typography variant="body1">• Late deliveries resulting in food spoilage qualify for full refund</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Missing items should be reported within 2 hours of delivery</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Incorrect items will be replaced or refunded</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Temperature issues (frozen items thawed, etc.) should be documented with photos</Typography>
                  </ListItem>
                </List>
              </AccordionDetails>
            </Accordion>

            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel3a-content"
                id="panel3a-header"
              >
                <Box display="flex" alignItems="center">
                  <AttachMoneyIcon sx={{ mr: 2, color: 'primary.main' }} />
                  <Typography variant="h2" sx={{ fontSize: '1.5rem' }}>5. Refund Process</Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Typography paragraph>
                  Once we receive your food return request:
                </Typography>
                <List sx={{ pl: 2 }}>
                  <ListItem>
                    <Typography variant="body1">• We will process food-related returns within 24 hours</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• You will receive an email confirming the refund status</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Approved refunds will be processed to original payment method</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Please allow 3-5 business days for refund to appear</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Store credit options are available for faster processing</Typography>
                  </ListItem>
                </List>
              </AccordionDetails>
            </Accordion>

            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel4a-content"
                id="panel4a-header"
              >
                <Box display="flex" alignItems="center">
                  <LocalShippingIcon sx={{ mr: 2, color: 'primary.main' }} />
                  <Typography variant="h2" sx={{ fontSize: '1.5rem' }}>6. Shipping Costs</Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Typography paragraph>
                  Please note the following regarding food shipping costs:
                </Typography>
                <List sx={{ pl: 2 }}>
                  <ListItem>
                    <Typography variant="body1">• Original shipping charges are non-refundable</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Return shipping costs are covered by us for quality issues</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Expedited shipping fees for replacement of perishable items may apply</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Local pickup options are available to avoid return shipping</Typography>
                  </ListItem>
                </List>
              </AccordionDetails>
            </Accordion>

            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel5a-content"
                id="panel5a-header"
              >
                <Box display="flex" alignItems="center">
                  <ErrorOutlineIcon sx={{ mr: 2, color: 'primary.main' }} />
                  <Typography variant="h2" sx={{ fontSize: '1.5rem' }}>7. Damaged or Defective Food Items</Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Typography paragraph>
                  For damaged or defective food items:
                </Typography>
                <List sx={{ pl: 2 }}>
                  <ListItem>
                    <Typography variant="body1">• Contact customer service immediately (within 24 hours of receipt)</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Include clear photos of damaged items and packaging</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Provide lot numbers and expiration dates when available</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Do not discard items until instructed (we may need to investigate)</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Replacement or refund will be processed within 24-48 hours</Typography>
                  </ListItem>
                </List>
              </AccordionDetails>
            </Accordion>

            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel9a-content"
                id="panel9a-header"
              >
                <Box display="flex" alignItems="center">
                  <VerifiedIcon sx={{ mr: 2, color: 'primary.main' }} />
                  <Typography variant="h2" sx={{ fontSize: '1.5rem' }}>8. Food Allergies & Dietary Concerns</Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Typography paragraph>
                  Regarding food allergies and dietary concerns:
                </Typography>
                <List sx={{ pl: 2 }}>
                  <ListItem>
                    <Typography variant="body1">• While we provide ingredient information, customers are responsible for verifying allergens</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Mislabeled allergen information qualifies for immediate refund</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Items purchased for specific dietary needs (gluten-free, vegan, etc.) that don't meet standards qualify for refund</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Report any serious allergy concerns immediately to our food safety team</Typography>
                  </ListItem>
                </List>
              </AccordionDetails>
            </Accordion>

            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel6a-content"
                id="panel6a-header"
              >
                <Box display="flex" alignItems="center">
                  <CachedIcon sx={{ mr: 2, color: 'primary.main' }} />
                  <Typography variant="h2" sx={{ fontSize: '1.5rem' }}>9. Food Exchange Policy</Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Typography paragraph>
                  For food exchanges:
                </Typography>
                <List sx={{ pl: 2 }}>
                  <ListItem>
                    <Typography variant="body1">• Must be requested within 24 hours of delivery</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Food items must be unopened and in original condition</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Exchanges subject to product availability and shelf life</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• We may offer substitutions for discontinued or out-of-stock items</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography variant="body1">• Perishable items may only be eligible for refund, not exchange</Typography>
                  </ListItem>
                </List>
              </AccordionDetails>
            </Accordion>
          </Box>
        </Paper>

        <Paper 
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #ff7043 0%, #ff9800 100%)',
            color: 'white',
            textAlign: 'center'
          }}
        >
          <Typography variant="h2" sx={{ color: 'white', mb: 2 }}>
            Need Help With Food Returns?
          </Typography>
          <Typography variant="body1" sx={{ color: 'white', mb: 3, maxWidth: '700px', mx: 'auto' }}>
            Our food safety and customer service team is ready to assist you with any questions about food returns or refunds.
            We're committed to ensuring your satisfaction and the quality of all food products.
          </Typography>
          
          <Grid container spacing={3} justifyContent="center">
            <Grid item xs={12} md={4}>
              <Box sx={{ backgroundColor: 'rgba(255,255,255,0.1)', p: 3, borderRadius: '12px' }}>
                <Typography variant="h3" sx={{ color: 'white', mb: 2, fontSize: '1.3rem' }}>
                  Email Us
                </Typography>
                <Typography sx={{ color: 'white' }}>
                  <a href="mailto:foodreturns@foodworld.com" style={{color: 'white', textDecoration: 'none', fontWeight: 'bold'}}>
                    foodreturns@foodworld.com
                  </a>
                </Typography>
              </Box>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Box sx={{ backgroundColor: 'rgba(255,255,255,0.1)', p: 3, borderRadius: '12px' }}>
                <Typography variant="h3" sx={{ color: 'white', mb: 2, fontSize: '1.3rem' }}>
                  Call Us
                </Typography>
                <Typography sx={{ color: 'white' }}>
                  <a href="tel:1-800-123-4567" style={{color: 'white', textDecoration: 'none', fontWeight: 'bold'}}>
                    1-800-FOOD-HELP (1-800-366-3435)
                  </a>
                </Typography>
              </Box>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Box sx={{ backgroundColor: 'rgba(255,255,255,0.1)', p: 3, borderRadius: '12px' }}>
                <Typography variant="h3" sx={{ color: 'white', mb: 2, fontSize: '1.3rem' }}>
                  Food Safety Hours
                </Typography>
                <Typography sx={{ color: 'white' }}>
                  Monday - Sunday<br />7:00 AM - 10:00 PM EST
                </Typography>
              </Box>
            </Grid>
          </Grid>
          
          <Box mt={4}>
            <Button 
              variant="contained" 
              sx={{ 
                bgcolor: 'white', 
                color: 'primary.main', 
                px: 4, 
                py: 1.5,
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.9)',
                }
              }}
            >
              Start Return Process
            </Button>
          </Box>
        </Paper>
      </Box>
    </ThemeProvider>
  );
}

export default ReturnPolicy;
