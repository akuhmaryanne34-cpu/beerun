let ShowNav = document.getElementById('menu');
let MyNav = document.querySelector('nav');
let body = document.body;

ShowNav.addEventListener('click', ()=> {
    MyNav.classList.toggle('ShowNav');
    body.classList.toggle('stopScroll');
})

document.getElementById("signupForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Account created successfully!");
});
