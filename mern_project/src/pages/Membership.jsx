
import React, { useState } from "react";
import {
  Container,
  Typography,
  Box,
  Button,
  Stepper,
  Step,
  StepLabel,
  Paper,
  TextField,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Grid,
  Card,
  CardContent,
  Divider
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const steps = ["Select Plan", "Personal Details", "Payment", "Confirmation"];

const membershipPlans = [
  {
    id: "basic",
    name: "Basic",
    price: 99,
    features: ["4 classes/month", "Group sessions", "Beginner content"]
  },
  {
    id: "standard",
    name: "Standard",
    price: 149,
    features: ["8 classes/month", "Priority booking", "Intermediate content"]
  },
  {
    id: "premium",
    name: "Premium",
    price: 249,
    features: ["Unlimited classes", "Private sessions", "All access"]
  }
];

function Membership() {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    paymentMethod: "credit"
  });
  const navigate = useNavigate();

  const handleNext = () => {
    if (activeStep === steps.length - 1) {
      
      alert("Membership registration complete! Welcome to our dance community.");
      navigate("/");
    } else {
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handlePlanSelect = (planId) => {
    setSelectedPlan(planId);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={3} sx={{ mt: 2 }}>
            {membershipPlans.map((plan) => (
              <Grid item xs={12} sm={4} key={plan.id}>
                <Card
                  onClick={() => handlePlanSelect(plan.id)}
                  sx={{
                    cursor: "pointer",
                    border:
                      selectedPlan === plan.id
                        ? "2px solid #1976d2"
                        : "1px solid #ddd",
                    height: "100%"
                  }}
                >
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      {plan.name}
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2 }}>
                      ${plan.price}/mo
                    </Typography>
                    <Divider sx={{ my: 1 }} />
                    <ul style={{ paddingLeft: 20 }}>
                      {plan.features.map((feature, i) => (
                        <li key={i}>
                          <Typography variant="body2">{feature}</Typography>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        );
      case 1:
        return (
          <Box sx={{ mt: 3 }}>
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
              label="Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              margin="normal"
              required
              multiline
              rows={3}
            />
          </Box>
        );
      case 2:
        return (
          <Box sx={{ mt: 3 }}>
            <FormControl component="fieldset">
              <FormLabel component="legend">Payment Method</FormLabel>
              <RadioGroup
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
              >
                <FormControlLabel
                  value="credit"
                  control={<Radio />}
                  label="Credit/Debit Card"
                />
                <FormControlLabel
                  value="paypal"
                  control={<Radio />}
                  label="PayPal"
                />
                <FormControlLabel
                  value="bank"
                  control={<Radio />}
                  label="Bank Transfer"
                />
              </RadioGroup>
            </FormControl>

            {formData.paymentMethod === "credit" && (
              <Box sx={{ mt: 2 }}>
                <TextField
                  fullWidth
                  label="Card Number"
                  margin="normal"
                  placeholder="1234 5678 9012 3456"
                />
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Expiry Date"
                      margin="normal"
                      placeholder="MM/YY"
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="CVV"
                      margin="normal"
                      placeholder="123"
                    />
                  </Grid>
                </Grid>
              </Box>
            )}
          </Box>
        );
      case 3:
        const selectedPlanData = membershipPlans.find(
          (p) => p.id === selectedPlan
        );
        return (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom>
              Membership Summary
            </Typography>
            <Paper elevation={2} sx={{ p: 2, mb: 3 }}>
              <Typography>
                <strong>Plan:</strong> {selectedPlanData?.name}
              </Typography>
              <Typography>
                <strong>Price:</strong> ${selectedPlanData?.price}/month
              </Typography>
              <Typography>
                <strong>Name:</strong> {formData.name}
              </Typography>
              <Typography>
                <strong>Email:</strong> {formData.email}
              </Typography>
              <Typography>
                <strong>Payment Method:</strong>{" "}
                {formData.paymentMethod === "credit"
                  ? "Credit Card"
                  : formData.paymentMethod === "paypal"
                  ? "PayPal"
                  : "Bank Transfer"}
              </Typography>
            </Paper>
            <Typography variant="body2" color="text.secondary">
              By completing your registration, you agree to our Terms of Service
              and Privacy Policy.
            </Typography>
          </Box>
        );
      default:
        return "Unknown step";
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography
        variant="h3"
        align="center"
        gutterBottom
        sx={{ fontWeight: "bold", mb: 4 }}
      >
        Become a Member
      </Typography>

      <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Paper elevation={3} sx={{ p: 3 }}>
        {getStepContent(activeStep)}

        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
          {activeStep !== 0 && (
            <Button onClick={handleBack} sx={{ mr: 1 }}>
              Back
            </Button>
          )}
          <Button
            variant="contained"
            onClick={handleNext}
            disabled={activeStep === 0 && !selectedPlan}
          >
            {activeStep === steps.length - 1 ? "Complete Registration" : "Next"}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

export default Membership;