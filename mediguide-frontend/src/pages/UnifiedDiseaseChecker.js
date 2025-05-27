import React, { useState } from 'react';
import {
  Container, Typography, Button, TextField, Card, CardContent,
  CardMedia, CircularProgress, Modal, Box
} from '@mui/material';
import axios from '../api/axios';
import diseaseInfo from '../data/disease_info.json';

export default function UnifiedDiseaseChecker() {
  const [symptoms, setSymptoms] = useState('');
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    setImage(file);
    setPreviewUrl(URL.createObjectURL(file));
    triggerPrediction(file);
  };

  const triggerPrediction = async (imageFile) => {
    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append('image', imageFile);

    try {
      const response = await axios.post('/predict-image/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setResult(response.data);
    } catch (error) {
      console.error(error);
      setResult({ predicted_class: 'Error', confidence: 0 });
    } finally {
      setLoading(false);
    }
  };

  const getGuidance = (disease) => diseaseInfo[disease] || null;

  const modalStyle = {
    position: 'absolute', top: '50%', left: '50%',
    transform: 'translate(-50%, -50%)',
    bgcolor: 'background.paper', boxShadow: 24, p: 4, borderRadius: 2
  };

  return (
    <Container sx={{ mt: 4, textAlign: 'center' }}>
      <Typography variant="h5" gutterBottom>
        AI Disease Checker (Symptom + Image)
      </Typography>

      <TextField
        label="Enter symptoms (comma separated)"
        variant="outlined"
        fullWidth
        value={symptoms}
        onChange={(e) => setSymptoms(e.target.value)}
        sx={{ mb: 3 }}
      />

      <Button variant="contained" component="label" sx={{ mb: 2 }}>
        Upload Image
        <input type="file" hidden onChange={handleImageChange} />
      </Button>

      {loading && <CircularProgress sx={{ display: 'block', mx: 'auto', mt: 2 }} />}

      {result && (
        <Card sx={{ mt: 3, maxWidth: 500, mx: 'auto', boxShadow: 5 }}>
          {previewUrl && (
            <CardMedia
              component="img"
              height="200"
              image={previewUrl}
              alt="Uploaded preview"
            />
          )}
          <CardContent>
            <Typography variant="h6" color="primary">
              Prediction: {result.predicted_class} (Confidence: {(result.confidence * 100).toFixed(1)}%)
            </Typography>

            {getGuidance(result.predicted_class) ? (
              <>
                <Typography sx={{ mt: 2 }}><strong>Treatment:</strong> {getGuidance(result.predicted_class).treatment}</Typography>

                <Typography sx={{ mt: 2 }}><strong>What to do:</strong></Typography>
                <ul style={{ textAlign: 'left' }}>
                  {getGuidance(result.predicted_class).do.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>

                <Typography sx={{ mt: 2 }}><strong>What not to do:</strong></Typography>
                <ul style={{ textAlign: 'left' }}>
                  {getGuidance(result.predicted_class).dont.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>

                <Button variant="outlined" sx={{ mt: 2 }} onClick={() => setShowModal(true)}>
                  Consult a Doctor
                </Button>
              </>
            ) : (
              <Typography color="error" sx={{ mt: 2 }}>
                No additional guidance found for this disease.
              </Typography>
            )}
          </CardContent>
        </Card>
      )}

      <Modal open={showModal} onClose={() => setShowModal(false)}>
        <Box sx={modalStyle}>
          <Typography variant="h6">Consult a Doctor</Typography>
          <Button variant="contained" sx={{ mt: 2 }} href="/book/1">
            Go to Booking
          </Button>
        </Box>
      </Modal>
    </Container>
  );
}
