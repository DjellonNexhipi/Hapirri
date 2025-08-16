const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    } else {
      entry.target.classList.remove("show");
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  let hiddenElements = document.querySelectorAll(".hidden");
  hiddenElements.forEach((el) => observer.observe(el));
});
let listat = document.querySelector('.listat');
let tkndrron = document.querySelector('.tkndrron');

let menut = [
  "Supat",
  "Mëngjesi",
  "Sallata",
  "Pica",
  "Sandwich",
  "Pasta",
  "Antipasta",
  "Rizoto",
  "Tradicionale",
  "Deti",
  "Skara",
  "Skara 2",
  "Mishi",
  "Ëmbëlsira",
];

let i = 0;
tkndrron.textContent = menut[i];
listat.innerHTML=`<li> Supë perimesh <span>2.00€</span></li>
    <li> Supë pule <span>2.50€</span></li>
    <li> Supë viçi <span>3.00€</span></li>
    <li> Supë me kërpudha <span>2.50€</span></li>
    `

function djathtas() {
  i++;
  if (i > menut.length - 1) { i = 0; }
  tkndrron.textContent = menut[i];
  ndrysholistat();
}

function majtas() {
  i--;
  if (i < 0) { i = menut.length - 1; }
  tkndrron.textContent = menut[i];
  ndrysholistat();
};
function ndrysholistat(){
if (i == 0) {
    listat.innerHTML = `
    <li> Supë perimesh <span>2.00€</span></li>
    <li> Supë pule <span>2.50€</span></li>
    <li> Supë viçi <span>3.00€</span></li>
    <li> Supë me kërpudha <span>2.50€</span></li>`;
}
else if (i == 1) {
    listat.innerHTML = `
    <li> Omlet natyral <span>2.50€</span></li>
    <li> Omlet miks <span>3.00€</span></li>
    <li> Petulla <span>3.00€</span></li>
    <li> Pallaçinka <span>2.50€</span></li>
    <li> Mëngjes HaPiRri <span>9.50€</span></li>
    <li> Speca me kajmak në tavë <span>3.00€</span></li>`;
}
else if (i == 2) {
    listat.innerHTML = `
    <li> Sallatë Shope <span>2.50€</span></li>
    <li> Sallatë greke <span>2.50€</span></li>
    <li> Sallatë miks <span>3.50€</span></li>
    <li> Sallatë pule <span>4.00€</span></li>
    <li> Sallatë e gjelbër <span>3.00€</span></li>
    <li> Sallatë me fruta deti <span>5.50€</span></li>
    <li> Sallatë HaPiRri <span>6.00€</span></li>`;
}
else if (i == 3) {
    listat.innerHTML = `
    <li> Pica Margarita <span>3.50€</span></li>
    <li> Pica proshutë <span>4.00€</span></li>
    <li> Pica fungi <span>4.00€</span></li>
    <li> Pica vegjetariane <span>4.00€</span></li>
    <li> Pica Regina <span>4.50€</span></li>
    <li> Pica tuna <span>4.50€</span></li>
    <li> Pica Parma rukola <span>5.00€</span></li>
    <li> Pica miks <span>5.00€</span></li>
    <li> Pica katër stinët <span>5.00€</span></li>
    <li> Pica HaPiRri <span>6.00€</span></li>`;
}
else if (i == 4) {
    listat.innerHTML = `
    <li> Sanduiç proshutë <span>2.00€</span></li>
    <li> Sanduiç pule <span>2.50€</span></li>
    <li> Sanduiç miks <span>2.50€</span></li>
    <li> Sanduiç proshutë në petë <span>3.50€</span></li>
    <li> Sanduiç pule në petë <span>4.00€</span></li>
    <li> Sanduiç HaPiRri në petë <span>4.00€</span></li>
    <li> Chicken wrap <span>3.50€</span></li>
    <li> CrisPiRri chicken wrap <span>3.50€</span></li>`;
}
else if (i == 5) {
    listat.innerHTML = `
    <li> Makarona <span>3.50€</span></li>
    <li> Makarona <span>3.00€</span></li>
    <li> Makarona <span>4.00€</span></li>
    <li> Makarona <span>4.50€</span></li>
    <li> Makarona <span>3.50€</span></li>
    <li> Linguini <span>4.50€</span></li>
    <li> Linguini <span>3.50€</span></li>
    <li> Linguini <span>5.00€</span></li>
    <li> Linguini <span>6.00€</span></li>
    <li> Linguini <span>6.00€</span></li>
    <li> Lazanja <span>4.50€</span></li>`;
}
else if (i == 6) {
    listat.innerHTML = `
    <li> Antipast e ftohtë <span>5.00€</span></li>
    <li> Antipast e ngrohtë <span>8.00€</span></li>
    <li> Djath i shtëpisë <span>2.50€</span></li>
    <li> Kërpudha të fërguara <span>3.00€</span></li>
    <li> Kaçkavall i fërguar <span>3.50€</span></li>`;
}
else if (i == 7) {
    listat.innerHTML = `
    <li> Rizoto me perime <span>3.00€</span></li>
    <li> Rizoto me mish pule <span>4.00€</span></li>
    <li> Rizoto me mish viçi <span>5.00€</span></li>
    <li> Rizoto me fruta deti <span>6.00€</span></li>
    <li> Rizoto curry <span>4.50€</span></li>`;
}
else if (i == 8) {
    listat.innerHTML = `
    <li> Pogaçe tradicionale <span>7.50€</span></li>
    <li> Fli <span>3.00€</span></li>
    <li> Ajran <span>1.50€</span></li>
    <li> Tarator <span>2.00€</span></li>`;
}
else if (i == 9) {
    listat.innerHTML = `
    <li> Troftë <span>6.50€</span></li>
    <li> Levreku <span>10.00€</span></li>
    <li> Salmon <span>12.00€</span></li>
    <li> Karkaleca <span>10.50€</span></li>`;
}
else if (i == 10) {
    listat.innerHTML = `
    <li> Pomfrit <span>1.50€</span></li>
    <li> Pomfrit me djathë <span>2.00€</span></li>
    <li> Chicken nuggets <span>2.00€</span></li>
    <li> Chicken tenders <span>2.50€</span></li>
    <li> Hamburger <span>2.50€</span></li>
    <li> Hamburger me vezë <span>3.00€</span></li>
    <li> King burger <span>3.00€</span></li>
    <li> Double burger <span>4.00€</span></li>`;
}
else if (i == 11) {
    listat.innerHTML = `
    <li> Hamburger HaPiRri <span>5.00€</span></li>
    <li> CrisPiRri chicken burger <span>3.00€</span></li>
    <li> CrisPiRri double burger <span>4.00€</span></li>
    <li> Pleskavicë <span>4.00€</span></li>
    <li> Pleskavicë e mbushur <span>4.50€</span></li>
    <li> Pleskavicë HaPiRri <span>5.00€</span></li>
    <li> File pule <span>4.00€</span></li>
    <li> Shnicel pule <span>4.50€</span></li>
    <li> Rolë pule <span>5.00€</span></li>
    <li> Kofsh pule pa asht <span>4.00€</span></li>
    <li> Qofte me kajmak në tavë <span>5.00€</span></li>`;
}
else if (i == 12) {
    listat.innerHTML = `
    <li> Biftek <span>13.00€</span></li>
    <li> Biftek me salcë kërpudhash <span>14.00€</span></li>
    <li> Biftek meksikan <span>14.00€</span></li>
    <li> Muskuj viçi <span>11.50€</span></li>
    <li> Muskuj viçi në tac <span>12.00€</span></li>
    <li> Brinjë viçi <span>11.50€</span></li>
    <li> Kotletë viçi <span>11.50€</span></li>
    <li> Pjekje viçi në furrë <span>8.50€</span></li>
    <li> Mish i kombinuar <span>7.00€</span></li>
    <li> File viçi <span>8.50€</span></li>
    <li> Skënderbeg <span>10.00€</span></li>
    <li> Specialitet HaPiRri 2p <span>25.00€</span></li>
    <li> Specialitet HaPiRri 4p <span>45.00€</span></li>
    <li> Specialitet HaPiRri 8p <span>90.00€</span></li>`;
}
else if (i == 13) {
    listat.innerHTML = `
    <li> Trileqe <span>1.50€</span></li>
    <li> Panakota <span>1.50€</span></li>
    <li> Tiramisu <span>2.00€</span></li>
    <li> Cheesecake <span>2.00€</span></li>`;
}

}

let header=document.querySelector('.header');
addEventListener('scroll', function(){
  if(this.window.scrollY>3){
    header.style.height="50px";
    header.style.backgroundColor="#C96F4A";
  }
  else{
    header.style.height="60px";
    header.style.backgroundColor="#A35734";
  }
})