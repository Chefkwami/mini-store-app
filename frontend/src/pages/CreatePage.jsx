import React from "react";
import styles from "../pages/CreatePage.module.css";
import { Container, Box, Alert, Stack } from "@mui/material";
import {useProductStore} from "../store/product"

function CreatePage() {
  const { createProduct } = useProductStore();
  const [newProduct, setNewProduct] = React.useState({
    name: "",
    price: "",
    image: "",
  });

  const [alert, setAlert] = React.useState({
    show: false,
    type: "success",
    message: "",
  });

  const handleSubmit = async (e) => {
     e.preventDefault();
    const { success, message } = await createProduct(newProduct);
   
    if (!success) {
      setAlert({ show: true, type: "error", message });
    } else {
      setAlert({ show: true, type: "success", message });
      setNewProduct({ name: "", price: "", image: "" });
    }
      setTimeout(() => {
    setAlert({ show: false, type: "success", message: "" });
  }, 5000);
};


  return (
    <Container>
      <h2 className={styles.header2}>Create A Product</h2>
      <form
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          placeholder="Enter product name"
          name="name"
          value={newProduct.name}
          onChange={(e) =>
            setNewProduct({ ...newProduct, name: e.target.value })
          }
          className={styles.input}
        />
        <input
          type="text"
          placeholder="Enter product price"
          name="price"
          value={newProduct.price}
          onChange={(e) =>
            setNewProduct({ ...newProduct, price: e.target.value })
          }
          className={styles.input}
        />
        <input
          type="text"
          placeholder="Enter image url"
          name="image"
          value={newProduct.image}
          onChange={(e) =>
            setNewProduct({ ...newProduct, image: e.target.value })
          }
          className={styles.input}
        />
        <button type="submit" className={styles.button}>
          Add Product
        </button>
      </form>
      {alert.show && (
        <Box mt={2}>
          <Stack sx={{ width: "100%" , marginTop: "100px"}}>
            <Alert severity={alert.type} variant="filled">{alert.message}</Alert>
          </Stack>
        </Box>
      )}
    </Container>
  );
}

export default CreatePage;
