function yesClicked() {
  document.getElementById("response").classList.remove("hidden");
}

function moveNo() {
  const noBtn = document.getElementById("noBtn");
  const i = Math.floor(Math.random() * 300);
  const j = Math.floor(Math.random() * 300);
  noBtn.style.position = "absolute";
  noBtn.style.top = i + "px";
  noBtn.style.left = j + "px";
}
