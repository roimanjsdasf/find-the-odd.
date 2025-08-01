const shapesContainer = document.getElementById('shapes');
const resultText = document.getElementById('result');

const shapes = [
  { shape 'circle', color 'red' },
  { shape 'circle', color 'red' },
  { shape 'circle', color 'red' },
  { shape 'square', color 'red' }  лишняя фигура
];

shapes.forEach((item, index) = {
  const div = document.createElement('div');
  div.classList.add('shape', item.shape);
  div.style.backgroundColor = item.color;
  div.addEventListener('click', () = checkAnswer(index));
  shapesContainer.appendChild(div);
});

function checkAnswer(index) {
  if (index === 3) {
    resultText.textContent = '✅ Правильно! Это квадрат, остальные — круги.';
    resultText.style.color = 'green';
  } else {
    resultText.textContent = '❌ Неправильно. Попробуй ещё раз!';
    resultText.style.color = 'red';
  }
}
