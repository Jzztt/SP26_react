import { Route, Routes } from 'react-router'
import Home from './components/Home'
import Products from './pages/Products'
const App = () => {

  return (
    <>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/product' element={<Products />} />
    </Routes>
    </>
  )
}

export default App