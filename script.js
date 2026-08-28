document.addEventListener('DOMContentLoaded', () => {
  // Selección de elementos del DOM
  const genderBtns = document.querySelectorAll('.gender-btn');
  const ageInput = document.getElementById('age');
  const weightInput = document.getElementById('weight');
  const heightInput = document.getElementById('height');
  
  const btnCalculate = document.getElementById('btn-calculate');
  const btnReset = document.getElementById('btn-reset');
  
  const errorMessage = document.getElementById('error-message');
  const resultContainer = document.getElementById('result-container');
  
  const bmiValueElem = document.getElementById('bmi-value');
  const bmiCategoryElem = document.getElementById('bmi-category');
  const meterPointer = document.getElementById('meter-pointer');
  const recommendationText = document.getElementById('recommendation-text');

  // 1. Alternar género seleccionado
  genderBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      genderBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // 2. Eventos para calcular el IMC
  btnCalculate.addEventListener('click', calculateBMI);

  [ageInput, weightInput, heightInput].forEach(input => {
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') calculateBMI();
    });
  });

  // 3. Evento para limpiar el formulario
  btnReset.addEventListener('click', resetForm);

  function calculateBMI() {
    const weight = parseFloat(weightInput.value);
    const heightCm = parseFloat(heightInput.value);

    // Validación de entradas
    if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
      errorMessage.classList.remove('hidden');
      resultContainer.classList.add('hidden');
      return;
    }

    errorMessage.classList.add('hidden');

    // Fórmula IMC = peso (kg) / estatura (m)^2
    const heightM = heightCm / 100;
    const bmi = weight / (heightM * heightM);
    const bmiFormatted = bmi.toFixed(1);

    const details = getBMIDetails(bmi);

    // Actualizar interfaz con animaciones
    animateBMINumber(parseFloat(bmiFormatted));
    updateBadge(details.category, details.bgColor, details.textColor);
    recommendationText.textContent = details.recommendation;
    updatePointer(bmi);

    resultContainer.classList.remove('hidden');
  }

  // Clasificación del IMC
  function getBMIDetails(bmi) {
    if (bmi < 18.5) {
      return {
        category: 'Bajo Peso',
        bgColor: '#93c5fd',
        textColor: '#1e3a8a',
        recommendation: 'Tu peso está por debajo de lo recomendado. Te aconsejamos consultar con un nutricionista para evaluar tu plan de alimentación.'
      };
    } else if (bmi >= 18.5 && bmi < 25) {
      return {
        category: 'Peso Normal',
        bgColor: '#86efac',
        textColor: '#14532d',
        recommendation: '¡Excelente! Mantienes un peso saludable y adecuado para tu estatura. Continúa con hábitos saludables.'
      };
    } else if (bmi >= 25 && bmi < 30) {
      return {
        category: 'Sobrepeso',
        bgColor: '#fde047',
        textColor: '#713f12',
        recommendation: 'Tienes un ligero sobrepeso. Incrementar la actividad física e incorporar alimentos frescos te ayudará a lograr un balance.'
      };
    } else {
      return {
        category: 'Obesidad',
        bgColor: '#fca5a5',
        textColor: '#7f1d1d',
        recommendation: 'Tu indicador señala obesidad. Es recomendable acudir a una valoración médica para recibir apoyo integral.'
      };
    }
  }

  // Animación del conteo del número de IMC
  function animateBMINumber(targetValue) {
    let current = 0;
    const step = targetValue / 15;
    const interval = setInterval(() => {
      current += step;
      if (current >= targetValue) {
        bmiValueElem.textContent = targetValue.toFixed(1);
        clearInterval(interval);
      } else {
        bmiValueElem.textContent = current.toFixed(1);
      }
    }, 25);
  }

  function updateBadge(category, bgColor, textColor) {
    bmiCategoryElem.textContent = category;
    bmiCategoryElem.style.backgroundColor = bgColor;
    bmiCategoryElem.style.color = textColor;
  }

  // Mover el puntero visual en la escala
  function updatePointer(bmi) {
    const minBMI = 15;
    const maxBMI = 40;
    
    let percentage = ((bmi - minBMI) / (maxBMI - minBMI)) * 100;
    if (percentage < 2) percentage = 2;
    if (percentage > 98) percentage = 98;

    meterPointer.style.left = `${percentage}%`;
  }

  function resetForm() {
    ageInput.value = '';
    weightInput.value = '';
    heightInput.value = '';
    errorMessage.classList.add('hidden');
    resultContainer.classList.add('hidden');
    genderBtns[0].click();
  }
});