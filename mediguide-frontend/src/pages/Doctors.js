import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import { Container, Grid, Typography } from '@mui/material';
import DoctorCard from '../components/DoctorCard';

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    axios.get('/doctors/')
      .then(res => setDoctors(res.data))
      .catch(err => console.error('Error fetching doctors:', err));
  }, []);

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h5" gutterBottom>Available Doctors</Typography>
      <Grid container spacing={3}>
        {doctors.map(doctor => (
          <Grid item xs={12} sm={6} md={4} key={doctor.id}>
            <DoctorCard doctor={doctor} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
