import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { loginUser } from "../app/userApi";;
import InputField from "../components/InputField";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AppButton from "../components/AppButton";


const Login = () => {
  const { loading, userInfo, message } = useSelector((state) => state.user);
  console.log('userInfo: ', userInfo);
  console.log('message: ', message);

  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });
useEffect(()=>{

  

},[])
  useEffect(() => {

    if (message && !loading && !userInfo) {
      toast.error(message);
      console.log('error: ', message);
    } else if (message && !loading && userInfo) {
      toast.success(message);
    }
  }, [dispatch, loading, userInfo, message]);

  const handleLogin = (e) => {
    e.preventDefault();
    setErrors({ email: "", password: "" });

    let hasError = false;
    let newErrors = { email: "", password: "" };

    if (!email.trim()) {
      newErrors.email = "Email is required.";
      hasError = true;
    }

    if (!password.trim() || password.length < 4) {
      newErrors.password = "Password must be at least 6 characters.";
      hasError = true;
    }

    setErrors(newErrors);
        // localStorage.setItem('ACCESS_TOKEN', token);

    if (!hasError) {
      const payload = { email, password };
      dispatch(loginUser(payload));
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="bg-white p-5 shadow-lg rounded-lg" style={{ width: "400px" }}>
        <h2 className="text-center text-xl font-semibold mb-4">Login</h2>
        <form onSubmit={handleLogin}>
          <InputField
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors({ ...errors, email: "" });
            }}
            placeholder="Enter email"
            name="email"
            type="email"
            className="mt-5 block w-full p-2 !border !border-gray-300 rounded  focus:ring-2 focus:ring-blue-200 focus:ring-opacity-50 "
            customeClass={errors.email ? "border-red-500" : ""}
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

          <InputField
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrors({ ...errors, password: "" });
            }}
            placeholder="Enter password"
            name="password"
            type="password"
            className="mt-5 block w-full p-2 !border !border-gray-300 rounded  focus:ring-2 focus:ring-blue-200 focus:ring-opacity-50 "
            customeClass={errors.password ? "border-red-500" : ""}
          />
          {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}


          <AppButton
            variant="contained"
            type="submit"
            title="Login"
            onClick={handleLogin}
            className="w-full py-2 px-4 bg-[#5A2360] text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 mt-6" />
        </form>
        <p className="text-center mt-4 text-sm">
        
           <a href ="/Verify-EmailOtp" className="text-blue-500 hover:text-blue-700">
                    <h1>Forgot Password?</h1> 
                    </a>
        </p>
        <p className="text-center mt-4 text-sm">
          Create account{" "}
          <a href="/signup" className="text-blue-500 hover:text-blue-700">
            SignUp
          </a>
        </p>
      </div>

      <ToastContainer position="top-center" autoClose={3000} hideProgressBar newestOnTop />
    </div>
  );
};

export default Login;
