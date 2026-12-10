
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;


app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


app.post('/calculate-bmi', (req, res) => {

    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

 

if (
    !req.body.weight ||
    !req.body.height ||
    !Number.isFinite(weight) ||
    !Number.isFinite(height) ||
    weight <= 0 ||
    height <= 0
) {
    return res.status(400).send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Invalid Input</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container result">
                <h1>Invalid Input!</h1>
                <div class="error-icon">!</div>
                <h2 class="error-title">Please check your values</h2>
                <p>Weight and height must be positive numbers.</p>
                <a href="/" class="back-button">
                    Return to Calculator
                </a>
            </div>
        </body>
        </html>
    `);
}


  
    const bmi = weight / (height * height);

  

let category;
let categoryClass;

if (bmi < 18.5) {
    category = 'Underweight';
    categoryClass = 'underweight';
} else if (bmi < 24.9) {
    category = 'Normal weight';
    categoryClass = 'normal';
} else if (bmi < 29.9) {
    category = 'Overweight';
    categoryClass = 'overweight';
} else {
    category = 'Obese';
    categoryClass = 'obese';
}


 
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container result">
                <h1>Your BMI Result</h1>

                <div class="bmi-value">
                    ${bmi.toFixed(2)}
                </div>

                <h2 class="${categoryClass}">${category}</h2>

                <p>Your Body Mass Index has been calculated successfully.</p>

                <a href="/" class="back-button">
                    Calculate Again
                </a>
            </div>
        </body>
        </html>
    `);
});


app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
