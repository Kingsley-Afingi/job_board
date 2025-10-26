
import { useForm } from "react-hook-form";
import { z } from "zod";
import CustomInput from "../CustomInput";
import CustomButton from "../CustomButton";
import { FaSearch } from "react-icons/fa";
import { zodResolver } from "@hookform/resolvers/zod";
const searchSchema = z.object({
  keywords: z.string().optional(),
  location: z.string().optional(),
});

type SearchForm = z.infer<typeof searchSchema>;
const Search = () => {
  const className = "bg-white";
  const { register, handleSubmit } = useForm<SearchForm>({
    defaultValues: {
      keywords: "",
      location: "",
    },
    resolver: zodResolver(searchSchema),
  });

  const onSubmit = (data: SearchForm) => {
    // Handle form submission
    console.log("Form submitted", data);
  };
  return (
    <form
      className=" md:mx-auto flex md:gap-1 gap-2 justify-center md:flex-row flex-col md:p-0 p-3"
      onSubmit={handleSubmit(onSubmit)}
    >
      {searchLists.map((item, index) => (
        <CustomInput
          key={index}
          type={"text"}
          name={item.name}
          placeholder={item.placeholder}
          className={className}
          register={register}
        />
      ))}

      <CustomButton
        className={`md:w-auto flex items-center gap-1  justify-center`}
      >
        <FaSearch /> Search
      </CustomButton>
    </form>
  );
};

export default Search;


const searchLists = [
  {
    name: "keyword",
    type: "text",
    placeholder: "Keywords",
  },
  {
    name: "location",
    type: "text",
    placeholder: "Location",
  },
];
