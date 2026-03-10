
const smallimg = document.querySelectorAll(".gallery img");
const fullimg = document.querySelector(".full-image");
const modal = document.querySelector(".modal-overlay");

smallimg.forEach(img => {
    img.addEventListener("click", () => {
        const fileName = img.getAttribute("alt");
        
        const path = `/static/movie-images/full/${fileName}.jpg`; 
        
        fullimg.src = path;
        modal.classList.add("open");
    });
});

modal.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal-overlay")) {
        modal.classList.remove("open");
    }
});