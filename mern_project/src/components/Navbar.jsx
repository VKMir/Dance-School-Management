import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, IconButton, Box } from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import "../assets/css/styles.css";
import { useUser } from "../contexts/UserContext"; 

function Navbar({ darkMode, setDarkMode }) {
  const { currentUser, setCurrentUser } = useUser(); 
  const navigate = useNavigate();

  useEffect(() => {
    
    const savedUser = JSON.parse(localStorage.getItem("currentUser"));
    if (savedUser) {
      setCurrentUser(savedUser); 
    }
  }, [setCurrentUser]);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    navigate("/signin");
  };

  return (
    <AppBar position="sticky" sx={{ backgroundColor: "#800080" }} elevation={1}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold" }}>
          Elite Dance Academy
        </Typography>

        <Button color="inherit" component={Link} to="/">
          Home
        </Button>
        <Button color="inherit" component={Link} to="/instructors">
          Instructors
        </Button>
        <Button color="inherit" component={Link} to="/classes">
          Classes
        </Button>

        {!currentUser ? (
          <Button color="inherit" component={Link} to="/signin">
            Sign In
          </Button>
        ) : (
          <>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                backgroundColor: "#6a1b9a",
                color: "white",
                borderRadius: "5px",
                padding: "5px 10px",
                marginLeft: "15px",
                border: "2px solid #9c4dcc",
              }}
            >
              <Typography variant="body1" color="inherit">
                Welcome, {currentUser.name}
              </Typography>
            </Box>
            <Button color="inherit" onClick={handleLogout} sx={{ ml: 2 }}>
              Logout
            </Button>
          </>
        )}

        <IconButton color="inherit" onClick={() => setDarkMode(!darkMode)} sx={{ ml: 1 }}>
          {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
