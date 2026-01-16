// Premium Smooth Cursor
const cursor = document.querySelector(".cursor");
let mouseX=0, mouseY=0, curX=0, curY=0;

document.addEventListener("mousemove",e=>{
  mouseX=e.clientX;
  mouseY=e.clientY;
});

function animate(){
  curX+=(mouseX-curX)*0.12;
  curY+=(mouseY-curY)*0.12;
  cursor.style.left=curX+"px";
  cursor.style.top=curY+"px";
  requestAnimationFrame(animate);
}
animate();

document.querySelectorAll("a,button,.service-card").forEach(el=>{
  el.addEventListener("mouseenter",()=>cursor.classList.add("active"));
  el.addEventListener("mouseleave",()=>cursor.classList.remove("active"));
});

// Preloader
window.addEventListener("load",()=>{
  document.getElementById("preloader").style.display="none";
});

// Counter Animation
document.querySelectorAll(".count").forEach(counter=>{
 let target=+counter.dataset.target, count=0;
 let step=Math.ceil(target/120);
 (function update(){
  count+=step;
  if(count<target){
    counter.innerText=count;
    requestAnimationFrame(update);
  }else counter.innerText=target;
 })();
});


const liveFeedbacks = [
  "Driver bahut polite tha – Rahul, Lucknow",
  "Airport pickup bilkul time pe mila – Ayesha, Kanpur",
  "Family ke sath safe travel – Vikas, Prayagraj",
  "Car clean aur AC perfect – Neha, Varanasi",
  "Late night journey bhi safe – Imran, Barabanki",
  "Professional driver mila – Amit, Gorakhpur",
  "Outstation trip comfortable rahi – Pooja, Rae Bareli",
  "Booking fast aur easy – Mohit, Ayodhya",
  "Price bilkul reasonable – Rohit, Jaunpur",
  "24x7 service really helpful – Sana, Sultanpur",
  "Female safety ka pura dhyan – Nazia, Mau",
  "Repeat customer ban gaya – Farhan, Faizabad",
  "Best cab service in area – Deepak, Fatehpur",
  "Smooth driving experience – Kiran, Unnao",
  "Highly trusted service – Rajeev, Etawah",
  "Clean car and polite driver – Sunita, Ballia",
  "Time punctuality excellent – Manoj, Gonda",
  "Long route me bhi comfort – Ankit, Hardoi",
  "Stress free family journey – Sakshi, Basti",
  "Very reliable cab service – Arvind, Deoria",
  "Customer support accha hai – Nisha, Sitapur",
  "Night travel me bhi safe laga – Shahid, Balrampur",
  "Car condition superb – Salman, Bahraich",
  "Driver route expert tha – Suresh, Azamgarh",
  "Highly recommended – Rashmi, Amethi",
  "AC aur comfort best – Meena, Chitrakoot",
  "Smooth airport drop – Nitin, Lakhimpur",
  "Friendly behaviour – Adil, Ambedkar Nagar",
  "Professional service – Mohd Ali, Bijnor",
  "Trusted cab partner – Ritu, Shahjahanpur"
];

const marquee = document.getElementById("testimonialMarquee");

// Duplicate list for infinite effect
[...liveFeedbacks, ...liveFeedbacks].forEach(text => {
  const div = document.createElement("div");
  div.className = "testimonial-card";
  div.innerHTML = `<p>"${text}"</p>`;
  marquee.appendChild(div);
});

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

