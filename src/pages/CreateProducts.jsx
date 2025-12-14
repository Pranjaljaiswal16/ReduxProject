import { nanoid } from "nanoid";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { asynccreateproducts } from "../Store/Actions/productsActions";

const CreateProducts = () => {
  const { register, handleSubmit, reset } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const CreateProducts = (product) => {
    product.id = nanoid();
    // console.log(product);

    dispatch(asynccreateproducts(product));
    navigate("/products");
  };

  return (
    <>
      <form
        className="flex flex-col justify-center items-center"
        onSubmit={handleSubmit(CreateProducts)}
      >
        <input
          {...register("image")}
          type="url"
          placeholder="Enter Url Image"
          className="mb-4 outline-0 border-2 p-2 text-xl w-1/4"
        />

        <input
          {...register("title")}
          type="text"
          placeholder="Title"
          className="mb-4 outline-0 border-2 p-2 text-xl w-1/4"
        />

        <input
          {...register("price")}
          type="number"
          placeholder="Price"
          className="mb-4 outline-0 border-2 p-2 text-xl w-1/4"
        />

        <textarea
          {...register("desc")}
          type="text"
          placeholder="description"
          className="mb-4 outline-0 border-2 p-2 text-xl w-1/4"
        />

        <input
          {...register("category")}
          type="text"
          placeholder="category"
          className="mb-4 outline-0 border-2 p-2 text-xl w-1/4"
        />

        <button className="bg-blue-700 text-white cursor-pointer px-2 py-3 rounded my-3 w-1/4">
          Create Product
        </button>
      </form>
    </>
  );
};

export default CreateProducts;
