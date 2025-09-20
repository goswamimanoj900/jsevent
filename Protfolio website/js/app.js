var items = document.getElementsByClassName('skill');
var pos = 0;

function slidenext() {
  pos++;
  if (pos >= items.length) {
    pos = 0;
  }
  for (let i = 0; i < items.length; i++) {
    items[i].style.transform = `translateX(-${pos * 100}%)`;
  }
}

function slidepre() {
  if (pos === 0) {
    pos = items.length - 1;
  } else {
    pos--;
  }
  for (let i = 0; i < items.length; i++) {
    items[i].style.transform = `translateX(-${pos * 100}%)`;
  }
}

setInterval(slidenext, 3000);
