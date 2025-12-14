import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  asyncDeleteProduct,
  asyncUpdateProduct,
} from "../Store/Actions/productsActions";

const Products_Details = () => {
  const { id } = useParams();
  const users = useSelector((state) => state.userReducer.users);
  const products = useSelector((state) => state.productReducer.products);
  const product = products?.find((product) => product.id == id);

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      image: product?.image,
      title: product?.title,
      price: product?.price,
      description: product?.description,
      category: product?.category,
    },
  });
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const UpdateProducthandler = (product) => {
    dispatch(asyncUpdateProduct(id, product));
  };

  const deleteHandler = () => {
    dispatch(asyncDeleteProduct(id));
    navigate("/products");
  };

  return product ? (
    <>
      <div className="overflow-auto">
        <div className="w-full flex">
          <img src={product.image} className="w-1/2 h-1/2 object-cover" />

          <div className="w-1/2 h-1/2 px-3">
            <h1 className="text-5xl wrap-break-word font-semibold mb-10">
              {product.title}
            </h1>
            <p className="text-xl font-thin mb-3">{product.description}</p>
            <small className="text-xl px-4 py-2 rounded block ">
              $:-{product.price}
            </small>

            <button className="bg-gray-950 px-5 py-2 rounded cursor-pointer mb-8">
              Add to Cart
            </button>
          </div>
        </div>
        <hr className="my-3" />

        {/* UPDATE / DELETE FORM:- */}

        <div>
          {users && users?.isAdmin && (
            <form
              className="flex flex-col justify-center items-center my-5"
              onSubmit={handleSubmit(UpdateProducthandler)}
            >
              <input
                {...register("image")}
                type="url"
                placeholder="Image URL"
                className="mb-4 outline-0 border-2 p-2 text-xl w-1/4"
              />
              <input
                {...register("title")}
                type="text"
                placeholder="Enter User Title"
                className="mb-4 outline-0 border-2 p-2 text-xl w-1/4"
              />

              <input
                {...register("price")}
                type="number"
                placeholder="Price"
                className="mb-4 outline-0 border-2 p-2 text-xl w-1/4"
              />
              <input
                {...register("description")}
                type="text"
                placeholder="Description"
                className="mb-4 outline-0 border-2 p-2 text-xl w-1/4"
              />

              <input
                {...register("category")}
                type="text"
                placeholder="category"
                className="mb-4 outline-0 border-2 p-2 text-xl w-1/4"
              />

              <button className="bg-gray-950 px-6 py-2 rounded my-5">
                UPDATE USER
              </button>

              <button
                type="button"
                className="bg-red-700 px-6 py-2 rounded cursor-pointer"
                onClick={deleteHandler}
              >
                DeleteProducts
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  ) : (
    "Loading..."
  );
};

export default Products_Details;
