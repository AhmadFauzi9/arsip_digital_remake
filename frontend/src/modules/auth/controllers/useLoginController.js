"use client";

import { useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { useRouter } from "next/navigation";
import { usePreviewSession } from "../context";
import {
  initialLoginForm,
  recoveryPreviewMessage,
} from "../models/login";

export default function useLoginController() {
  const router = useRouter();
  const notify = useFeedback();
  const { signIn } = usePreviewSession();
  const [name, setName] = useState(initialLoginForm.name);
  const [password, setPassword] = useState(initialLoginForm.password);
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const issue = signIn(name, password);
    if (issue) { notify(issue, "validation"); return; }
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
