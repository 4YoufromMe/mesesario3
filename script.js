const openBtn = document.getElementById("openBtn");
const box = document.getElementById("giftBox");

const home = document.getElementById("home");
const secondView = document.getElementById("secondView");

openBtn.addEventListener("click", () => {

    box.classList.add("open");

    openBtn.disabled = true;

    setTimeout(() => {

        home.classList.remove("active");

        secondView.classList.add("active");

    }, 1800);

});

const cards = document.querySelectorAll('.memory-card');

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add('show');

        }

    });

},{
    threshold:0.25
});

cards.forEach(card => {
    observer.observe(card);
});
const surpriseBtn = document.getElementById('surpriseBtn');
const popup = document.getElementById('popup');
const song = document.getElementById('song');

surpriseBtn.addEventListener('click', () => {

    popup.classList.add('show');

    song.play();

});