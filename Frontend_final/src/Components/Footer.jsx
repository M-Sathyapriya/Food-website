import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  List,
  ListItem,
  Link,
  Divider,
  IconButton,
  styled,
} from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import YouTubeIcon from "@mui/icons-material/YouTube";

// Styled components for social media icons
const SocialIconButton = styled(IconButton)(({ theme, socialtype }) => ({
  width: 50,
  height: 50,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  borderRadius: "50%",
  transition: "all 0.3s ease",
  background: "white",
  border: `3px solid ${
    socialtype === "whatsapp"
      ? "#25D366"
      : socialtype === "instagram"
      ? "#E1306C"
      : socialtype === "facebook"
      ? "#1877F2"
      : socialtype === "linkedin"
      ? "#0077B5"
      : socialtype === "youtube"
      ? "#FF0000"
      : "transparent"
  }`,
  "&:hover": {
    transform: "translateY(-10px)",
    background:
      socialtype === "whatsapp"
        ? "#25D366"
        : socialtype === "instagram"
        ? "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)"
        : socialtype === "facebook"
        ? "#1877F2"
        : socialtype === "linkedin"
        ? "#0077B5"
        : socialtype === "youtube"
        ? "#FF0000"
        : "transparent",
    "& .MuiSvgIcon-root": {
      color: "white",
    },
  },
}));

// Dynamic data for footer sections
const footerData = {
  about: [
    { text: "Blog", href: "mainfood.html" },
    { text: "Who We Are", href: "/about" },
    { text: "Privacy Policy", href: "/privacypolicy" },
    { text: "Terms & Conditions", href: "/termsandconditions" },
    { text: "Return and Refund Policy", href: "/ReturnRefund" },
    { text: "FAQ", href: "/faq" },
  ],
  services: [
    { text: "Restaurant Listings", href: "#" },
    { text: "Food Delivery", href: "#" },
    { text: "Recipe Finder", href: "#" },
    { text: "Gift Cards", href: "#" },
  ],
  businesses: [
    { text: "Partner With Us", href: "#" },
    { text: "Advertise", href: "#" },
    { text: "Manage Your Listing", href: "#" },
  ],
  socialIcons: [
    { type: "whatsapp", icon: <WhatsAppIcon /> },
    { type: "instagram", icon: <InstagramIcon /> },
    { type: "facebook", icon: <FacebookIcon /> },
    { type: "linkedin", icon: <LinkedInIcon /> },
    { type: "youtube", icon: <YouTubeIcon /> },
  ],
};

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#f5f5f5",
        py: 5,
        width: "100%",
        fontSize: "14px",
        color: "#666",
      }}
    >
      <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Box mb={1}>
            <img
              src="https://media.istockphoto.com/id/1435983029/vector/food-delivery-logo-images.jpg?s=612x612&w=0&k=20&c=HXPxcjOxUiW4pMW1u9E0k2dJYQOU37a_0qZAy3so8fY="
              alt="FoodieFinds Logo"
              style={{ width: "100px" }}
            />
          </Box>
          <Typography variant="body2" sx={{ mt: 1, fontFamily: "Poppins" }}>
            @2025 Foodie Finds
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Typography
            variant="h6"
            sx={{
              fontSize: "18px",
              fontWeight: 700,
              mb: 1.5,
              color: "black",
              textAlign: "left",
              fontFamily: "Poppins",
            }}
          >
            About FoodieFinds
          </Typography>
          <List sx={{ p: 0 }}>
            {footerData.about.map((item, index) => (
              <ListItem key={index} sx={{ p: 0, mb: 1.25 }}>
                <Link
                  href={item.href}
                  underline="none"
                  sx={{ color: "#333", "&:hover": { color: "#e55347" } }}
                >
                  {item.text}
                </Link>
              </ListItem>
            ))}
          </List>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Typography
            variant="h6"
            sx={{
              fontSize: "18px",
              fontWeight: 700,
              mb: 1.5,
              color: "black",
              textAlign: "left",
              fontFamily: "Poppins",
            }}
          >
            Our Services
          </Typography>
          <List sx={{ p: 0 }}>
            {footerData.services.map((item, index) => (
              <ListItem key={index} sx={{ p: 0, mb: 1.25 }}>
                <Link
                  href={item.href}
                  underline="none"
                  sx={{ color: "#333", "&:hover": { color: "#e55347" } }}
                >
                  {item.text}
                </Link>
              </ListItem>
            ))}
          </List>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Typography
            variant="h6"
            sx={{
              fontSize: "18px",
              fontWeight: 700,
              mb: 1.5,
              color: "black",
              textAlign: "left",
              fontFamily: "Poppins",
            }}
          >
            For Businesses
          </Typography>
          <List sx={{ p: 0 }}>
            {footerData.businesses.map((item, index) => (
              <ListItem key={index} sx={{ p: 0, mb: 1.25 }}>
                <Link
                  href={item.href}
                  underline="none"
                  sx={{ color: "#333", "&:hover": { color: "#e55347" } }}
                >
                  {item.text}
                </Link>
              </ListItem>
            ))}
          </List>
        </Grid>
      </Grid>

      <Divider sx={{ my: 3 }} />

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: "center", // Align content in the center
          gap: { xs: 2, sm: 0 },
          m: "0px 100px", // Optional: add margin top to provide some space between sections
        }}
      >
        {/* Social media icons */}
        <Box
          sx={{
            display: "flex",
            gap: 2.5,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {footerData.socialIcons.map((iconData, index) => (
            <SocialIconButton
              key={index}
              socialtype={iconData.type}
              aria-label={iconData.type}
            >
              {iconData.icon}
            </SocialIconButton>
          ))}
        </Box>

        {/* Copyright text */}
        <Typography variant="body2" sx={{ mt: { xs: 2, sm: 0 } }}>
          © 2025 FoodieFinds.com. All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
