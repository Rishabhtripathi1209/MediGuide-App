import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from '../api/axios';
import { Container, Typography, Button, Box } from '@mui/material';

export default function DoctorProfile() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);

  useEffect(() => {
    axios.get(`/doctors/${id}/`)
      .then(res => setDoctor(res.data))
      .catch(err => console.error('Error fetching doctor:', err));
  }, [id]);

  if (!doctor) return <Container>Loading...</Container>;

  return (
    <Container sx={{ mt: 5 }}>
      {doctor.photo && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
          <img
            src={doctor.photo}
            alt={`${doctor.name}'s profile`}
            style={{ maxHeight: '240px', borderRadius: '8px' }}
          />
        </Box>
      )}

      <Typography variant="h4">{doctor.name}</Typography>
      <Typography variant="h6">{doctor.specialization}</Typography>
      <Typography variant="body1">Experience: {doctor.experience} years</Typography>
      <Typography variant="body2" sx={{ mt: 2 }}>{doctor.bio}</Typography>

      <Button
        variant="contained"
        sx={{ mt: 3 }}
        component={Link}
        to={`/book/${doctor.id}`}
      >
        Book Appointment
      </Button>
    </Container>
  );
}
