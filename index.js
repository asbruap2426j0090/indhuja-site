// Function to show only one section at a time
function showSection(sectionId) {
let sections = document.querySelectorAll(".section");
sections.forEach(sec => sec.classList.add("hidden")); // hide all
document.getElementById(sectionId).classList.remove("hidden"); // show clicked
}

// Simple contact form handling
document.getElementById("contactForm").addEventListener("submit", function(e){
e.preventDefault(); // stop page reload
let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let message = document.getElementById("message").value;

document.getElementById("formMessage").innerText =
`Thank you, ${name}! I’ll get back to you at ${email}.`;

this.reset(); // clear form
});
