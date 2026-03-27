import axios from "axios"
interface IProduct {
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
export const productServices = {
    fetchProducts
}