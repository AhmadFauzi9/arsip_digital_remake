"use client";

import { useState } from "react";
import { useToast } from "@/components/ui/ToastProvider";
import { useRouter } from "next/navigation";
import {
  initialLoginForm,
  recoveryPreviewMessage,
} from "../models/login";

export default function useLoginController() {
  const router = useRouter();
  const notify = useToast();
  const [name, setName] = useState(initialLoginForm.name);
  const [password, setPassword] = useState(initialLoginForm.password);
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setPassword("");
    router.push("/home");
  }

  function handleForgotPassword(event) {
    event.preventDefault();
    notify(recoveryPreviewMessage);
  }

  return {
    name, setName, password, setPassword, showPassword, setShowPassword,
    loading: false, cooldown: 0, isCooldown: false,
    handleSubmit, handleForgotPassword,
  };
}
