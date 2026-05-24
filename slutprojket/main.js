const search = document.getElementById("search");

search.addEventListener("input", function() {

    let text = search.value.toLowerCase();

    document.querySelectorAll(".card").forEach(function(card){

        if(card.textContent.toLowerCase().includes(text)){
            card.style.display = "block";

        } else {
            card.style.display = "none";
        }

    });

});



function toggleMenu(){
    document.querySelector("nav").classList.toggle("hidden");
}