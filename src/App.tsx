import { Route, Routes } from 'react-router'
import Home from './components/Home'
import Products from './pages/Products'
import ProductCreate from './pages/ProductCreate'
import ProductEdit from './pages/ProductEdit'
const App = () => {

  return (
    <>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/product' element={<Products />} />
      <Route path='/product-create' element={<ProductCreate />} />
      <Route path='/product-edit/:id' element={<ProductEdit />} />
    </Routes>
    </>
  )
}

export default App