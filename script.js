const conversionOptions = {
    temp: [
        { name: "Celsius → Fahrenheit", func: v => (v * 9/5) + 32 },
        { name: "Fahrenheit → Celsius", func: v => (v - 32) * 5/9 }
    ],
    length: [
        { name: "Meters → Kilometers", func: v => v / 1000 },
        { name: "Meters → Centimeters", func: v => v * 100 },
        { name: "Meters → Millimeters", func: v => v * 1000 }
    ],
    weight: [
        { name: "Kilograms → Grams", func: v => v * 1000 },
        { name: "Kilograms → Pounds", func: v => v * 2.20462 }
    ],
    time: [
        { name: "Seconds → Minutes", func: v => v / 60 },
        { name: "Seconds → Hours", func: v => v / 3600 }
    ]
};

const categorySelect = document.getElementById("category");
const conversionSelect = document.getElementById("conversionType");

function updateOptions() {
    const category = categorySelect.value;
    conversionSelect.innerHTML = "";
    conversionOptions[category].forEach((opt, i) => {
        let option = document.createElement("option");
        option.value = i;
        option.textContent = opt.name;
        conversionSelect.appendChild(option);
    });
}

function convert() {
    let value = parseFloat(document.getElementById("valueInput").value);
    let category = categorySelect.value;
    let index = conversionSelect.value;

    if (isNaN(value)) {
        document.getElementById("result").innerText = "Enter valid number!";
        return;
    }

    let result = conversionOptions[category][index].func(value);
    document.getElementById("result").innerText = `Result: ${result}`;
}

updateOptions();
categorySelect.addEventListener("change", updateOptions);
