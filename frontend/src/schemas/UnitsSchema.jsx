import * as Yup from "yup";

export const UnitsSchema = Yup.object({
  name: Yup.string().min(2).max(25).required("Please Enter Unit"),
});
