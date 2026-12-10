# BMI Calculator with Node.js

## 1. Student Information
- Name: Ali Tulindinov
- Group: SE2511

## 2. Project Objective
The objective of this project is to develop a BMI Calculator web application using Node.js and Express.js. The application calculates Body Mass Index based on the user's weight and height.

## 3. Project Implementation

### Step 1. Project Setup
Created a Node.js project and installed Express.js.

### Step 2. Express Server
Configured an Express server running on port 3000.

### Step 3. Middleware
Implemented express.urlencoded() to process form submissions.

### Step 4. HTML Form
Created a responsive HTML form where users enter their weight and height.

### Step 5. Input Validation
Added server-side validation to check that inputs are present, finite numbers and greater than zero. Invalid values display an error message.

### Step 6. BMI Calculation
Implemented the BMI formula:

BMI = weight / (height * height)

### Step 7. BMI Categories
Added four BMI categories:
- Underweight
- Normal weight
- Overweight
- Obese

### Step 8. CSS Styling
Designed the interface using CSS, including a responsive layout and color-coded BMI results.

## 4. Screenshots
### Main Page

![BMI Calculator Main Page](screenshots/main-page.png)

### BMI Calculation Result

![BMI Calculation Result](screenshots/bmi-result.png)

### Input Validation

![Validation Error](screenshots/validation-error.png)
## 5. Conclusion
During this assignment, I learned how to create an Express server, handle HTTP requests, process form data, validate user input and return dynamic HTML responses using Node.js.