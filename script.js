const nameDatabase = {
    gaming: {
        prefixes: ['Shadow', 'Dark', 'Silent', 'Phantom', 'Elite', 'Pro', 'Master', 'Epic', 'Toxic', 'Fatal', 'Lethal', 'Cyber', 'Turbo', 'Nitro', 'Ghost', 'Stealth', 'Alpha', 'Omega', 'Neo', 'Hyper'],
        suffixes: ['Slayer', 'Hunter', 'Striker', 'Reaper', 'Killer', 'Sniper', 'Ace', 'Legend', 'Warrior', 'Knight', 'Ninja', 'Assassin', 'Demon', 'Beast', 'Wolf', 'Dragon', 'Phoenix', 'Viper', 'Hawk', 'Fury']
    },
    fantasy: {
        prefixes: ['Mystic', 'Ancient', 'Divine', 'Sacred', 'Eternal', 'Celestial', 'Arcane', 'Storm', 'Frost', 'Fire', 'Thunder', 'Crystal', 'Moon', 'Star', 'Sun', 'Blood', 'Soul', 'Spirit', 'Rune', 'Void'],
        suffixes: ['Mage', 'Wizard', 'Sorcerer', 'Druid', 'Paladin', 'Ranger', 'Cleric', 'Warlock', 'Shaman', 'Enchanter', 'Guardian', 'Keeper', 'Warden', 'Seeker', 'Wanderer', 'Sage', 'Oracle', 'Prophet', 'Herald', 'Champion']
    },
    cyberpunk: {
        prefixes: ['Neon', 'Cyber', 'Chrome', 'Digital', 'Virtual', 'Neural', 'Synth', 'Tech', 'Quantum', 'Binary', 'Data', 'Pixel', 'Glitch', 'Zero', 'Matrix', 'Circuit', 'Voltage', 'Plasma', 'Nano', 'Byte'],
        suffixes: ['Runner', 'Punk', 'Hacker', 'Netrunner', 'Operative', 'Agent', 'Ghost', 'Phantom', 'Rogue', 'Rebel', 'Outlaw', 'Maverick', 'Nomad', 'Drifter', 'Corsair', 'Raider', 'Striker', 'Blade', 'Core', 'Node']
    },
    military: {
        prefixes: ['Captain', 'Major', 'Colonel', 'Sergeant', 'Lieutenant', 'Commander', 'General', 'Admiral', 'Tactical', 'Bravo', 'Delta', 'Echo', 'Foxtrot', 'Viper', 'Cobra', 'Falcon', 'Eagle', 'Raven', 'Hawk', 'Raptor'],
        suffixes: ['Force', 'Strike', 'Ops', 'Unit', 'Squad', 'Team', 'Division', 'Recon', 'Sniper', 'Ranger', 'Marine', 'Soldier', 'Trooper', 'Commando', 'Merc', 'Gunner', 'Scout', 'Pilot', 'Operative', 'Agent']
    },
    anime: {
        prefixes: ['Sakura', 'Shadow', 'Moon', 'Star', 'Sky', 'Ocean', 'Wind', 'Cloud', 'Storm', 'Rain', 'Snow', 'Ice', 'Fire', 'Thunder', 'Light', 'Dark', 'Crimson', 'Azure', 'Violet', 'Silver'],
        suffixes: ['Sama', 'Kun', 'Chan', 'Senpai', 'Sensei', 'Oni', 'Hime', 'Ouji', 'Hero', 'Blade', 'Fist', 'Soul', 'Spirit', 'Heart', 'Wing', 'Eye', 'Dream', 'Hope', 'Fate', 'Destiny']
    }
};

let charChart = null;
let lengthChart = null;
let generatedNames = [];

function generateName(style, length, numbers, symbols) {
    const styleData = nameDatabase[style] || nameDatabase.gaming;
    const prefix = styleData.prefixes[Math.floor(Math.random() * styleData.prefixes.length)];
    const suffix = styleData.suffixes[Math.floor(Math.random() * styleData.suffixes.length)];

    let name = prefix + suffix;

    if (symbols === 'yes' && Math.random() > 0.5) {
        const symbolChars = ['_', '-'];
        const symbol = symbolChars[Math.floor(Math.random() * symbolChars.length)];
        const parts = [prefix, suffix];
        name = parts.join(symbol);
    }

    if (numbers === 'end') {
        name += Math.floor(Math.random() * 999);
    } else if (numbers === 'mixed') {
        const numPos = Math.floor(Math.random() * name.length);
        const num = Math.floor(Math.random() * 99);
        name = name.slice(0, numPos) + num + name.slice(numPos);
    }

    const lengthMap = {
        short: [5, 8],
        medium: [9, 15],
        long: [16, 25]
    };

    const [minLen, maxLen] = lengthMap[length];

    if (name.length < minLen) {
        name += Math.random().toString(36).substring(2, minLen - name.length + 2);
    } else if (name.length > maxLen) {
        name = name.substring(0, maxLen);
    }

    return name;
}

function calculateComplexity(name) {
    let score = 0;
    if (/[A-Z]/.test(name)) score += 2;
    if (/[a-z]/.test(name)) score += 2;
    if (/[0-9]/.test(name)) score += 3;
    if (/[_-]/.test(name)) score += 3;
    return Math.min(10, score);
}

function calculateMemorability(name) {
    const length = name.length;
    const hasNumbers = /[0-9]/.test(name);
    const hasSymbols = /[_-]/.test(name);

    let score = 10;
    if (length > 15) score -= 2;
    if (hasNumbers) score -= 1;
    if (hasSymbols) score -= 1;

    return Math.max(1, Math.min(10, score));
}

function generateNames() {
    const style = document.getElementById('nameStyle').value;
    const length = document.getElementById('nameLength').value;
    const numbers = document.getElementById('includeNumbers').value;
    const symbols = document.getElementById('includeSymbols').value;
    const count = parseInt(document.getElementById('nameCount').value);

    generatedNames = [];
    for (let i = 0; i < count; i++) {
        generatedNames.push(generateName(style, length, numbers, symbols));
    }

    displayResults();
    updateStatistics();
    updateCharts();
    updateAnalysisTable();

    document.getElementById('resultsSection').classList.add('active');
    document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function displayResults() {
    const grid = document.getElementById('namesGrid');
    grid.innerHTML = '';

    generatedNames.forEach((name, index) => {
        const item = document.createElement('div');
        item.className = 'name-item';
        item.innerHTML = `
            <span class="name-text">${name}</span>
            <button class="copy-btn" onclick="copyName('${name}', this)">Copy</button>
        `;
        grid.appendChild(item);
    });
}

function copyName(name, button) {
    navigator.clipboard.writeText(name).then(() => {
        button.textContent = 'Copied!';
        button.classList.add('copied');
        setTimeout(() => {
            button.textContent = 'Copy';
            button.classList.remove('copied');
        }, 2000);
    });
}

function updateStatistics() {
    const avgLength = (generatedNames.reduce((sum, name) => sum + name.length, 0) / generatedNames.length).toFixed(1);
    const uniqueChars = new Set(generatedNames.join('').split('')).size;
    const withNumbers = generatedNames.filter(name => /[0-9]/.test(name)).length;
    const withSymbols = generatedNames.filter(name => /[_-]/.test(name)).length;

    document.getElementById('avgLength').textContent = avgLength;
    document.getElementById('uniqueChars').textContent = uniqueChars;
    document.getElementById('withNumbers').textContent = withNumbers;
    document.getElementById('withSymbols').textContent = withSymbols;
}

function updateCharts() {
    const charCounts = {};
    generatedNames.join('').toLowerCase().split('').forEach(char => {
        if (/[a-z0-9]/.test(char)) {
            charCounts[char] = (charCounts[char] || 0) + 1;
        }
    });

    const topChars = Object.entries(charCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);

    const charCtx = document.getElementById('charChart').getContext('2d');
    if (charChart) charChart.destroy();

    charChart = new Chart(charCtx, {
        type: 'bar',
        data: {
            labels: topChars.map(([char]) => char.toUpperCase()),
            datasets: [{
                label: 'Character Frequency',
                data: topChars.map(([, count]) => count),
                backgroundColor: 'rgba(102, 126, 234, 0.7)',
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            }
        }
    });

    const lengthDist = {};
    generatedNames.forEach(name => {
        const len = name.length;
        lengthDist[len] = (lengthDist[len] || 0) + 1;
    });

    const lengthCtx = document.getElementById('lengthChart').getContext('2d');
    if (lengthChart) lengthChart.destroy();

    lengthChart = new Chart(lengthCtx, {
        type: 'line',
        data: {
            labels: Object.keys(lengthDist).sort((a, b) => a - b),
            datasets: [{
                label: 'Name Length Distribution',
                data: Object.keys(lengthDist).sort((a, b) => a - b).map(key => lengthDist[key]),
                backgroundColor: 'rgba(118, 75, 162, 0.2)',
                borderColor: 'rgba(118, 75, 162, 1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            }
        }
    });
}

function updateAnalysisTable() {
    const tbody = document.getElementById('analysisTableBody');
    tbody.innerHTML = '';

    const style = document.getElementById('nameStyle').value;

    generatedNames.forEach(name => {
        const row = document.createElement('tr');
        const complexity = calculateComplexity(name);
        const memorability = calculateMemorability(name);

        row.innerHTML = `
            <td><strong>${name}</strong></td>
            <td>${name.length}</td>
            <td>${style.charAt(0).toUpperCase() + style.slice(1)}</td>
            <td>${complexity}/10</td>
            <td>${memorability}/10</td>
        `;
        tbody.appendChild(row);
    });
}

function downloadCSV() {
    let csv = 'Name,Length,Style,Complexity,Memorability\n';
    const style = document.getElementById('nameStyle').value;

    generatedNames.forEach(name => {
        const complexity = calculateComplexity(name);
        const memorability = calculateMemorability(name);
        csv += `${name},${name.length},${style},${complexity},${memorability}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'steam-names.csv';
    a.click();
    window.URL.revokeObjectURL(url);
}

function shareResults() {
    const text = `Check out these Steam names I generated:\n${generatedNames.slice(0, 5).join(', ')}`;

    if (navigator.share) {
        navigator.share({
            title: 'Steam Name Generator Results',
            text: text
        });
    } else {
        navigator.clipboard.writeText(text).then(() => {
            alert('Results copied to clipboard!');
        });
    }
}

document.getElementById('generateBtn').addEventListener('click', generateNames);
document.getElementById('downloadBtn').addEventListener('click', downloadCSV);
document.getElementById('shareBtn').addEventListener('click', shareResults);

window.addEventListener('load', () => {
    document.getElementById('nameStyle').value = 'gaming';
    document.getElementById('nameLength').value = 'medium';
    document.getElementById('includeNumbers').value = 'end';
    document.getElementById('includeSymbols').value = 'no';
    document.getElementById('nameCount').value = '10';

    generateNames();
});
