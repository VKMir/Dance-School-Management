import React, { useState } from "react";
import { useTheme } from "@mui/material/styles"; 

import {
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  Button,
  Box,
  Paper,
  Tabs,
  Tab,
  Chip
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const danceClasses = [
  {
    id: "1",
    name: "Ballet Fundamentals",
    level: "Beginner",
    time: "Mon/Wed 5-6 PM",
    instructor: "Jane Smith",
    description: "Learn basic ballet techniques and positions.",
    style: "Ballet"
  },
  {
    id: "2",
    name: "Hip-Hop Basics",
    level: "Beginner",
    time: "Tue/Thu 4-5 PM",
    instructor: "John Doe",
    description: "Foundational hip-hop moves and rhythms.",
    style: "Hip-Hop"
  },
  {
    id: "3",
    name: "Contemporary Flow",
    level: "Intermediate",
    time: "Mon/Wed 7-8 PM",
    instructor: "Jane Smith",
    description: "Explore fluid contemporary dance techniques.",
    style: "Contemporary"
  },
  {
    id: "4",
    name: "Urban Grooves",
    level: "Intermediate",
    time: "Tue/Thu 6-7 PM",
    instructor: "John Doe",
    description: "Master urban dance styles and freestyling.",
    style: "Urban"
  },
  {
    id: "5",
    name: "Pointe Technique",
    level: "Advanced",
    time: "Fri 5-7 PM",
    instructor: "Jane Smith",
    description: "Advanced ballet techniques en pointe.",
    style: "Ballet"
  },
  {
    id: "6",
    name: "Competition Prep",
    level: "Advanced",
    time: "Sat 10AM-12PM",
    instructor: "Michael Lee",
    description: "Prepare for dance competitions with intensive training.",
    style: "Breakdancing"
  }
];

const StyledTab = styled(Tab)(({ theme }) => ({
  fontWeight: "bold",
  fontSize: "1rem",
}));

function Classes() {
  const [value, setValue] = useState(0);
  const navigate = useNavigate();
    const theme = useTheme(); 
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const filteredClasses = danceClasses.filter(cls => {
    if (value === 0) return true; 
    if (value === 1) return cls.level === "Beginner";
    if (value === 2) return cls.level === "Intermediate";
    if (value === 3) return cls.level === "Advanced";
    return true;
  });

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" align="center" gutterBottom sx={{ fontWeight: "bold", mb: 4 }}>
        Our Class Schedule
      </Typography>

      <Paper sx={{ mb: 4 }}>
        <Tabs
          value={value}
          onChange={handleChange}
          indicatorColor="primary"
          textColor="primary"
          centered
        >
          <StyledTab label="All Classes" />
          <StyledTab label="Beginner" />
          <StyledTab label="Intermediate" />
          <StyledTab label="Advanced" />
        </Tabs>
      </Paper>

      <Grid container spacing={4}>
        {filteredClasses.map((danceClass) => (
          <Grid item xs={12} sm={6} md={4} key={danceClass.id}>
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                    <Chip
                      label={danceClass.level}
                      color={
                        danceClass.level === "Beginner"
                          ? "primary"
                          : danceClass.level === "Intermediate"
                          ? "secondary"
                          : "success"
                      }
                      size="small"
                    />
                    <Chip label={danceClass.style} color="default" size="small" />
                  </Box>
                  <Typography gutterBottom variant="h5" component="h2">
                    {danceClass.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Time: {danceClass.time}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Instructor: {danceClass.instructor}
                  </Typography>
                  <Typography variant="body1" sx={{ mt: 2 }}>
                    {danceClass.description}
                  </Typography>
                </CardContent>
                <Box sx={{ p: 2 }}>
                  <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    sx={{ mb: 1, backgroundColor: "#800080", "&:hover": { backgroundColor: "#800080" } }}
                    onClick={() => navigate(`/classes/${danceClass.id}`)}
                  >
                    Enroll Now
                  </Button>
                </Box>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default Classes;
