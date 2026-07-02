import * as Yup from "yup";

export const itemsSchema = Yup.object({
  name: Yup.string().min(2).max(25).required("Please Enter Item  Name"),
  category_id: Yup.number()
    .typeError("Please select a valid category")
    .required("Please select a category"),
  unit_id: Yup.number()
    .typeError("Please select a valid unit")
    .required("Please select a unit"),
});
