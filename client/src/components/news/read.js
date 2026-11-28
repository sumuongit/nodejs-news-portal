import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from "axios";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import FormatDate from '../../utils/format-date';
import NewsCard from './template/news-card';
import './style/card.css';
import RelatedNewsHeader from '../layout/related-news-header';

const BASE_URL = process.env.REACT_APP_BASE_URL;

const Read = ({ isLoggedin, setIsLoggedin }) => {
    const { id: newsId } = useParams();
    const [news, setNews] = useState({});
    const [relatedNews, setRelatedNews] = useState([]);
    const [show, setShow] = useState(false);

    const reloadCount = Number(localStorage.getItem('reloadCount')) || 0;

    const navigate = useNavigate();

    useEffect(() => {
        const fetchNews = async () => {
            await axios(`${BASE_URL}/api/news/read/${newsId}`, {
                method: 'GET'
            }).then(res => {
                setNews(res.data.data);
            }).catch(() => toast.error("News not found."))

            await axios(`${BASE_URL}/api/news/read-all`, {
                method: 'GET'
            }).then(res => {
                const randomNews = res.data.data.filter((id) => id._id !== newsId).sort(() => Math.random() - Math.random()).slice(0, 3);
                setRelatedNews(randomNews);
            }).catch(() => toast.error("News fetching failed."))

            await axios(`${BASE_URL}/read/${newsId}`, {
                method: 'GET'
            }).then(res => {
                if (reloadCount < 1) {
                    window.location.reload();
                    localStorage.setItem('reloadCount', String(reloadCount + 1));
                } else {
                    localStorage.removeItem('reloadCount');
                }
            }).catch(() => toast.error("News not found."))
        };
        fetchNews();
    }, [newsId]);

    const handleClose = () => {
        setShow(false);
    }

    const handleClickDelete = (id) => {
        setShow(true);
    }

    const handleDeleteNews = async () => {
        if (!JSON.parse(localStorage.getItem("isAuthenticated"))) {
            setShow(false);
            navigate("/signin", { replace: true });
        }

        await axios(`${BASE_URL}/api/news/delete/${newsId}`, {
            method: 'DELETE',
            headers: {
                'Accept': 'application/json',
                Authorization: `bearer ${localStorage.getItem("token")}`
            }
        })
            .then((res) => {
                if (res?.data.success) {
                    setShow(false);
                    navigate("/read-all", { replace: true });
                    toast.success("News deleted successfully.");
                } else {
                    setShow(false);
                    toast.error("Something went wrong.");
                }
            })
            .catch((err) => {
                if (!err?.response) {
                    setShow(false);
                    toast.error("Something went wrong.");
                } else {
                    setShow(false);
                    toast.error("News deletion failed.");
                }
            });
    }

    return (
        <>
            <section className="pt-5 pb-5 shadow-sm min">
                <div className="container" data-aos="fade-up">
                    <div className="row">
                        {Object.keys(news || {}).length > 0 ? (
                            <div className="col-lg-12 mb-5 d-flex align-items-stretch">
                                <div className="card shadow h-100">
                                    <div className="overflow">
                                        {<img src={`${BASE_URL}/client/public/img/news/${news.image}`} className="card-img-top-detail" alt="Card Image" />}
                                    </div>
                                    <div className="card-body d-flex flex-column">
                                        <div className="mb-2">
                                            <small className="text-muted">{FormatDate(news.createdAt)}</small>
                                        </div>
                                        <h4 className="card-title">{news.title}</h4>
                                        <p className="card-text mb-4">{news.subtitle}</p>
                                        <p className="card-text mb-4" dangerouslySetInnerHTML={{ __html: news.content }} />

                                        <div className="d-grid gap-2 mt-auto">
                                            <div className="d-flex justify-content-between align-items-center btn-block" >
                                                <Link className="btn btn-dark mt-auto lign-items-center" to={'/read-all'}>Go Back</Link>
                                                {isLoggedin ? (
                                                    <div className="d-flex justify-content-between align-items-center btn-block" >
                                                        <Link className="btn btn-outline-dark mt-auto align-items-center" to={`/update/${news._id}`}>Update</Link>
                                                        <Link className="btn btn-outline-dark mt-auto align-items-center news-button-margin-left" onClick={() => handleClickDelete(news._id)}>Delete</Link>
                                                    </div>) : ''}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : ''}
                    </div>
                </div>
            </section>

            <RelatedNewsHeader />

            <div className="related-news-header-btn section-bg" data-aos="fade-up">
                <Link className="btn btn-danger mt-auto lign-items-center" to={'/read-all'}>View All News</Link>
            </div>

            <section className="pt-5 pb-5 shadow-sm min section-bg">
                <div className="container" data-aos="fade-up">
                    {relatedNews.length >= 1 ? (
                        <div className="row">
                            {relatedNews.map((card) => {
                                return (
                                    <div className="col-lg-4 mb-5 d-flex align-items-stretch" key={card._id}>
                                        <NewsCard data={card} isLoggedin={isLoggedin} setIsLoggedin={setIsLoggedin} />
                                    </div>
                                )
                            })}
                        </div>
                    ) : ''}
                </div>
            </section>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Delete News</Modal.Title>
                </Modal.Header>
                <Modal.Body>Do you really want to delete this news?: {news.title}</Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={handleDeleteNews}>
                        Delete
                    </Button>
                </Modal.Footer>
            </Modal>

            <ToastContainer
                style={{ zIndex: 10000 }}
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
        </>
    );
}

export default Read;