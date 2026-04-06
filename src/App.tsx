import { Route, Routes } from "react-router";
import Home from "./components/Home";
import Products from "./pages/Products";
import ProductCreate from "./pages/ProductCreate";
import ProductEdit from "./pages/ProductEdit";
import { Register } from "./pages/Register";
import { Toaster } from "react-hot-toast";
import Login from "./pages/Login";
const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Products />} />
        <Route path="/product-create" element={<ProductCreate />} />
        <Route path="/product-edit/:id" element={<ProductEdit />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

      </Routes>
      <Toaster position="top-right" />
    </>
  );
};

export default App;
