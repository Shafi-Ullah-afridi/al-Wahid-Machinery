import React, { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [state, setState] = useState("Sign Up");

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [pnumber, setPnumber] = useState("");
  const [cnic, setCnic] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = (e) => {
    e.preventDefault();
    toast.success(`${state} successfully`);
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800"
    >
      {/* Title */}
      <div className="inline-flex items-center gap-2 mb-6 mt-10">
        <p className="text-3xl prata-regular">{state}</p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-800" />
      </div>

      {/* SIGN UP ONLY FIELDS */}
      {state === "Sign Up" && (
        <>
          <input
            placeholder="Full Name"
            className="w-full px-3 py-2 border border-gray-800"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
          />

          <input
            placeholder="Address"
            className="w-full px-3 py-2 border border-gray-800"
            value={address}
             required
            onChange={(e) => setAddress(e.target.value)}
          />

          <input
            placeholder="Phone Number"
            className="w-full px-3 py-2 border border-gray-800"
            value={pnumber}
             required
            onChange={(e) => setPnumber(e.target.value)}
          />

          <input
            placeholder="CNIC"
            className="w-full px-3 py-2 border border-gray-800"
            value={cnic}
             required
            onChange={(e) => setCnic(e.target.value)}
          />
        </>
      )}

      {/* COMMON FIELDS */}
      <input
        placeholder="Email"
        className="w-full px-3 py-2 border border-gray-800"
        value={email}
         required
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full px-3 py-2 border border-gray-800"
        value={password}
         required
        onChange={(e) => setPassword(e.target.value)}
      />

      {/* Forgot Password (Login only) */}
      {state === "Login" && (
        <p
          className="w-full text-left text-sm text-black cursor-pointer"
         // onClick={() => navigate("/forgot-password")}
        >
          Forgot Password?
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        className="w-full mt-2 bg-black text-white py-2"
      >
        {state}
      </button>

      {/* Toggle */}
      <p className="text-sm cursor-pointer">
        {state === "Login" ? (
          <>
            Don’t have an account?{" "}
            <span
              className="text-blue-600"
              onClick={() => setState("Sign Up")}
            >
              Sign Up
            </span>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <span
              className="text-blue-600"
              onClick={() => setState("Login")}
            >
              Login
            </span>
          </>
        )}
      </p>
    </form>
  );
};

export default Login;
