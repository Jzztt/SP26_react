import { useMutation } from "@tanstack/react-query";
import { Form } from "antd";
import { authService, type IPayLoadRegister } from "../services/auth";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

export const Register = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: authService.register,
    onSuccess: async () => {
      await toast.success("Registration successful!");
      form.resetFields();
      navigate("/login");
    },
  });
  const register = (data: IPayLoadRegister) => {
    mutation.mutate(data);
  };
  return (
    <>
      <Form form={form} onFinish={register}>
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
          <button type="submit">Register</button>
        </Form.Item>
      </Form>
    </>
  );
};
