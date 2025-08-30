/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useLoginUserMutation, useRegisterUserMutation } from "@/redux/featured/auth/authApi";
import toast from "react-hot-toast";
export function useAuthHandlers() {

  // Redux hooks
  const [registerUser] = useRegisterUserMutation();
  const [loginUser] = useLoginUserMutation();
  const handleRegister = async (data: {
    name?: string;
    email: string;
    password: string;
  }) => {
    try {
      const res = await registerUser(data).unwrap();
      console.log(res);
    } catch (err: any) {
      console.error("Registration failed:", err);
      throw new Error(err?.data?.message || "Registration failed");
    }
  };
  const handleLogin = async (data: { email: string; password: string }) => {
    const res = await loginUser(data).unwrap();
    console.log("login", res);
    if (res?.error) {
      console.log(res?.error);
      throw new Error("Invalid credentials");
    } else {
      toast.success("login success");
    }
  };
  return { handleRegister, handleLogin };
}
