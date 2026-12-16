const search  = document.querySelector("#input");
const movie = document.querySelector("#text");
const  card = document.querySelector(".card");
const protect = document.querySelector(".outer-sheild");

search.addEventListener("input", function(){
    let value = search.value.toLowerCase();
    CreateCard( value);
});


function CreateCard(value){
    card.innerHTML = "";

const movies = [{
    name : "Inception",
    image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    rating: 8.8,
    language: "English",
    year: 2010
},
{
    name: "Interstellar",
    image:"https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    rating: 8.7,
    language : "English",
    year: 2014
},
{
 name: "The Dark Knight",
 image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
 rating: 9.0,
 language : " English",
 year: 2008
},
{
    name: "Dangal",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyT4Ucnaa49atZz2B8rpNzsFl_LDaLwNV6kMaCp8XNAw&s=10",
    rating: 8.3,
    language: " Hindi",
    year: 2016
},
{
    name: "Avatar",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfw__48ECVQfRFi4HrUpcizA_8o9YFIiqn9JcBd4pvYQ&s=10",
    rating: 7.9,
    language: "English",
    year: 2009
},
{
    name: "Jawan",
    image: "https://image.tmdb.org/t/p/w500/jFt1gS4BGHlK8xt76Y81Alp4dbt.jpg",
    rating: 7.0,
    language: "Hindi",
    year: 2023
},
{
    name: "3 Idiots",
    image: "https://image.tmdb.org/t/p/w500/66A9MqXOyVFCssoloscw79z8Tew.jpg",
    rating: 8.4,
    language: "Hindi",
    year: 2009
},
{
    name: "Avengers: Endgame",
    image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    rating: 8.4,
    language: "English",
    year: 2019
},
{
    name: "Titanic",
    image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    rating: 7.9,
    language: "English",
    year: 1997
},
{
    name: "The Lion King",
    image: "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
    rating: 8.5,
    language: "English",
    year: 1994
},
{
    name: "Pathaan",
    image: "https://image.tmdb.org/t/p/w500/arf00BkwvXo0CFKbaD9OpqdE4Nu.jpg",
    rating: 5.8,
    language: "Hindi",
    year: 2023
},
{
    name: "Joker",
    image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    rating: 8.4,
    language: "English",
    year: 2019
},
{
    name: "Frozen",
    image: "https://image.tmdb.org/t/p/w500/kgwjIb2JDHRhNk13lmSxiClFjVk.jpg",
    rating: 7.4,
    language: "English",
    year: 2013
},
{
    name: "PK",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwD4Nz1vE_NJ-0zlsYyuzui0w9K7bHSChOPhf3LlMSQA&s=10",
    rating: 8.1,
    language: "Hindi",
    year: 2014
},
{
    name: "Spider-Man: No Way Home",
    image: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    rating: 8.2,
    language: "English",
    year: 2021
}
];

let choosed = movies.filter(function ( move){
  
  return move.name.toLocaleLowerCase().includes(value);
});

if(!choosed.length){
    movie.textContent = "No Results are found";
}else{
    movie.textContent = "All Movies";
}

   choosed.map(function(ele){
     
console.log(ele);
 //creating an outer div
 const sheild = document.createElement("div");
 sheild.classList.add("outer-sheild");
 // creating image outer  div
 const pic= document.createElement("div");
 pic.classList.add("picture");
 // creatiing image tag 
 const image = document.createElement("img");
 image.src = ele.image;
 // appending image tag
 pic.appendChild(image);
 // creating h3 heading
 const heading3 = document.createElement("h3");
 heading3.textContent = ele.name;
  //creating a div to hold spans
 const  div = document.createElement("div");
 div.classList.add("spans");
 //creating spans
 const span1 = document.createElement("span");
 span1.textContent = ele.rating;
 const span2 = document.createElement("span");
 span2.textContent = ele.language;
 const span3 = document.createElement("span");
 span3.textContent = ele.year;
 // appending spans
 div.appendChild(span1);
 div.appendChild(span2);
 div.appendChild(span3);

 // now appending all the elements
 sheild.appendChild(pic);
 sheild.appendChild(heading3);
 sheild.appendChild( div);
  card.appendChild(sheild);


 });
}
