import React, { useState } from "react";
import ChildComponents from "./ChildComponents";
import About from "./About";
import LifeCycle from "./LifeCycle";
interface IProduct {
  id: number;
  name: string;
  price: number;
}

const Home = () => {
  // useState
  const [count, setCount] = useState(0);
  // props => truyền dữ liệu từ cha xuống con
  const handleCount = () => {
    setCount((prev) => prev + 1);
  };

  const [isShow, setIsShow] = useState(true);

  const handleShow = () => {
    setIsShow((prev) => !prev);
  };
  const discount = undefined;

  const [products, setProducts] = useState<IProduct[]>([
    { id: 1, name: "Iphone 14 Pro Max", price: 30000000 },
    { id: 2, name: "Iphone 15 Pro", price: 25000000 },
    { id: 3, name: "Iphone 14", price: 20000000 },
  ]);


  return (
    <>
      {/* list rendering */}
      {products.length && products.map((product) => (
        <div key={product.id}>
          <p>{product.id}</p>
          <p>{product.name}</p>
          <p>{product.price}</p>
        </div>
      ))}

      {/* conditional rendering */}
      {/* điều kiện ? điều kiện đúng : điều kiện sai */}
      {isShow ? <p>Bạn dã đăng nhập</p> : <p>Bạn chưa đăng nhập</p>}
      {/* điều kiện && điều kiện đúng */}
      {isShow && <p>Bạn dã đăng nhập</p>}
      {/* điều kiện || điều kiện sai */}
      {isShow || <p>Bạn chưa đăng nhập</p>}
      {discount ?? <p>Không có giảm giá</p>}
      <button onClick={handleShow}>Change Show</button>

      <p>{count}</p>
      <button onClick={handleCount}>Increment</button>
      <ChildComponents count={count} />
      <About />

      {isShow && <LifeCycle  />}
    </>
  );
};
export default Home;
