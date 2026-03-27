import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button, Form } from "antd";
import { productServices } from "../services/products";
import { useNavigate } from "react-router";

const ProductCreate = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: productServices.createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      navigate("/product");
    },
  });

  const handleSubmit = (values: any) => {
    mutation.mutate(values);
  };
  return (
    <>
      <h1>Create Product</h1>
      <Form
        name="basic"
        labelCol={{ span: 8 }}
        initialValues={{ remember: true }}
        autoComplete="off"
        onFinish={handleSubmit}
      >
        <Form.Item
          label="Product Name"
          name="productName"
          rules={[
            { required: true, message: "Please input your username!" },
            // {
            //   validator: (_, name) => {
            //     if (name.length < 8) {
            //       return Promise.reject(
            //         new Error('Must user name > 6 charactor'),
            //       );
            //     }
            //      return Promise.resolve();
            //   },
            // },
          ]}
        >
          <input type="text" />
        </Form.Item>
        <Form.Item label="Price" name="price">
          <input type="number" />
        </Form.Item>
        <Form.Item label="Description" name="description">
          <textarea />
        </Form.Item>
        <Form.Item label="Quantity" name="quantity">
          <input type="number" />
        </Form.Item>
        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            Submit
          </Button>
        </Form.Item>
      </Form>
    </>
  );
};

export default ProductCreate;
