import React from 'react';
import {
  Box,
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  styled,
  Paper,
  Divider
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Faqsection from './Faqsection';

const MainContainer = styled(Container)(({ theme }) => ({
  margin: '40px auto',
  padding: '0',
  [theme.breakpoints.down('md')]: {
    margin: '20px auto',
  },
}));

const ContentContainer = styled(Paper)(({ theme }) => ({
  display: 'flex',
  backgroundColor: 'white',
  borderRadius: '16px',
  boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
  overflow: 'hidden',
  maxHeight: '700px',
  [theme.breakpoints.down('md')]: {
    flexDirection: 'column',
    maxHeight: 'none',
  },
}));

const FAQSection = styled(Box)(({ theme }) => ({
  flex: 1,
  padding: '30px',
  overflowY: 'auto',
  '&::-webkit-scrollbar': {
    width: '8px',
  },
  '&::-webkit-scrollbar-track': {
    background: '#f1f1f1',
    borderRadius: '10px',
  },
  '&::-webkit-scrollbar-thumb': {
    background: '#e55347',
    borderRadius: '10px',
  },
  '&::-webkit-scrollbar-thumb:hover': {
    background: '#d13c30',
  },
  [theme.breakpoints.down('md')]: {
    padding: '20px',
  },
}));

const StyledAccordion = styled(Accordion)(({ theme }) => ({
  margin: '12px 0',
  boxShadow: '0 3px 10px rgba(0,0,0,0.08)',
  borderRadius: '12px !important',
  overflow: 'hidden',
  border: '1px solid #f0f0f0',
  transition: 'all 0.3s ease',
  '&:before': {
    display: 'none',
  },
  '&.Mui-expanded': {
    margin: '16px 0',
    boxShadow: '0 6px 15px rgba(229, 83, 71, 0.15)',
  },
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: '0 6px 15px rgba(229, 83, 71, 0.15)',
  },
}));

const QuestionTypography = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  fontSize: '16px',
  color: '#333',
  [theme.breakpoints.down('md')]: {
    fontSize: '15px',
  },
}));

const AnswerTypography = styled(Typography)(({ theme }) => ({
  fontSize: '15px',
  color: '#555',
  lineHeight: 1.6,
  [theme.breakpoints.down('md')]: {
    fontSize: '14px',
  },
}));

const PageTitle = styled(Typography)(({ theme }) => ({
  fontSize: '32px',
  fontWeight: 700,
  marginBottom: '24px',
  position: 'relative',
  display: 'inline-block',
  color: '#333',
  '&:after': {
    content: '""',
    position: 'absolute',
    bottom: '-8px',
    left: '0',
    width: '80px',
    height: '4px',
    background: '#e55347',
    borderRadius: '2px',
  },
  [theme.breakpoints.down('md')]: {
    fontSize: '24px',
    marginBottom: '20px',
  },
}));

const faqData = [
  {
    question: "How do I sign up?",
    answer: "You can register by clicking on the \"Sign Up\" button at the top right corner of the homepage. Fill in your details, review the terms and conditions, and create your account."
  },
  {
    question: "Are there any registration fees?",
    answer: "No, creating an account is absolutely free!"
  },
  {
    question: "How do I place an order?",
    answer: "Browse the menu, add items to your cart, and proceed to checkout. Choose your delivery address, payment method, and confirm your order."
  },
  {
    question: "What are the delivery charges?",
    answer: "Delivery charges vary depending on your location and order amount. Orders above ₹500 are eligible for free delivery."
  },
  {
    question: "Can I cancel my order?",
    answer: "Yes, you can cancel your order within 10 minutes of placing it through the \"My Orders\" section of your account."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept multiple payment methods including credit/debit cards, UPI, net banking, and cash on delivery. All online payments are processed through secure payment gateways."
  },
  {
    question: "Do you offer any special dietary options?",
    answer: "Yes, we offer various dietary options including vegetarian, vegan, gluten-free, and low-calorie meals. You can use filters on our menu to find dishes that match your dietary preferences."
  }
];

const FAQPage = () => {
  return (
    
    <Box sx={{ 
      background: '#f8f8f8',
      minHeight: '100vh', 
      padding: { xs: '15px', sm: '30px', md: '40px' },
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      
     
      <MainContainer maxWidth="lg">
      <Faqsection/> 
        <ContentContainer elevation={10}>
          <FAQSection>
            <PageTitle variant="h4" component="h1">
              Frequently Asked Questions
            </PageTitle>
            
            <Typography 
              variant="body1" 
              sx={{ 
                mb: 4, 
                color: '#666', 
                fontSize: '16px',
                maxWidth: '90%'
              }}
            >
              Find answers to common questions about our services, ordering process, and policies.
            </Typography>
            
            {faqData.map((faq, index) => (
              <StyledAccordion 
                key={index} 
                disableGutters
                elevation={0}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon sx={{ color: '#e55347' }} />}
                  aria-controls={`panel${index}-content`}
                  id={`panel${index}-header`}
                  sx={{ 
                    padding: '16px 20px',
                    '&.Mui-expanded': {
                      backgroundColor: 'rgba(229, 83, 71, 0.05)',
                    }
                  }}
                >
                  <QuestionTypography>{faq.question}</QuestionTypography>
                </AccordionSummary>
                <Divider sx={{ opacity: 0.6 }} />
                <AccordionDetails sx={{ padding: '20px', backgroundColor: '#fafafa' }}>
                  <AnswerTypography>{faq.answer}</AnswerTypography>
                </AccordionDetails>
              </StyledAccordion>
            ))}
            
            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
              <Typography variant="body2" sx={{ color: '#777', fontStyle: 'italic' }}>
                Can't find what you're looking for? Contact our support team.
              </Typography>
            </Box>
          </FAQSection>
        </ContentContainer> 
      </MainContainer>
    </Box>
  );
};

export default FAQPage;
