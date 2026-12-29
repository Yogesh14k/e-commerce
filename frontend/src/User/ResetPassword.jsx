import React, { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import PageTitle from "../components/PageTitle";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  removeErrors,
  removeSuccess,
  resetPassword,
} from "../features/user/userSlice";

const ResetPassword = () => {
  const { error, success, message, loading } = useSelector(
    (state) => state.user,
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token } = useParams();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const resetPasswordSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Password doesn't match", {
        position: "top-center",
        autoClose: 3000,
      });
      return;
    }
    const data = {
      password,
      confirmPassword,
    };

    dispatch(resetPassword({ token, userData: data }));
  };

  useEffect(() => {
    if (error) {
      console.log(error);
      toast.error(error, { position: "top-center", autoClose: 3000 });
      dispatch(removeErrors());
    }
    if (success) {
      toast.success("Password Reset successfully", {
        position: "top-center",
        autoClose: 3000,
      });
      dispatch(removeSuccess());
      navigate("/login");
    }
  }, [dispatch, error, success]);

  return (
    <>
      <NavBar />
      <PageTitle title="Resetting Password" />
      <div className="min-h-screen flex flex-col items-center bg-gray-50 py-12 sm:px-6 lg:px-8 pt-24">
        {" "}
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 drop-shadow-sm">
            Reset Password
          </h2>
        </div>
        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow-xl rounded sm:px-10 flex flex-col items-center border border-gray-100">
            <form className="space-y-6 w-full" onSubmit={resetPasswordSubmit}>
              <div>
                <label
                  htmlFor="newPassword"
                  className="block text-sm font-medium text-gray-700 ml-1"
                >
                  New Password
                </label>
                <div>
                  <input
                    type="password"
                    placeholder="Enter new password"
                    value={password}
                    name="newPassword"
                    id="newPassword"
                    onChange={(e) => setPassword(e.target.value)}
                    className="appearance-none block w-full px-4 py-3 border border-gray-200 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    required
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-gray-700 ml-1"
                >
                  Confirm Password
                </label>
                <div>
                  <input
                    type="password"
                    placeholder="Enter confirm password"
                    value={confirmPassword}
                    name="confirmPassword"
                    id="confirmPassword"
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="appearance-none block w-full px-4 py-3 border border-gray-200 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full px-4 py-3 text-white rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98]"
              >
                Reset Password
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResetPassword;
