import React from 'react';
import NewsCard from './news-card';
import NewsEmpty from './news-empty';

const NewsIteration = ({ news, isLoggedin, setIsLoggedin }) => {

  return (
    <>
      {news.length >= 1 ? (
        <div className="row">
          {news.map((card) => {
            return (
              <div className="col-lg-4 mb-5 d-flex align-items-stretch" key={card._id}>
                <NewsCard data={card} isLoggedin={isLoggedin} setIsLoggedin={setIsLoggedin} />
              </div>
            )
          })}
        </div>
      ) : <NewsEmpty />}
    </>
  );
};

export default NewsIteration;