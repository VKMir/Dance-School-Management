import React, { useState, useEffect } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppRoutes from "./routes/AppRoutes";
import { Box } from "@mui/material";
import { UserProvider } from "./contexts/UserContext";  // Correct import path

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Load dark mode preference from localStorage on mount
  useEffect(() => {
    const savedDarkMode = localStorage.getItem("darkMode");
    if (savedDarkMode !== null) {
      setDarkMode(JSON.parse(savedDarkMode)); // Use the saved value
    }
  }, []);

  // Save dark mode preference to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: {
        main: "#1976d2",
      },
      secondary: {
        main: darkMode ? "#90caf9" : "#1976d2",
      },
      background: {
        default: darkMode ? "#121212" : "#f5f5f5",
        paper: darkMode ? "#1e1e1e" : "#ffffff",
      },
      text: {
        primary: darkMode ? "#ffffff" : "#000000",
        secondary: darkMode ? "#b0b0b0" : "#545454",
      },
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundColor: darkMode ? "#1e1e1e" : "#ffffff",
          },
        },
      },
      MuiCardContent: {
        styleOverrides: {
          root: {
            color: darkMode ? "#ffffff" : "inherit",
          },
        },
      },
    },
    transitions: {
      duration: {
        enteringScreen: 300,
        leavingScreen: 300,
      },
    },
  });

  return (
    <UserProvider> {/* Wrap the app inside UserProvider */}
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box
          sx={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            backgroundColor: darkMode ? "#121212" : "#f5f5f5",
            transition: "background-color 0.3s ease",
          }}
        >
          <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
          <Box sx={{ flex: 1 }}>
            <AppRoutes />
          </Box>
          <Footer />
        </Box>
      </ThemeProvider>
    </UserProvider>  
  );
}

export default App;
