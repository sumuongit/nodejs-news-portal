import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams, Link } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const BASE_URL = process.env.REACT_APP_BASE_URL;

const updateValidationSchema = Yup.object().shape({
    title: Yup.string()
        .required("Title is required"),
    content: Yup.string()
        .required("Content is required"),
    image: Yup.mixed()
        .required("Image is required")
});

const Update = () => {
    const { id: newsId } = useParams();
    const [news, setNews] = useState({
        title: "",
        subtitle: "",
        content: "",
        image: ""
    });

    const onChangeValue = (e) => {
        setNews({
            ...news,
            [e.target.name]: e.target.value
        });
    }
    const onChangeContentValue = (value) => {
        setNews({
            ...news,
            content: value
        });
    }
    const onChangeImageValue = (value) => {
        setNews({
            ...news,
            image: value.target.files[0]
        });
    }

    const navigate = useNavigate();

    useEffect(() => {
        const fetchNews = async () => {
            await axios(`${BASE_URL}/api/news/read/${newsId}`, {
                method: 'GET'
            }).then(res => {
                setNews(res.data.data);
            }).catch(() => toast.error("Something went wrong."))
        };
        fetchNews();
    }, []);

    const handleUpdateSubmit = async (values, setSubmitting) => {
        if (!JSON.parse(localStorage.getItem("isAuthenticated"))) {
            navigate("/signin", { replace: true });
        }

        await axios(`${BASE_URL}/api/news/update/${newsId}`, {
            method: 'PATCH',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'multipart/form-data',
                Authorization: `bearer ${localStorage.getItem("token")}`
            },
            data: values
        })
            .then((res) => {
                if (res?.data.success) {
                    toast.success("News updated successfully.");
                    navigate(`/read/${newsId}`, { replace: true });
                } else {
                    setSubmitting(false);
                    toast.error("Something went wrong.");
                }
            })
            .catch((err) => {
                if (!err?.response) {
                    setSubmitting(false);
                    toast.error("Something went wrong.");
                } else {
                    setSubmitting(false);
                    toast.error("Save changes failed.");
                }
            });
    }

    return (
        <>
            <div class="col-xxl-6 col-xl-6 col-lg-6 col-md-12 col-sm-12 col-12" style={{ display: 'flex', justifyContent: 'center', width: '100%' }} data-aos="fade-up">
                <Formik
                    enableReinitialize={true}
                    initialValues={news}
                    validationSchema={updateValidationSchema}
                    onSubmit={(values, { setSubmitting }) => {
                        //setSubmitting(true);
                        //setTimeout(() => {
                        handleUpdateSubmit(values, setSubmitting);
                        //}, 500);
                        //setSubmitting(false);
                    }}
                >
                    {({ }) => (
                        <Form>
                            <div className="news-wrapper">
                                <div className="news-inner">
                                    <h3>Update News</h3>
                                    <div className="mb-3">
                                        <label>Title</label>
                                        <Field id="title" name="title" type="text" value={news.title} onChange={onChangeValue} placeholder="News title" className="form-control" />
                                        <div className="error">
                                            <ErrorMessage name="title" component="div" />
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label>Subtitle</label>
                                        <Field id="subtitle" name="subtitle" type="text" value={news.subtitle} onChange={onChangeValue} placeholder="News subtitle" className="form-control" />
                                    </div>
                                    <div className="mb-3">
                                        <label>Cover Photo</label>
                                        <input id="image" name="image" type="file" accept='.jpeg, .png, .jpg' onChange={onChangeImageValue} className="form-control" />
                                        {/* <input id="image" name="image" type="file" accept='.jpeg, .png, .jpg' onChange={(e) => { setFieldValue("image", e.target.files[0]) }} className="form-control" disabled="true" /> */}
                                        <div className="error">
                                            <ErrorMessage name="image" component="div" />
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label>Content</label>
                                        <ReactQuill theme="snow" value={news.content} onChange={onChangeContentValue} />
                                        <div className="error">
                                            <ErrorMessage name="content" component="div" />
                                        </div>
                                    </div>

                                    <div className="d-flex" style={{ gap: '0.2rem' }}>
                                        <Link className="btn btn-secondary col-6" to={'/read-all'}>
                                            Cancel
                                        </Link>
                                        <button type="submit" className="btn btn-danger col-6">
                                            Save Changes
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

export default Update;

