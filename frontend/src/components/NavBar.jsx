import React from "react";
import { MdAdd, MdLightMode } from "react-icons/md";
import { AppBar, Box, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

function NavBar() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="fixed"
        sx={{
          width: "100%",
          height: "5rem",
          left: 0,
          right: 0,
          display: "flex",
          alignItems: "cneter",
          justifyContent: "center",
          backgroundColor: "black",
        }}
      >
        <Toolbar>
          <Typography
            variant="h5"
            to="/"
            component={Link}
            sx={{ flexGrow: 1, color: "white", textDecoration: "None" }}
          >
            Shop.ng 🛒
          </Typography>

          <Box>
            <Button
              to="/create"
              component={Link}
              sx={{
                color: "white",
                border: "1px solid white",
                marginRight: "20px",
                padding: "10px 20px",
              }}
            >
              <MdAdd />
            </Button>
          </Box>
          <Box>
            <Button
              sx={{
                color: "white",
                border: "1px solid white",
                padding: "10px 20px",
              }}
            >
              <MdLightMode />
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
}

export default NavBar;
