const search = document.getElementById("search"); /*sökruta*/

search.addEventListener("input", function() {

    let text = search.value.toLowerCase(); /*sparar*/

    document.querySelectorAll(".card").forEach(function(card){ /*hämtar produkt, gå igenom*/

        if(card.textContent.toLowerCase().includes(text)){ /* om innehåller*/
            card.style.display = "block"; /*visa objekt*/

        } else {
            card.style.display = "none";
        }

    });

});



function toggleMenu(){
    document.querySelector("nav").classList.toggle("hidden");
}