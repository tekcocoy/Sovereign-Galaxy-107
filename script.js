/* SOVEREIGN GALAXY 107 - CORE LOGIC */

const MASTER_KEY = "107-SYNC-ALPHA"; // Ang iyong secret key

function verifyAccess() {
    const input = document.getElementById('access-key').value;
    const shield = document.getElementById('integrity-shield');
    const portal = document.getElementById('main-portal');

    if (input === MASTER_KEY) {
        shield.style.display = 'none';
        portal.style.display = 'block';
        console.log("Access Granted. Frequency Aligned.");
    } else {
        alert("CRITICAL ERROR: INVALID FREQUENCY");
    }
}

function generateCertificate() {
    const name = document.getElementById('ally-name').value;
    const role = document.getElementById('ally-role').value;
    
    if (name === "") {
        alert("Please enter Ally Name.");
        return;
    }

    document.getElementById('display-name').innerText = name;
    document.getElementById('certificate-container').style.display = 'block';
    
    console.log(`Certificate Forged for: ${name} (${role})`);
}

function printCert() {
    window.print();
}

// Security Log for the Black Box
console.log("System initialized. Spot 107 is watching.");
/**
 * SOVEREIGN GALAXY 107 - CORE LOGIC
 * Architecture: Vanilla JS (Lightweight/High-Performance)
 * Security: Integrity Shield Protocol v1.0
 * Purpose: Global Asset Synchronization
 * * "Efficiency is the highest form of security."
 */