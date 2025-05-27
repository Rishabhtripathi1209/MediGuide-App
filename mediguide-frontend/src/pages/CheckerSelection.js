import React from 'react';
import { Card, CardContent, Typography, Button, Grid, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function CheckerSelection() {
  const navigate = useNavigate();

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Choose How You Want to Check Disease
      </Typography>
      <Grid container spacing={4} justifyContent="center">
        <Grid item xs={12} md={5}>
          <Card sx={{ boxShadow: 5 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Symptom-Based Checker
              </Typography>
              <Typography variant="body2">
                Enter your symptoms manually to get a list of possible diseases.
              </Typography>
              <Button
                variant="contained"
                sx={{ mt: 2 }}
                onClick={() => navigate('/symptom-checker')}
              >
                Use Symptom Checker
              </Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={5}>
          <Card sx={{ boxShadow: 5 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                AI Image-Based Checker
              </Typography>
              <Typography variant="body2">
                Upload an image to let our AI identify potential skin conditions.
              </Typography>
              <Button
                variant="contained"
                sx={{ mt: 2 }}
                onClick={() => navigate('/image-checker')}
              >
                Use AI Image Checker
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}
