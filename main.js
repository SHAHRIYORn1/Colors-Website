const box = document.getElementById('box');
const hexCode = document.getElementById('hex-code');

function changeColor(color) {
    box.style.backgroundColor = color;

    // border contrast
    box.style.border = (color === 'black') ? "2px solid white" : "2px solid black";

    let rgb = window.getComputedStyle(box).backgroundColor;
    hexCode.innerText = rgbToHex(rgb);
}

// FIXED version (rgb + rgba ishlaydi)
function rgbToHex(rgb) {
    let values = rgb.match(/\d+/g);

    let r = parseInt(values[0]).toString(16),
        g = parseInt(values[1]).toString(16),
        b = parseInt(values[2]).toString(16);

    if (r.length === 1) r = "0" + r;
    if (g.length === 1) g = "0" + g;
    if (b.length === 1) b = "0" + b;

    return "#" + r + g + b;
}

// RANDOM COLOR
function randomColor() {
    let random = Math.floor(Math.random() * 16777215).toString(16);
    changeColor("#" + random);
}

// COPY HEX
function copyHex() {
    navigator.clipboard.writeText(hexCode.innerText);
    alert("HEX copied: " + hexCode.innerText);
}