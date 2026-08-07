document.getElementById("contactForm")?.addEventListener("submit", function(event){

    event.preventDefault();

    alert("Thank you for contacting me!");

});
window.addEventListener("load", () => {

    setTimeout(() => {

        const loader = document.getElementById("loader");

        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 800);

    }, 2000);

});