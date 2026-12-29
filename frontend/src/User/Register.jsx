import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

import PageTitle from "../components/PageTitle";
import {
  register,
  removeErrors,
  removeSuccess,
} from "../features/user/userSlice";

const Register = () => {
  const [preview, setPreview] = useState(
    "https://ui-avatars.com/api/?name=User&background=random",
  );

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [avatar, setAvatar] = useState("");

  const { name, email, password } = user;

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { success, error, loading } = useSelector((state) => state.user);

  const handleChange = (e) => {
    console.log(e.target.value);
    if (e.target.name === "avatar") {
      const reader = new FileReader();

      reader.onload = () => {
        if (reader.readyState === 2) {
          setPreview(reader.result);
          setAvatar(reader.result);
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    } else {
      setUser({
        ...user,
        [e.target.name]: e.target.value,
      });
    }
  };

  const registerNow = (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      toast.error("Please fill out all the required fields", {
        position: "top-center",
        autoClose: 3000,
      });
      return;
    }

    const myForm = new FormData();

    myForm.set("name", name);
    myForm.set("email", email);
    myForm.set("password", password);
    myForm.set("avatar", avatar);

    console.log("Avatar:", avatar.substring(0, 50));
    console.log("FormData Avatar:", myForm.get("avatar"));

    dispatch(register(myForm));
  };

  useEffect(() => {
    if (error) {
      toast.error(error, {
        position: "top-center",
        autoClose: 3000,
      });

      dispatch(removeErrors());
    }
  }, [dispatch, error]);

  useEffect(() => {
    if (success) {
      toast.success("Registration Successful", {
        position: "top-center",
        autoClose: 3000,
      });

      dispatch(removeSuccess());
      navigate("/login");
    }
  }, [dispatch, success, navigate]);

  return (
    <>
      <PageTitle title="Registration Form" />

      <div className="bg-gray-50 flex items-center justify-center min-h-screen">
        <div className="w-full max-w-md p-8 rounded-2xl shadow-xl">
          <form
            onSubmit={registerNow}
            encType="multipart/form-data"
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800">
                Create Account
              </h2>

              <p className="text-sm text-gray-500 mt-2">
                Join us and start your journey
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 block">
                Username
              </label>

              <input
                type="text"
                name="name"
                value={name}
                onChange={handleChange}
                placeholder="johndoe"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label>Email</label>

              <input
                type="email"
                name="email"
                value={email}
                onChange={handleChange}
                placeholder="hello@example.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label>Password</label>

              <input
                type="password"
                name="password"
                value={password}
                onChange={handleChange}
                placeholder="********"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div className="flex items-center space-x-4">
              <img
                src={preview}
                alt="Preview"
                className="h-12 w-12 rounded object-cover"
              />

              <input
                type="file"
                name="avatar"
                accept="image/*"
                onChange={handleChange}
                className="block w-full text-sm text-slate-500
                file:mr-4
                file:py-2
                file:px-4
                file:rounded-full
                file:border-0
                file:text-sm
                file:font-semibold
                file:bg-indigo-50
                file:text-indigo-700
                hover:file:bg-indigo-100"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl"
            >
              {loading ? "Please Wait..." : "Sign Up"}
            </button>

            <p className="text-center text-sm">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-indigo-600 font-semibold hover:underline"
              >
                Sign in here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
};

export default Register;
