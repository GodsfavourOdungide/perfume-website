function movePerfume() {
  let id = null;

  const perfume = document.getElementById("perfume");

  let position = 0;

  clearInterval(id);

  id = setInterval(frame, 5);

  function frame() {
    if (position >= 540) {
      clearInterval(id);
    } else {
      position++;

      perfume.style.left = position + "px";
    }
  }
}
