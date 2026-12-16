// ==========================================
//   LÓGICA DE LA GALERÍA DE IMÁGENES
// ==========================================

// Referencias a los elementos principales
const mainImage = document.getElementById("main-image");
const mainCaption = document.getElementById("main-caption");
const thumbs = document.querySelectorAll(".thumb");
const controlButtons = document.getElementById("image-controller-btns");
const imageCounter = document.getElementById("image-counter");
imageCounter.textContent = `Image ${Array.from(thumbs).indexOf(Array.from(thumbs).find((active) => active.classList.contains("active")))+1} of ${thumbs.length}`;

// Recorremos todas las miniaturas y les añadimos un listener
thumbs.forEach((thumb) => {
    // Añadir evento de clic a cada miniatura
        thumb.addEventListener("click", (event) => {
            selectImage(thumb)
        });
});

function selectImage(thumb){
    let counter = 1;
    mainImage.classList.add("fading");
    setTimeout(() => {
        thumbs.forEach((thumb) =>{
            thumb.classList.remove("active")
        });
        thumb.classList.add("active");
        mainImage.src=thumb.dataset.full;
        mainImage.alt=thumb.alt;
        mainCaption.textContent=thumb.dataset.title;
        imageCounter.textContent=`Image ${String(Array.from(thumbs).indexOf(thumb)+1)} of ${thumbs.length}`;
        mainImage.classList.remove("fading");
    }, 250)

}

controlButtons.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if(button===null) return;

    if(button.id==="next-btn") {
        nextImage();
    }

    if(button.id==="previous-btn") {
        previousImage();
    }
});

function nextImage(){
    for (let counter = 0; counter < thumbs.length; counter++) {
        console.log(counter)
        if (thumbs[counter].classList.contains("active")){
            if (counter>=thumbs.length-1) counter=-1;
            selectImage(thumbs[counter+1]);
            return;
        }
    }
}

function previousImage(){
    for (let counter = 0; counter < thumbs.length; counter++) {
        console.log(counter)
        if (thumbs[counter].classList.contains("active")){
            if (counter===0) counter=thumbs.length;
            selectImage(thumbs[counter-1])
            return;
        }
    }
}