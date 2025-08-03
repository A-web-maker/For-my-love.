document.getElementById('startBtn').addEventListener('click', function() {
  document.getElementById('startScreen').classList.add('hidden');
  document.getElementById('animatedScreen').classList.remove('hidden');

  // Create and show flowers
  const flowersContainer = document.getElementById('flowers');
  flowersContainer.innerHTML = '';
  for (let i = 0; i < 7; i++) {
    flowersContainer.innerHTML += `
      <div class="rose">
        <div class="rose-petal"></div>
        <div class="rose-petal"></div>
        <div class="rose-petal"></div>
        <div class="rose-petal"></div>
        <div class="rose-petal"></div>
        <div class="rose-center"></div>
        <div class="rose-stem"></div>
      </div>
    `;
  }
  flowersContainer.classList.remove('hidden');

  // Show message
  const message = document.getElementById('message');
  message.textContent = 'Can you be my girlfriend all over again';
  message.classList.remove('hidden');

  // Play music
  document.getElementById('bgMusic').play();
});

const flowerTypes = ['rose', 'sunflower', 'dandelion'];
const flowerArea = document.getElementById('flower-area');
const music = document.getElementById('bgMusic');
const startBtn = document.getElementById('startBtn');

function createFlower() {
  const flower = document.createElement('div');
  flower.classList.add('flower');
  flower.classList.add(flowerTypes[Math.floor(Math.random() * flowerTypes.length)]);
  flower.style.left = Math.random() * (window.innerWidth - 40) + 'px';
  flower.style.top = '-40px';
  flowerArea.appendChild(flower);

  flower.addEventListener('animationend', () => {
    flower.remove();
  });
}

let flowerInterval;

function startExperience() {
  startBtn.style.display = 'none';
  document.querySelector('.poem-container').classList.remove('hidden');
  music.play();
}

music.addEventListener('play', () => {
  flowerInterval = setInterval(createFlower, 400);
});

music.addEventListener('ended', () => {
  clearInterval(flowerInterval);
});

startBtn.addEventListener('click', startExperience);