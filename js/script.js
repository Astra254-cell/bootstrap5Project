const scrollIcon = document.getElementById('scroll-icon').querySelector('i');
const showcase = document.getElementById('showcase');

window.addEventListener('scroll', ()=>{
    const showcasePosition = showcase.getBoundingClientRect().top;

    if(showcasePosition <= 0) {
        scrollIcon.classList.remove('bi-arrow-up-circle');
        scrollIcon.classList.add('bi-arrow-down-circle');
    } else{
        scrollIcon.classList.remove('bi-arrow-down-circle');
        scrollIcon.classList.add('bi-arrow-up-circle');

        }
    });
