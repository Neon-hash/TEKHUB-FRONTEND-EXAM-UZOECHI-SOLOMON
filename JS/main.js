const hamburger = document.getElementById('ham');
const navLink = document.getElementById('nav_links');

hamburger.addEventListener('click', ()=>{
    navLink.classList.toggle('active');
});