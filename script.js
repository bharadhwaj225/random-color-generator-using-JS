const colorBox = document.getElementById('colorBox');
const colorCode = document.getElementById('colorCode');
const changeBtn = document.getElementById('changeBtn');

function generateRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    const hexColor = '#' + r.toString(16) + g.toString(16) + b.toString(16);

    colorBox.style.backgroundColor = hexColor;
    colorCode.textContent = hexColor.toUpperCase();
}

changeBtn.addEventListener('click', generateRandomColor);