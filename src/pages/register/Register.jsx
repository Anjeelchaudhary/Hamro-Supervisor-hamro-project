import React, { useState } from "react";
import Button from "../../components/Button";
import Input from "../../components/Input";
import Option from "../../components/Option";
import { useNavigate, useSearchParams } from "react-router-dom";
import { PageRoutes } from "../../enum/routes.enum";
import AuthPage from "../../components/AuthPage";
import { getAuthErrorMessage, register } from "../../api";
import { toast } from "react-hot-toast";
import useAuth from "../../hooks/useAuth";
import { useMutation } from "@tanstack/react-query";
import { getInvitationReturnTo } from "../../utils/invitation";

const Register = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams()
  const invitationReturnTo = getInvitationReturnTo(searchParams.get('returnTo'))
  const { signin } = useAuth();
  const [useRegister, setUseRegister] = useState({
    name: "",
    email: "",
    password: "",
    roles: "Student",
  });
  const [errors, setErrors] = useState({});

  const changeHandle = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setUseRegister((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => {
      const nextErrors = { ...previous };
      delete nextErrors[name];
      return nextErrors;
    });
  };

  const { isLoading, mutate } = useMutation(['register'], register, {
    onSuccess: (response) => {
      try {
        const { message, token, user } = response?.data ?? {};
        signin(token, user, () => {
          if (invitationReturnTo) {
            navigate(invitationReturnTo, { replace: true })
          } else if (user.roles === "Admin") {
            navigate(PageRoutes.ADMIN);
          } else if (user.roles === "Supervisor") {
            navigate(PageRoutes.SUPERVISOR);
          } else {
            navigate(PageRoutes.HOME);
          }
        });
        toast.success(message || "Account created successfully");
      } catch (error) {
        console.error('Unable to complete registration sign-in', error);
        toast.error("Account creation succeeded, but sign-in could not be completed. Please sign in.");
      }
    },
    onError: (error) => {
      console.error('Registration failed', error);
      toast.error(getAuthErrorMessage(
        error,
        "Register failed. If the request timed out, try signing in before creating the account again."
      ));
    }
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return;
    const validationErrors = validate(useRegister);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    mutate({ ...useRegister, name: useRegister.name.trim(), email: useRegister.email.trim() })
  };

  const validate = (values) => {
    let error = {};
    const emailVal = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!values.name.trim()) {
      error.name = "name is required!";
    }

    const email = values.email.trim();
    if (!email) {
      error.email = "email is required!";
    } else if (!emailVal.test(email)) {
      error.email = "email is not validate!";
    }
    if (values.password.length === 0) {
      error.password = "password is required!";
    }
    return error;
  };

  return (
    <AuthPage title="Create your account" description="Get started with your Hamro Supervisor workspace.">
      <form onSubmit={handleSubmit} className="space-y-3">
        <Input
          label={errors.name}
          name="name"
          autoComplete="name"
          value={useRegister.name}
          onChange={changeHandle}
          placeholder="Full name"
        />
        <Input
          label={errors.email}
          name="email"
          autoComplete="email"
          value={useRegister.email}
          onChange={changeHandle}
          type="email"
          placeholder="Email address"
        />
        <Input
          label={errors.password}
          name="password"
          autoComplete="new-password"
          value={useRegister.password}
          onChange={changeHandle}
          type="password"
          placeholder="Password"
        />

        <label className="block text-sm font-medium text-slate-200" htmlFor="account-role">
          Account type
        </label>
        <select
          id="account-role"
          name="roles"
          className="w-full rounded-xl border border-slate-600 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30"
          value={useRegister.roles}
          onChange={(e) => {
            setUseRegister((prev) => ({ ...prev, roles: e.target.value }));
          }}
        >
          <Option label="Admin" value="Admin" />
          <Option label="Supervisor" value="Supervisor" />
          <Option label="Student" value="Student" />
        </select>
        <Button
          label="Create account"
          type="submit"
          isLoading={isLoading}
          className="mt-2 w-full bg-cyan-300 px-4 text-slate-950 transition hover:bg-cyan-200"
        />
        {isLoading && (
          <p role="status" className="text-center text-sm text-slate-300">
            Creating your account. The server may take up to 90 seconds to respond.
          </p>
        )}
      </form>
    </AuthPage>
  );
}

export default Register;
