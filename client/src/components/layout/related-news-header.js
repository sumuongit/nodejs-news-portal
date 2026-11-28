const RelatedNewsHeader = () => {
  const relatedNewsHeaderHTML = `
  <section id="csr-head" class="alt-services bgimg-who-we-are section-bg related-news-header-padding-bottom">
    <div class="container" data-aos="fade-up">
      <div class="section-header">
        <h2>Related News</h2>
      </div>
      <div class="row justify-content-between gy-4">
        <div class="col-xxl-12 col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 d-flex align-items-center" data-aos="fade-up" style="justify-content: center;">
          <div class="content">
            <h2 style="text-align: center">News You Might Also be <span style="color:#e82c4c">Interested</span> in
            </h2>
          </div>
        </div>
      </div>
    </div>
  </section>  
  `;

    return (
        <div dangerouslySetInnerHTML={{ __html: relatedNewsHeaderHTML }} />
    )
}

export default RelatedNewsHeader;
