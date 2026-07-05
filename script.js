/* =========================================
   TUBENOVA - SCRIPT PART 1
========================================= */

const input = document.getElementById("videoUrl");
const fetchBtn = document.getElementById("fetchBtn");

const thumbnail = document.getElementById("thumbnail");
const placeholder = document.getElementById("placeholder");

const videoTitle = document.getElementById("videoTitle");
const channelName = document.getElementById("channelName");
const videoID = document.getElementById("videoID");

const downloadBtn = document.getElementById("downloadBtn");

/* =========================================
   EXTRACT VIDEO ID
========================================= */

function getVideoID(url){

    const regex =
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([^&?/]+)/;

    const match = url.match(regex);

    if(match){

        return match[1];

    }

    return null;

}

/* =========================================
   LOAD THUMBNAIL
========================================= */

function loadThumbnail(){

    const url = input.value.trim();

    const id = getVideoID(url);

    if(!id){

        alert("Please enter a valid YouTube URL.");

        return;

    }

    const thumb =
    `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;

    thumbnail.src = thumb;

    thumbnail.style.display = "block";

    placeholder.style.display = "none";

    videoID.textContent = id;

    videoTitle.textContent =
    "YouTube Video Ready";

    channelName.textContent =
    "Unknown";

    downloadBtn.dataset.image = thumb;

}

/* =========================================
   DOWNLOAD THUMBNAIL
========================================= */

downloadBtn.addEventListener("click",()=>{

    const image = downloadBtn.dataset.image;

    if(!image){

        alert("Load a thumbnail first.");

        return;

    }

    const a = document.createElement("a");

    a.href = image;

    a.download = "TubeNova-Thumbnail.jpg";

    document.body.appendChild(a);

    a.click();

    document.body.removeChild(a);

});

/* =========================================
   FETCH BUTTON
========================================= */

fetchBtn.addEventListener("click",loadThumbnail);

/* =========================================
   ENTER KEY
========================================= */

input.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        loadThumbnail();

    }

});/* =========================================
   CURSOR GLOW
========================================= */

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

    if(!glow) return;

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";

});

/* =========================================
   FLOATING PARTICLES
========================================= */

const particles = document.getElementById("particles");

if(particles){

    for(let i=0;i<80;i++){

        const particle = document.createElement("div");

        particle.className = "particle";

        particle.style.left = Math.random()*100 + "vw";

        particle.style.animationDuration =
        (8 + Math.random()*8) + "s";

        particle.style.animationDelay =
        Math.random()*8 + "s";

        particle.style.opacity = Math.random();

        particles.appendChild(particle);

    }

}

/* =========================================
   INPUT ANIMATION
========================================= */

input.addEventListener("focus",()=>{

    input.style.transform = "scale(1.02)";

});

input.addEventListener("blur",()=>{

    input.style.transform = "scale(1)";

});

/* =========================================
   THUMBNAIL LOAD EFFECT
========================================= */

thumbnail.addEventListener("load",()=>{

    thumbnail.style.opacity = "0";

    thumbnail.style.transform = "scale(.95)";

    setTimeout(()=>{

        thumbnail.style.transition =
        ".4s";

        thumbnail.style.opacity = "1";

        thumbnail.style.transform = "scale(1)";

    },50);

});

/* =========================================
   BUTTON CLICK EFFECT
========================================= */

document.querySelectorAll("button").forEach(btn=>{

    btn.addEventListener("click",()=>{

        btn.style.transform = "scale(.96)";

        setTimeout(()=>{

            btn.style.transform = "";

        },120);

    });

});

/* =========================================
   AUTO REMOVE INVALID THUMBNAILS
========================================= */

thumbnail.addEventListener("error",()=>{

    thumbnail.style.display = "none";

    placeholder.style.display = "flex";

    videoTitle.textContent = "Thumbnail not found";

    channelName.textContent = "-";

    videoID.textContent = "-";

    alert("Couldn't load this thumbnail. The video may be private or unavailable.");

});

/* =========================================
   PAGE LOADED
========================================= */

window.addEventListener("load",()=>{

    console.log("✅ TubeNova Loaded Successfully");

});