import axios from "axios"

export interface IPayLoadRegister{
    email: string,
    password: string,
}
export interface IPayLoadLogin extends IPayLoadRegister{}

const register = async (payload: IPayLoadRegister) => {
    try {
        await axios.post('http://localhost:3000/register', payload)
    } catch (error) {
        throw new Error('Something went wrong')

    }
}
const login = async (payload: IPayLoadLogin) => {
    try {
       const {data} = await axios.post('http://localhost:3000/login', payload)
       return data;
    } catch (error) {
        throw new Error('Something went wrong')
    }
}
export const authService = {
    register,
    login
}