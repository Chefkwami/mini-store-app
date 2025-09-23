import React from "react";
import { Box, Grid, Typography, Alert, Stack, Modal } from "@mui/material";
import styles from "../components/ProductCard.module.css";

import { FiEdit } from "react-icons/fi";
import { MdDelete } from "react-icons/md";
import { useProductStore } from "../store/product";

function ProductCard({ product, setAlert }) {
  const { deleteProduct } = useProductStore();
  const {updateProduct} = useProductStore();
  const [updatedProduct, setUpdatedProduct] = React.useState(product)
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
 

  const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: 'none',
  boxShadow: 24,
  p: 4,
  display:"flex",
  flexDirection: "column",
  borderRadius: "8px"

};
  

  
  const handleProductDelete = async (pid) => {
    try{
    const {success, message} = await deleteProduct(pid);
    setAlert({
      show:true,
      type:success? "success": "error",
      message,
    })
    }catch(error){
      setAlert({
        show:true,
        type: "error",
        message:"Something went wrong", error
      })
    }
  };
  const handleUpdateProduct = async (pid, updatedProduct)=>{
    try{
    const {success, message} = await updateProduct(pid, updatedProduct);
    setAlert({
      show: true,
      type: success? "success": "error",
      message,
    });
    if(success){
      setUpdatedProduct(updatedProduct)
      handleClose();
    }
  }catch(error){
    setAlert({
      show: true,
      type: "error",
      message: "Something went wrong", error
    });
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
          <button style={{ border: "none", cursor: "pointer"}} onClick={handleOpen}>
            <FiEdit
              style={{ color: "green", marginRight: "8px", fontSize: "16px" }}
            />
          </button>
          <button
            style={{ border: "none", cursor: "pointer" }}
            onClick={() => handleProductDelete(product._id)}
          >
            <MdDelete style={{ fontSize: "16px", color: "red" }} />
          </button>
        </Box>
        <Box>
          <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
       
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h5" component="h2" sx={{textAlign: "center", marginBottom: "10px", marginTop: "-15px", fontWeight: "500"}}>
            Edit Product
          </Typography>
          <input
                    type="text"
                    placeholder="Enter product name"
                    name="name"
                    value={updatedProduct.name}
                    onChange={(e) =>
                      setUpdatedProduct({ ...updatedProduct, name: e.target.value })
                    }
                    className={styles.input}
                  />
                   <input
                    type="text"
                    placeholder="Enter product price"
                    name="price"
                    value={updatedProduct.price}
                    onChange={(e) =>
                      setUpdatedProduct({ ...updatedProduct, price: e.target.value })
                    }
                    className={styles.input}
                  />
                   <input
                    type="text"
                    placeholder="Enter image url"
                    name="image"
                    value={updatedProduct.image}
                    onChange={(e) =>
                      setUpdatedProduct({ ...updatedProduct, image: e.target.value })
                    }
                    className={styles.input}
                  />
                  
        <button className={styles.button } onClick={() => {
    handleUpdateProduct(product._id, updatedProduct);
    handleClose();
  }}>
    Save Changes</button>
         
        </Box>
        
        
        
      </Modal>
        </Box>
      </Grid>
    </div>
  );
}


export default ProductCard;
