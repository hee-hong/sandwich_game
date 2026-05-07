
document.addEventListener("DOMContentLoaded", function () {

  const screen = document.querySelector(".game_screen");
  
  // 🔥 .stage3_effect를 정확하게 찾도록 수정
  const effect = document.querySelector(".stage3_effect"); 

  let timer = null;
  let activated = false;

  function checkExpand() {
    const w = window.innerWidth;
    const h = window.innerHeight;

    // 가로 1200~1299, 세로 631~799 조건
    const isX3 = (w >= 1200 && w <= 1299);
    const isY3 = (h >= 631 && h <= 799);

    if (isX3 && isY3) {
      if (!timer && !activated) {
        timer = setTimeout(function () {
          screen.classList.add("expand");

          // 1초 뒤 .show 클래스 추가
          effect.classList.add("show");

          activated = true;
        }, 1000); 
      }
    } else {
      // 조건 벗어나면 초기화
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      screen.classList.remove("expand");
      
      if (effect) {
        effect.classList.remove("show");
      }

      activated = false;
    }
  }

  window.addEventListener("resize", checkExpand);
  checkExpand();

});




const intro = document.getElementById("intro");
const overlay = document.getElementById("overlay");

// 인트로 클릭 → 오버레이 보여주고 1초 후 자동 종료
intro.addEventListener("click", () => {
  intro.style.display = "none";
  overlay.style.display = "flex";

  setTimeout(() => {
    overlay.style.display = "none";
  }, 2000); // 1000ms = 1초
});

