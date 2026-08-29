// ================= ROLE SELECTION =================
function selectRole(role) {
    if (role === "farmer") {
        window.location.href = "index.html";
    }

    if (role === "officer") {
        window.location.href = "index.html";
    }
}

// ================= LOGIN PAGE LANGUAGE =================

function changeLoginLanguage() {

    const language = document.getElementById("loginLanguage").value;

    if (language === "kn") {

        document.querySelector(".login-box > h2").innerText =
            "CropGuard AI ಗೆ ಸ್ವಾಗತ";

        document.querySelector(".subtitle").innerText =
            "ಮುಂದುವರಿಯಲು ನಿಮ್ಮ ಪಾತ್ರವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ";

        document.querySelector(".farmer-role h3").innerText =
            "ರೈತ";

        document.querySelector(".farmer-role p").innerText =
            "ನಿಮ್ಮ ಬೆಳೆ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ, ರೋಗದ ಅಪಾಯವನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ನಿರ್ವಹಣಾ ಸಲಹೆ ಪಡೆಯಿರಿ.";

        document.querySelector(".officer-role h3").innerText =
            "ಕೃಷಿ ವಿಸ್ತರಣಾ ಸಿಬ್ಬಂದಿ / ಅಧಿಕಾರಿ";

        document.querySelector(".officer-role p").innerText =
            "ಬೆಳೆ ವರದಿಗಳು, ಹೆಚ್ಚಿನ ಅಪಾಯದ ಪ್ರಕರಣಗಳು ಮತ್ತು ರೈತರ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.";

        document.querySelector(".language-login label").innerHTML =
            '<i class="fa-solid fa-language"></i> ಭಾಷೆ';

        document.querySelector(".demo-note").innerHTML =
            '<i class="fa-solid fa-circle-info"></i> ಪ್ರಾಯೋಗಿಕ ಆವೃತ್ತಿ — ಪಾಸ್‌ವರ್ಡ್ ಅಗತ್ಯವಿಲ್ಲ.';

        document.querySelector(".welcome-content h1").innerHTML =
            "ಸ್ಮಾರ್ಟ್ ತಂತ್ರಜ್ಞಾನದೊಂದಿಗೆ<br>ನಿಮ್ಮ ಬೆಳೆಗಳನ್ನು ರಕ್ಷಿಸಿ";

        document.querySelector(".welcome-content > p").innerText =
            "AI ಆಧಾರಿತ ಚಿತ್ರ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಅಪಾಯ ಮುನ್ಸೂಚನೆಯ ಮೂಲಕ ಬೆಳೆ ರೋಗ ಮತ್ತು ಕೀಟಗಳನ್ನು ಮೊದಲೇ ಪತ್ತೆಹಚ್ಚಿ.";

        document.title = "CropGuard AI | ಪ್ರವೇಶ";

    } else {

        location.reload();
    }
}