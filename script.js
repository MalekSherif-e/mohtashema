/* ==========================================
        DISPLAY PRODUCTS
========================================== */

const container = document.querySelector(".products-container");

function displayProducts(){

if(!container) return;

container.innerHTML="";

products.forEach(product=>{

container.innerHTML+=`

<div class="product-card">

<img src="${product.image}" alt="${product.name}">

<div class="product-info">

<h3>${product.name}</h3>

<div class="price">

${product.price}

</div>

<p>

${product.description}

</p>

<a href="product.html?id=${product.id}" class="product-btn">

View Details

</a>

</div>

</div>

`;

});

}

displayProducts();

/* ==========================================
        NAVBAR EFFECT
========================================== */

const navbar=document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

if(!navbar) return;

if(window.scrollY>80){

navbar.style.background="rgba(255,255,255,.98)";
navbar.style.padding="14px 8%";
navbar.style.boxShadow="0 15px 40px rgba(0,0,0,.08)";

}else{

navbar.style.background="rgba(255,255,255,.85)";
navbar.style.padding="20px 8%";
navbar.style.boxShadow="none";

}

});

/* ==========================================
        LOADER
========================================== */

window.addEventListener("load",()=>{

const loader=document.querySelector(".loader");

if(loader){

setTimeout(()=>{

loader.classList.add("hide");

},700);

}

});

/* ==========================================
        SCROLL TO TOP
========================================== */

const scrollBtn=document.querySelector(".scroll-top");

window.addEventListener("scroll",()=>{

if(!scrollBtn) return;

if(window.scrollY>500){

scrollBtn.style.opacity="1";
scrollBtn.style.pointerEvents="auto";

}else{

scrollBtn.style.opacity="0";
scrollBtn.style.pointerEvents="none";

}

});

if(scrollBtn){

scrollBtn.addEventListener("click",(e)=>{

e.preventDefault();

window.scrollTo({

top:0,

behavior:"smooth"

});

});

}

/* ==========================================
        SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(link=>{

link.addEventListener("click",function(e){

const target=document.querySelector(this.getAttribute("href"));

if(target){

e.preventDefault();

target.scrollIntoView({

behavior:"smooth"

});

}

});

});

/* ==========================================
        GALLERY ANIMATION
========================================== */

const galleryImages=document.querySelectorAll(".gallery-grid img");

galleryImages.forEach(img=>{

img.addEventListener("click",()=>{

img.style.transform="scale(1.08)";

setTimeout(()=>{

img.style.transform="scale(1)";

},300);

});

});

