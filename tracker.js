const form = document.getElementById("footprint-form");
const result_text = document.getElementById("footprint_num");
const feedback = document.getElementById("comment");

// Maximum & Minimmum Number Range for Each Range
const ecoHeroMax = 1500;
const greenTrailblazerMax = 3200;
const ecoExplorerMax = 5800;
const roomToGrowMax = 9000;
const heavyFootprintMax = 13000;

const emissionFactors = {
    electricity: 0.386,
    naturalGas: 0.202,
    water: 0.00003,
    transportation: 0.17
};

function calculateFootprint(electricity, gas, water, transportation) {
    return 12 * (
        electricity * emissionFactors.electricity +
        gas * emissionFactors.naturalGas +
        water * emissionFactors.water +
        transportation * emissionFactors.transportation
    );
}


form.addEventListener("submit", (event) => {
    event.preventDefault();
    const electricity = Number(document.getElementById("electricity").value);
    const gas = Number(document.getElementById("gas").value);
    const water = Number(document.getElementById("water").value);
    const transportation = Number(document.getElementById("transportation").value);

    const result = calculateFootprint(electricity, gas, water, transportation);
    result_text.textContent = `${result.toFixed(1)} kg CO₂e per year`;

    if (result >= 0 && result < ecoHeroMax){
        feedback.textContent = "Planet Champion";
        feedback.style.color = "#2cc74e";
        result_text.style.color = "#2cc74e";
    } else if (result >= ecoHeroMax && result < greenTrailblazerMax){
        feedback.textContent = "Green Trailblazer";
        feedback.style.color = "#5eead4";
        result_text.style.color = "#5eead4";
    } else if (result >= greenTrailblazerMax && result < ecoExplorerMax){
        feedback.textContent = "Everyday Eco-Explorer";
        feedback.style.color = "#a3e635";
        result_text.style.color = "#a3e635";
    } else if (result >= ecoExplorerMax && result < roomToGrowMax){
        feedback.textContent = "Room to Grow";
        feedback.style.color = "#facc15";
        result_text.style.color = "#facc15";
    } else if (result >= roomToGrowMax && result < heavyFootprintMax){
        feedback.textContent = "Heavy Footprint";
        feedback.style.color = "#fb923c"
        result_text.style.color = "#fb923c";
    } else if (result >= heavyFootprintMax) {
        feedback.textContent = "Time for a Green Makeover";
        feedback.style.color = "#f87171";
        result_text.style.color = "#f87171";
    };
});
