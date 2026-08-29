const imageInput = document.getElementById("imageInput");
const imagePreview = document.getElementById("imagePreview");
const analyzeBtn = document.getElementById("analyzeBtn");


// IMAGE PREVIEW

imageInput.addEventListener("change", function () {

    const file = this.files[0];

    if (file) {

        // Check file size
        if (file.size > 10 * 1024 * 1024) {
            alert("Please upload an image smaller than 10MB.");
            return;
        }

        const reader = new FileReader();

        reader.onload = function (e) {

            imagePreview.innerHTML = `
                <img src="${e.target.result}" alt="Crop Preview">
            `;

            analyzeBtn.disabled = false;
        };

        reader.readAsDataURL(file);
    }

});


// AI ANALYSIS DEMO

function analyzeCrop() {

    analyzeBtn.innerHTML = `
        <i class="fa-solid fa-spinner fa-spin"></i>
        AI is analyzing...
    `;

    analyzeBtn.disabled = true;


    // Simulating AI processing
    setTimeout(() => {

        const resultSection = document.getElementById("resultSection");

        const diseaseName = document.getElementById("diseaseName");
        const confidenceScore = document.getElementById("confidenceScore");
        const confidenceProgress = document.getElementById("confidenceProgress");
        const severityBadge = document.getElementById("severityBadge");
        const suggestionList = document.getElementById("suggestionList");


        // Demo result
        const confidence = Math.floor(Math.random() * 10) + 88;

        diseaseName.innerText = "Possible Leaf Disease Detected";
        confidenceScore.innerText = confidence + "%";


        // Show result section
        resultSection.classList.remove("hidden");


        // Animate progress bar
        setTimeout(() => {
            confidenceProgress.style.width = confidence + "%";
        }, 200);


        // Severity
        const severity = confidence > 93 ? "High" : "Medium";

        severityBadge.innerText = severity;

        severityBadge.className = "severity-badge";

        if (severity === "High") {
            severityBadge.classList.add("high");
        } else {
            severityBadge.classList.add("medium");
        }


        // Suggestions
        suggestionList.innerHTML = `
            <li>Inspect nearby plants for similar symptoms.</li>
            <li>Remove severely affected leaves to reduce further spread.</li>
            <li>Maintain proper field sanitation and avoid excess moisture.</li>
            <li>Monitor the crop regularly for pest or disease progression.</li>
            <li>Consult a qualified agricultural expert for crop-specific treatment.</li>
        `;


        // Scroll to result
        resultSection.scrollIntoView({
            behavior: "smooth"
        });


        // Reset button
        analyzeBtn.innerHTML = `
            <i class="fa-solid fa-brain"></i>
            Analyze with AI
        `;

        analyzeBtn.disabled = false;

    }, 2500);

}


// LANGUAGE BUTTON

function changeLanguage() {

    alert(
        "Kannada language support will be added in the next version of CropGuard AI."
    );

}


// MOBILE MENU

function toggleMenu() {

    alert(
        "Mobile navigation menu will be added in the next version."
    );

}
// ================= CROP RISK CALCULATION =================

function calculateRisk() {

    const crop = document.getElementById("cropName").value;
    const stage = document.getElementById("growthStage").value;
    const temperature = Number(document.getElementById("temperature").value);
    const humidity = Number(document.getElementById("humidity").value);
    const rainfall = Number(document.getElementById("rainfall").value);
    const pestCount = Number(document.getElementById("pestCount").value);
    const soil = document.getElementById("soilCondition").value;

    if (!crop || !stage || !soil) {
        alert("Please select Crop Name, Growth Stage and Soil Condition.");
        return;
    }

    let riskScore = 0;

    // Humidity risk
    if (humidity >= 80) riskScore += 3;
    else if (humidity >= 60) riskScore += 2;
    else riskScore += 1;

    // Temperature risk
    if (temperature >= 25 && temperature <= 32) riskScore += 2;
    else if (temperature > 32) riskScore += 1;

    // Rainfall risk
    if (rainfall >= 50) riskScore += 3;
    else if (rainfall >= 20) riskScore += 2;
    else riskScore += 1;

    // Pest trap risk
    if (pestCount >= 20) riskScore += 3;
    else if (pestCount >= 10) riskScore += 2;
    else riskScore += 1;

    // Soil condition risk
    if (soil === "Waterlogged") riskScore += 3;
    else if (soil === "Wet") riskScore += 2;
    else riskScore += 1;

    const riskResult = document.getElementById("riskResult");
    const riskBadge = document.getElementById("riskBadge");
    const riskMessage = document.getElementById("riskMessage");

    riskResult.classList.remove("hidden");

    if (riskScore >= 11) {

        riskBadge.innerText = "🔴 HIGH RISK";
        riskBadge.className = "risk-badge risk-high";

        riskMessage.innerText =
            "High disease or pest risk detected. Monitor the crop immediately and take appropriate management action.";

    } else if (riskScore >= 7) {

        riskBadge.innerText = "🟡 MEDIUM RISK";
        riskBadge.className = "risk-badge risk-medium";

        riskMessage.innerText =
            "Moderate risk detected. Monitor your crop frequently and take preventive measures.";

    } else {

        riskBadge.innerText = "🟢 LOW RISK";
        riskBadge.className = "risk-badge risk-low";

        riskMessage.innerText =
            "Current conditions indicate a lower risk. Continue regular crop monitoring.";
    }

    riskResult.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}
// ================= FINAL SMART REPORT =================

function generateFinalReport() {

    // Get crop and field information
    const crop = document.getElementById("cropName").value || "Not provided";
    const temperature = document.getElementById("temperature").value || "Not provided";
    const humidity = Number(document.getElementById("humidity").value);
    const rainfall = Number(document.getElementById("rainfall").value);
    const pestCount = Number(document.getElementById("pestCount").value);
    const soil = document.getElementById("soilCondition").value || "Not provided";

    // Get AI analysis values
    const disease = document.getElementById("diseaseName").innerText;
    const confidence = document.getElementById("confidenceScore").innerText;

    // Check required details
    if (crop === "Not provided" || !temperature || !humidity || !soil) {
        alert("Please complete the Crop Details and Risk Assessment first.");
        return;
    }

    // Show final report
    const finalReport = document.getElementById("finalReport");
    finalReport.classList.remove("hidden");

    // Fill summary
    document.getElementById("reportCrop").innerText = crop;
    document.getElementById("reportDisease").innerText = disease;
    document.getElementById("reportConfidence").innerText = confidence;
    document.getElementById("reportPestCount").innerText = pestCount;
    document.getElementById("reportTemperature").innerText = temperature + " °C";
    document.getElementById("reportHumidity").innerText = humidity + "%";

    // Risk factors
    let riskFactors = [];

    if (humidity >= 80) {
        riskFactors.push("High humidity may increase the chance of fungal disease spread.");
    }

    if (rainfall >= 50) {
        riskFactors.push("Heavy recent rainfall may create favourable conditions for crop diseases.");
    }

    if (pestCount >= 20) {
        riskFactors.push("High pest trap count indicates increased pest infestation risk.");
    }

    if (soil === "Wet" || soil === "Waterlogged") {
        riskFactors.push("Excess soil moisture may increase root and fungal disease risk.");
    }

    if (temperature >= 25 && temperature <= 32) {
        riskFactors.push("Current temperature may be favourable for some crop diseases and pests.");
    }

    if (riskFactors.length === 0) {
        riskFactors.push("No major environmental risk factors were identified from the entered data.");
    }

    document.getElementById("riskFactorsList").innerHTML =
        riskFactors.map(item => `<li>${item}</li>`).join("");


    // Calculate overall risk
    let overallScore = 0;

    if (humidity >= 80) overallScore += 3;
    else if (humidity >= 60) overallScore += 2;

    if (rainfall >= 50) overallScore += 3;
    else if (rainfall >= 20) overallScore += 2;

    if (pestCount >= 20) overallScore += 3;
    else if (pestCount >= 10) overallScore += 2;

    if (soil === "Waterlogged") overallScore += 3;
    else if (soil === "Wet") overallScore += 2;

    const overallRiskBadge = document.getElementById("overallRiskBadge");
    const overallRiskMessage = document.getElementById("overallRiskMessage");

    overallRiskBadge.className = "overall-risk-badge";

    let management = [];

    if (overallScore >= 9) {

        overallRiskBadge.innerText = "🔴 HIGH OVERALL RISK";
        overallRiskBadge.classList.add("overall-high");

        overallRiskMessage.innerText =
            "The combined AI, pest and environmental analysis indicates a high crop-health risk. Immediate monitoring and management are recommended.";

        management = [
            "Inspect the affected crop and nearby plants immediately.",
            "Remove and safely manage severely affected plant material where appropriate.",
            "Increase field monitoring frequency and record changes.",
            "Avoid unnecessary pesticide application; use crop-specific, locally approved management based on confirmed diagnosis.",
            "Seek advice from an agricultural or extension expert for confirmation and treatment."
        ];

    } else if (overallScore >= 5) {

        overallRiskBadge.innerText = "🟡 MEDIUM OVERALL RISK";
        overallRiskBadge.classList.add("overall-medium");

        overallRiskMessage.innerText =
            "Moderate crop-health risk is present. Preventive action and frequent monitoring are recommended.";

        management = [
            "Monitor plants regularly for new symptoms or pest activity.",
            "Maintain proper field sanitation.",
            "Avoid excess irrigation and improve drainage where needed.",
            "Check pest traps regularly.",
            "Consult an expert if symptoms spread."
        ];

    } else {

        overallRiskBadge.innerText = "🟢 LOW OVERALL RISK";
        overallRiskBadge.classList.add("overall-low");

        overallRiskMessage.innerText =
            "The current information indicates a relatively low crop-health risk. Continue routine monitoring.";

        management = [
            "Continue regular crop inspection.",
            "Maintain good field sanitation.",
            "Monitor weather and pest trap changes.",
            "Update the assessment if new symptoms appear."
        ];
    }

    document.getElementById("finalManagementList").innerHTML =
        management.map(item => `<li>${item}</li>`).join("");

    // Scroll to final report
    finalReport.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}