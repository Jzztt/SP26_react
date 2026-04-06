import { useMutation } from "@tanstack/react-query";
import { Form } from "antd";
import { authService, type IPayLoadLogin } from "../services/auth";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

export const Login = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: authService.login,
    onSuccess: async (data) => {
      localStorage.setItem("token", data.accessToken);
      await toast.success("Login successful!");
      form.resetFields();
      navigate("/products");
    },
  });
  const login = (data: IPayLoadLogin) => {
    mutation.mutate(data);
  };
  return (
    <>
      <Form form={form} onFinish={login}>
        <Form.Item
          label="email"
          name="email"
          rules={[{ required: true, message: "Please enter your email" }]}
        >
          <input type="text" />
        </Form.Item>
        <Form.Item
          label="Password"
          name="password"
          rules={[{ required: true, message: "Please enter your password" }]}
        >
          <input type="password" />
        </Form.Item>
        <Form.Item>
          <button type="submit">Login</button>
        </Form.Item>
      </Form>
    </>
  );
};
