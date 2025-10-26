import { useForm } from "react-hook-form";
import { LoginFormData, loginSchema } from "../../schema/authSchema";
import { zodResolver } from "@hookform/resolvers/zod";

const useLogin = () => {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormData) => console.log(data);
  return {
    handleSubmit,
    register,
    errors,
    onSubmit,
  };
};

export default useLogin;
