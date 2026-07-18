import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { account, databases ,tablesDB} from "../lib/appwrite";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { ID } from "appwrite";

export const Signup = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm({ mode: "onChange" });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    console.log(data)
    try {
      
      setLoading(true);

      const user = await account.create({
         userId:ID.unique(),
        email: data.Email,
        password: data.password,
        

    });
    // console.log(user)

   

     

   const result=await tablesDB.createRow({
    databaseId: import.meta.env.VITE_DATABASE_ID,
    tableId:  import.meta.env.VITE_COLLECTION_USER_ID,
    rowId: ID.unique(),
    data: {
       
          UserId: user.$id,
          FirstName: data.FirstName,
          LastName: data.LastName,
          Email:  data.Email
        
    }
});
  //  console.log("successful",result)
     
      toast.success("Signup successful. Please Login.");
      navigate("/login");
    } catch (error) {
      // console.log(error)
      toast.error(error.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
  <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-emerald-100 to-teal-200 px-4">
  <form
    onSubmit={handleSubmit(onSubmit)}
    className="w-full max-w-md bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-8 space-y-5 border border-white/40"
  >
    {/* Header */}
    <div className="text-center space-y-1">
      <h2 className="text-3xl font-extrabold text-gray-800">
        Create Account
      </h2>
     
    </div>

    {/* First Name */}
    <div className="space-y-1">
      <input
        {...register("FirstName", {
          required: "First name is required",
          pattern: {
            value: /^[A-Za-z]{2,}$/,
            message: "Only letters, min 2 characters"
          }
        })}
        placeholder="First Name"
        className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
      />
      {errors.FirstName && (
        <p className="text-red-500 text-xs">
          {errors.FirstName.message}
        </p>
      )}
    </div>

    {/* Last Name */}
    <div className="space-y-1">
      <input
        {...register("LastName", {
          required: "Last name is required",
          pattern: {
            value: /^[A-Za-z]{2,}$/,
            message: "Only letters, min 2 characters"
          }
        })}
        placeholder="Last Name"
        className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
      />
      {errors.LastName && (
        <p className="text-red-500 text-xs">
          {errors.LastName.message}
        </p>
      )}
    </div>

    {/* Email */}
    <div className="space-y-1">
      <input
        type="email"
        {...register("Email", {
          required: "Email is required",
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Invalid email format"
          }
        })}
        placeholder="Email Address"
        className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
      />
      {errors.Email && (
        <p className="text-red-500 text-xs">
          {errors.Email.message}
        </p>
      )}
    </div>

    {/* Password */}
    <div className="space-y-1">
      <input
        type="password"
        {...register("password", {
          required: "Password is required",
          pattern: {
            value:
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/,
            message:
              "Min 8 chars, 1 uppercase, 1 lowercase, 1 number & 1 special char"
          }
        })}
        placeholder="Password"
        className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
      />
      {errors.password && (
        <p className="text-red-500 text-xs">
          {errors.password.message}
        </p>
      )}
    </div>

    {/* Button */}
    <button
      disabled={!isValid || loading}
      className="w-full py-3 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {loading ? "Creating account..." : "Sign Up"}
    </button>

   
  </form>
</section>


  );
};