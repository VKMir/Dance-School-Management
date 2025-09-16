import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Instructors from "../pages/Instructors";
import SignIn from "../pages/SignIn";
import SignUp from "../pages/SignUp";
import ForgotPassword from "../pages/ForgotPassword";
import Classes from "../pages/Classes";
import Pricing from "../pages/Pricing";
import Membership from "../pages/Membership";
import ClassEnrollment from "../pages/ClassEnrollment";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/instructors" element={<Instructors />} />
      {/* Fixed routes to match component navigations */}
      <Route path="/signin" element={<SignIn />} />
      <Route path="/sign-in" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/sign-up" element={<SignUp />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/classes" element={<Classes />} />
      <Route path="/classes/:id" element={<ClassEnrollment />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/membership" element={<Membership />} />
    </Routes>
  );
}

export default AppRoutes;