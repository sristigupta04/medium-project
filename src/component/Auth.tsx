import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import type { SignupInput } from "@sristi/backend";
import { BACKEND_URL } from "../config";

export const Auth = ({ type }: { type: "signup" | "signin" }) => {
  const navigate = useNavigate();

  const [postInput, setPostInput] = useState<SignupInput>({
    name: "",
    username: "",
    password: "",
  });

  async function sendRequest() {
    try {
      const res = await axios.post(
        `${BACKEND_URL}/api/v1/user/${
          type === "signup" ? "signup" : "signin"
        }`,
        postInput
      );

      const jwt = res.data.jwt;

      localStorage.setItem("token", jwt);

      navigate("/blog");
    } catch (e) {
      alert("Error while signing in");
    }
  }

  return (
    <div className="h-screen flex justify-center flex-col">
      <div className="flex justify-center">
        <div className="max-w-md w-full px-4">
          <div className="text-3xl font-extrabold">
            {type === "signup" ? "Create an account" : "Login to account"}
          </div>

          <div className="text-slate-400 mt-2">
            {type === "signup"
              ? "Already have an account?"
              : "Don't have an account?"}

            <Link
              className="pl-2 underline"
              to={type === "signup" ? "/signin" : "/signup"}
            >
              {type === "signup" ? "Login" : "Signup"}
            </Link>
          </div>

          {type === "signup" ? (
            <LabelledInput
              label="Name"
              placeholder="Hari"
              onChange={(e) => {
                setPostInput({
                  ...postInput,
                  name: e.target.value,
                });
              }}
            />
          ) : null}

          <LabelledInput
            label="Email"
            placeholder="Enter email"
            onChange={(e) => {
              setPostInput({
                ...postInput,
                username: e.target.value,
              });
            }}
          />

          <LabelledInput
            label="Password"
            placeholder="Enter password"
            onChange={(e) => {
              setPostInput({
                ...postInput,
                password: e.target.value,
              });
            }}
          />

          <button
            onClick={sendRequest}
            type="button"
            className="mt-6 w-full text-white bg-gray-800 hover:bg-gray-900 
            focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium 
            rounded-lg text-sm px-5 py-2.5 me-2 mb-2"
          >
            {type === "signup" ? "Sign up" : "Sign in"}
          </button>
        </div>
      </div>
    </div>
  );
};

interface LabelledInputType {
  label: string;
  placeholder: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function LabelledInput({
  label,
  placeholder,
  onChange,
}: LabelledInputType) {
  return (
    <div className="pt-4">
      <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
        {label}
      </label>

      <input
        onChange={onChange}
        type="text"
        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
        focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 
        dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 
        dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        placeholder={placeholder}
        required
      />
    </div>
  );
}