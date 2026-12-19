let CurrentIndex=0;
const images=document.querySelectorAll('.carousel-image');

function showSlide(index){
    images.forEach((img,i)=>{
        img.classList.remove('active');
        if(i===index){
            img.classList.add('active');
        }
    });
}

function nextSlide(){
    CurrentIndex=(CurrentIndex+1)% images.length;
    showSlide(CurrentIndex);
}

function prevSlide(){
    CurrentIndex=(CurrentIndex - 1 + images.length) % images.length;
    showSlide(CurrentIndex);
}

document.querySelector('.next').addEventListener('click', nextSlide);
document.querySelector('.prev').addEventListener('click', prevSlide);