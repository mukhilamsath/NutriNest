// --- INITIAL DATA SEEDING ---
if (!localStorage.getItem('children')) {
    localStorage.setItem('children', JSON.stringify([
        { name: "Rahul S.", age: 8, school: "Greenwood Primary", risk: "Healthy" },
        { name: "Priya K.", age: 10, school: "St. Marys", risk: "Medium Risk" }
    ]));
}

// --- NAVIGATION & LOGIN ---
function login() {
    // Simple redirect for demo
    window.location.href = 'dashboard.html';
}

// --- CHILD PROFILE LOGIC ---
function saveChild() {
    const name = document.getElementById('childName').value;
    const age = document.getElementById('childAge').value;
    const school = document.getElementById('childSchool').value;

    if(name && age) {
        let children = JSON.parse(localStorage.getItem('children'));
        children.push({ name, age, school, risk: "Pending" });
        localStorage.setItem('children', JSON.stringify(children));
        displayChildren();
        alert("Child Profile Saved!");
    }
}

function displayChildren() {
    const list = document.getElementById('childList');
    if(!list) return;
    const children = JSON.parse(localStorage.getItem('children'));
    list.innerHTML = children.map(c => `
        <div class="card p-3 mb-2">
            <h5>${c.name} <span class="badge bg-info float-end">${c.age} yrs</span></h5>
            <p class="mb-0 text-muted">School: ${c.school}</p>
        </div>
    `).join('');
}

// --- HEALTH RISK PREDICTION ---
function predictRisk() {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    
    if(!weight || !height) return;

    // BMI Calculation: weight (kg) / [height (m)]^2
    const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
    let resultDiv = document.getElementById('riskResult');
    let status, color, msg;

    if (bmi < 14) {
        status = "HIGH RISK"; color = "danger";
        msg = "Critical: Immediate nutritional intervention required.";
    } else if (bmi >= 14 && bmi <= 16) {
        status = "MEDIUM RISK"; color = "warning";
        msg = "Caution: Supplemented diet recommended.";
    } else {
        status = "HEALTHY"; color = "success";
        msg = "Great: Growth parameters are within normal range.";
    }

    resultDiv.innerHTML = `
        <div class="alert alert-${color} mt-3">
            <h4>${status} (BMI: ${bmi})</h4>
            <p>${msg}</p>
        </div>
    `;
}

// --- DONATION TRACKER ---
function addDonation(type) {
    const progress = document.getElementById(type + 'Bar');
    let currentWidth = parseInt(progress.style.width);
    if (currentWidth < 100) {
        currentWidth += 10;
        progress.style.width = currentWidth + '%';
        progress.innerText = currentWidth + '%';
    }
}

// --- VOLUNTEER MATCHING ---
function matchVolunteer() {
    const skill = document.getElementById('skillSelect').value;
    const display = document.getElementById('matchDisplay');
    let suggestion = "";

    switch(skill) {
        case 'Teaching': suggestion = "Assigned to: <strong>Aryan (Grade 4)</strong> - Needs help with Mathematics."; break;
        case 'Sports': suggestion = "Assigned to: <strong>Kabir</strong> - Requires physical therapy and outdoor play."; break;
        case 'Counseling': suggestion = "Assigned to: <strong>Meera</strong> - Needs emotional support post-adoption transition."; break;
    }

    display.innerHTML = `<div class="alert alert-primary mt-3">${suggestion}</div>`;
}

// Initialize display if on the right page
window.onload = () => {
    if(document.getElementById('childList')) displayChildren();
};