const filters = document.querySelectorAll('.filters li');
const images = document.querySelectorAll('.gallery .row > div')
const navbarNav = document.querySelectorAll('.navbar-nav a')
// filter img gallery 
filters.forEach((li) => {
  li.addEventListener('click', activeClass);
  li.addEventListener('click' , filterImages)
});
navbarNav.forEach((a) => { 
  a.addEventListener('click',activeClass)
})

function activeClass() {
  Array.from(this.parentElement.children).forEach((li) => {
    li.classList.remove('active');
  });
  this.classList.add('active');
}

function filterImages() {
  images.forEach((img) => {
    img.style.opacity = '0';
    img.style.display = 'none';
  })
  document.querySelectorAll(this.dataset.cat).forEach((div) => {
    div.style.display = 'block';
    setTimeout(() => {
      div.style.opacity = 1;
    }, 200);
  })
}

// manual carousel 
const imgesCaro = ['../img/portfolio/p1.jpg', '../img/portfolio/p2.jpg', '../img/portfolio/p3.jpg', '../img/portfolio/p4.jpg'
  , '../img/portfolio/p5.jpg','../img/portfolio/p6.jpg','../img/portfolio/p7.jpg','../img/portfolio/p8.jpg','../img/portfolio/p9.jpg'
];
const overLay = document.querySelector('.overlay')
const galleryImg = document.querySelectorAll('.gallery .card img');
galleryImg.forEach((img) => {
  img.addEventListener('click', gallerySlider)
});
let dataImg;
function gallerySlider() {
  overLay.style.display = 'block'
  let div = document.createElement('div');
  div.className = 'slider';
  div.classList.add('d-flex', 'gap-4','position-absolute');
  let img = document.createElement('img');
  img.className = 'change';
  let angleLeft = document.createElement('img');
  angleLeft.src = '../img/angle-left-svgrepo-com (1).svg'
  angleLeft.classList.add('back');
  let angleRight = document.createElement('img');
  angleRight.src = '../img/angle-right-svgrepo-com.svg'
  angleRight.classList.add('forward');
  let deleting = document.createElement('img');
  deleting.src = '../img/cancel-close-delete-svgrepo-com.svg'
  deleting.classList.add('position-absolute', 'cancel');
  dataImg = imgesCaro.indexOf(this.dataset.img);
  img.setAttribute('src', this.dataset.img);
  div.appendChild(angleLeft);
  div.appendChild(img);
  div.appendChild(deleting);
  div.appendChild(angleRight);
  document.querySelector('.gallery').append(div);
  scroll({
    top: 2666,
    behavior:"smooth",
  })
};

document.addEventListener('click', function (e) {
  if (e.target.classList.contains('cancel')) {
    overLay.style.display = 'none';
    e.target.parentElement.remove()
  };
  if (e.target.classList.contains('forward')) {
    if (dataImg < imgesCaro.length - 1) {
      dataImg++
      document.querySelector('.change').src = imgesCaro[dataImg];
      
    }
  }
  if (e.target.classList.contains('back')) {
    if (dataImg > 0) {
      dataImg--
      document.querySelector('.change').src = imgesCaro[dataImg];
    }
  }
});

// swipper

    var swiper = new Swiper(".mySwiper", {
      slidesPerView: "auto",
      spaceBetween: 2.4,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
        autoplay: {
        delay: 2500, 
        disableOnInteraction: false,
      },
      loop: true, 
    });
// AOS
  AOS.init();