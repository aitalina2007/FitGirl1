<script>
    // КАЛЬКУЛЯТОР ИМТ + изменение цвета фона блока (критерий 5)
    const calcButton = document.getElementById('calcBtn');
    const heightInput = document.getElementById('height');
    const weightInput = document.getElementById('weight');
    const resultDiv = document.getElementById('bmiResult');
    const bmiBlock = document.getElementById('bmiBlock');

    calcButton.addEventListener('click', function() {
        let heightCm = parseFloat(heightInput.value);
        let weightKg = parseFloat(weightInput.value);
        
        // Проверка на некорректные данные
        if (isNaN(heightCm) || isNaN(weightKg) || heightCm <= 0 || weightKg <= 0 || heightCm > 300 || weightKg > 300) {
            resultDiv.innerHTML = "🌸 Пожалуйста, введи корректные рост и вес (только числа >0)";
            bmiBlock.style.background = "#fff5fa"; // нейтральный фон при ошибке
            return;
        }
        
        let heightM = heightCm / 100;
        let bmi = weightKg / (heightM * heightM);
        bmi = Math.round(bmi * 10) / 10;
        
        let diagnosis = "";
        let bgColor = "";
        
        if (bmi < 18.5) {
            diagnosis = "🌿 Небольшой дефицит массы. Добавь полезных калорий!";
            bgColor = "#ffe0f7";
        } else if (bmi >= 18.5 && bmi < 25) {
            diagnosis = "💖 Здоровая норма! Ты на верном пути!";
            bgColor = "#e0f7e8";
        } else if (bmi >= 25 && bmi < 30) {
            diagnosis = "🌸 Лёгкий избыток. Несколько привычек — и всё изменится!";
            bgColor = "#fff0d0";
        } else {
            diagnosis = "💪 Зона выше нормы. Ты можешь мягко скорректировать рацион и добавить активность.";
            bgColor = "#ffe0e0";
        }
        
        resultDiv.innerHTML = `Твой ИМТ = ${bmi} — ${diagnosis}`;
        bmiBlock.style.background = bgColor;
    });
</script>