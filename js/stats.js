// SMARTPHONE VS SCORE
const smartphoneCtx = document
    .getElementById('smartphoneChart');

new Chart(smartphoneCtx, {

    type: 'bar',

    data: {

        labels: [
            '1h',
            '2h',
            '3h',
            '4h',
            '5h',
            '6h+'
        ],

        datasets: [{

            label: 'Score promedio',

            data: [
                92,
                88,
                84,
                79,
                72,
                65
            ],

            borderWidth: 2

        }]

    },

    options: {

        responsive: true,

        plugins: {

            legend: {
                display: false
            }

        }

    }

});



// DISTRIBUTION OF SCORES
const distributionCtx = document
    .getElementById('distributionChart');

new Chart(distributionCtx, {

    type: 'bar',

    data: {

        labels: [
            '50-59',
            '60-69',
            '70-79',
            '80-89',
            '90-100'
        ],

        datasets: [{

            label: 'Cantidad de estudiantes',

            data: [
                35,
                82,
                214,
                481,
                336
            ],

            borderWidth: 2

        }]

    },

    options: {

        responsive: true,

        plugins: {

            legend: {
                display: false
            }

        }

    }

});