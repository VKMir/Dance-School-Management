import React from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  Button,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon
} from "@mui/material";
import { CheckCircle } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const pricingPlans = [
  {
    title: "Basic",
    price: 99,
    period: "month",
    features: [
      "4 classes per month",
      "Access to beginner classes",
      "Group sessions only",
      "Basic video tutorials"
    ],
    popular: false
  },
  {
    title: "Standard",
    price: 149,
    period: "month",
    features: [
      "8 classes per month",
      "Access to all classes",
      "Priority booking",
      "Intermediate video tutorials",
      "1 private session"
    ],
    popular: false
  },
  {
    title: "Premium",
    price: 249,
    period: "month",
    features: [
      "Unlimited classes",
      "All access pass",
      "VIP booking",
      "Advanced video library",
      "4 private sessions",
      "Performance opportunities"
    ],
    popular: false
  }
];

function Pricing() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography
        variant="h3"
        align="center"
        gutterBottom
        sx={{ fontWeight: "bold", mb: 2 }}
      >
        Pricing Plans
      </Typography>
      <Typography
        variant="h6"
        align="center"
        color="text.secondary"
        sx={{ mb: 5 }}
      >
        Choose the perfect plan for your dance journey
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        {pricingPlans.map((plan, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <motion.div
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  border: plan.popular ? "2px solid #9c27b0" : "none",
                  position: "relative"
                }}
                elevation={plan.popular ? 6 : 3}
              >
                {plan.popular && (
                  <Box
                    sx={{
                      position: "absolute",
                      top: -15,
                      right: 20,
                      bgcolor: "#9c27b0", 
                      color: "white",
                      px: 2,
                      py: 0.5,
                      borderRadius: 1,
                      fontSize: "0.8rem",
                      fontWeight: "bold"
                    }}
                  >
                    MOST POPULAR
                  </Box>
                )}
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography
                    variant="h5"
                    component="h2"
                    gutterBottom
                    sx={{ fontWeight: "bold" }}
                  >
                    {plan.title}
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "baseline", mb: 2 }}>
                    <Typography variant="h3" sx={{ fontWeight: "bold" }}>
                      ${plan.price}
                    </Typography>
                    <Typography variant="h6" color="text.secondary">
                      /{plan.period}
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 2 }} />
                  <List>
                    {plan.features.map((feature, i) => (
                      <ListItem key={i} disableGutters>
                        <ListItemIcon sx={{ minWidth: 32 }}>
                          <CheckCircle color="primary" />
                        </ListItemIcon>
                        <ListItemText primary={feature} />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
                <Box sx={{ p: 2 }}>
                  <Button
                    variant={plan.popular ? "contained" : "outlined"}
                    color="secondary" 
                    fullWidth
                    size="large"
                    onClick={() => navigate("/membership")}
                  >
                    Get Started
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

export default Pricing;
