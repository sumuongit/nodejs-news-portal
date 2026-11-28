const Footer = () => {
    const footerHTML = `    
        <footer id="footer" class="footer">
            <div class="footer-content position-relative">
                <div class="container">
                    <div class="row">
                        <div class="col-xxl-3 col-xl-3 col-lg-4 col-md-6 col-sm-12 col-12">
                            
                        </div>
                    </div>
                </div>
            </div>
            <div class="footer-legal text-center position-relative">
                <div class="container">
                    <div class="row copyright">
                        <div class="col-xxl-6 col-xl-6 col-lg-6 col-md-8 col-sm-12 col-12 mt-3">
                            &copy; Copyright <strong><span>Company 2026</span></strong>. All Rights Reserved.
                        </div>
                    </div>
                </div>
            </div>
        </footer>        
    `;

    return (       
            <div dangerouslySetInnerHTML={{ __html: footerHTML }} />        
    )
}

export default Footer;