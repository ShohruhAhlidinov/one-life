  const thumbs = document.querySelectorAll(".t__shirt");
  const bigImg = document.querySelector(".onelife__images img");

  thumbs.forEach(img => {
    img.addEventListener("click", () => {
      bigImg.src = img.src;
    });
  });

  const minusBtn = document.querySelector(".count button:first-child");
  const plusBtn = document.querySelector(".count button:last-child");
  const qty = document.querySelector(".count span");
  let count = 1;

  minusBtn.onclick = () => {
    if (count > 1) count--;
    qty.textContent = count;
  };

  plusBtn.onclick = () => {
    count++;
    qty.textContent = count;
  };

  const colors = document.querySelectorAll(".color-options span");
  colors.forEach(color => {
    color.addEventListener("click", () => {
      colors.forEach(c => c.classList.remove("active-color"));
      color.classList.add("active-color");
    });
  });

  const sizes = document.querySelectorAll(".onelife__razmer button");
  sizes.forEach(btn => {
    btn.addEventListener("click", () => {
      sizes.forEach(b => b.classList.remove("active-size"));
      btn.classList.add("active-size");
    });
  });

