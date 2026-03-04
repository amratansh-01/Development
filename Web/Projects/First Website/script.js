// CONTACT FORM MESSAGE

document.querySelector(".contact-form").addEventListener("submit", function(e){

e.preventDefault();

alert("Thank you! Your message has been received. I will contact you soon.");

this.reset();

});


// SMOOTH SCROLL FOR NAVIGATION

document.querySelectorAll('nav a').forEach(anchor => {

anchor.addEventListener('click', function(e){

e.preventDefault();

const section = document.querySelector(this.getAttribute('href'));

section.scrollIntoView({
behavior: 'smooth'
});

});

});


// SIMPLE PAGE LOAD EFFECT

window.addEventListener("load", function(){

document.body.style.opacity = "1";

});