function getFormData() {
    const genderEl = document.querySelector('input[name="gender"]:checked');
    const ageEl = document.getElementById('age');
    const heightEl = document.getElementById('height');
    const weightEl = document.getElementById('weight');
    const activityEl = document.getElementById('activity');

    return {
        gender: genderEl ? genderEl.value : null,
        age: parseInt(ageEl.value, 10),
        height: parseInt(heightEl.value, 10),
        weight: parseFloat(weightEl.value),
        activityLevel: parseFloat(activityEl.value)
    };
}

function validateData(data) {
    const errors = [];
    
    if (!data.gender) {
        errors.push('Пожалуйста, выберите пол.');
    }
    
    if (isNaN(data.age) || data.age < 10 || data.age > 120) {
        errors.push('Укажите корректный возраст (от 10 до 120 лет).');
    }
    
    if (isNaN(data.height) || data.height < 100 || data.height > 250) {
        errors.push('Укажите корректный рост (от 100 до 250 см).');
    }
    
    if (isNaN(data.weight) || data.weight < 30 || data.weight > 300) {
        errors.push('Укажите корректный вес (от 30 до 300 кг).');
    }
    
    const validActivityLevels = [1.2, 1.375, 1.55, 1.725, 1.9];
    if (!validActivityLevels.includes(data.activityLevel)) {
        errors.push('Выберите уровень активности из списка.');
    }
    
    return errors;
}

function displayErrors(errors) {
    const resultBlock = document.getElementById('result');
    let html = '<p class="error">Пожалуйста, исправьте следующие ошибки:</p><ul class="error-list">';
    errors.forEach(function(error) {
        html += '<li class="error-item">' + error + '</li>';
    });
    html += '</ul>';
    resultBlock.innerHTML = html;
}

function displayResult(bmr, totalCalories) {
    const resultBlock = document.getElementById('result');
    const html = `
        <p>Ваш основной обмен веществ (BMR):</p>
        <p class="value">${bmr} ккал</p>
        <p style="margin-top: 15px;">Суточная норма калорий для поддержания веса:</p>
        <p class="value" style="font-size: 36px; margin: 10px 0;">${totalCalories} ккал</p>
        <p class="note">Расчет выполнен по формуле Миффлина — Сан Жеора</p>
    `;
    resultBlock.innerHTML = html;
}

function calculateCalories() {
    const data = getFormData();
    const errors = validateData(data);

    if (errors.length > 0) {
        displayErrors(errors);
        return;
    }

    const { gender, weight, height, age, activityLevel } = data;
    let bmr;
    
    if (gender === 'male') {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }
    
    const roundedBMR = Math.round(bmr);
    const totalCalories = Math.round(roundedBMR * activityLevel);
    
    displayResult(roundedBMR, totalCalories);
}

function resetForm() {
    document.getElementById('male').checked = true;
    document.getElementById('age').value = '';
    document.getElementById('height').value = '';
    document.getElementById('weight').value = '';
    document.getElementById('activity').value = '1.55';
    document.getElementById('result').innerHTML = '';
}

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('calculate-btn').addEventListener('click', calculateCalories);
    document.getElementById('reset-btn').addEventListener('click', resetForm);
    
    const form = document.getElementById('calorie-form');
    form.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            calculateCalories();
        }
    });
});