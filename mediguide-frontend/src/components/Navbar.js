import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Dialog, DialogTitle, DialogContent } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const navigate = useNavigate();

  const handleDialogClose = () => setDialogOpen(false);
  const handleSelect = (type) => {
    setDialogOpen(false);
    navigate(`/${type}-checker`);
  };

  return (
    <>
      <AppBar position="static" color="primary">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            MediGuide
          </Typography>
          <Box>
            <Button color="inherit" component={Link} to="/">Home</Button>
            <Button color="inherit" onClick={() => setDialogOpen(true)}>Disease Checker</Button>
            <Button color="inherit" component={Link} to="/doctors">Find Doctors</Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Dialog open={dialogOpen} onClose={handleDialogClose}>
        <DialogTitle>Select Checker Type</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          <Button variant="contained" onClick={() => handleSelect('symptom')}>Symptom Based</Button>
          <Button variant="contained" onClick={() => handleSelect('image')}>Image Based</Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
