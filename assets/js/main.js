// main.js
console.log('Hello World!');

const buttons = document.querySelectorAll(".btn, .idk");

buttons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const goTo = btn.href;

    btn.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(0.9)" },
        { transform: "scale(1.08)" },
        { transform: "scale(1)" }
      ],
      { duration: 220 }
    );

    setTimeout(() => {
      window.location.href = goTo;
    }, 200);
  });
});


const bgMusic = document.getElementById("bg-music");

if (bgMusic) {
  bgMusic.volume = 0.35;

  bgMusic.play().catch(() => {
    document.addEventListener(
      "click",
      () => {
        bgMusic.play();
      },
      { once: true }
    );
  });
}