import React from 'react';
import axios from 'axios';
import { useNavigate, Link } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const BASE_URL = process.env.REACT_APP_BASE_URL;

const createInitialValues = {
    title: "",
    subtitle: "",
    content: "",
    image: ""
};

const createValidationSchema = Yup.object().shape({
    title: Yup.string()
        .required("Title is required"),
    content: Yup.string()
        .required("Content is required"),
    image: Yup.mixed()
        .required("Image is required")
});

const Create = () => {
    const navigate = useNavigate();

    const handleCreateSubmit = async (values, setSubmitting) => {
        if (!JSON.parse(localStorage.getItem("isAuthenticated"))) {
            navigate("/signin", { replace: true });
        }

        await axios(`${BASE_URL}/api/news/create`, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'multipart/form-data',
                Authorization: `bearer ${localStorage.getItem("token")}`
            },
            data: values
        })
            .then((res) => {
                if (res?.data.success) {
                    toast.success("News created successfully.");
                    navigate("/read-all", { replace: true });
                } else {
                    setSubmitting(false);
                    toast.error("This title/subtitle already exists.");
                }
            })
            .catch((err) => {
                if (!err?.response) {
                    setSubmitting(false);
                    toast.error("Something went wrong.");
                } else {
                    setSubmitting(false);
                    toast.error("Uploaded file might not be a valid image or it is too large.");
                }
            });
    }

    return (
        <>
            <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12" style={{ display: 'flex', justifyContent: 'center', width: '100%' }} data-aos="fade-up">
                <Formik
                    initialValues={createInitialValues}
                    validationSchema={createValidationSchema}
                    onSubmit={(values, { setSubmitting }) => {
                        //setSubmitting(true);
                        //setTimeout(() => {
                        handleCreateSubmit(values, setSubmitting);
                        //}, 500);
                        //setSubmitting(false);
                    }}
                >
                    {({ setFieldValue }) => (
                        <Form>
                            <div className="news-wrapper">
                                <div className="news-inner">
                                    <h3>Create News</h3>
                                    <div className="mb-3">
                                        <label>Title</label>
                                        <Field id="title" name="title" type="text" placeholder="News title" className="form-control" />
                                        <div className="error">
                                            <ErrorMessage name="title" component="div" />
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label>Subtitle</label>
                                        <Field id="subtitle" name="subtitle" type="text" placeholder="News subtitle" className="form-control" />
                                    </div>
                                    <div className="mb-3">
                                        <label>Cover Photo</label>
                                        <input id="image" name="image" type="file" accept='.jpeg, .png, .jpg' onChange={(e) => { setFieldValue("image", e.target.files[0]) }} className="form-control" />
                                        <div className="error">
                                            <ErrorMessage name="image" component="div" />
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label>Content</label>
                                        <Field name="content" className="form-control">
                                            {({ field }) =>
                                                <ReactQuill id="content" type="text" theme="snow" placeholder="News content" value={field.value} onChange={field.onChange(field.name)} />
                                            }
                                        </Field>
                                        <div className="error">
                                            <ErrorMessage name="content" component="div" />
                                        </div>
                                    </div>

                                    <div className="d-flex" style={{ gap: '0.2rem' }}>
                                        <Link className="btn btn-secondary col-6" to={'/read-all'}>
                                            Cancel
                                        </Link>
                                        <button type="submit" className="btn btn-danger col-6">
                                            Create News
                                        </button>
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
                                </div>
                            </div>
                        </Form>
                    )}
                </Formik>
            </div>
        </>
    );
}

export default Create;

