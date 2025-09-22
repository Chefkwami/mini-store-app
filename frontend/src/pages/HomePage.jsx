import React, { useEffect } from "react";
import { Container, Box, Stack } from "@mui/material";
import styles from "../pages/HomePage.module.css";
import ProductCard from "../components/ProductCard";
import { useProductStore } from "../store/product";
import { Link } from "react-router-dom";

function HomePage() {
  const { products, fetchProducts } = useProductStore();
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div>
      <Container >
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
                <ProductCard key={product._id} product={product} />
              ))}
            </Stack>
          )}
        </Box>
      </Container>
    </div>
  );
}

export default HomePage;
