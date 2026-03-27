import { useQuery } from "@tanstack/react-query";
import { productServices } from "../services/products";
import { Table } from "antd";

const Products = () => {
  const query = useQuery({
    queryKey: ["products"],
    queryFn: productServices.fetchProducts,
  });
  console.log(query);


  const columns = [
  {
    title: 'id',
    dataIndex: 'id',
    key: 'id',
  },
  {
    title: 'name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'description',
    dataIndex: 'description',
    key: 'description',
  },
];

  return<Table dataSource={query.data} columns={columns} rowKey="id" />;;
};

export default Products;
