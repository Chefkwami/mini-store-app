import React from "react";
import styles from "../pages/CreatePage.module.css";
import { Container, Box, Alert, Snackbar } from "@mui/material";
import { useProductStore } from "../store/product";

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
     setNewProduct({name: "", price: "", image: ""})
    try {
     
      const { success, message } = await createProduct(newProduct);
      setAlert({
        show: true,
        type: success? "success" : "error",
        message,
      })
    } catch (error) {
      setAlert({
        show: true,
        type: "error",
        message: "Something went wrong. Try again", error
      })
    }
  };

  return (
    <Container>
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
            sx={{ width: "100%", marginTop: "60px" }}
          >
            {alert.message}
          </Alert>
        </Snackbar>
      </Box>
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
       
    </Container>
  );
}

export default CreatePage;
