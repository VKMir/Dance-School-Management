import React, { useState } from "react";
import { TextField, Button, Container, Typography, Box, Link, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");
  const navigate = useNavigate();

  const handleReset = () => {
    if (!email.trim()) {
      setMessage("Please enter your email address.");
      setMessageType("error");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
      return;
    }
    
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const userExists = users.some(user => user.email === email);

    if (!userExists) {
      setMessage("If an account with this email exists, a password reset link will be sent.");
      setMessageType("info");
    } else {
      setMessage("Password reset link sent to your email. Please check your inbox.");
      setMessageType("success");
      const resetRequests = JSON.parse(localStorage.getItem("resetRequests") || "[]");
      resetRequests.push({
        email,
        requestedAt: new Date().toString(),
        token: Math.random().toString(36).substring(2, 15)
      });
      localStorage.setItem("resetRequests", JSON.stringify(resetRequests));
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <Box sx={{ bgcolor: "background.paper", boxShadow: 3, p: 4, borderRadius: 2, width: "100%", maxWidth: "400px", textAlign: "center" }}>
          <Typography variant="h4" gutterBottom sx={{ color: "#800080" }}>
            Forgot Password
          </Typography>

          {message && (
            <Alert severity={messageType} sx={{ mb: 2 }}>
              {message}
            </Alert>
          )}

          <Typography variant="body1" sx={{ mb: 3, textAlign: "left" }}>
            Enter your email address below and we'll send you a link to reset your password.
          </Typography>

          <TextField 
            label="Email" 
            fullWidth 
            margin="normal" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />

          <Button 
            variant="contained" 
            fullWidth 
            sx={{ 
              mt: 2, 
              py: 1, 
              backgroundColor: "#800080", 
              "&:hover": { backgroundColor: "#9b30ff" } 
            }}
            onClick={handleReset}
          >
            Reset Password
          </Button>

          <Box sx={{ mt: 2 }}>
            <Link 
              component="button" 
              variant="body2" 
              onClick={() => navigate("/signin")} 
              sx={{ color: "#800080" }}
            >
              Back to Sign In
            </Link>
          </Box>
        </Box>
      </Box>
    </Container>
  );
}

export default ForgotPassword;
