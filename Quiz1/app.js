const smallimg = document.querySelectorAll(".img-container img");
const fullimg = document.querySelector(".full-image");
const modal = document.querySelector(".modal-overlay");

smallimg.forEach(img => {
    img.addEventListener("click", () => {
        const fullsize = img.getAttribute("alt");
        const path = `movie-images/full/${fullsize}.jpg`; 
        
        fullimg.src = path;
        modal.classList.add("open");
    });
});

modal.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal-overlay")) {
        modal.classList.remove("open");
    }
});