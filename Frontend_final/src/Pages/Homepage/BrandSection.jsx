import React from 'react';
import { Grid, Typography, Card, styled, Box } from '@mui/material';
import SSlogo from './../../Assets/SS.png';
import starbucks from './../../Assets/Starbucks.png';

// Styled Components
const RoundBrandCard = styled(Card)(({ theme }) => ({
  width: 120,
  height: 160,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  cursor: 'pointer',
  backgroundColor: 'transparent',
  boxShadow: 'none',
  '&:hover': {
    transform: 'translateY(-4px)'
  },
  transition: 'all 0.3s ease'
}));

const RoundImage = styled('div')(({ theme }) => ({
  width: 80,
  height: 80,
  borderRadius: '50%',
  backgroundColor: 'white',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  '&:hover': {
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
  }
}));

const BrandSection = () => {
  const brands = [
    {
      id: 1,
      name: 'SS Hyderabad Biryani',
      image: SSlogo,
      link: 'https://www.sshyderabadibiryani.com'
    },
    {
      id: 2,
      name: 'KFC',
      image: 'https://b.zmtcdn.com/data/brand_creatives/logos/466f8fc74274145f3b21795c3d21816d_1589433692.png',
      link: 'https://online.kfc.co.in'
    },
    {
      id: 3,
      name: 'McDonald\'s',
      image: 'https://b.zmtcdn.com/data/brand_creatives/logos/3d80cb89fca9e212f7dab2c1914ebd8f_1643983621.png',
      link: 'https://www.mcdonalds.com'
    },
    {
      id: 4,
      name: 'Domino\'s',
      image: 'https://b.zmtcdn.com/data/brand_creatives/logos/1a985408ca7ad8fd097f2c47db9c5cb6_1611252699.png',
      link: 'https://www.dominos.co.in'
    },
    {
      id: 5,
      name: 'Pizza Hut',
      image: 'https://b.zmtcdn.com/data/brand_creatives/logos/c38f7540bcc5a38e918856ac06409056_1504531339.png',
      link: 'https://www.pizzahut.co.in'
    },
    {
      id: 6,
      name: 'Burger King',
      image: 'https://b.zmtcdn.com/data/brand_creatives/logos/6a11fd0f30c9fd9ceaff2f5b21f61d23_1617187857.png',
      link: 'https://www.burgerking.in'
    },
    {
      id: 7,
      name: 'Subway',
      image: 'https://b.zmtcdn.com/data/brand_creatives/logos/08da44392a73e7e9db7be1e47863f07d_1605502636.png',
      link: 'https://www.subway.com'
    },
    {
      id: 8,
      name: 'Starbucks',
      image: starbucks,
      link: 'https://www.starbucks.in'
    }
  ];

  return (
    <Box sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', mb: 3, fontFamily: 'Poppins' }}>
        Top brands for you
      </Typography>
      <Grid
        container
        sx={{
          display: 'flex',
          justifyContent: 'center',
          overflowX: 'auto',
          flexWrap: 'nowrap',
          pb: 2,
          '&::-webkit-scrollbar': {
            display: 'none'
          },
          scrollbarWidth: 'none',
          gap: 5,
        }}
      >
        {brands.map((brand) => (
          <Grid item key={brand.id} mt={4}>
            <RoundBrandCard onClick={() => window.open(brand.link, '_blank')}>
              <RoundImage>
                <img
                  src={brand.image}
                  alt={brand.name}
                  style={{
                    width: '60px',
                    height: '60px',
                    objectFit: 'contain'
                  }}
                />
              </RoundImage>
              <Typography variant="body1" sx={{ mt: 1, textAlign: 'center', fontFamily: 'Poppins', fontWeight: 800 }}>
                {brand.name}
              </Typography>
            </RoundBrandCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default BrandSection;
