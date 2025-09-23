import React, { useEffect } from "react";
import { Container, Box, Snackbar,Stack, Alert } from "@mui/material";
import styles from "../pages/HomePage.module.css";
import ProductCard from "../components/ProductCard";
import { useProductStore } from "../store/product";
import { Link } from "react-router-dom";

function HomePage() {

  const { products, fetchProducts } = useProductStore();
  const [alert, setAlert] = React.useState({
    show: false,
    type: "success",
    message: ""
  })
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div>
      <Container >
        <Box>
           <Snackbar
        open={alert.show}
        autoHideDuration={4000}
        onClose={() => setAlert({ ...alert, show: false })}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={() => setAlert({ ...alert, show: false })}
          severity={alert.type}
          variant="filled"
          sx={{ width: "100%",marginTop: "60px",}}
        >
          {alert.message}
        </Alert>
      </Snackbar>
        </Box>
        <Box sx={{ marginBottom: "30px" }}>
          <h1 className={styles.header}>Current Products</h1>
        </Box>
        
        <Box>
          {products.length === 0 ? (
            <h2 className={styles.h2}>
              No product found 😥 <Link to="/create" className={styles.link}>Create a product.</Link>
            </h2>
          ) : (
            <Stack
              direction="row"
              spacing="2"
              sx={{ flexWrap: "wrap", flex: "1" }}
            >
              {products.map((product) => (
                <ProductCard key={product._id} product={product} setAlert={setAlert} />
              ))}
            </Stack>
          )}
        </Box>
      </Container>
    </div>
  );
}

export default HomePage;
