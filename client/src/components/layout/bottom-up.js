const BottomUp = () => {
    const bottomUpHTML = `    
    <a href="#" class="scroll-top d-flex align-items-center justify-content-center"><i style="padding: 9px;"
        class="fa-solid fa-arrow-up"></i></a>    
    `;

    return (
        <div dangerouslySetInnerHTML={{ __html: bottomUpHTML }} />
    )
}

export default BottomUp;