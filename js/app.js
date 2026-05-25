const sliders = [
    {
        slider: 'studyHours',
        value: 'studyValue'
    },
    {
        slider: 'phoneUsage',
        value: 'phoneValue'
    },
    {
        slider: 'gaming',
        value: 'gamingValue'
    },
    {
        slider: 'streaming',
        value: 'streamingValue'
    },
    {
        slider: 'sleep',
        value: 'sleepValue'
    },
    {
        slider: 'exercise',
        value: 'exerciseValue'
    },
    {
        slider: 'attendance',
        value: 'attendanceValue'
    },
    {
        slider: 'homework',
        value: 'homeworkValue'
    },
    {
        slider: 'motivation',
        value: 'motivationValue'
    }
];

sliders.forEach(item => {

    const slider = document.getElementById(item.slider);
    const value = document.getElementById(item.value);

    slider.addEventListener('input', () => {
        value.textContent = slider.value;
    });

});


const form = document.getElementById('predictionForm');
const resultCard = document.getElementById('resultCard');
const scoreNumber = document.getElementById('scoreNumber');
const scoreLabel = document.getElementById('scoreLabel');


form.addEventListener('submit', (e) => {

    e.preventDefault();

    // SCORE FAKE SOLO PARA DISEÑO
    const score = (Math.random() * 40 + 60).toFixed(1);

    scoreNumber.textContent = score;


    scoreLabel.classList.remove('high', 'medium', 'low');


    if (score >= 85) {

        scoreLabel.textContent = 'ALTO';
        scoreLabel.classList.add('high');

    }
    else if (score >= 70) {

        scoreLabel.textContent = 'MEDIO';
        scoreLabel.classList.add('medium');

    }
    else {

        scoreLabel.textContent = 'BAJO';
        scoreLabel.classList.add('low');

    }


    resultCard.classList.remove('d-none');

});

