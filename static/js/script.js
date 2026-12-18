
// ========================================
// BRIEFREADY - FRONTEND JAVASCRIPT
// Team quantumX
// ========================================

// DOM Elements
const analyzeBtn = document.getElementById("analyzeBtn");
const projectText = document.getElementById("projectText");
const charCount = document.getElementById("charCount");
const loading = document.getElementById("loading");
const results = document.getElementById("results");
const errorBox = document.getElementById("error");
const themeToggle = document.getElementById("themeToggle");

// ========================================
// 1. DARK / LIGHT MODE
// ========================================

function applyTheme(theme) {
    const isDark = theme === "dark";

    document.body.classList.toggle("dark-mode", isDark);
    themeToggle.textContent = isDark ? "☀️" : "🌙";
    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );
}

// Restore saved theme
const savedTheme = localStorage.getItem("briefready-theme") || "light";
applyTheme(savedTheme);

// Theme toggle
themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark-mode");
    const newTheme = isDark ? "light" : "dark";

    applyTheme(newTheme);
    localStorage.setItem("briefready-theme", newTheme);
});

// ========================================
// 2. LIVE CHARACTER COUNTER
// ========================================

function updateCharacterCount() {
    const length = projectText.value.length;
    charCount.textContent = `${length} characters`;
}

projectText.addEventListener("input", () => {
    updateCharacterCount();

    // Clear old message while user edits
    errorBox.textContent = "";
    errorBox.style.color = "";
});

// Initial character count
updateCharacterCount();

// ========================================
// 3. MESSAGE HANDLER
// ========================================

function showMessage(message, type = "error") {
    errorBox.textContent = message;

    if (type === "success") {
        errorBox.style.color = "#23b782";
    } else {
        errorBox.style.color = "#e34e68";
    }
}

// ========================================
// 4. ANALYZE BUTTON
// ========================================

analyzeBtn.addEventListener("click", async () => {

    const description = projectText.value.trim();

    // Clear previous messages
    errorBox.textContent = "";
    errorBox.style.color = "";

    // Hide previous results
    results.hidden = true;

    // Validate empty input
    if (!description) {
        showMessage("Please enter your project description first.");
        projectText.focus();
        return;
    }

    // Validate minimum length
    if (description.length < 20) {
        showMessage(
            "Please provide a little more detail (at least 20 characters)."
        );
        projectText.focus();
        return;
    }

    // Show loading state
    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "Analyzing...";
    loading.hidden = false;

    try {

        // Backend API integration will be added
        // after the backend endpoint is finalized.

        await new Promise(resolve => setTimeout(resolve, 700));

        showMessage(
            "✓ Input validated successfully! Backend analysis integration is the next step.",
            "success"
        );

    } catch (error) {

        console.error("BriefReady Error:", error);

        showMessage(
            "Something went wrong. Please try again."
        );

    } finally {

        // Restore button
        analyzeBtn.disabled = false;
        analyzeBtn.innerHTML =
            'Analyze My Requirements <span>→</span>';

        // Hide loading
        loading.hidden = true;
    }
});

// ========================================
// 5. INITIAL PAGE SETUP
// ========================================

console.log("BriefReady frontend initialized successfully.");

// ========================================
// 6. COPY & DOWNLOAD FINAL BRIEF
// ========================================

const finalBrief = document.getElementById("finalBrief");
const copyBriefBtn = document.getElementById("copyBriefBtn");
const downloadBriefBtn = document.getElementById("downloadBriefBtn");

// Copy Brief
copyBriefBtn.addEventListener("click", async () => {
    const briefText = finalBrief.value.trim();

    if (!briefText) {
        alert("No brief available to copy yet.");
        return;
    }

    try {
        await navigator.clipboard.writeText(briefText);
        copyBriefBtn.textContent = "Copied!";
        setTimeout(() => {
            copyBriefBtn.textContent = "Copy Brief";
        }, 2000);
    } catch (error) {
        alert("Unable to copy. Please copy the text manually.");
    }
});

// Download Brief
downloadBriefBtn.addEventListener("click", () => {
    const briefText = finalBrief.value.trim();

    if (!briefText) {
        alert("No brief available to download yet.");
        return;
    }

    const blob = new Blob([briefText], {
        type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "BriefReady_Project_Brief.txt";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
});
