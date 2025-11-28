import { useMutation } from "@tanstack/react-query";
import { mockLogin } from "../api/mockLogin";

export function useLogin(onSuccess) {
  return useMutation({
    mutationFn: mockLogin,
    onSuccess,
  });
}