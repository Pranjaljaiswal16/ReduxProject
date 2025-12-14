import { nanoid } from "@reduxjs/toolkit";
import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { asyncCreateProduct } from "../store/actions/productActions";

const Create_Product = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const CreateproductHandler = (product) => {
    product.id = nanoid();

    dispatch(asyncCreateProduct(product));
    navigate("/");
  };

  return (
    <>
      <form
        className="flex
       flex-col justify-center items-center w-full"
        onSubmit={handleSubmit(CreateproductHandler)}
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

        <button className="bg-blue-600 px-5 py-2 text-thin rounded cursor-pointer w-1/4 mt-5">
          Create Product
        </button>
      </form>
    </>
  );
};

export default Create_Product;
