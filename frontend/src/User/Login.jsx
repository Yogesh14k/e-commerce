import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login, removeErrors, removeSuccess } from "../features/user/userSlice";
import toast from "react-hot-toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { error, loading, success, isAuthenticated } = useSelector(
    (state) => state.user,
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const loginSubmit = (e) => {
    e.preventDefault();
    dispatch(login({ email, password }));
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
      toast.success("Login Successful", {
        position: "top-center",
        autoClose: 3000,
      });

      dispatch(removeSuccess());
      navigate("/");
    }
  }, [dispatch, success, navigate]);

  return (
    <div className="bg-gray-50 flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-xl">
        <form className="space-y-6" onSubmit={loginSubmit}>
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800">Welcome Back</h2>

            <p className="text-sm text-gray-500 mt-2">
              Please enter your details to sign in
            </p>
          </div>

          <div className="space-y-2">
            <label>Email</label>

            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl"
          >
            Login
          </button>

          <p className="text-center text-sm">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-indigo-600 font-semibold hover:underline"
            >
              Sign up Here
            </Link>
          </p>
          <p className="text-sm text-center text-gray-600">
            Forget your Password?{" "}
            <Link
              to="/password/forget"
              className="text-indigo-600 font-semibold hover:underline"
            >
              Reset password
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
