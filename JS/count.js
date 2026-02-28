let count = 15;

function update() {
  document.getElementById("count").innerText = count;
}

function increase() {
  count+=2;
  update();
}

function decrease() {
  count-=3;
  update();
}

function reset() {
  count = 0;
  update();
}
