const videoSrc = []
const imgSrc = []
const logoSrc = []
const text = []
let count = 0
async function loadFilms() {
    const response=await fetch("/api/films")
    if(response.ok){
         const films=await response.json()
         console.log(films)
   
         films.forEach(item=>{
            if(item.card.is_horizontal==true){
                console.log(item.card.path)
                videoSrc.push(item.trailer.path)
                imgSrc.push(item.card.path)
                logoSrc.push(item.logo.path)
                text.push(item.description)
                count+=1
                
            }
         });

    console.log(films)
    }
}
loadFilms()
const tr_img = document.getElementById("trailer-img")
const tr_video = document.getElementById("trailer-video")
const bigDescription = document.querySelector(".m_big_description")
const tr_logo = document.getElementById("trailer-logo")
const trailer_container = document.querySelector(".m_trailer_container")
const DELAY = 7000;
const h_btns = document.querySelectorAll(".h_btn")
const rightArrow = document.querySelector(".rightArrow")
const leftArrow = document.querySelector(".leftArrow")

let counter = 0

function isImg(newVideoSrc = null) {
    tr_video.pause();
    tr_video.classList.add('m_tc_opacityOn');
    tr_logo.classList.add('m_tc_opacityOn');
    tr_img.classList.remove('m_tc_opacityOn');
    bigDescription.classList.remove('m_tc_opacityOn');
    setTimeout(() => {
        tr_video.src = "";
        tr_video.load();
        if (newVideoSrc) {
            tr_video.src = newVideoSrc;
        }
    }, 1500);
}

function isVideo() {
    tr_video.play();
    tr_video.classList.remove('m_tc_opacityOn');
    tr_logo.classList.remove('m_tc_opacityOn');
    tr_img.classList.add('m_tc_opacityOn');
    bigDescription.classList.add('m_tc_opacityOn');
}

rightArrow.addEventListener("click", () => {
    observer.disconnect();
    counter++
    if (counter == count) counter = 0
    tr_img.src = imgSrc[counter];
    tr_logo.src = logoSrc[counter];
    isImg(videoSrc[counter])
    bigDescription.innerHTML = `<img src="${logoSrc[counter]}"><p>${text[counter]}</p>`
    observer.observe(trailer_container)
})

leftArrow.addEventListener("click", () => {
    observer.disconnect();
    counter--
    if (counter == -1) counter = count - 1
    tr_img.src = imgSrc[counter];
    tr_logo.src = logoSrc[counter];
    isImg( videoSrc[counter])
    bigDescription.innerHTML = `<img src="${logoSrc[counter]}"><p>${text[counter]}</p>`
    observer.observe(trailer_container)
})

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const card = entry.target;
        if (entry.isIntersecting) {
            card._timer = setTimeout(() => { isVideo() }, DELAY);
        } else {
            clearTimeout(card._timer);
            isImg()
        }
    });
}, { threshold: 0.5 });

observer.observe(trailer_container)

h_btns.forEach(btn => {
    btn.addEventListener("click", () => {
        for (const temp of h_btns)
            if (temp.classList.contains("h_select_btn")) {
                temp.classList.remove("h_select_btn")
                break
            }
        btn.classList.add("h_select_btn")
    })
})

// Горизонтальный скролл со стрелками
document.querySelectorAll('.am-teka-wrapper').forEach(wrapper => {
    const cont = wrapper.querySelector('.am-teka-cont');
    const btnLeft = wrapper.querySelector('.am-arrow-left');
    const btnRight = wrapper.querySelector('.am-arrow-right');
    const scrollAmount = 600;

    btnLeft.addEventListener('click', () => {
        cont.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });
    btnRight.addEventListener('click', () => {
        cont.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
});