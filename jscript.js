function calculateCalories() {
    // Get values from the UI
    let weight = parseFloat(document.getElementById('weight').value);
    let height = parseFloat(document.getElementById('height').value);
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const activity = parseFloat(document.getElementById('activity').value);
    
    const weightUnit = document.getElementById('weightUnit').value;
    const heightUnit = document.getElementById('heightUnit').value;

    // Simple validation
    if (!weight || !height || !age || !gender || !activity) {
        alert("Please fill in all fields correctly.");
        return;
    }

    // Convert to Metric if necessary
    if (weightUnit === 'lb') weight *= 0.453592;
    if (heightUnit === 'in') height *= 2.54;

    // Calculate BMR (Mifflin-St Jeor)
    let bmr;
    if (gender === 'male') {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }

    // TDEE - 500 for weight loss
    const tdee = bmr * activity;
    const goal = Math.round(tdee - 500);

    // Update the UI
    document.getElementById('result').innerText = `${goal} kcal`;
}