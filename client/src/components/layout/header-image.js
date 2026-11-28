//const BASE_URL = process.env.REACT_APP_BASE_URL;

const HeaderImage = () => {
    const headerImageHTML = `   
    <div class="breadcrumbs d-flex align-items-center"
        style="background: url('/assets/img/header/img-newsroom-banner-resized.jpg') top no-repeat; background-size: cover;">
        <div class="container position-relative d-flex flex-column align-items-center" data-aos="fade"
            style="text-align: center; transform: translate(0%, -50%);">
            <h1>Company News</h1>
            <ol>
                <li><a href="/index.html">Home</a></li>
                <li>Newsroom</li>
            </ol>
        </div>
    </div>    
     `;

    return (
        <div dangerouslySetInnerHTML={{ __html: headerImageHTML }} />
    )
}

export default HeaderImage;
