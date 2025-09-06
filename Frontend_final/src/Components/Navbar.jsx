import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Avatar from "@mui/material/Avatar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Logo from "../Assets/Logo.png";

const navItems = [
  { label: "Home", link: "/" },
  { label: "Contact", link: "/contact" },
  { label: "About Us", link: "/about" },
  { label: "Admin Panel", link: "/adminpanel" },
  { label: "Login", link: "/login" },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [loggedIn, setLoggedIn] = React.useState(true); // Replace with real auth
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const handleAvatarClick = (event) => setAnchorEl(event.currentTarget);

  const handleCloseMenu = () => setAnchorEl(null);

  const handleLogout = () => {
    // Clear token or user info here
    localStorage.removeItem("token");
    setLoggedIn(false);
    handleCloseMenu();
  };

  React.useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 2,
        }}
      >
        <img src={Logo} alt="Logo" style={{ marginRight: 8 }} />
        <Typography variant="h6" sx={{ fontWeight: "bold", color: "#f15928" }}>
          FoodieFinds
        </Typography>
      </Box>
      <List>
        {navItems.map((item) => {
          if (item.label === "Login" && loggedIn) {
            return (
              <ListItem key="profile" disablePadding>
                <ListItemButton component="a" href="/profile">
                  <Avatar
                    src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                    alt="Unknown User"
                  />
                  <ListItemText primary="Profile" />
                </ListItemButton>
              </ListItem>
            );
          }
          return (
            <ListItem key={item.label} disablePadding>
              <ListItemButton
                component="a"
                href={item.link}
                sx={{
                  textAlign: "left",
                  color: "black",
                  "&:hover": { color: "#f15928" },
                }}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        position="fixed"
        elevation={isScrolled ? 4 : 0}
        sx={{
          backgroundColor: isScrolled ? "#ffffff" : "transparent",
          color: isScrolled ? "black" : "white",
          transition: "background-color 0.3s ease, color 0.3s ease",
          boxShadow: isScrolled ? 1 : "none",
          zIndex: 1300,
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
            {/* Logo */}
            <Box
              component="a"
              href="/"
              sx={{
                display: "flex",
                alignItems: "center",
                textDecoration: "none",
              }}
            >
              <img
                src={Logo}
                alt="Logo"
                style={{ height: 40, marginRight: 8 }}
              />
              <Typography
                variant="h6"
                sx={{
                  fontWeight: "bold",
                  fontFamily: "Poppins",
                  color: "#f15928",
                  display: { xs: "none", sm: "block" },
                }}
              >
                FoodieFinds
              </Typography>
            </Box>

            {/* Desktop Navigation */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                gap: 2,
                alignItems: "center",
              }}
            >
              {navItems.map((item) => {
                if (item.label === "Login" && loggedIn) return null;
                return (
                  <Button
                    key={item.label}
                    href={item.link}
                    sx={{
                      fontFamily: "Poppins",
                      fontWeight: 900,
                      fontSize: "19px",
                      color: isScrolled ? "black" : "white",
                      textTransform: "none",
                      "&:hover": {
                        color: "#f15928",
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}

              {loggedIn && (
                <>
                  <IconButton onClick={handleAvatarClick}>
                  <Avatar src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="Unknown User" />
                  </IconButton>
                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleCloseMenu}
                    anchorOrigin={{
                      vertical: "bottom",
                      horizontal: "right",
                    }}
                    transformOrigin={{
                      vertical: "top",
                      horizontal: "right",
                    }}
                  >
                    <MenuItem
                      onClick={handleCloseMenu}
                      component="a"
                      href="/profile"
                    >
                      Profile
                    </MenuItem>
                    <MenuItem onClick={handleLogout}>Logout</MenuItem>
                  </Menu>
                </>
              )}
            </Box>

            {/* Hamburger Icon */}
            <Box sx={{ display: { xs: "block", md: "none" } }}>
              <IconButton onClick={handleDrawerToggle}>
                <MenuIcon sx={{ color: isScrolled ? "black" : "white" }} />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{ display: { xs: "block", md: "none" } }}
      >
        {drawer}
      </Drawer>
    </>
  );
}

export default Navbar;
