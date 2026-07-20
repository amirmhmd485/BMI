# BMI Calculator

A simple BMI (Body Mass Index) calculator built with HTML, CSS, and JavaScript.

## Project Overview

This project lets the user enter their height in centimeters and weight in kilograms, then calculates BMI and shows a weight condition category:

- Underweight
- Normal weight
- Overweight
- Obese

The app also saves the last entered height and weight using `localStorage`.

## Files

- `index.html` - the app structure and inputs.
- `style.css` - styling for the BMI calculator UI.
- `main.js` - BMI calculation logic, input validation, and localStorage support.

## How to Use

1. Open `index.html` in a web browser.
2. Enter your height in centimeters.
3. Enter your weight in kilograms.
4. Click the `Compute BMI` button.
5. The BMI result and weight condition appear on screen.

## Notes

- The input fields only accept numeric values and Backspace.
- The result is calculated as `weight / (height / 100) ** 2`.
- The app stores the last height and weight values in the browser.
