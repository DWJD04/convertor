const unitEl = document.getElementById('unit');
const convertBtn = document.getElementById('convert-btn');

const lengthOutput = document.getElementById('length-convert');
const volumeOutput = document.getElementById('volume-convert');
const massOutput = document.getElementById('mass-convert');

function metersToFeet(value) {
    return value * 3.28084;
}

function litersToGallons(value) {
    return value * 0.264172;
}

function kilogramsToPounds(value) {
    return value * 2.20462;
}

function renderConversions() {
    const value = Number(unitEl.value);

    if (Number.isNaN(value)) {
        lengthOutput.textContent = '';
        volumeOutput.textContent = '';
        massOutput.textContent = '';
        return;
    }

    lengthOutput.textContent = `${value} meters = ${metersToFeet(value).toFixed(3)} feet | ${value} feet = ${(value / 3.28084).toFixed(3)} meters`;
    volumeOutput.textContent = `${value} liters = ${litersToGallons(value).toFixed(3)} gallons | ${value} gallons = ${(value / 0.264172).toFixed(3)} liters`;
    massOutput.textContent = `${value} kilograms = ${kilogramsToPounds(value).toFixed(3)} pounds | ${value} pounds = ${(value / 2.20462).toFixed(3)} kilograms`;
}

convertBtn.addEventListener('click', renderConversions);
