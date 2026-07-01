const rboton = document.querySelector(".rbutton")

rboton.addEventListener("click", function() {
    rboton.remove();
});

const botonLike = document.querySelector(".lbutton1");

let likes = 44;

botonLike.textContent = likes + " Me Gusta";

botonLike.addEventListener("click", function() {
    likes++
    botonLike.textContent = likes + " Me Gusta";
    alert("Le diste Like a Gato Atigrado");
});

const botonLike2 = document.querySelector(".lbutton2");

let likes2 = 25;

botonLike2.textContent = likes2 + " Me Gusta";

botonLike2.addEventListener("click", function() {
    likes2++;
    botonLike2.textContent = likes2 + " Me Gusta";
    alert("Le diste Like a Golden Retriever")
});
