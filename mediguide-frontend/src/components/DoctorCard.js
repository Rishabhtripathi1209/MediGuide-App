import React from 'react';
import { Card, CardContent, Typography, Button, CardMedia } from '@mui/material';
import { Link } from 'react-router-dom';

export default function DoctorCard({ doctor }) {
  return (
    <Card>
      {doctor.photo && (
        <CardMedia
          component="img"
          height="380"
          image={doctor.photo}  // ✅ FIXED: use full URL directly
          alt={`${doctor.name}'s profile`}
        />
      )}
      <CardContent>
        <Typography variant="h6">{doctor.name}</Typography>
        <Typography variant="body2">{doctor.specialization}</Typography>
        <Typography variant="body2" color="textSecondary">{doctor.location}</Typography>
        <Button
          size="small"
          variant="outlined"
          component={Link}
          to={`/doctor/${doctor.id}`}
          sx={{ mt: 1 }}
        >
          View Profile
        </Button>
      </CardContent>
    </Card>
  );
}
