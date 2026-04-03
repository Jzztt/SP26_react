import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { productServices } from "../services/products";
import { Button, Popconfirm, Table } from "antd";
import { Link } from "react-router";

interface IProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  quantity: number;
}
const Products = () => {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: ["products"],
    queryFn: productServices.fetchProducts,
  });

  const mutation = useMutation({
    mutationFn: productServices.deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });

  const handleDelete = (id: number) => {
    mutation.mutate(id);
  };

  const columns = [
    {
      title: "id",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "description",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "price",
      dataIndex: "price",
      key: "price",
    },
    {
      title: "quantity",
      dataIndex: "quantity",
      key: "quantity",
    },
    {
      title: "Action",
      key: "action",
      render: (product: IProduct) => {
        console.log(product);
        return (
          <>
            <Link to={`/product-edit/${product.id}`}>
              <Button type="primary">Edit</Button>
            </Link>
            <Popconfirm
              title="Delete the task"
              description="Are you sure to delete this task?"
              onConfirm={() => handleDelete(product.id)}
            >
              <Button danger>Delete</Button>
            </Popconfirm>
          </>
        );
      },
    },
  ];

  return (
    <>
      <Link to="/product-create">
        <Button> Add product </Button>
      </Link>
      <Table dataSource={query.data} columns={columns} rowKey="id" />
    </>
  );
};

export default Products;
