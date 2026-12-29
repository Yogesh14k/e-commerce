import React, { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import PageTitle from "../components/PageTitle";
import { useDispatch, useSelector } from "react-redux";
import {
  forgetPassword,
  removeErrors,
  removeSuccess,
} from "../features/user/userSlice";
import toast from "react-hot-toast";

const ForgetPassword = () => {
  const { error, loading, success, message } = useSelector(
    (state) => state.user,
  );
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (error) {
      toast.error(error, { position: "top-center", autoClose: 3000 });
      dispatch(removeErrors());
    }
    if (success) {
      toast.success(message, { position: "top-center", autoClose: 3000 });
      dispatch(removeSuccess());
    }
  }, [dispatch, error, success]);

  const forgetPasswordSubmit = (e) => {
    e.preventDefault();
    dispatch(forgetPassword({ email }));
    setEmail("");
  };

  return (
    <>
      <NavBar />
      <PageTitle title="Reset your password" />
      <div className="min-h-screen flex flex-col items-center bg-gray-50 py-12 sm:px-6 lg:px-8 pt-24">
        {" "}
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 drop-shadow-sm">
            Forget Password
          </h2>
        </div>
        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow-xl rounded sm:px-10 flex flex-col items-center border border-gray-100">
            <form className="w-full" onSubmit={forgetPasswordSubmit}>
              <div>
                <label
                  htmlFor="emailReset"
                  className="block font-sm text-semibold text-gray-700 ml-1"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  name=""
                  id="emailReset"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="hello@example.com"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
              </div>
              <button
                type="submit"
                className="mt-3 w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-md shadow-indigo-200 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98]"
              >
                Send reset link
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ForgetPassword;
