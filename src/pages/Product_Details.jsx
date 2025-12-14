import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { nanoid } from "@reduxjs/toolkit";
import {
  asyncdeleteproduct,
  asyncUpdateproduct,
} from "../store/actions/productActions";

const Product_Details = () => {
  const { id } = useParams();
  const user = useSelector((state) => state.userReducer.users);

  const products = useSelector((state) => state.productReducer.products);

  const product = products?.find((product) => product.id == id);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      image: product?.image,
      title: product?.title,
      description: product?.description,
      price: product?.price,
      category: product?.category,
    },
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const UpdateproductHandler = (product) => {
    product.id = nanoid();
    dispatch(asyncUpdateproduct(id, product));
  };

  const DeleteHandler = () => {
    dispatch(asyncdeleteproduct(id));
    navigate("/product");
  };

  return (
    <>
      <div className="w-full flex justify-between">
        <img src={product.image} className="w-1/2 h-1/2 object-cover" />

        <div className="w-1/2 h-1/2 px-8">
          <h1 className="text-6xl font-thin my-4">
            {product.title.slice(0, 20)}
          </h1>
          <p className="text-thin text-xl my-4">
            {product.description.slice(0, 100)}...More
          </p>

          <small className="font-bold text-green-400 text-2xl my-5">
            $ {product.price}
          </small>

          <button className="bg-gray-500 px-5 py-2 rounded cursor-pointer block mt-6">
            Add to Cart
          </button>
        </div>
      </div>

      <hr className="my-3" />

      {user && user?.isAdmin && (
        <form
          className="flex
              flex-col justify-center items-center w-full"
          onSubmit={handleSubmit(UpdateproductHandler)}
        >
          <input
            {...register("image")}
            type="url"
            placeholder="Enter Please Image URL"
            className="outline-0 border-b p-2 w-1/4"
          />
          <br />
          <input
            {...register("title")}
            type="text"
            placeholder="Enter Please Title"
            className="outline-0 border-b p-2 w-1/4"
          />
          <br />
          <input
            {...register("price")}
            type="number"
            placeholder="Enter Please Price"
            className="outline-0 border-b p-2 w-1/4"
          />

          <br />

          <input
            {...register("description")}
            type="text"
            placeholder="Please Enter Description"
            className="outline-0 border-b p-2 w-1/4"
          />
          <br />

          <input
            {...register("category")}
            type="text"
            placeholder="Please Enter Category"
            className="outline-0 border-b p-2 w-1/4"
          />

          <button className="bg-blue-600 px-5 py-2 text-thin rounded cursor-pointer w-1/4 mt-5 mb-5">
            Update Product
          </button>

          <button
            type="button"
            className="bg-red-600 px-5 py-2 text-thin rounded cursor-pointer w-1/4 mt-5 mb-5"
            onClick={DeleteHandler}
          >
            Delete Product
          </button>
        </form>
      )}
    </>
  );
};

export default Product_Details;
