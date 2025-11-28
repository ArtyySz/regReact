import { useMutation } from "@tanstack/react-query";
import { mockVerifyOtp } from "../api/mockVerifyOtp";

export function useVerifyOtp(onSuccess) {
  return useMutation({
    mutationFn: mockVerifyOtp,
    onSuccess,
  });
}