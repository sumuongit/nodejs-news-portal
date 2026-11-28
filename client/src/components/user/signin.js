import React from 'react';
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const BASE_URL = process.env.REACT_APP_BASE_URL;

const signinInitialValues = {
  email: "",
  password: "",
};

const signinValidationSchema = Yup.object().shape({
  email: Yup.string()
    .required("Email is required")
    .email("Invalid email format"),
  password: Yup.string()
    .required("Password is required")
});

const Signin = ({ isLoggedin, setIsLoggedin }) => {
  const navigate = useNavigate();

  const handleSigninSubmit = async (values) => {
    await axios(`${BASE_URL}/api/auth/signin`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json;charset=UTF-8'
      },
      data: values
    })
      .then((res) => {
        if (res?.data.token) {
          setIsLoggedin(true);
          localStorage.setItem("token", res?.data.token);
          localStorage.setItem("isAuthenticated", "true");
          navigate("/read-all", { replace: true });
        } else {
          toast.error("Something went wrong.");
        }
      })
      .catch((err) => {
        if (!err?.response) {
          toast.error("Something went wrong.");
        } else {
          toast.error("Incorrect username or password.");
        }
      });
  }

  return (
    <>
      <div class="col-xxl-6 col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12" style={{ display: 'flex', justifyContent: 'center', width: '100%' }} data-aos="fade-up">
        <Formik
          initialValues={signinInitialValues}
          validationSchema={signinValidationSchema}
          onSubmit={(values, { setSubmitting }) => {
            // setSubmitting(true);
            // setTimeout(() => {
            handleSigninSubmit(values, setSubmitting);
            //}, 500);
            //setSubmitting(false);
          }}
        >
          {({ }) => (
            <Form>
              <div className="news-wrapper">
                <div className="news-inner">
                  <h3>Sign In</h3>
                  <div className="mb-3">
                    <label>Email</label>
                    <Field className="form-control" id="email" name="email" type="email" />
                    <div className="error">
                      <ErrorMessage name="email" component="div" />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label>Password</label>
                    <Field className="form-control" id="password" name="password" type="password" />
                    <div className="error">
                      <ErrorMessage name="password" component="div" />
                    </div>
                  </div>
                  <div className="d-grid">
                    <button type="submit" className="btn btn-danger">
                      Sign in
                    </button>
                  </div>
                </div>
              </div>
            </Form>
          )}
        </Formik>
        <ToastContainer
          position="top-center"
          autoClose={5000}
          hideProgressBar
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </div>
    </>
  );
}

export default Signin;
