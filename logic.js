const search  = document.querySelector("#input");
const movie = document.querySelector("#text");

search.addEventListener("input", function(){
    const value = search.value;
    movie.textContent ="Searching......";
    
    if(value.length === 0){
        movie.textContent = "All Movies";
        console.log(movie.textContent);
    }
    console.log(value);
});










