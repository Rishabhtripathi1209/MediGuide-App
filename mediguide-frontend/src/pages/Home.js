import React from 'react';
import { Container, Typography, Button, Grid, Box } from '@mui/material';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <Container sx={{ mt: 10 }}>
      <Grid container spacing={5} alignItems="center">
        <Grid item xs={12} md={6}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            Welcome to MediGuide
          </Typography>
          <Typography variant="h6" color="text.secondary" paragraph>
            Find trusted doctors, check your symptoms, and get personalized healthcare guidance instantly.
          </Typography>
          <Box sx={{ mt: 4 }}>
            <Button
              variant="contained"
              size="large"
              component={Link}
              to="/symptom-checker"
              sx={{ mr: 2 }}
            >
              Check Symptoms
            </Button>
            <Button
              variant="outlined"
              size="large"
              component={Link}
              to="/doctors"
            >
              Find Doctors
            </Button>
          </Box>
        </Grid>

        <Grid item xs={12} md={6}>
          <img
            src="/images/doctor-hero.png"
            alt="Healthcare Illustration"
            style={{ width: '100%', maxHeight: '400px', objectFit: 'contain' }}
          />
        </Grid>
      </Grid>
    </Container>
  );
}
