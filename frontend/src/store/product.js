import { create } from "zustand";

export const useProductStore = create((set) => ({
    products: [],


    setProducts: (products) => set({ products }),
    createProduct: async(newProduct) => {
        if (!newProduct.name || !newProduct.price || !newProduct.image) {
            return { success: false, message: "Pleaae fill the fields" };
        }

        try {
            const res = await fetch("/api/products", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(newProduct),
            });
            const data = await res.json();
            set((state) => ({
                products: [...state.products, data.data],
            }));
            return { success: true, message: "Product created successfully" };
        } catch (error) {
            return { success: false, message: "Error creating product", error };
        }
    },
    fetchProducts: async() => {
        try {
            const res = await fetch("/api/products")
            if (!res.ok) {
                throw new Error("Failed to fetch products")
            }
            const data = await res.json()

            set({ products: data.data })
            return { success: true, data: data.data }

        } catch (error) {
            return { success: false, message: "Error fetching products", error }
        }
    },
    deleteProduct: async(pid) => {
        try {
            const res = await fetch(`/api/products/${pid}`, {
                method: "DELETE",
            });
            const data = await res.json()
            if (!data.success) {
                return { success: false, message: data.message };
            }
            set((state) => ({
                products: state.products.filter((product) => product._id !== pid)
            }));
            return { success: true, message: data.message }


        } catch (error) {
            return { success: false, message: "Error deleting products", error }
        }
    },

    updateProduct: async(pid, updatedProduct) => {

        try {

            const res = await fetch(`/api/products/${pid}`, {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(updatedProduct)
            });
            const data = await res.json();
            if (!data.success) {
                return { success: false, message: data.message };
            }
            set((state) => ({
                products: state.products.map((product) => product._id === pid ? data.data : product),
            }));
            return {
                success: true,
                message: data.message
            }

        } catch (error) {
            return { success: false, message: "Error updating products", error }

        }
    }
}));