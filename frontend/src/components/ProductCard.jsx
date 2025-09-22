import React from "react";
import { Box, Grid, Typography, Alert, Stack } from "@mui/material";
import styles from "../components/ProductCard.module.css";

import { FiEdit } from "react-icons/fi";
import { MdDelete } from "react-icons/md";
import { useProductStore } from "../store/product";

function ProductCard({ product }) {
  const { deleteProduct } = useProductStore();
  const [alert, setAlert] = React.useState({
    show: false,
    type: "success",
    message: "",
  });
  const handleProductDelete = async (pid) => {
    try {
      const { success, message } = await deleteProduct(pid);

      if (!success) {
        setAlert({ show: true, type: "error", message });
      } else {
        setAlert({ show: true, type: "success", message });
      }

      // Hide alert after 4 seconds (consistent)
      setTimeout(() => {
        setAlert({ show: false, type: "success", message: "" });
      }, 4000);
    } catch (error) {
      setAlert({
        show: true,
        type: "error",
        message: "Something went wrong. Please try again.",
      });

      setTimeout(() => {
        setAlert({ show: false, type: "error", message: "" });
      }, 4000);
    }
  };

  return (
    <div>
      <Grid
        sx={{
          backgroundColor: "#e9eaf2",
          height: "300px",
          width: "300px",
          margin: "20px",
          borderRadius: "6px",
        }}
      >
        <Box>
          <img
            src={product.image}
            alt={product.name}
            className={styles.image}
          />
        </Box>
        <Box>
          <Typography
            sx={{ fontSize: "24px", fontWeight: "500", paddingLeft: "12px" }}
          >
            {product.name}
          </Typography>
        </Box>
        <Box sx={{ marginBottom: "20px" }}>
          <Typography
            sx={{ fontSize: "14px", fontWeight: "400", paddingLeft: "12px" }}
          >
            ${product.price}
          </Typography>
        </Box>
        <Box sx={{ paddingLeft: "12px" }}>
          <button style={{ border: "none", cursor: "pointer" }}>
            <FiEdit
              style={{ color: "green", marginRight: "8px", fontSize: "16px" }}
            />
          </button>
          <button
            style={{ border: "none", cursor: "pointer" }}
            onClick={() => handleProductDelete(product.id)}
          >
            <MdDelete style={{ fontSize: "16px", color: "red" }} />
          </button>
        </Box>
      </Grid>

      {alert.show && (
        <Box mt={2}>
          <Stack sx={{ width: "100%", marginTop: "10px" }}>
            <Alert severity={alert.type} variant="filled">
              {alert.message}
            </Alert>
          </Stack>
        </Box>
      )}
    </div>
  );
}

export default ProductCard;
