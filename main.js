let lights = ["red", "yellow", "green"];
let current = 0;

function changeLight() {
  lights.forEach(light => {
    document.getElementById(light).classList.remove("active");
  });

  let activeLight = lights[current];
  document.getElementById(activeLight).classList.add("active");

  current = (current + 1) % lights.length;
}

// Har 2 soniyada chiroqni o‘zgartirish
changeLight();
setInterval(changeLight, 2000);
