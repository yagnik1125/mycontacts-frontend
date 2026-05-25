import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight } from "lucide-react";
import Loader from "../components/Loader";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const res = await API.post("/users/login", form);

      localStorage.setItem("token", res.data.accessToken);

      toast.success("Welcome back");

      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader/>;
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-[#020617] px-4">

      <div className="absolute w-125 h-125 bg-blue-600/20 blur-3xl rounded-full -top-50 -left-25" />

      <div className="absolute w-100 h-100 bg-cyan-500/20 blur-3xl rounded-full -bottom-37.5 -right-25" />

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md"
      >
        <div className="backdrop-blur-2xl bg-white/5 border border-white/10 shadow-2xl rounded-4xl p-8">

          <div className="mb-10">
            <h1 className="text-5xl font-black tracking-tight">
              Welcome Back
            </h1>

            <p className="text-slate-400 mt-3 text-lg">
              Login to continue managing contacts.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="email"
                placeholder="Email address"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 sm:py-4 pl-12 pr-4 outline-none focus:border-blue-500 transition-all"
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />
            </div>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="password"
                placeholder="Password"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 sm:py-4 pl-12 pr-4 outline-none focus:border-blue-500 transition-all"
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
              />
            </div>

            <button className="group w-full bg-blue-600 hover:bg-blue-500 rounded-2xl py-3.5 sm:py-4 font-semibold flex items-center justify-center gap-2 transition-all">
              Login
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-all"
              />
            </button>
          </form>

          <p className="text-center text-slate-400 mt-8">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-blue-400 hover:text-blue-300 font-medium"
            >
              Create account
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}