import * as Yup from "yup";

export const OrdersSchema = Yup.object({
  date: Yup.date().required("Please select a Date"),
  user_id: Yup.number()
    .typeError("Please select a valid User")
    .required("Please select a User"),
});
