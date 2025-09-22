import React from "react";
import { Container, Box } from "@mui/material";
import "./index.css";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import NavBar from "./components/NavBar.jsx";
import CreatePage from "./pages/CreatePage.jsx";

function App() {
  return (
    <Container>
      <NavBar />

      <Box sx={{ minHeight: "100vh" }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="*" element={<h1>Page not found!</h1>} />
        </Routes>
      </Box>
    </Container>
  );
}

export default App;
