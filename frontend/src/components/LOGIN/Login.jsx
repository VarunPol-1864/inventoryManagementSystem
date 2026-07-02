import { FaRegUser } from "react-icons/fa";
import { CiMobile3 } from "react-icons/ci";
import { TbPasswordUser } from "react-icons/tb";
import { useFormik } from "formik";
import { loginSchema } from "../../schemas";
import api from "../Api/api.jsx";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
const Login = () => {
  const navigate = useNavigate();
  const getData = async (mobile) => {
    try {
      const res = await api.get(`/users/${mobile}`);
      if (!res.data) {
        toast.error("User Not Registered!");
      }
      return res.data;
    } catch (err) {
      toast.error(`Error validating user: ${err.message}`);
    }
  };

  const initialValues = {
    mobile: "",
    password: "",
  };

  const { values, touched, errors, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues: initialValues,
      validationSchema: loginSchema,
      validateOnChange: true,
      validateOnBlur: true,
      onSubmit: async (values, action) => {
        const data = await getData(values.mobile);

        if (data) {
          if (values.password === data.password) {
            toast.success("Logged in successfully!");
            action.resetForm();
            navigate("/app");
          } else {
            toast.error("Invalid Password!");
          }
        }
      },
    });
  return (
    <>
      <div className="min-h-screen flex justify-center items-center bg-linear-to-tl from-blue-400 to-yellow-400 p-4">
        <form
          className="w-full max-w-md p-6 sm:p-8 border-0 hover:shadow-black hover:shadow-xl rounded-4xl flex flex-col items-center bg-yellow-100 mx-auto transition-shadow duration-300"
          onSubmit={handleSubmit}
        >
          <div className="text-center mb-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-amber-400 tracking-tight">
              ISKCON Kolhapur
            </h2>
            <h2 className="text-2xl sm:text-3xl font-semibold text-blue-700 mt-1">
              Radha Krupa Kitchen
            </h2>
          </div>

          <h1 className="text-xl sm:text-2xl font-semibold text-black mb-4">
            Login To Proceed
          </h1>

          <div className="border-0 shadow-black hover:shadow-sm rounded-3xl w-full flex flex-col items-center p-4 mb-4">
            <div className="flex justify-center items-center gap-2 mb-3">
              <CiMobile3 className="text-2xl sm:text-3xl text-blue-700" />
              <label
                htmlFor="mobile"
                className="text-lg sm:text-xl font-medium text-slate-700"
              >
                Mobile Number
              </label>
            </div>

            <div className="w-full flex flex-col items-center">
              {errors.mobile && touched.mobile ? (
                <p className="text-red-700 font-bold text-xs sm:text-sm mb-1 text-center animate-pulse">
                  {errors.mobile}
                </p>
              ) : null}

              <input
                type="text"
                id="mobile"
                name="mobile"
                value={values.mobile}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter Mobile Number"
                className={`w-full max-w-70 rounded-3xl border p-2.5 text-center text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                  errors.mobile && touched.mobile
                    ? "border-red-500"
                    : "border-slate-300"
                }`}
              />
            </div>
          </div>

          <div className="border-0 shadow-black hover:shadow-sm rounded-3xl w-full flex flex-col items-center p-4 mb-6">
            <div className="flex justify-center items-center gap-2 mb-3">
              <TbPasswordUser className="text-2xl sm:text-3xl text-blue-700" />
              <label
                htmlFor="password"
                className="text-lg sm:text-xl font-medium text-slate-700"
              >
                Password
              </label>
            </div>

            <div className="w-full flex flex-col items-center">
              {errors.password && touched.password ? (
                <p className="text-red-700 font-bold text-xs sm:text-sm mb-1 text-center animate-pulse">
                  {errors.password}
                </p>
              ) : null}

              <input
                type="password"
                id="password"
                name="password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter Password"
                className={`w-full max-w-70 rounded-3xl border p-2.5 text-center text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                  errors.password && touched.password
                    ? "border-red-500"
                    : "border-slate-300"
                }`}
              />
            </div>
          </div>

          <div className="w-full flex justify-center">
            <button
              className="btn-primary min-w-35 px-6 py-2.5 text-sm sm:text-base font-medium transition-transform active:scale-95 cursor-pointer"
              type="submit"
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Login;
