import React from 'react';
import { 
  Box, 
  Typography, 
  Container, 
  Grid, 
  Card, 
  CardContent, 
  CardMedia, 
  Paper, 
  Divider,
  styled
} from '@mui/material';
import aboutBg from './../../Assets/AboutBg.jpg';

// Styled components
const HeroSection = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  height: '500px',
  backgroundImage: `url(${aboutBg})`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center center',
  backgroundSize: 'cover',
}));

const HeroOverlay = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'white',
  textAlign: 'center',
}));

const MainContent = styled(Container)(({ theme }) => ({
  padding: theme.spacing(7.5, 12.5),
  textAlign: 'center',
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(5, 2.5),
  },
}));

const ContentContainer = styled(Container)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: theme.spacing(0, 12.5),
  [theme.breakpoints.down('md')]: {
    flexDirection: 'column',
    padding: theme.spacing(2.5),
  },
}));

const TextContent = styled(Box)(({ theme }) => ({
  maxWidth: '50%',
  [theme.breakpoints.down('md')]: {
    maxWidth: '100%',
    textAlign: 'center',
  },
}));

const ImageContent = styled(Box)(({ theme }) => ({
  maxWidth: '45%',
  [theme.breakpoints.down('md')]: {
    maxWidth: '100%',
    textAlign: 'center',
  },
}));

const Banner = styled(Box)(({ theme }) => ({
  display: 'flex',
  backgroundColor: '#ff6347',
  color: '#fff',
  textAlign: 'center',
  padding: theme.spacing(2.5),
  justifyContent: 'space-around',
  alignItems: 'center',
  marginTop: theme.spacing(5),
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
    gap: theme.spacing(2),
  },
}));

const BannerSection = styled(Box)(({ theme }) => ({
  flex: 1,
  padding: theme.spacing(0, 1.25),
  borderRight: '2px solid white',
  '&:last-child': {
    borderRight: 'none',
  },
  [theme.breakpoints.down('sm')]: {
    borderRight: 'none',
    borderBottom: '2px solid white',
    paddingBottom: theme.spacing(2),
    '&:last-child': {
      borderBottom: 'none',
    },
  },
}));

const InfoCard = styled(Paper)(({ theme }) => ({
  border: '2px solid #ffa500',
  borderRadius: '10px',
  width: '500px',
  padding: theme.spacing(2.5),
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
  textAlign: 'center',
  [theme.breakpoints.down('md')]: {
    width: '100%',
  },
}));

const TeamMemberCard = styled(Card)(({ theme }) => ({
  textAlign: 'center',
  backgroundColor: '#fff',
  padding: theme.spacing(2.5),
  borderRadius: '10px',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  transition: 'transform 0.3s',
  '&:hover': {
    transform: 'translateY(-10px)',
  },
}));

const OrangeLine = styled(Divider)(({ theme }) => ({
  width: '100%',
  height: '5px',
  backgroundColor: '#FF4500',
  margin: theme.spacing(2.5, 0),
}));

const AboutUs = () => {
  return (
    <Box>
      {/* Hero Section */}
      <HeroSection>
        <HeroOverlay>
          <Box className="hero-content">
            <Typography variant="h1" component="h1" sx={{ fontSize: { xs: '32px', md: '48px' }, fontWeight: 'bold' }}>
              About Us
            </Typography>
            <Typography variant="body1" sx={{ fontSize: { xs: '16px', md: '18px' }, mt: 1.25 }}>
              Home &gt; About Us
            </Typography>
          </Box>
        </HeroOverlay>
      </HeroSection>

      {/* Main Content Section */}
      <MainContent maxWidth="lg">
        <Typography 
          variant="h2" 
          component="h2" 
          sx={{ 
            fontSize: '36px', 
            color: '#ff9800', 
            fontWeight: 'bold', 
            mb: 2.5, 
            fontStyle: 'italic' 
          }}
        >
          Discover the Taste of Authenticity with FoodieFinds
        </Typography>
        <Typography 
          variant="h5" 
          component="p" 
          sx={{ 
            fontSize: '28px', 
            color: '#c44d34', 
            fontWeight: 'bold', 
            lineHeight: 1.5, 
            mb: 5 
          }}
        >
          Fresh ingredients. Bold flavors. Delivered with love.
        </Typography>
      </MainContent>

      {/* Content Section with Paragraph and Image */}
      <ContentContainer maxWidth="lg">
        <TextContent>
          <Typography 
            variant="body1" 
            sx={{ 
              fontSize: '18px', 
              lineHeight: 1.8, 
              color: '#555' 
            }}
          >
            At FoodieFinds, we're passionate about serving fresh, locally sourced dishes bursting with flavor. Our chefs carefully craft each meal using only the finest ingredients, ensuring every bite is a delicious experience. Whether you're in the mood for a comforting classic or a bold, adventurous flavor, we've got something to satisfy your cravings. We believe in quality, authenticity, and bringing people together through food. Experience the joy of great taste with every dish we serve.
          </Typography>
        </TextContent>

        <ImageContent>
          <Box 
            component="img" 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU2ChxBN9KGTySK6dTV1hmx087hZTa7NbY6g&s" 
            alt="Delicious Food"
            sx={{ 
              width: '100%', 
              height: '350px' 
            }}
          />
        </ImageContent>
      </ContentContainer>

      {/* Who We Are Section */}
      <Box sx={{ textAlign: 'center', color: '#ff6347', mb: 2.5, mt: 5 }}>
        <Typography variant="h1" component="h1" sx={{ fontSize: '36px', fontWeight: 'bold' }}>
          Who We Are
        </Typography>
      </Box>
      
      <Container maxWidth="lg" sx={{ lineHeight: 1.8, color: '#555', fontSize: '18px', px: 5 }}>
        <Typography variant="body1" paragraph>
          Welcome to <strong>Foodie Finds</strong>, where passion meets the plate. We are more than just a food delivery service — we are a team of culinary enthusiasts committed to bringing fresh, high-quality meals directly to your door.
        </Typography>
        <Typography variant="body1" paragraph>
          Our mission is to transform everyday dining into an unforgettable experience by offering a diverse menu of flavorful dishes made from locally sourced ingredients.
        </Typography>
        <Typography variant="body1" paragraph>
          Whether you're craving comfort food or exploring bold, new flavors, we promise to deliver excellence with every bite.
        </Typography>
        <Typography variant="body1" paragraph>
          At Foodie Finds, quality, authenticity, and customer satisfaction are at the heart of everything we do.
        </Typography>
      </Container>

      {/* Banner Section */}
      <Banner>
        <BannerSection>
          <Typography variant="h4" component="div" sx={{ fontSize: '2em', fontWeight: 'bold' }}>100+</Typography>
          <Typography variant="body1" sx={{ fontSize: '1em', mt: 0.625 }}>Delicious Recipes</Typography>
        </BannerSection>
        <BannerSection>
          <Typography variant="h4" component="div" sx={{ fontSize: '2em', fontWeight: 'bold' }}>50</Typography>
          <Typography variant="body1" sx={{ fontSize: '1em', mt: 0.625 }}>Organic Farms</Typography>
        </BannerSection>
        <BannerSection>
          <Typography variant="h4" component="div" sx={{ fontSize: '2em', fontWeight: 'bold' }}>20+</Typography>
          <Typography variant="body1" sx={{ fontSize: '1em', mt: 0.625 }}>Top Chefs on Board</Typography>
        </BannerSection>
        <BannerSection>
          <Typography variant="h4" component="div" sx={{ fontSize: '2em', fontWeight: 'bold' }}>10k+</Typography>
          <Typography variant="body1" sx={{ fontSize: '1em', mt: 0.625 }}>Happy Foodies</Typography>
        </BannerSection>
        <BannerSection>
          <Typography variant="h4" component="div" sx={{ fontSize: '2em', fontWeight: 'bold' }}>15%</Typography>
          <Typography variant="body1" sx={{ fontSize: '1em', mt: 0.625 }}>Seasonal Discounts</Typography>
        </BannerSection>
      </Banner>

      {/* Why Choose Us Section */}
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', p: 2.5, bgcolor: 'white', gap: 2.5 }}>
        <Box sx={{ textAlign: 'center', my: 2.5, color: '#555' }}>
          <Typography variant="h2" component="h2" sx={{ color: '#ff6347', mb: 1.25 }}>
            Why Choose Us?
          </Typography>
          <Typography variant="body1" sx={{ mx: 'auto', maxWidth: '600px', lineHeight: 1.6 }}>
            We bring the freshest farm produce directly to your doorstep. Our commitment to quality and affordability ensures that you get the best ingredients for your family meals. Plus, we're dedicated to sustainability, sourcing from local farms and reducing waste.
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2.5 }}>
          <InfoCard elevation={3}>
            <Typography variant="h2" component="h2" sx={{ color: '#ff6347', mb: 1.25 }}>
              Our Vision
            </Typography>
            <Typography variant="body1" paragraph sx={{ color: '#555', lineHeight: 1.6 }}>
              To redefine grocery shopping by creating an innovative online platform that offers a curated selection of fresh, organic, and gourmet food products. We envision a world where every household has access to nutritious and sustainable food options, delivered with convenience and care.
            </Typography>
            <Typography variant="body1" sx={{ color: '#555', lineHeight: 1.6 }}>
              Our vision extends beyond business—we aspire to contribute to a healthier planet by encouraging eco-friendly practices and reducing carbon footprints through sustainable packaging and local partnerships. We dream of becoming a global pioneer in connecting food enthusiasts with the flavors of nature and culture.
            </Typography>
          </InfoCard>

          <InfoCard elevation={3}>
            <Typography variant="h2" component="h2" sx={{ color: '#ff6347', mb: 1.25 }}>
              Our Mission
            </Typography>
            <Typography variant="body1" paragraph sx={{ color: '#555', lineHeight: 1.6 }}>
              Our mission is to empower communities by providing a seamless platform for accessing high-quality food products while supporting local farmers and small-scale producers. We aim to expand to 20+ cities, ensuring prompt and reliable delivery services for every corner of the country.
            </Typography>
            <Typography variant="body1" sx={{ color: '#555', lineHeight: 1.6 }}>
              We are committed to building a network that connects customers to authentic farm-to-fork experiences and educates them on the benefits of mindful eating. Through partnerships, technological innovations, and a relentless focus on excellence, we seek to bridge the gap between farm, food, and families everywhere.
            </Typography>
          </InfoCard>
        </Box>
      </Box>

      {/* Meet the Team Section */}
      <Box sx={{ textAlign: 'center', bgcolor: 'white', mt: 5 }}>
        <Container>
          <Typography variant="h2" component="h2" sx={{ fontSize: '2.5rem', mb: 3.75, color: '#ff6f61' }}>
            Meet the Team
          </Typography>
          
          <Grid 
            container 
            spacing={3} 
            justifyContent="center"
            sx={{ 
              display: 'grid',
              gridTemplateColumns: {
                xs: 'repeat(1, 1fr)',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(4, 1fr)'  // 4 cards per row
              },
              gap: 3
            }}>
            {/* Card 1 */}
            <TeamMemberCard>
              <CardMedia
                component="img"
                image="https://cdn.techinasia.com/wp-content/uploads/2016/01/DG3-1-720x574.png"
                alt="John Doe"
                sx={{ width: 150, height: 150, borderRadius: '50%', mx: 'auto', mb: 1.25, transition: 'transform 0.3s' }}
              />
              <CardContent>
                <Typography variant="h5" component="h3" sx={{ fontSize: '1.5rem', mb: 0.625, color: '#333' }}>
                  John Doe
                </Typography>
                <Typography variant="body1" sx={{ fontSize: '1rem', color: '#777' }}>
                  Managing Director & Group CEO
                </Typography>
              </CardContent>
            </TeamMemberCard>

            {/* Card 2 */}
            <TeamMemberCard>
              <CardMedia
                component="img"
                image="https://bl-i.thgim.com/public/incoming/40mcq4/article68367688.ece/alternates/FREE_1200/IMG_thumbnail_ROHIT_KAPO_2_1_4LBLPCHV.jpg"
                alt="Jane Smith"
                sx={{ width: 150, height: 150, borderRadius: '50%', mx: 'auto', mb: 1.25, transition: 'transform 0.3s' }}
              />
              <CardContent>
                <Typography variant="h5" component="h3" sx={{ fontSize: '1.5rem', mb: 0.625, color: '#333' }}>
                  Jane Smith
                </Typography>
                <Typography variant="body1" sx={{ fontSize: '1rem', color: '#777' }}>
                  Director and Head of Innovation
                </Typography>
              </CardContent>
            </TeamMemberCard>

            {/* Card 3 */}
            <TeamMemberCard>
              <CardMedia
                component="img"
                image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHUTg0EQdaA6aVlfdCSmfqIAqz433BpU_4Gw&s"
                alt="Mike Johnson"
                sx={{ width: 150, height: 150, borderRadius: '50%', mx: 'auto', mb: 1.25, transition: 'transform 0.3s' }}
              />
              <CardContent>
                <Typography variant="h5" component="h3" sx={{ fontSize: '1.5rem', mb: 0.625, color: '#333' }}>
                  Mike Johnson
                </Typography>
                <Typography variant="body1" sx={{ fontSize: '1rem', color: '#777' }}>
                  Chief Technology Officer
                </Typography>
              </CardContent>
            </TeamMemberCard>

            {/* Card 4 */}
            <TeamMemberCard>
              <CardMedia
                component="img"
                image="https://exchange4media.gumlet.io/news-photo/138979-big7.jpg"
                alt="Kanika Tiwari"
                sx={{ width: 150, height: 150, borderRadius: '50%', mx: 'auto', mb: 1.25, transition: 'transform 0.3s' }}
              />
              <CardContent>
                <Typography variant="h5" component="h3" sx={{ fontSize: '1.5rem', mb: 0.625, color: '#333' }}>
                  Kanika Tiwari
                </Typography>
                <Typography variant="body1" sx={{ fontSize: '1rem', color: '#777' }}>
                  CEO-Marketing Officer
                </Typography>
              </CardContent>
            </TeamMemberCard>
          </Grid>
        </Container>
      </Box>

      <OrangeLine />
    </Box>
  );
};

export default AboutUs;
