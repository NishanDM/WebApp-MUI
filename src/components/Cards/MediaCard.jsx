import * as React from 'react';
import { useState } from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import SimpleAlert from '../Other/SimpleAlert';
import ShareForm from '../Other/ShareForm';

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 300,
  bgcolor: 'background.paper',
  borderRadius: 10,
  boxShadow: 24,
  p: 4,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',

  button: {
    width: '30%',
    textAlign: 'center',
    borderRadius: '8px',
    backgroundColor: '#1976d2',
    color: 'white',
  }
};

export default function MediaCard() {
  const [showAlert, setShowAlert] = useState(false);
  const [openShareForm, setOpenShareForm] = useState(false);
  const handleLearnMoreClick = () => {
    setShowAlert(true);
  };

  const handleClose = () => {
    setShowAlert(false);
  };

  return (
    <>
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia
          sx={{ height: 140 }}
          image="https://mui.com/static/images/cards/contemplative-reptile.jpg"
          title="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            Lizard
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Lizards are a widespread group of squamate reptiles, with over 6,000
            species, ranging across all continents except Antarctica
          </Typography>
        </CardContent>
        <CardActions>
          <Button size="small" onClick={() => setOpenShareForm(true)}>Share</Button>
          <Button size="small" onClick={handleLearnMoreClick}>
            Learn More
          </Button>
        </CardActions>
      </Card>

      {/* Modal for SimpleAlert */}
      <Modal
        open={showAlert}
        onClose={handleClose}
        aria-labelledby="alert-modal-title"
        aria-describedby="alert-modal-description"
      >
        <Box sx={modalStyle}>
          <SimpleAlert />
          <Button onClick={handleClose} sx={{ mt: 2 }}>
            Close
          </Button>
        </Box>
      </Modal>
      <ShareForm open={openShareForm} handleClose={() => setOpenShareForm(false)} />
    </>
  );
}
