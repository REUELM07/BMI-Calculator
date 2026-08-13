function calculateBMI() {

    let weight = Number(document.getElementById("weight").value);
    let height = Number(document.getElementById("height").value);

    height1 = height / 100;

    let bmi = weight / (height1 * height1);

    let category;

    if (bmi < 18.5) {
        category = "Underweight";
    }
    else if (bmi <= 25) {
        category = "Normal";
    }
    else if (bmi <= 30) {
        category = "Overweight";
    }
    else {
        category = "Obese";
    }
    
    document.getElementById("result").textContent =
    "Your BMI is: " + bmi.toFixed(2) + " --> " + category;
}