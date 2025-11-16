const reviews = [
  {
    id: 1,
    name: "James Clear",
    job: "UX Designer",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bW9kZWwlMjBtYW58ZW58MHx8MHx8fDA%3D",
    text: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Qui, blanditiis error. Doloremeligendi nostrum quo beatae mollitia officia tempora neque sint? Veniam praesentium cum a, ipsum sit id. Nobis, quod.",
  },
  {
    id: 2,
    name: "Bruce Wayne",
    job: "UI Designer",
    img: "https://th.bing.com/th/id/R.fb41da9c92a27049573ff6f6ebcb41f8?rik=VmmFO1XRCFi%2btg&pid=ImgRaw&r=0",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis aliquid praesentium maxime dolore vel corrupti alias cumque commodi exercitationem accusantium earum amet, impedit aliquam magni mollitia culpa accusamus ",
  },
  {
    id: 3,
    name: "Peter",
    job: "Web Developer",
    img: "https://images.unsplash.com/photo-1652695903999-9c814b8a8ead?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis aliquid praesentium maxime dolore vel corrupti alias cumque commodi exercitationem accusantiu",
  },
  {
    id: 4,
    name: "Mark Manson",
    job: "App Developer",
    img: "https://images.unsplash.com/photo-1669237504319-cc1db5f4fd69?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis aliquid praesentium maxime dolore vel corrupti alias cumque commodi exercitationem accusantium earum amet, impedit aliquam magni mollitia culpa accusamus reprehenderit eaque tempore ipsum harum eos tenetur illo. Reiciendis iure dolorum atque. Esse autem sequi ullam enim?",
  },
];

let img = document.getElementById("person-img");
let author = document.getElementById("author");
let job = document.getElementById("job");
let info = document.getElementById("info");

let prevBtn = document.querySelector(".prev-btn");
let nextBtn = document.querySelector(".next-btn");
let randomBtn = document.querySelector(".random-btn");

let currentItem = 0;
window.addEventListener("DOMContentLoaded", function () {
  showPerson();
  
});

function showPerson() {
  let item = reviews[currentItem];
  img.src = item.img;
  author.textContent = item.name;
  job.textContent = item.job;
  info.textContent = item.text;
}

nextBtn.addEventListener("click", function () {
  currentItem++;
  if (currentItem > reviews.length - 1) {
    currentItem = 0;
  }
  showPerson(currentItem);
});

prevBtn.addEventListener("click", function(){
    currentItem--;
    if(currentItem<0){
        currentItem = reviews.length-1
    }
showPerson()
})

randomBtn.addEventListener("click", function(){
    currentItem = Math.floor(Math.random() *reviews.length)
    showPerson()
})