import { useMutation, useQuery } from "@tanstack/react-query";
import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { productServices, type IProduct } from "../services/products";
import { Button, Form } from "antd";

const ProductEdit = () => {
  const { id } = useParams();
  const [form] = Form.useForm();
  const navigate = useNavigate();
  if (!id) {
    return;
  }
  const query = useQuery({
    queryKey: ["product", id],
    queryFn: () => productServices.fetchProductById(id),
  });

  useEffect(() => {
    if (!query?.data) {
      return;
    }
    form.setFieldsValue(query.data);
  }, [id, query.data]);

  const mutation = useMutation({
    mutationFn: (data: Omit<IProduct, "id">) => productServices.updateProduct(id, data),
    onSuccess: () => {
      navigate("/product");
    },
  })
  const handleSubmit = () => {
    mutation.mutate(form.getFieldsValue());
  };
  return (
    <>
      <h1>Update Product</h1>
      <Form
        form={form}
        name="basic"
        labelCol={{ span: 8 }}
        initialValues={{ remember: true }}
        autoComplete="off"
        onFinish={handleSubmit}
      >
        <Form.Item
          label="Product Name"
          name="name"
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

export default ProductEdit;
