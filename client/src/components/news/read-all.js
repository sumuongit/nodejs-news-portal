import React, { useState, useEffect } from 'react';
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import NewsIteration from './template/news-iteration';
import NewsPagination from './template/news-pagination';

const BASE_URL = process.env.REACT_APP_BASE_URL;

const Readall = ({ isLoggedin, setIsLoggedin }) => {
    const [news, setNews] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [newsPerPage] = useState(6);

    useEffect(() => {
        const fetchNews = async () => {
            await axios(`${BASE_URL}/api/news/read-all`, {
                method: 'GET'
            }).then(res => {
                setNews(res.data.data);
                localStorage.setItem("RelatedNews", JSON.stringify(news));
            }).catch(() => toast.error("News fetching failed"))
        };
        fetchNews();
    }, []);

    // Get current news
    const indexOfLastNews = currentPage * newsPerPage;
    const indexOfFirstNews = indexOfLastNews - newsPerPage;
    const currentNews = news.slice(indexOfFirstNews, indexOfLastNews);

    const previousPage = () => {
        if (currentPage !== 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    const nPages = Math.ceil(news.length / newsPerPage)
    const nextPage = () => {
        if (currentPage !== nPages) {
            setCurrentPage(currentPage + 1);
        }
    };

    return (
        <>
            <section className="pt-5 pb-5 shadow-sm min news-wrapper">
                <div className="container" data-aos="fade-up">
                    <NewsIteration news={currentNews} isLoggedin={isLoggedin} setIsLoggedin={setIsLoggedin} />
                    {news.length >= 1 ? (
                        <NewsPagination
                            nPages={nPages}
                            previousPage={previousPage}
                            nextPage={nextPage}
                            currentPage={currentPage}
                            setCurrentPage={setCurrentPage}
                        />) : ''}
                </div>
            </section>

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

export default Readall;