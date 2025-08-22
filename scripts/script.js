let menuIcon = document.querySelector('#menu-icon');
let navBar = document.querySelector('.navbar')

menuIcon.onclick= () =>{
    menuIcon.classList.toggle('bx-x');
    navBar.classList.toggle('active');
}



//scroll scetions
let sections = document.querySelectorAll('section')
let navLinks = document.querySelectorAll('header nav a')

window.onscroll = ()=>{
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height){
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active')
            });
        };
    });
    let header = document.querySelector('header');

    header.classList.toggle('sticky', window.scrollY > 100);

//remove toggle icon

menuIcon.classList.remove('bx-x');
navBar.classList.remove('active');


};
//scroll
ScrollReveal({
    //reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200



});

ScrollReveal().reveal('.home-content, .heading', { origin: 'top'});
ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form', { origin: 'bottom'});
ScrollReveal().reveal('.home-content h1, .about-img ', { origin: 'left'});
ScrollReveal().reveal('.home-content p, .about-content ', { origin: 'right'});

//text

const typed = new Typed('.multiple-text', {
    strings:['Estudantes','Desenvolvedores FrontEnd' ],
    typeSpeed:100,
    backSpeed:100,
    backDelay:1000,
    loop:true
});
// ===== Controle de Música =====
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");

let isPlaying = true;

// Desbloqueio automático com movimento do mouse ou toque
function enableMusic() {
  music.muted = false;
  music.play();
  document.removeEventListener("mousemove", enableMusic);
  document.removeEventListener("touchstart", enableMusic);
}
document.addEventListener("mousemove", enableMusic);
document.addEventListener("touchstart", enableMusic);

// Botão Play/Pause
musicBtn.addEventListener("click", () => {
  if (isPlaying) {
    music.pause();
    musicBtn.classList.remove("bx-pause");
    musicBtn.classList.add("bx-play");
  } else {
    music.play();
    musicBtn.classList.remove("bx-play");
    musicBtn.classList.add("bx-pause");
  }
  isPlaying = !isPlaying;
});


