import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import FormatDate from '../../../utils/format-date';
import '../style/card.css';

const BASE_URL = process.env.REACT_APP_BASE_URL;

const NewsCard = ({ data, isLoggedin, setIsLoggedin }) => {
  const [show, setShow] = useState(false);
  const [newsId, setNewsId] = useState("");

  const navigate = useNavigate();

  const handleClose = () => {
    setShow(false);
  }

  const handleClickDelete = (id) => {
    setNewsId(id);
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
          toast.success("News deleted successfully.");
          window.location.reload();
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
      <div className="card shadow h-100">
        <div className="overflow">
          <img src={`${BASE_URL}/client/public/img/news/${data.image}`} className="card-img-top" alt="Card Image" />
        </div>
        <div className="card-body d-flex flex-column">
          <h4 className="card-title">{data.title}</h4>
          <p className="card-text mb-4">{data.subtitle}</p>
          <p className="card-text mb-4" dangerouslySetInnerHTML={{ __html: data.content.slice(0, 250) + '...' }} />
          <div className="d-grid gap-2 mt-auto">
            <div className="d-flex justify-content-between align-items-center btn-block" >
              <Link className="btn btn-dark mt-auto align-items-center" to={`/read/${data._id}`}>Read More</Link>
              {isLoggedin ? (
                <div className="d-flex justify-content-between align-items-center btn-block" >
                  <Link className="btn btn-outline-dark mt-auto align-items-center" to={`/update/${data._id}`}>Update</Link>
                  <Link className="btn btn-outline-dark mt-auto align-items-center news-button-margin-left" onClick={() => handleClickDelete(data._id)}>Delete</Link>
                </div>) : ''}
            </div>
          </div>
        </div>
        <div className="card-footer">
          <small className="text-muted">{FormatDate(data.createdAt)}</small>
        </div>
      </div>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Delete News</Modal.Title>
        </Modal.Header>
        <Modal.Body>Do you really want to delete this news?: {data.title}</Modal.Body>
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

export default NewsCard;