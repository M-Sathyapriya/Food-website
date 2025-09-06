import React from 'react';
import { 
  Container,
  Typography,
  Box,
  List,
  ListItem,
  ListItemText,
  Link,
  styled,
  Grid,
  Paper,
  Divider,
  Fade,
  Breadcrumbs
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import PrivacyTipIcon from '@mui/icons-material/PrivacyTip';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import Privacy from '../Assets/privacyimage.jpg';

// Completely remove left padding from container
const StyledContainer = styled(Container)({
  maxWidth: '1200px',
  padding: 0,
  margin: '0 auto',
});

// Improved banner with centered text and parallax effect
const StyledBanner = styled(Box)({
  width: '100%',
  height: 600,
  backgroundImage: `url(${Privacy})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundAttachment: 'fixed',
  marginBottom: 40,
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
  }
});

const BannerText = styled(Typography)({
  color: '#ffffff',
  fontSize: 48,
  fontWeight: 'bold',
  textAlign: 'center',
  position: 'relative',
  zIndex: 2,
  textShadow: '2px 2px 4px rgba(0,0,0,0.7)'
});

// Enhanced styled section with subtle animations
const StyledSection = styled(Paper)(({ theme }) => ({
  marginBottom: theme.spacing(5),
  marginLeft: 0,
  paddingLeft: theme.spacing(3),
  paddingRight: theme.spacing(3),
  paddingTop: theme.spacing(3),
  paddingBottom: theme.spacing(3),
  borderRadius: 8,
  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: '0 6px 25px rgba(0,0,0,0.12)',
  },
  '& h5': {
    marginBottom: theme.spacing(2.5),
    position: 'relative',
    paddingBottom: theme.spacing(1.5),
    textAlign: 'left',
    marginLeft: 0,
    paddingLeft: 0,
    color: '#222',
    fontWeight: 600,
    '&::after': {
      content: '""',
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: 60,
      height: 3,
      backgroundColor: '#ff6600',
    }
  },
  '& p, & ul': {
    fontSize: 16,
    color: '#555',
    lineHeight: 1.8,
    maxWidth: '100%',
    marginLeft: 0,
    paddingLeft: 0,
  }
}));

// Remove all padding from list items
const StyledListItem = styled(ListItem)({
  paddingLeft: 0,
  paddingRight: 0,
  marginLeft: 0,
  alignItems: 'flex-start',
  marginBottom: 10,
});

// Custom styling for ListItemText to remove any default margins
const StyledListItemText = styled(ListItemText)({
  marginLeft: 0,
  paddingLeft: 0,
});

// Contact card with improved styling
const ContactCard = styled(Box)(({ theme }) => ({
  fontStyle: 'normal',
  marginTop: theme.spacing(3),
  padding: theme.spacing(4),
  backgroundColor: '#fff',
  borderRadius: 8,
  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  marginLeft: 0,
  paddingLeft: 0,
  transition: 'transform 0.3s ease',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
  }
}));

// Contact item with icon
const ContactItem = ({ icon, children }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
    <Box sx={{ mr: 2, color: '#ff6600' }}>{icon}</Box>
    <Typography>{children}</Typography>
  </Box>
);

const PrivacyPolicy = () => {
  return (
    <Fade in={true} timeout={800}>
      <Box sx={{ bgcolor: '#f7f7f7', color: '#333', pl: 0 }}>
        <StyledBanner>
          <Box sx={{ textAlign: 'center', zIndex: 2 }}>
            <BannerText>Privacy Policy</BannerText>
            <Typography 
              variant="h6" 
              sx={{ 
                color: '#fff', 
                mt: 2, 
                textShadow: '1px 1px 2px rgba(0,0,0,0.7)',
                fontWeight: 300 
              }}
            >
              We value your privacy and take it seriously
            </Typography>
          </Box>
        </StyledBanner>

        <StyledContainer disableGutters>
          {/* Breadcrumbs navigation */}
          <Box sx={{ mb: 4, px: 2 }}>
            <Breadcrumbs aria-label="breadcrumb">
              <Link 
                href="/" 
                underline="hover" 
                color="inherit" 
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center' 
                }}
              >
                <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
                Home
              </Link>
              <Typography 
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  color: '#ff6600'
                }}
              >
                <PrivacyTipIcon sx={{ mr: 0.5 }} fontSize="inherit" />
                Privacy Policy
              </Typography>
            </Breadcrumbs>
          </Box>

          <StyledSection>
            <Typography variant="h5">1. Introduction</Typography>
            <Typography>
              At FoodieFinds, your privacy is of paramount importance. We are committed to protecting your personal data and ensuring that your experience with us is safe and secure. This Privacy Policy explains how we collect, use, and protect your information when you use our website and services.
            </Typography>
          </StyledSection>

          <StyledSection>
            <Typography variant="h5">2. Information We Collect</Typography>
            <Typography>We collect both personal and non-personal information to process your orders and enhance your experience on our platform:</Typography>
            <List sx={{ ml: 0, pl: 0 }}>
              <StyledListItem>
                <StyledListItemText 
                  primary={<Typography component="span" fontWeight="bold" sx={{ ml: 0, pl: 0 }}>Personal Information:</Typography>}
                  secondary="This includes your name, email address, phone number, shipping/billing address, payment details, and any other details necessary to complete your order."
                />
              </StyledListItem>
              <StyledListItem>
                <StyledListItemText
                  primary={<Typography component="span" fontWeight="bold" sx={{ ml: 0, pl: 0 }}>Non-Personal Information:</Typography>}
                  secondary="We may collect non-identifiable data such as IP addresses, browser type, device information, and browsing behavior to improve our services."
                />
              </StyledListItem>
            </List>
          </StyledSection>

          <StyledSection>
            <Typography variant="h5">3. How We Use Your Information</Typography>
            <Typography>We use the information we collect for several purposes, including:</Typography>
            <List sx={{ ml: 0, pl: 0 }}>
              <StyledListItem>
                <StyledListItemText primary="Processing and delivering your orders accurately and promptly." />
              </StyledListItem>
              <StyledListItem>
                <StyledListItemText primary="Improving and personalizing your experience on FoodieFinds." />
              </StyledListItem>
              <StyledListItem>
                <StyledListItemText primary="Communicating with you about orders, promotions, and offers (you can opt-out anytime)." />
              </StyledListItem>
              <StyledListItem>
                <StyledListItemText primary="Ensuring legal compliance and resolving any disputes." />
              </StyledListItem>
            </List>
          </StyledSection>

          <StyledSection>
            <Typography variant="h5">4. How We Protect Your Information</Typography>
            <Typography>We adopt stringent security measures to protect your personal data from unauthorized access or disclosure:</Typography>
            <List sx={{ ml: 0, pl: 0 }}>
              <StyledListItem>
                <StyledListItemText primary="We use SSL encryption to secure sensitive data." />
              </StyledListItem>
              <StyledListItem>
                <StyledListItemText primary="Your payment information is processed through trusted and secure payment gateways." />
              </StyledListItem>
              <StyledListItem>
                <StyledListItemText primary="We implement industry-standard security protocols and regularly audit our systems to ensure they are secure." />
              </StyledListItem>
            </List>
          </StyledSection>

          <StyledSection>
            <Typography variant="h5">5. Sharing Your Information</Typography>
            <Typography>We respect your privacy and do not sell your personal data. However, we may share your information in the following cases:</Typography>
            <List sx={{ ml: 0, pl: 0 }}>
              <StyledListItem>
                <StyledListItemText primary="With third-party service providers (payment processors, delivery services) to complete your orders." />
              </StyledListItem>
              <StyledListItem>
                <StyledListItemText primary="To comply with legal obligations or to protect our legal rights." />
              </StyledListItem>
            </List>
          </StyledSection>

          <StyledSection>
            <Typography variant="h5">6. Cookies and Tracking Technologies</Typography>
            <Typography>
              We use cookies and similar technologies to enhance your experience. Cookies help us personalize content, analyze traffic, and provide a more customized service.
            </Typography>
            <Typography sx={{ mt: 2 }}>
              You can control cookie settings through your browser. However, disabling cookies may limit some features of our website.
            </Typography>
          </StyledSection>

          <StyledSection>
            <Typography variant="h5">7. Your Rights and Choices</Typography>
            <Typography>Depending on your location, you may have the following rights regarding your personal information:</Typography>
            <List sx={{ ml: 0, pl: 0 }}>
              <StyledListItem>
                <StyledListItemText 
                  primary={<Typography component="span" fontWeight="bold" sx={{ ml: 0, pl: 0 }}>Access:</Typography>}
                  secondary="Request a copy of the personal data we hold about you."
                />
              </StyledListItem>
              <StyledListItem>
                <StyledListItemText 
                  primary={<Typography component="span" fontWeight="bold" sx={{ ml: 0, pl: 0 }}>Correction:</Typography>}
                  secondary="Update any inaccurate or incomplete information."
                />
              </StyledListItem>
              <StyledListItem>
                <StyledListItemText 
                  primary={<Typography component="span" fontWeight="bold" sx={{ ml: 0, pl: 0 }}>Deletion:</Typography>}
                  secondary="Request the deletion of your personal information."
                />
              </StyledListItem>
              <StyledListItem>
                <StyledListItemText 
                  primary={<Typography component="span" fontWeight="bold" sx={{ ml: 0, pl: 0 }}>Opt-Out:</Typography>}
                  secondary="Opt out of marketing emails by following the instructions in our emails."
                />
              </StyledListItem>
            </List>
            <Typography sx={{ mt: 2 }}>
              If you wish to exercise any of these rights, please contact us at <Link href="mailto:contact@foodiefinds.com" color="secondary">contact@foodiefinds.com</Link>.
            </Typography>
          </StyledSection>

          <StyledSection>
            <Typography variant="h5">8. Third-Party Websites</Typography>
            <Typography>
              Our website may contain links to third-party websites. Please note that we are not responsible for their privacy practices. We recommend reviewing the privacy policies of those websites before providing any personal data.
            </Typography>
          </StyledSection>

          <StyledSection>
            <Typography variant="h5">9. Children's Privacy</Typography>
            <Typography>
              FoodieFinds does not knowingly collect personal data from individuals under the age of 13. If we discover that we have inadvertently collected such data, we will take steps to delete it immediately.
            </Typography>
          </StyledSection>

          <StyledSection>
            <Typography variant="h5">10. Changes to This Privacy Policy</Typography>
            <Typography>
              We may update this Privacy Policy to reflect changes in our practices or for legal reasons. We will post any changes on this page and update the "Effective Date" at the top of the page.
            </Typography>
          </StyledSection>

          <StyledSection>
            <Typography variant="h5">11. Contact Us</Typography>
            <Typography>If you have any questions about this Privacy Policy or wish to exercise your rights, feel free to contact us:</Typography>
            
            <ContactCard>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom sx={{ color: '#ff6600', fontWeight: 600 }}>
                    FoodieFinds
                  </Typography>
                  <Divider sx={{ mb: 3, width: '50px', height: '3px', backgroundColor: '#ff6600' }} />
                  
                  <ContactItem icon={<EmailIcon />}>
                    Email: <Link href="mailto:contact@foodiefinds.com" color="secondary">contact@foodiefinds.com</Link>
                  </ContactItem>
                  
                  <ContactItem icon={<PhoneIcon />}>
                    Phone: +1-800-123-4567
                  </ContactItem>
                  
                  <ContactItem icon={<LocationOnIcon />}>
                    Address: 123 Culinary Avenue, Foodie City, FC 12345
                  </ContactItem>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Box 
                    sx={{ 
                      height: '100%', 
                      minHeight: '200px',
                      backgroundColor: '#f2f2f2',
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      p: 2
                    }}
                  >
                    <Typography variant="body2" align="center" color="textSecondary">
                      We value your feedback and are always here to help with any questions or concerns regarding your privacy.
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </ContactCard>
          </StyledSection>
          
          {/* Last updated info */}
          <Box sx={{ textAlign: 'center', py: 4, opacity: 0.7 }}>
            <Typography variant="body2">
              Last Updated: April 2023
            </Typography>
          </Box>
        </StyledContainer>
      </Box>
    </Fade>
  );
};

export default PrivacyPolicy;
