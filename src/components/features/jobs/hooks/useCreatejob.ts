

import { CreateJobForm, createJobSchema } from "@/schema/createJobSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

const useCreateJob = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateJobForm>({
    defaultValues: {
      title: "",
      description: "",
      salary: "",
      requirements: "",
      benefits: "",
      company: "",
      address: "",
      city: "",
      state: "",
      phone: "",
      email: "",
      tags: "",
    },
    resolver: zodResolver(createJobSchema),
  });

  console.log(errors);
  const onSubmit = async (data: CreateJobForm) => {
    console.log(data);
  };
  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
  };
};

export default useCreateJob;
