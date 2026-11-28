import React, { useState } from 'react';

const NewsPagination = ({ nPages, previousPage, nextPage, currentPage, setCurrentPage }) => {
    const pageNumbers = [...Array(nPages + 1).keys()].slice(1);

    return (
        <>
            <nav>
                <ul className="pagination news-pagination">
                    <li className="page-item">
                        <a class="page-link" onClick={previousPage}>Previous</a>
                    </li>
                    {pageNumbers.map(pgNumber => (
                        <li key={pgNumber} className={`page-item ${currentPage === pgNumber ? 'active' : ''}`}>
                            <a onClick={() => setCurrentPage(pgNumber)} className="page-link">
                                {pgNumber}
                            </a>
                        </li>
                    ))}
                    <li className="page-item">
                        <a class="page-link" onClick={nextPage}>Next</a>
                    </li>
                </ul>
            </nav>
        </>
    );
};

export default NewsPagination;