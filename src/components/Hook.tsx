import React, { useCallback, useMemo, useState } from "react";

const Button = React.memo(({ onClick }: { onClick: () => void }) => {
  return <button onClick={onClick}>Increament</button>;
});

const Hook = () => {
  const [count, setCount] = useState(0);

  const [productprice, setProductPrice] = useState([100, 200, 300]);

  const increment = useCallback(() => {
    setCount((c) => c + 1);
  }, []);

  const memoizedValue = useMemo(() => {
    return productprice.reduce((total, price) => total + price, 0);
  }, [productprice]);

  return (
    <>
      <p>{count}</p>
      <p>Memoized Value: {memoizedValue}</p>
      <Button onClick={increment} />
    </>
  );
};

export default Hook;
