"use client";

import Image from "next/image";
import Form from "next/form";

import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginSchemaType } from "@/lib/schemaTypes";
import { useForm, SubmitHandler } from "react-hook-form";
import { DEFAULT_LOGIN_FORM_VALUES } from "@/config/constants";
import GoogleLoginButton from "@/components/googleLoginButton";
import { useGoogleOneTap } from "@/hooks/useGoogleOneTap";

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchemaType>({
    resolver: zodResolver(loginSchema),
    defaultValues: DEFAULT_LOGIN_FORM_VALUES,
  });
  useGoogleOneTap();

  const onSubmit: SubmitHandler<LoginSchemaType> = async () => {};

  return (
    <div className="container max-w-full">
      {/* google one tap */}
      <div
        id="g_id_onload"
        data-client_id={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}
        data-callback="handleLoginWithGoogle"
        data-ux_mode="popup"
      ></div>
      <section className="bg-gray-50 dark:bg-gray-900">
        <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
          <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-lg xl:p-0 dark:bg-gray-800 dark:border-gray-700">
            <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
              <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                Login
              </h1>
              <hr className="w-full border-gray-300 dark:border-gray-600" />
              <Image
                className="rounded-full mx-auto"
                src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
                alt="image description"
                width={120}
                height={120}
              />
              <Form
                className="space-y-4 md:space-y-6"
                action="#"
                onSubmit={handleSubmit(onSubmit)}
              >
                <div>
                  <label
                    htmlFor="email"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  ></label>
                  <input
                    type="email"
                    id="email"
                    className={`bg-white border ${
                      errors.email
                        ? "border-red-500 ring-red-500"
                        : "border-gray-300"
                    } text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white`}
                    placeholder="Email"
                    {...register("email")}
                  />
                </div>
                <div>
                  <label
                    htmlFor="password"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  ></label>
                  <input
                    type="password"
                    id="password"
                    placeholder="Password"
                    className={`bg-white border ${
                      errors.password
                        ? "border-red-500 ring-red-500"
                        : "border-gray-300"
                    } text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white`}
                    {...register("password")}
                  />
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.password.message}
                    </p>
                  )}
                </div>
                <div className="flex items-center justify-end">
                  <a
                    href="#"
                    className="text-sm font-medium text-primary-600 hover:underline dark:text-primary-500"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <button
                    type="submit"
                    className="w-full text-white bg-[#3F83F8] hover:bg-[#5B9BF8] focus:ring-4 focus:ring-[#76A9FA] font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 focus:outline-none"
                    disabled={isSubmitting}
                  >
                    Login
                  </button>
                </div>
                <div className="flex items-center my-6">
                  <hr className="flex-grow border-gray-500 border-t-2" />
                  <span className="mx-2 text-gray-500 text-medium">Or</span>
                  <hr className="flex-grow border-gray-500 border-t-2" />
                </div>
                <div className="mt-4 space-y-3">
                  {/* Login with Google */}
                  <GoogleLoginButton />

                  {/* Login with Facebook */}
                  <a href="#" className="block">
                    <button
                      type="button"
                      className="w-full text-center py-2 border flex items-center justify-center border-slate-200 bg-gray-100 rounded-lg text-slate-700 hover:border-slate-400 hover:text-slate-900 hover:shadow transition duration-150"
                    >
                      <svg
                        className="w-8 h-8 mr-2 rounded-full bg-[#1877F2]"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 72 72"
                      >
                        <path
                          d="M46.4927 38.6403L47.7973 30.3588H39.7611V24.9759C39.7611 22.7114 40.883 20.4987 44.4706 20.4987H48.1756V13.4465C46.018 13.1028 43.8378 12.9168 41.6527 12.8901C35.0385 12.8901 30.7204 16.8626 30.7204 24.0442V30.3588H23.3887V38.6403H30.7204V58.671H39.7611V38.6403H46.4927Z"
                          fill="white"
                        />
                      </svg>
                      <span className="dark:text-gray-300">
                        Login with Facebook
                      </span>
                    </button>
                  </a>

                  {/* Login with Apple*/}
                  <a href="#" className="block">
                    <button
                      type="button"
                      className="w-full text-center py-2 border flex items-center justify-center border-slate-200 bg-gray-100 rounded-lg text-slate-700 hover:border-slate-400 hover:text-slate-900 hover:shadow transition duration-150"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-10 h-10 mr-2 fill-current text-black dark:text-white"
                        viewBox="0 0 72 72"
                      >
                        <path d="M46.955 1.353c.246 3.559-.915 6.425-2.628 8.527-2.519 3.092-6.232 4.533-8.422 4.105-.412-2.47.61-5.623 2.686-8.164C40.549 3.428 43.441 1.578 46.955 1.353zM36.378 17.159c2.498 0 5.203-2.532 9.658-2.532 2.007 0 7.762.607 10.934 5.486-1.26.913-5.917 3.843-5.917 10.514 0 7.859 6.366 10.579 7.33 11.077-.348 1.299-2.026 5.802-4.856 9.329-.876 1.091-3.507 5.281-7.436 5.281-3.568 0-4.926-2.208-9.043-2.208-4.69 0-4.914 2.248-9.476 2.248-.958 0-2.363-.433-3.477-1.413-3.955-3.482-10.478-12.483-10.478-23.71 0-11.093 7.357-16.418 13.809-16.418C31.482 14.812 33.796 17.159 36.378 17.159z" />
                      </svg>
                      <span className="dark:text-gray-300">
                        Login with Apple
                      </span>
                    </button>
                  </a>
                </div>
                <div className="flex items-center justify-center">
                  <span className="text-sm font-light text-gray-500 dark:text-gray-400">
                    Don&apos;t have an account yet?{" "}
                    <a
                      href="#"
                      className="font-medium text-blue-600 hover:text-blue-700 underline dark:text-blue-500"
                    >
                      Sign up
                    </a>
                  </span>
                </div>
              </Form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LoginPage;
