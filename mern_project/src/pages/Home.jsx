import React, { useState } from "react";
import { 
  Container, 
  Grid, 
  Typography, 
  Card, 
  CardContent, 
  CardMedia, 
  Button, 
  Box,
  TextField
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import balletImage from "../assets/images/ballet.jfif";
import hiphopImage from "../assets/images/hiphop.jfif";
import breakdanceImage from "../assets/images/breakdance.jfif";
import contemporaryImage from "../assets/images/contemporary.jfif";
import salsaImage from "../assets/images/salsa.jfif";
import tapImage from "../assets/images/tap.jfif";

const Home = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const danceClasses = [
    {
      id: 1,
      name: "Ballet",
      instructor: "Jane Smith",
      image: balletImage,
      description: "Master the elegance and grace of ballet with expert instructors."
    },
    {
      id: 2,
      name: "Hip-Hop",
      instructor: "John Doe",
      image: hiphopImage,
      description: "Learn dynamic and energetic hip-hop moves to express yourself."
    },
    {
      id: 3,
      name: "Breakdancing",
      instructor: "Michael Lee",
      image: breakdanceImage,
      description: "Explore the power moves and footwork of breakdancing."
    },
    {
      id: 4,
      name: "Contemporary",
      instructor: "Jane Smith",
      image: contemporaryImage,
      description: "Discover fluid movements blending ballet and modern techniques."
    },
    {
      id: 5,
      name: "Salsa",
      instructor: "John Doe",
      image: salsaImage,
      description: "Experience the vibrant rhythms and partner work of salsa."
    },
    {
      id: 6,
      name: "Tap",
      instructor: "Michael Lee",
      image: tapImage,
      description: "Learn the art of making music with your feet through tap."
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault(); 

    const formData = { name, email, message };
    localStorage.setItem("contactForm", JSON.stringify(formData));

    setName("");
    setEmail("");
    setMessage("");

    alert("Your message has been saved successfully!");
  };

  return (
    <Container maxWidth="lg">
      {}
      <Box
        sx={{
          position: "relative",
          backgroundImage: "url(/assets/images/Dance Banner.jfif)", 
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          textAlign: "center",
          padding: "80px 20px",
          borderRadius: "10px",
          mb: 4,
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            borderRadius: "10px",
            zIndex: 1
          }
        }}
      >
        <Box sx={{ position: "relative", zIndex: 2 }}>
          <Typography 
            variant="h2" 
            fontWeight="bold"
            sx={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
          >
            Welcome to Elite Dance Academy
          </Typography>
          <Typography 
            variant="h5" 
            sx={{ mt: 2, textShadow: "1px 1px 3px rgba(0,0,0,0.8)" }}
          >
            Join our vibrant community and master the art of dance!
          </Typography>
        </Box>
      </Box>

      {}
      <Typography 
        variant="h4" 
        align="center" 
        gutterBottom 
        sx={{ fontWeight: "bold", mb: 3, color: "#800080" }}
      >
        Our Dance Classes
      </Typography>

      <Grid container spacing={4} justifyContent="center">
  {danceClasses.map((danceClass) => (
    <Grid item xs={12} sm={6} md={4} key={danceClass.id} sx={{ display: 'flex' }}>
      <Card 
        sx={{ 
          borderRadius: "10px", 
          boxShadow: 3,
          display: 'flex', 
          flexDirection: 'column', 
          width: '100%', 
          height: '100%', 
          transition: 'transform 0.3s',
          '&:hover': { transform: 'scale(1.02)' },
          bgcolor: "background.paper",
        }}
      >
        <CardMedia 
          component="img"
          image={danceClass.image}
          alt={danceClass.name}
          sx={{
            height: 250,
            width: "100%",
            objectFit: "cover", 
            borderTopLeftRadius: "10px",
            borderTopRightRadius: "10px"
          }}
        />
        <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <Box>
            <Typography 
              variant="h5" 
              align="center" 
              fontWeight="bold" 
              sx={{ color: "#800080" }}
            >
              {danceClass.name}
            </Typography>
            <Typography 
              variant="subtitle1" 
              align="center" 
              sx={{ mt: 1, color: "text.secondary" }}
            >
              Instructor: {danceClass.instructor}
            </Typography>
            <Typography 
              variant="body2" 
              align="center" 
              sx={{ mt: 2, color: "text.primary" }}
            >
              {danceClass.description}
            </Typography>
          </Box>
        </CardContent>
        <Box sx={{ p: 2 }}>
          <Button 
            variant="contained" 
            fullWidth
            onClick={() => navigate(`/classes/${danceClass.id}`)}
            sx={{ 
              backgroundColor: "#800080",
              color: "white",
              fontWeight: "bold",
              '&:hover': { backgroundColor: "#9b30ff" }
            }}
          >
            Learn More
          </Button>
        </Box>
      </Card>
    </Grid>
  ))}
</Grid>


      {}
      <Box sx={{ 
        backgroundColor: "#800080", 
        color: "white", 
        p: 5, 
        mt: 6, 
        textAlign: "center",
        borderRadius: "10px",
        boxShadow: 3
      }}>
        <Typography 
          variant="h4" 
          gutterBottom 
          fontWeight="bold"
          sx={{ textShadow: "1px 1px 2px rgba(0,0,0,0.5)" }}
        >
          Ready to Start Your Dance Journey?
        </Typography>
        <Typography 
          variant="h6" 
          sx={{ mb: 3, textShadow: "1px 1px 2px rgba(0,0,0,0.5)" }}
        >
          Choose the perfect membership plan for your needs
        </Typography>
        <Button 
          variant="contained" 
          onClick={() => navigate("/pricing")}
          sx={{ 
            backgroundColor: "white",
            color: "#800080",
            fontWeight: "bold",
            '&:hover': {
              backgroundColor: "#f5f5f5"
            },
            px: 4, 
            py: 1.5 
          }}
        >
          View Pricing Plans
        </Button>
      </Box>

      {}
      <Box id="contact-us" sx={{ 
        backgroundColor: "background.paper", 
        p: 5, 
        mt: 6, 
        borderRadius: "10px", 
        boxShadow: 3 
      }}>
        <Typography 
          variant="h4" 
          align="center" 
          gutterBottom 
          fontWeight="bold" 
          sx={{ color: "#800080" }}
        >
          Contact Us
        </Typography>
        <Container maxWidth="sm">
          <form onSubmit={handleSubmit}>
            <TextField 
              fullWidth 
              label="Your Name" 
              margin="normal" 
              required 
              value={name}
              onChange={(e) => setName(e.target.value)}
              InputLabelProps={{
                style: { color: 'inherit' },
              }}
            />
            <TextField 
              fullWidth 
              label="Your Email" 
              type="email" 
              margin="normal" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              InputLabelProps={{
                style: { color: 'inherit' },
              }}
            />
            <TextField 
              fullWidth 
              label="Message" 
              multiline 
              rows={4} 
              margin="normal" 
              required 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              InputLabelProps={{
                style: { color: 'inherit' },
              }}
            />
            <Button 
              variant="contained" 
              type="submit" 
              fullWidth 
              sx={{
                backgroundColor: "#800080", 
                color: "white", 
                fontWeight: "bold", 
                mt: 2,
                '&:hover': { backgroundColor: "#9b30ff" }
              }}
            >
              Send Message
            </Button>
          </form>
        </Container>
      </Box>
    </Container>
  );
};

export default Home;
