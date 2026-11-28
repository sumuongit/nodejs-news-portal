const NewsEmpty = () => {
    return (
        <>
            <div className="container mt-3 content news-empty-bg-color rounded" data-aos="fade-up">
                <div className="mt-4 p-5 text-white">
                    <h2 className="empty-color">News not yet published</h2>
                    <p className="empty-color">News will be published whenever they are available...</p>
                </div>
            </div>
        </>
    )
}

export default NewsEmpty;