import { Route, Routes } from 'react-router'
import Home from './components/Home'
import Products from './pages/Products'
import ProductCreate from './pages/ProductCreate'
const App = () => {

  return (
    <>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/product' element={<Products />} />
      <Route path='/product-create' element={<ProductCreate />} />
    </Routes>
    </>
  )
}

export default App