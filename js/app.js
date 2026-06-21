// ham menu
// let menu = document.getElementById('ham-menu');
function openhum(){
  document.getElementById('menu-bar').style.display='block';
  document.getElementById('overlay').style.display='block';
  document.getElementById('menu-bar').style.overflow= 'auto';

}
function closehum(){
  if(window.innerWidth < 769){

    document.getElementById('menu-bar').style.display='none';
    document.getElementById('overlay').style.display='none';
  }

}

// slid 
const devs = document.querySelectorAll(".developer-profile");
let current = 0;

setInterval(() => {
  devs[current].style.display = "none";
  current = (current + 1) % devs.length;
  devs[current].style.display = "block";
}, 5000);

// window loading to top
window.onload = function () {
  window.scrollTo(0, 0);
};