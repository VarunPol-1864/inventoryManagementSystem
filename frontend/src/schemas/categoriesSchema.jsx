import * as Yup from "yup";

export const categoriesSchema = Yup.object({
  name: Yup.string().min(2).max(25).required("Please Enter Category Name"),
});
