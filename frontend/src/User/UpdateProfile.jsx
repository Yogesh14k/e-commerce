import React, { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  loadUser,
  removeErrors,
  removeSuccess,
  updateProfile,
} from "../features/user/userSlice";
import toast from "react-hot-toast";

const UpdateProfile = () => {
  const { user, error, success, loading } = useSelector((state) => state.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatar, setAvatar] = useState("");
  const [preview, setPreview] = useState("../src/assets/profile1.jpg");

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      if (user.avatar?.url) {
        setPreview(user.avatar.url);
      }
    }
    if (error) {
      alert(error);
      dispatch(removeErrors());
    }
    if (success) {
      //dispatch(loadUser());
      toast.success("Profile updated successfully", {
        position: "top-center",
        autoClose: 3000,
      });

      navigate("/profile");

      dispatch(removeSuccess());
    }
  }, [user, dispatch, error, success, navigate]);

  const handleChange = (e) => {
    const fileReader = new FileReader();
    fileReader.onload = () => {
      if (fileReader.readyState === 2) {
        setPreview(fileReader.result);
        setAvatar(fileReader.result);
      }
    };
    fileReader.readAsDataURL(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const myForm = new FormData();

    myForm.set("name", name);
    myForm.set("email", email);
    if (avatar) {
      myForm.set("avatar", avatar);
    }
    dispatch(updateProfile(myForm));
  };

  return (
    <>
      <NavBar />
      <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 sm:px-6 lg:px-8 pt-12">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 drop-shadow-sm">
            Update Profile
          </h2>
        </div>
        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl">
          <div className="bg-white py-10 px-6 shadow-xl rounded sm:px-12 flex flex-col items-center border border-gray-100">
            <form
              className="w-full"
              encType="multipart/form-data"
              onSubmit={handleSubmit}
            >
              <div className="flex flex-col items-center mb-6">
                <div className="w-28 h-28 mb-4">
                  <img
                    src={preview}
                    alt="Avatar Preview"
                    className="rounded-full w-full object-cover border-4 border-indigo-100 shadow-sm"
                  />
                </div>
                <label
                  className="block bg-indigo-50 text-indigo-700 px-4 py-2 font-semibold text-sm cursor-pointer rounded-lg hover:bg-indigo-100 transition"
                  htmlFor="avatar"
                >
                  Change Photo
                  <input
                    type="file"
                    name="avatar"
                    id="avatar"
                    accept="image/*"
                    className="hidden"
                    onChange={handleChange}
                  />
                </label>
              </div>
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-gray-700 ml-1"
                >
                  Name
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="appearance-none block w-full px-4 py-3 border border-gray-200 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-700 ml-1"
                >
                  Email address
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    id="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="appearance-none block w-full px-4 py-3 border border-gray-200 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-md shadow-indigo-200 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98]"
                >
                  Update Details
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default UpdateProfile;
