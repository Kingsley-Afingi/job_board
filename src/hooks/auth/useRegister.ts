import { useForm } from "react-hook-form";
import { RegisterFormData, registerSchema } from "../../schema/authSchema";
import { zodResolver } from "@hookform/resolvers/zod";

export const useRegister = () => {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<RegisterFormData>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      city: "",
      state: "",
      confirm_password: "",
    },
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (data: RegisterFormData) => console.log(data);
  return {
    handleSubmit,
    register,
    errors,
    onSubmit,
  };
};
