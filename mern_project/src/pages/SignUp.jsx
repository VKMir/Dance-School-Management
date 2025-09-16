import React, { useState } from "react";
import { TextField, Button, Container, Typography, Box, Link, FormHelperText } from "@mui/material";
import { useNavigate } from "react-router-dom";

function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [passwordStrength, setPasswordStrength] = useState({
    length: false,
    uppercase: false,
    number: false,
    special: false
  });
  const navigate = useNavigate();

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const checkPasswordStrength = (password) => {
    setPasswordStrength({
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      number: /\d/.test(password),
      special: /[@$!%*?&]/.test(password)
    });
  };

  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    checkPasswordStrength(newPassword);
  };

  const handleSignUp = () => {
    if (!name.trim()) {
      setError("Name is required.");
      return;
    } 

    if (!validateEmail(email)) {
      setError("Invalid email format.");
      return;
    } 

    const isPasswordValid = Object.values(passwordStrength).every(criterion => criterion);
    if (!isPasswordValid) {
      setError("Password doesn't meet all requirements.");
      return;
    } 

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.some(user => user.email === email)) {
      setError("Email already registered. Please use a different email.");
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signed Up Successfully!");
    navigate("/signin");
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <Box sx={{ bgcolor: "background.paper", boxShadow: 3, p: 4, borderRadius: 2, width: "100%", maxWidth: "400px" }}>
          <Typography variant="h4" gutterBottom sx={{ color: "#800080", textAlign: "center" }}>
            Sign Up
          </Typography>

          {error && <Typography color="error" sx={{ mb: 2 }}>{error}</Typography>}

          <TextField label="Name" fullWidth margin="normal" value={name} onChange={(e) => setName(e.target.value)} />
          <TextField label="Email" fullWidth margin="normal" value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField 
            label="Password" 
            type="password" 
            fullWidth 
            margin="normal" 
            value={password} 
            onChange={handlePasswordChange} 
          />

          <Box sx={{ mt: 1, mb: 2, textAlign: "left" }}>
            <Typography variant="body2" gutterBottom>Password must have:</Typography>
            <FormHelperText sx={{ color: passwordStrength.length ? "success.main" : "text.secondary" }}>
              ✓ At least 8 characters
            </FormHelperText>
            <FormHelperText sx={{ color: passwordStrength.uppercase ? "success.main" : "text.secondary" }}>
              ✓ At least 1 uppercase letter
            </FormHelperText>
            <FormHelperText sx={{ color: passwordStrength.number ? "success.main" : "text.secondary" }}>
              ✓ At least 1 number
            </FormHelperText>
            <FormHelperText sx={{ color: passwordStrength.special ? "success.main" : "text.secondary" }}>
              ✓ At least 1 special character (@$!%*?&)
            </FormHelperText>
          </Box>

          <TextField 
            label="Confirm Password" 
            type="password" 
            fullWidth 
            margin="normal" 
            value={confirmPassword} 
            onChange={(e) => setConfirmPassword(e.target.value)} 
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
            onClick={handleSignUp}
          >
            Register
          </Button>

          <Box sx={{ mt: 2, textAlign: "left" }}>
            <Typography variant="body2">
              Already have an account?{" "}
              <Link 
                component="button" 
                variant="body2" 
                onClick={() => navigate("/signin")} 
                sx={{ fontWeight: "bold", color: "#800080" }}
              >
                Sign In
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Container>
  );
}

export default SignUp;
