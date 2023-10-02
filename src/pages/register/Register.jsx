import React, { useEffect, useState } from "react";
import Button from "../../components/Button";
import Input from "../../components/Input";
import Option from "../../components/Option";
import { Link, useNavigate } from "react-router-dom";
import { PageRoutes } from "../../enum/routes.enum";
import { apiClient, register } from "../../api";
import { toast } from "react-hot-toast";
import useAuth from "../../hooks/useAuth";
import { useMutation } from "@tanstack/react-query";

const Register = () => {
  const navigate = useNavigate();
  const currentPath = window.location.pathname;
  const { user, setUser, setAccessToken, setIsAuthenticated } = useAuth();
  const [isSubmit, setIsSubmit] = useState(false);
  const [isSelected, setIsSelected] = useState("Admin");
  const [useRegister, setUseRegister] = useState({
    name: "",
    email: "",
    password: "",
    roles: "",
  });
  const [errors, setErrors] = useState({});

  const changeHandle = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setUseRegister({ ...useRegister, [name]: value });
  };

  const userRegister = async () => {
    const res = await apiClient
      .post("/user/register", useRegister)
      .then((res) => {
        console.log(res);
        if (res.data) {
          const { message, token, user } = res.data;
          sessionStorage.setItem("token", token);
          setAccessToken(token);
          setUser(user);
          setIsAuthenticated(true);
          toast.success(message);
          navigate(PageRoutes.HOME);
        }
        // setIsSubmit(false)
      })
      .catch((err) => {
        err?.response?.data?.message
          ? toast.error(message)
          : toast.error("Register failed");
        setIsSubmit(false);
      });
    return res;
  };

  const {isLoading, mutate} = useMutation(['register'], register, {
    onSuccess : response =>{
      const { message, token, user } = res.data;
      // sessionStorage.setItem("token",token)
      localStorage.setItem("token", token);
      setAccessToken(token);
      setUser(user);
      setIsAuthenticated(true);
      toast.success(message);
      if (useRegister.roles == "Admin") {
        navigate(PageRoutes.ADMIN);
      } else if (useRegister.roles == "Supervisor") {
        navigate(PageRoutes.SUPERVISOR);
      } else {
        navigate(PageRoutes.HOME);
      }
    },
    onError : error =>{
      console.log(error);
      // error?.response?.data?.message  ? toast.error(message) :
      toast.error("Register failed");
    }
  })

  //  useEffect(()=> {
  //     if(isSubmit &&  Object.keys(errors).length == 0) {
  //        userRegister()
  //     }else {
  //        setIsSubmit(false)
  //     }
  //  },[errors,isSubmit])

  const handleSubmit = async (e) => {
    e.preventDefault();
    // console.log(useRegister);
    setErrors(validate(useRegister));
    setIsSubmit(true);

    if (Object.keys(errors).length == 0) {
      // userRegister()
      console.log("register user");
    }
    mutate(useRegister)
  };

  const validate = (values) => {
    let error = {};
    const emailVal = /^[A-Z0-9._%+-]+@[gmail]+\.[A-Z]{3}$/i;

    if (values.name == "") {
      error.name = "name is required!";
    }

    if (values.email == "") {
      error.email = "email is required!";
    } else if (!emailVal.test(values.email)) {
      error.email = "email is not validate!";
    }
    if (values.password == "") {
      error.password = "password is required!";
    }
    return error;
  };

  return (
    <>
      <section className="md:w-full md:h-[100vh] flex justify-center items-center">
        <img
          src="img.webp"
          alt="/"
          className="object-fill md:w-full md:h-[100vh] absolute -z-10"
        />

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl md:h-[550px] md:w-[350px] bg-blue-800 bg-opacity-20 flex justify-center items-center"
        >
          <div>
            <div className="md:h-[150px] md:w-[160px] ml-[82px] mt-[-40px]">
              <div className=" md:h-[100px] md:w-[100px] ml-4 rounded-[50%] overflow-hidden">
                <img src="hamro.png" className="object-cover" />
              </div>
              <h1 className="text-white py-2 font-bold font-sans">
                <span className="text-2xl text-green-600">H</span>amro
                <span className="text-2xl text-green-600"> S</span>upervisor
              </h1>
            </div>
            <div>
              <div className="flex justify-between bg-[#222] rounded-2xl md:h-[40px]">
                <Link to={PageRoutes.LOGIN}>
                  <Button
                    className={
                      currentPath == "/login"
                        ? "bg-green-400 text-black px-[30px]"
                        : "text-white px-[30px]"
                    }
                    label="LogIn"
                  />
                </Link>
                <Link to={PageRoutes.REGISTER}>
                  <Button
                    className={
                      currentPath == "/register"
                        ? "bg-green-400 text-black px-[30px]"
                        : "text-white px-[30px]"
                    }
                    label="Register"
                  />
                </Link>
              </div>
              <div>
                <Input
                  label={errors.name}
                  name="name"
                  autoComplete="off"
                  value={useRegister.name}
                  onChange={changeHandle}
                  placeholder="full name"
                  className="text-white"
                />

                <Input
                  label={errors.email}
                  name="email"
                  autoComplete="off"
                  value={useRegister.email}
                  onChange={changeHandle}
                  type="text"
                  placeholder="email@gmail.com"
                  className={"text-white"}
                />

                <Input
                  label={errors.password}
                  name="password"
                  autoComplete="off"
                  value={useRegister.password}
                  onChange={changeHandle}
                  type="password"
                  placeholder="password"
                  className="text-white"
                />

                <div className="mb-[15px]">
                  <div className="md:h-[15px] px-5 text-[14px] font-semibold text-white mb-[5px]">
                    select your role
                  </div>
                  <select
                    className="p-[10px] text-white bg-black px-[96px] rounded-2xl border-none shadow-inner..."
                    value={isSelected}
                    onChange={(e) => {
                      setUseRegister((prev) => {
                        console.log(e.target.value);
                        return {
                          ...prev,
                          role: e.target.value,
                        };
                      });
                      setIsSelected(e.target.value);
                    }}
                  >
                    <Option 
                      label="admin" 
                      name="admin" 
                      value="Admin" 
                      />

                    <Option
                      label="supervisor"
                      name="supervisor"
                      value="Supervisor"
                    />

                    <Option 
                      label="student" 
                      name="student" 
                      value="Student" 
                      />

                  </select>
                </div>
              </div>
            </div>
            <div>
              <Button
                label="Register"
                type="submit"
                isLoading={isLoading}
                className="bg-green-400 px-[114px] ml-1"
              />
            </div>
          </div>
        </form>
      </section>
    </>
  );
};

export default Register;
