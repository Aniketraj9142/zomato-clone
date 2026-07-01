// Simple interactivity for demo
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.querySelector(".logo input");

    // Highlight input when focused
    searchInput.addEventListener("focus", () => {
        searchInput.style.border = "2px solid #e23744";
        searchInput.style.boxShadow = "0 0 8px rgba(226,55,68,0.5)";
    });

    searchInput.addEventListener("blur", () => {
        searchInput.style.border = "none";
        searchInput.style.boxShadow = "none";
    });

    // Click effect on food images
    const foodLinks = document.querySelectorAll("main a");
    foodLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            alert(`You clicked on ${link.querySelector("img").alt}!`);
        });
    });
});
