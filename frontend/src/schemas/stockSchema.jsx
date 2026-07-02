import * as Yup from "yup";

export const stockSchema = Yup.object({
  // This 'rows' key must match the key in your formik initialValues
  date: Yup.date().required("Please select a Date"),
  user_id: Yup.number()
    .typeError("Please select a valid User")
    .required("Please select a User"),
  rows: Yup.array().of(
    Yup.object({
      item_id: Yup.number()
        .typeError("Please select a valid Item")
        .required("Please select an Item"),
      unit: Yup.string().required("Unit is required"),
      quantity: Yup.number()
        .min(0, "Cannot be negative")
        // .max(1000, "Max 1000")
        .required("Quantity is required"),
      rate: Yup.number()
        .min(0, "Cannot be negative")
        .required("Rate is required"),
      total: Yup.number()
        .typeError("Total must be a number")
        .required("Total is required"),
    }),
  ),
});
