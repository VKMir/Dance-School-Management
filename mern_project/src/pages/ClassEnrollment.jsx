
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  Container, 
  Typography, 
  Box, 
  Button, 
  Card, 
  CardContent, 
  TextField,
  Grid,
  Paper,
  Divider
} from "@mui/material";
import { motion } from "framer-motion";

const danceClasses = [
  {
    id: "1",
    name: "Ballet Fundamentals",
    level: "Beginner",
    time: "Mon/Wed 5-6 PM",
    instructor: "Jane Smith",
    description: "Learn basic ballet techniques and positions.",
    price: 120,
    duration: "8 weeks",
    prerequisites: "No experience required"
  },
  {
    id: "2",
    name: "Hip-Hop Grooves",
    level: "Intermediate",
    time: "Tue/Thu 6-7 PM",
    instructor: "John Doe",
    description: "Master urban dance styles and freestyling.",
    price: 150,
    duration: "10 weeks",
    prerequisites: "Basic dance knowledge recommended"
  }
];

function ClassEnrollment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [classData, setClassData] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    experience: ""
  });

  useEffect(() => {
    const foundClass = danceClasses.find(cls => cls.id === id);
    if (foundClass) {
      setClassData(foundClass);
    } else {
      navigate('/classes'); 
    }
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    alert(`Enrollment submitted for ${classData.name}! We'll contact you soon.`);
    localStorage.setItem("enrollmentForm", JSON.stringify(formData)); 
    navigate('/classes');
  };

  const validateForm = () => {
    return formData.name && formData.email && formData.phone && formData.experience;
  };

  if (!classData) return <div>Loading...</div>;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Typography variant="h3" gutterBottom sx={{ fontWeight: "bold", mb: 3 }}>
          Enroll in {classData.name}
        </Typography>

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  {classData.name}
                </Typography>
                <Typography variant="body1" paragraph>
                  {classData.description}
                </Typography>
                <Divider sx={{ my: 2 }} />
                <Typography variant="body2">
                  <strong>Instructor:</strong> {classData.instructor}
                </Typography>
                <Typography variant="body2">
                  <strong>Schedule:</strong> {classData.time}
                </Typography>
                <Typography variant="body2">
                  <strong>Duration:</strong> {classData.duration}
                </Typography>
                <Typography variant="body2">
                  <strong>Level:</strong> {classData.level}
                </Typography>
                <Typography variant="body2">
                  <strong>Prerequisites:</strong> {classData.prerequisites}
                </Typography>
                <Typography variant="h6" sx={{ mt: 2 }}>
                  <strong>Price:</strong> ${classData.price}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold" }}>
                Enrollment Form
              </Typography>
              <form onSubmit={handleSubmit}>
                <TextField
                  fullWidth
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  margin="normal"
                  required
                />
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  margin="normal"
                  required
                />
                <TextField
                  fullWidth
                  label="Phone Number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  margin="normal"
                  required
                />
                <TextField
                  fullWidth
                  label="Dance Experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  margin="normal"
                  multiline
                  rows={3}
                  helperText="Tell us about your dance background"
                />
                <Box sx={{ mt: 3 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                    sx={{
                      py: 1.5,
                      backgroundColor: "#800080",  
                      "&:hover": {
                        backgroundColor: "#660066"  
                      }
                    }}
                    disabled={!validateForm()}
                  >
                    Complete Enrollment - ${classData.price}
                  </Button>
                </Box>
              </form>
            </Paper>
          </Grid>
        </Grid>
      </motion.div>
    </Container>
  );
}

export default ClassEnrollment;
