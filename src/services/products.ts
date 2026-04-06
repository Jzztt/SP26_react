import axios from "axios"
export interface IProduct {
    id: number,
    name: string,
    price: number,
    description: string,
    quantity: number
}

const fetchProducts = async (): Promise<IProduct[] | undefined> => {
    try {
        const { data } = await axios.get<IProduct[]>('http://localhost:3000/products')
        return data
    } catch (error) {
        console.log(error);
    }
}

const deleteProduct = async (id: number): Promise<void> => {
    await axios.delete(`http://localhost:3000/products/${id}`)
}
const createProduct = async (product: Omit<IProduct, "id">): Promise<void> => {
    await axios.post(`http://localhost:3000/products/`, product)
}

const fetchProductById = async (id: string): Promise<IProduct | undefined> => {
    try {
        const { data } = await axios.get(`http://localhost:3000/products/${id}`)
        return data;
    } catch (error) {
        throw new Error('Network response was not ok')

    }
}

const updateProduct = async (id: string, product:  Omit<IProduct, "id">): Promise<IProduct | undefined> => {
    try {
        const { data } = await axios.put(`http://localhost:3000/products/${id}`, product)
        return data;
    } catch (error) {
        throw new Error('Network response was not ok')
    }
}


export const productServices = {
    fetchProducts,
    deleteProduct,
    createProduct,
    fetchProductById,
    updateProduct
}