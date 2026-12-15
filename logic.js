const search  = document.querySelector("#input");
const movie = document.querySelector("#text");
const  card = document.querySelector(".card");
search.addEventListener("input", function(){
    const value = search.value;
    movie.textContent ="Searching......";
    
    if(value.length === 0){
        movie.textContent = "All Movies";
        console.log(movie.textContent);
    }
    console.log(value);
});


function CreateCard(){

const movies = [{
    name : "Inception",
    image: "https://image.org/t/p/w500/oYulEt3zVcKq57qu2F8dT7NIa6f.jpg",
    rating: 8.8,
    language: "English",
    year: 2010
},
{
    name: "Interstellar",
    image:"",
    rating: 8.7,
    language : "English",
    year: 2014
},
{
 name: "The Dark Knight",
 image: "",
 rating: 9.0,
 language : " English",
 year: 2008
},
{
    name: "Dangal",
    image: "",
    rating: 8.3,
    language: " Hindi",
    year: 2016
},
{
    name: "Avatar",
    image: "",
    rating: 7.9,
    language: "English",
    year: 2009
}];
//creating an outer div
const sheild = document.createElement("div");
sheild.classList.add("outer-sheild");
// creating image outer  div
const pic= document.createElement("div");
pic.classList.add("picture");
// creatiing image tag 
const image = document.createElement("img");
image.src = movies.image;
// appending image tag
pic.appendChild("image");
// creating h3 heading
const heading3 = document.createElement("h3");
// creating a div to hold spans
const  div = document.createElement("div");
div.classList.add("spans");
//creating spans
const span1 = document.createElement("span");
span1.textContent = movies.rating;
const span2 = document.createElement("span");
span2.textContent = movies.language;
const span3 = document.createElement("span");
span3.textContent = movies.year;
// appending spans
div.appendChild("span1");
div.appendChild("span2");
div.appendChild("span3");

// now appending all the elements
sheild.appendChild("pic");
sheild.appendChild("heading3");
sheild.appendChild(" div");
 card.appendChild("sheild");
     
}










