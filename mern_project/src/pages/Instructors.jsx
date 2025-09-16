import React from "react";
import { Container, Grid, Typography, Card, CardContent, CardMedia, Box, Button, Divider, useTheme } from "@mui/material";
import instructor1 from "../assets/images/instructor1.jfif";
import instructor2 from "../assets/images/instructor2.jfif";
import instructor3 from "../assets/images/instructor3.jfif";

const instructors = [
  {
    name: "John Doe",
    specialty: "Hip-Hop",
    image: instructor1,
    bio: "An award-winning hip-hop dancer with 10+ years of experience.",
    details: "John is known for his dynamic moves and innovative choreography. He has trained several national champions and emphasizes rhythm and self-expression in his classes.",
    achievements: ["Trained multiple national champions", "Featured in top dance magazines", "Judge at international hip-hop battles"],
    quote: "Dance like nobody's watching, but perform like the world is.",
    testimonials: ["John's classes helped me unlock my true potential! - Alex", "Best instructor ever! - Mia"],
    link: "/classes/john"
  },
  {
    name: "Jane Smith",
    specialty: "Ballet",
    image: instructor2,
    bio: "A classical ballet expert who has performed in global shows.",
    details: "Jane has performed in some of the world's most prestigious ballet productions. She focuses on technique, discipline, and grace, ensuring every student builds a strong foundation.",
    achievements: ["Principal dancer in major ballet companies", "Choreographed award-winning performances", "15+ years of teaching experience"],
    quote: "Elegance is not about being noticed, it’s about being remembered.",
    testimonials: ["Jane's guidance made my dream come true. - Emma", "She brings out the best in every dancer! - Sophia"],
    link: "/classes/jane"
  },
  {
    name: "Michael Lee",
    specialty: "Breakdancing",
    image: instructor3,
    bio: "Breakdancing champion known for his incredible power moves.",
    details: "Michael started as a street dancer and went on to win international B-boy competitions. His teaching is all about power moves, creativity, and pushing boundaries.",
    achievements: ["Winner of Red Bull BC One", "Featured in dance movies", "Coached the next generation of B-boys"],
    quote: "The floor is my playground, and gravity is just a suggestion.",
    testimonials: ["Michael's energy is infectious! - Ryan", "I've never learned so much in a short time! - Jake"],
    link: "/classes/michael"
  },
];

const Instructors = () => {
  const theme = useTheme(); 

  return (
    <Container maxWidth="lg">
      {}
      <Box sx={{
        textAlign: "center", mb: 4, backgroundColor: "#800080", color: "white", p: 3, borderRadius: "10px", boxShadow: 3
      }}>
        <Typography variant="h4" fontWeight="bold">
          Meet Our Instructors
        </Typography>
        <Typography variant="h6" sx={{ mt: 1 }}>
          Learn from the best in the industry!
        </Typography>
      </Box>

      {}
      <Grid container spacing={3} justifyContent="center">
        {instructors.map((instructor, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card 
              sx={{
                borderRadius: "10px",
                boxShadow: 2,
                height: "100%",
                maxWidth: 320,
                mx: "auto",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.2s",
                "&:hover": { transform: "scale(1.05)" },
                backgroundColor: "background.paper", 
              }}
            >
              <CardMedia
                component="img"
                height="200"
                image={instructor.image}
                alt={instructor.name}
                sx={{
                  objectFit: "contain",
                  width: "100%",
                  backgroundColor: "#f0f0f0",
                }}
              />

              <CardContent sx={{ textAlign: "center", flexGrow: 1 }}>
                <Typography variant="h6" fontWeight="bold" color="text.primary">
                  {instructor.name}
                </Typography>
                <Typography variant="subtitle2" color="#800080" fontWeight="bold">
                  {instructor.specialty} Instructor
                </Typography>
                <Typography variant="body2" sx={{ mt: 1, color: "text.secondary" }}>
                  {instructor.bio}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {}
      {instructors.map((instructor, index) => (
        <Box key={index} sx={{
          mt: 5, p: 4, borderRadius: "10px", boxShadow: 3, 
          backgroundColor: theme.palette.mode === "dark" ? "black" : "white", 
          color: theme.palette.mode === "dark" ? "white" : "text.primary", 
          transition: "background-color 0.3s ease", '&:hover': { backgroundColor: theme.palette.mode === "dark" ? "#333" : "#e1e1e1" }
        }}>
          <Typography variant="h5" fontWeight="bold" color="#800080">
            {instructor.name} - {instructor.specialty} Instructor
          </Typography>
          <Typography variant="body1" sx={{ mt: 2 }}>
            {instructor.details}
          </Typography>

          {}
          <Typography variant="h6" fontWeight="bold" sx={{ mt: 3 }} color="#800080">
            Achievements:
          </Typography>
          <ul>
            {instructor.achievements.map((achievement, i) => (
              <li key={i}>
                <Typography variant="body2">{achievement}</Typography>
              </li>
            ))}
          </ul>

          {}
          {instructor.testimonials.length > 0 && (
            <>
              <Typography variant="h6" fontWeight="bold" sx={{ mt: 3 }} color="#800080">
                What Students Say:
              </Typography>
              {instructor.testimonials.map((testimonial, i) => (
                <Typography key={i} variant="body2" sx={{
                  fontStyle: "italic", mt: 1, maxWidth: 500, margin: "auto"
                }}>
                  "{testimonial}"
                </Typography>
              ))}
            </>
          )}

          {}
          <Typography variant="body2" sx={{
            mt: 3, fontStyle: "italic", borderLeft: "4px solid #800080", pl: 2
          }}>
            "{instructor.quote}"
          </Typography>

          {}
          <Box sx={{ mt: 3, textAlign: "center" }}>
            <Button variant="contained" sx={{
              backgroundColor: "#800080", color: "white", textTransform: "none", borderRadius: "5px", '&:hover': { backgroundColor: "#6a006a" }
            }} href={instructor.link}>
              See {instructor.name.split(" ")[0]}'s Classes
            </Button>
          </Box>

          {index < instructors.length - 1 && <Divider sx={{ mt: 4 }} />}
        </Box>
      ))}
    </Container>
  );
};

export default Instructors;
