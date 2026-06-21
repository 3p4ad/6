const loader = document.querySelector(".loader");

window.addEventListener("load", () => {
setTimeout(() => {
loader.style.opacity = "0";
loader.style.visibility = "hidden";
}, 800);
});

const themeBtn = document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {

document.body.classList.toggle("dark");

const icon = themeBtn.querySelector("i");

if(document.body.classList.contains("dark")){
icon.classList.remove("fa-moon");
icon.classList.add("fa-sun");
localStorage.setItem("theme","dark");
}else{
icon.classList.remove("fa-sun");
icon.classList.add("fa-moon");
localStorage.setItem("theme","light");
}

});

if(localStorage.getItem("theme")==="dark"){
document.body.classList.add("dark");

const icon = themeBtn.querySelector("i");
icon.classList.remove("fa-moon");
icon.classList.add("fa-sun");
}

function setLang(lang){

document.querySelectorAll("[data-ar]").forEach(el=>{

if(lang==="ar"){
el.innerHTML = el.dataset.ar;
document.documentElement.lang="ar";
document.documentElement.dir="rtl";
}

if(lang==="ku"){
el.innerHTML = el.dataset.ku;
document.documentElement.lang="ku";
document.documentElement.dir="rtl";
}

if(lang==="en"){
el.innerHTML = el.dataset.en;
document.documentElement.lang="en";
document.documentElement.dir="ltr";
}

});

localStorage.setItem("lang",lang);

}

const savedLang = localStorage.getItem("lang");

if(savedLang){
setLang(savedLang);
}

const scrollBtn = document.getElementById("scrollTop");

window.addEventListener("scroll",()=>{

if(window.scrollY > 500){
scrollBtn.classList.add("show-btn");
}else{
scrollBtn.classList.remove("show-btn");
}

});

scrollBtn.addEventListener("click",()=>{

window.scrollTo({
top:0,
behavior:"smooth"
});

});

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){
entry.target.classList.add("active");
}

});

},{
threshold:0.2
});

document.querySelectorAll(
".about-card,.doctor-card,.medicine-card,.hours-box,.contact-info,.map-box"
).forEach(el=>{

el.classList.add("fade-up");
observer.observe(el);

});

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link=>{

link.addEventListener("click",e=>{

e.preventDefault();

const target = document.querySelector(
link.getAttribute("href")
);

target.scrollIntoView({
behavior:"smooth"
});

});

});

console.log("Saruran Pharmacy Loaded Successfully");