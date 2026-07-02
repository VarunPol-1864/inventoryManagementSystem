import * as Yup from "yup";

export const loginSchema = Yup.object({
  // name: Yup.string().min(2).max(25).required("Please Enter your name"),
  mobile: Yup.string().min(10).required("Please enter mobile number"),
  password: Yup.string().min(5).required("Please enter your password"),
});
