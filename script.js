document.addEventListener("DOMContentLoaded", () => {

  document.body.classList.add("mode-rapi");

  const modeToggle = document.getElementById("modeToggle");
  const modeStatus = document.getElementById("modeStatus");
  let isRapi = true;

  modeToggle.addEventListener("click", () => {
    isRapi = !isRapi;

    if (isRapi) {
      document.body.classList.add("mode-rapi");
      document.body.classList.remove("mode-berantakan");
      modeToggle.textContent = "🌓 Ubah ke Mode Berantakan";
      modeStatus.textContent = "Saat ini: Mode Rapi.";
    } else {
      document.body.classList.remove("mode-rapi");
      document.body.classList.add("mode-berantakan");
      modeToggle.textContent = "🌓 Kembali ke Mode Rapi";
      modeStatus.textContent = "Saat ini: Mode Berantakan.";
    }
  });

  const questions = document.querySelectorAll(".question-title");

  questions.forEach(q => {
    q.addEventListener("click", () => {
      const answer = q.nextElementSibling;

      const hide = confirm(
        `Apakah konten "${q.textContent.trim()}" ingin disembunyikan?`
      );

      if (hide) answer.style.display = "none";
    });
  });

});