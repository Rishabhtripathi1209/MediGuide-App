import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from '../api/axios';
import { Container, TextField, Button, Typography } from '@mui/material';

export default function BookAppointment() {
  const { doctorId } = useParams();
  const [date, setDate] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  const handleSubmit = async () => {
    try {
      const response = await axios.post('/book/', {
        doctor_id: doctorId,
        date,
      });
      setConfirmation(response.data.message || 'Appointment booked!');
    } catch (error) {
      console.error('Booking error:', error);
    }
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h5">Book Appointment</Typography>
      <TextField
        type="date"
        fullWidth
        value={date}
        onChange={(e) => setDate(e.target.value)}
        sx={{ mt: 2 }}
      />
      <Button variant="contained" onClick={handleSubmit} sx={{ mt: 2 }}>
        Confirm Booking
      </Button>

      {confirmation && (
        <Typography variant="body1" sx={{ mt: 3 }}>{confirmation}</Typography>
      )}
    </Container>
  );
}
