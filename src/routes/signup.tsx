import { createFileRoute } from "@tanstack/react-router";
import SignUpPage from "@/pages/signup/SignUpPage";

export const Route = createFileRoute("/signup")({
  component: SignUpPage,
});
