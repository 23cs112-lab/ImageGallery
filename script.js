function openGallery(type) {
    document.getElementById("folders").style.display = "none";
    document.getElementById("backBtn").style.display = "block";

    document.querySelectorAll(".img-gallery").forEach(gallery => {
        gallery.style.display = "none";
    });

    document.getElementById(type).style.display = "grid";
    document.getElementById("pageTitle").innerText =
        type.toUpperCase() + " GALLERY";
}

function goBack() {
    document.getElementById("folders").style.display = "flex";
    document.getElementById("backBtn").style.display = "none";

    document.querySelectorAll(".img-gallery").forEach(gallery => {
        gallery.style.display = "none";
    });

    document.getElementById("pageTitle").innerText = "Image Gallery";
}


document.addEventListener("click", function (e) {
    if (e.target.tagName === "IMG" && e.target.closest(".img-gallery")) {
        document.getElementById("lightbox").style.display = "flex";
        document.getElementById("lightboxImg").src = e.target.src;
    }
});

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}
