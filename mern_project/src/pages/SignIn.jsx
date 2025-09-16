import React, { useState, useEffect } from "react";
import { TextField, Button, Container, Typography, Box, Link } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useUser } from "../contexts/UserContext"; 

function SignIn() {
  const { setCurrentUser } = useUser(); 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();


  useEffect(() => {
    const savedUser = localStorage.getItem("savedUser");
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setEmail(userData.email || "");
      setRememberMe(true);
    }
  }, []);

  const handleSignIn = () => {
    if (!email.includes("@") || password.length < 6) {
      setError("Invalid email or password.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.email === email);

    if (user && user.password === password) {
      
      const currentUser = {
        name: user.name,
        email: user.email,
        loggedInAt: new Date().toString(),
      };

      localStorage.setItem("currentUser", JSON.stringify(currentUser));
      setCurrentUser(currentUser); 

      
      if (rememberMe) {
        localStorage.setItem("savedUser", JSON.stringify({ email }));
      } else {
        localStorage.removeItem("savedUser");
      }

      alert("Signed In Successfully!");
      navigate("/"); 
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ 
        minHeight: "100vh", 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center" 
      }}>
        <Box sx={{ 
          bgcolor: "background.paper", 
          boxShadow: 3, 
          p: 4, 
          borderRadius: 2, 
          width: "100%", 
          maxWidth: "400px", 
          textAlign: "center"
        }}>
          <Typography variant="h4" gutterBottom color="#800080">
            Sign In
          </Typography>

          {error && <Typography color="error" sx={{ mb: 2 }}>{error}</Typography>}

          <TextField 
            label="Email" 
            fullWidth 
            margin="normal" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />
          <TextField 
            label="Password" 
            type="password" 
            fullWidth 
            margin="normal" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
          />

          <Box sx={{ display: "flex", alignItems: "center", mt: 1, justifyContent: "flex-start" }}>
            <input 
              type="checkbox"
              id="rememberMe"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <Typography variant="body2" sx={{ ml: 1 }}>Remember me</Typography>
          </Box>

          <Button 
            variant="contained" 
            fullWidth 
            sx={{ 
              mt: 2, 
              py: 1,
              backgroundColor: "#800080", 
              "&:hover": { backgroundColor: "#9b30ff" } 
            }} 
            onClick={handleSignIn}
          >
            Login
          </Button>

          <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
            <Link component="button" color="#800080" variant="body2" onClick={() => navigate("/sign-up")} sx={{ mx: 1, fontWeight: "bold" }}>
              Sign Up
            </Link>
            <Typography variant="body2">|</Typography>
            <Link component="button" color="#800080" variant="body2" onClick={() => navigate("/forgot-password")} sx={{ mx: 1 }}>
              Forgot Password?
            </Link>
          </Box>
        </Box>
      </Box>
    </Container>
  );
}

export default SignIn;
