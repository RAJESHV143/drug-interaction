document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const roleScreen = document.getElementById('role-screen');
    const drugScreen = document.getElementById('drug-screen');
    const resultScreen = document.getElementById('result-screen');
    const toxicologyScreen = document.getElementById('toxicology-section');
    
    // Role selection
    const roleCards = document.querySelectorAll('.role-card');
    const roleName = document.getElementById('role-name');
    
    // Drug inputs
    const drug1 = document.getElementById('drug1');
    const drug2 = document.getElementById('drug2');
    const drug3 = document.getElementById('drug3');
    const drug4 = document.getElementById('drug4');
    const drug5 = document.getElementById('drug5');
    const drugInputs = [drug1, drug2, drug3, drug4, drug5];
    
    // Buttons
    const checkBtn = document.getElementById('check-interaction');
    const clearBtn = document.getElementById('clear-fields');
    const backToRoles = document.getElementById('back-to-roles');
    const backToInput = document.getElementById('back-to-input');
    const newCheckBtn = document.getElementById('new-check');
    const printBtn = document.getElementById('print-results');
    const viewToxicologyBtn = document.getElementById('view-toxicology');
    const backToResults = document.getElementById('back-to-results');
    
    // Demo buttons
    const demoBtns = document.querySelectorAll('.demo-btn');
    
    // Results display
    const drugTags = document.getElementById('drug-tags');
    const severityIndicator = document.getElementById('severity-indicator');
    const resultIcon = document.getElementById('result-icon');
    const resultTitle = document.getElementById('result-title');
    const resultDescription = document.getElementById('result-description');
    const clinicalSignificance = document.getElementById('clinical-significance');
    const mechanism = document.getElementById('mechanism');
    const recommendations = document.getElementById('recommendations');
    
    // DRUG INTERACTION DATABASE
    const interactionDB = {
        // Severe interactions
        "warfarin+aspirin": {
            severity: "severe",
            title: "⚠️ MAJOR INTERACTION - Severe Bleeding Risk",
            description: "Combining WARFARIN (anticoagulant) with ASPIRIN significantly increases risk of life-threatening bleeding.",
            clinicalSignificance: "HIGH RISK - Avoid combination or monitor closely.",
            mechanism: "Both inhibit blood clotting via different pathways.",
            recommendations: [
                "Avoid combination if possible",
                "Monitor INR closely if used together",
                "Watch for bleeding signs"
            ]
        },
        "digoxin+verapamil": {
            severity: "severe",
            title: "⚠️ MAJOR INTERACTION - Digoxin Toxicity",
            description: "VERAPAMIL increases DIGOXIN levels by 50-75%, causing toxicity risk.",
            clinicalSignificance: "HIGH RISK - Requires dose adjustment.",
            mechanism: "Verapamil reduces renal clearance of digoxin.",
            recommendations: [
                "Reduce digoxin dose by 25-50%",
                "Monitor digoxin levels",
                "Watch for toxicity signs"
            ]
        },
        "warfarin+ibuprofen": {
            severity: "severe",
            title: "⚠️ MAJOR INTERACTION - Bleeding Risk",
            description: "Increased risk of bleeding with Warfarin + Ibuprofen.",
            clinicalSignificance: "HIGH RISK - Use with caution.",
            mechanism: "Both affect platelet function.",
            recommendations: [
                "Use acetaminophen instead",
                "Monitor INR closely",
                "Take with food"
            ]
        },
        
        // Moderate interactions
        "simvastatin+amlodipine": {
            severity: "moderate",
            title: "⚠️ MODERATE INTERACTION - Muscle Damage",
            description: "Amlodipine increases Simvastatin levels, raising myopathy risk.",
            clinicalSignificance: "MODERATE RISK - Dose adjustment needed.",
            mechanism: "Amlodipine inhibits CYP3A4 enzyme.",
            recommendations: [
                "Limit Simvastatin to 20mg daily",
                "Monitor for muscle pain",
                "Consider alternative statins"
            ]
        },
        "sertraline+ibuprofen": {
            severity: "moderate",
            title: "⚠️ MODERATE INTERACTION - GI Bleeding",
            description: "Increased risk of gastrointestinal bleeding.",
            clinicalSignificance: "MODERATE RISK - Caution advised.",
            mechanism: "SSRI + NSAID synergistic effect.",
            recommendations: [
                "Use lowest NSAID dose",
                "Consider GI protection",
                "Monitor for bleeding"
            ]
        },
        "metoprolol+amlodipine": {
            severity: "moderate",
            title: "⚠️ MODERATE INTERACTION - Low BP Risk",
            description: "Can cause excessive blood pressure lowering.",
            clinicalSignificance: "MODERATE RISK - Monitor BP.",
            mechanism: "Additive blood pressure effects.",
            recommendations: [
                "Monitor blood pressure",
                "Start with low doses",
                "Watch for dizziness"
            ]
        },
        
        // Mild/No interactions
        "lisinopril+metformin": {
            severity: "none",
            title: "✅ NO SIGNIFICANT INTERACTION",
            description: "Can be taken together safely.",
            clinicalSignificance: "LOW RISK - Routine monitoring.",
            mechanism: "No known interactions.",
            recommendations: [
                "Continue as prescribed",
                "Monitor renal function",
                "Regular follow-up"
            ]
        },
        "omeprazole+atorvastatin": {
            severity: "none",
            title: "✅ MINIMAL INTERACTION",
            description: "Generally safe together.",
            clinicalSignificance: "LOW RISK - Standard care.",
            mechanism: "Weak interaction, not clinically significant.",
            recommendations: [
                "No dose adjustment needed",
                "Take as directed",
                "Report any side effects"
            ]
        },
        
        // New interactions
        "warfarin+ciprofloxacin": {
            severity: "severe",
            title: "⚠️ MAJOR INTERACTION - INR Increase",
            description: "Ciprofloxacin increases Warfarin effect.",
            clinicalSignificance: "HIGH RISK - Monitor INR.",
            mechanism: "CYP1A2 inhibition.",
            recommendations: [
                "Monitor INR frequently",
                "May need dose reduction",
                "Watch for bleeding"
            ]
        },
        "lithium+ibuprofen": {
            severity: "severe",
            title: "⚠️ MAJOR INTERACTION - Lithium Toxicity",
            description: "Ibuprofen increases Lithium levels.",
            clinicalSignificance: "HIGH RISK - Monitor levels.",
            mechanism: "Reduced renal lithium clearance.",
            recommendations: [
                "Monitor lithium levels",
                "Use acetaminophen instead",
                "Watch for toxicity signs"
            ]    
        },
        "spironolactone+lisinopril": {
            severity: "moderate",
            title: "⚠️ MODERATE INTERACTION - High Potassium",
            description: "Increased risk of hyperkalemia.",
            clinicalSignificance: "MODERATE RISK - Monitor potassium.",
            mechanism: "Both reduce potassium excretion.",
            recommendations: [
                "Monitor potassium levels",
                "Avoid potassium supplements",
                "Watch for symptoms"
            ]
        },
        "verapamil+digioxin": {
            severity: "severe",
            title: "severe interaction",
            mechanism: "verapamil block p-gp transporter hence increase digioxin concentration.",
            recommendations: [
                "do not take together",
                "maintain atleast 8 hour gap"
            ]

        }
    };
    
    // Default for unknown combinations
    const defaultInteraction = {
        severity: "none",
        title: "✅ NO SIGNIFICANT INTERACTION",
        description: "These medications can be taken together safely.",
        clinicalSignificance: "LOW RISK - Standard monitoring.",
        mechanism: "No known interactions at therapeutic doses.",
        recommendations: [
            "Continue as prescribed",
            "Monitor for any symptoms",
            "Inform your doctor"
        ]
    };
    
    // Normalize drug names
    function normalizeDrugName(drug) {
        if (!drug) return '';
        let normalized = drug.toLowerCase().trim();
        
        // Brand name mappings
        const nameMap = {
            'coumadin': 'warfarin',
            'jantoven': 'warfarin',
            'aspirin': 'aspirin',
            'asa': 'aspirin',
            'advil': 'ibuprofen',
            'motrin': 'ibuprofen',
            'zocor': 'simvastatin',
            'norvasc': 'amlodipine',
            'zoloft': 'sertraline',
            'glucophage': 'metformin',
            'zestril': 'lisinopril',
            'prilosec': 'omeprazole',
            'lipitor': 'atorvastatin',
            'toprol': 'metoprolol',
            'cipro': 'ciprofloxacin',
            'lanoxin': 'digoxin',
            'calan': 'verapamil',
            'lithobid': 'lithium',
            'aldactone': 'spironolactone'
        };
        
        return nameMap[normalized] || normalized;
    }
    
    // Check for interaction
    function checkInteraction(drugs) {
        // Check all drug pairs
        for (let i = 0; i < drugs.length; i++) {
            for (let j = i + 1; j < drugs.length; j++) {
                const key1 = `${drugs[i]}+${drugs[j]}`;
                const key2 = `${drugs[j]}+${drugs[i]}`;
                
                if (interactionDB[key1]) return interactionDB[key1];
                if (interactionDB[key2]) return interactionDB[key2];
            }
        }
        return defaultInteraction;
    }
    
    // Display results
    function displayResults(interaction) {
        // Set severity
        severityIndicator.className = 'severity-indicator ' + interaction.severity;
        
        if (interaction.severity === 'severe') {
            severityIndicator.innerHTML = '<i class="fas fa-exclamation-triangle"></i> <span>SEVERE</span>';
            resultIcon.innerHTML = '<i class="fas fa-skull-crossbones"></i>';
            resultIcon.style.background = 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)';
        } else if (interaction.severity === 'moderate') {
            severityIndicator.innerHTML = '<i class="fas fa-exclamation-circle"></i> <span>MODERATE</span>';
            resultIcon.innerHTML = '<i class="fas fa-exclamation-triangle"></i>';
            resultIcon.style.background = 'linear-gradient(135deg, #f1c40f 0%, #f39c12 100%)';
        } else {
            severityIndicator.innerHTML = '<i class="fas fa-check-circle"></i> <span>NO INTERACTION</span>';
            resultIcon.innerHTML = '<i class="fas fa-shield-alt"></i>';
            resultIcon.style.background = 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)';
        }
        
        // Update text
        resultTitle.textContent = interaction.title;
        resultDescription.textContent = interaction.description;
        clinicalSignificance.textContent = interaction.clinicalSignificance;
        mechanism.textContent = interaction.mechanism;
        
        // Update recommendations
        recommendations.innerHTML = '';
        interaction.recommendations.forEach(rec => {
            const li = document.createElement('li');
            li.textContent = rec;
            recommendations.appendChild(li);
        });
    }
    
    // Generate drug tags
    function generateDrugTags(drugs) {
        drugTags.innerHTML = '';
        drugs.forEach(drug => {
            if (drug.trim()) {
                const tag = document.createElement('div');
                tag.className = 'drug-tag';
                tag.innerHTML = `<i class="fas fa-capsules"></i> ${drug}`;
                drugTags.appendChild(tag);
            }
        });
    }
    
    // Show toxicology
    function showRelevantToxicology(drugs) {
        const cards = document.querySelectorAll('.toxicology-card');
        const normalizedDrugs = drugs.map(d => normalizeDrugName(d));
        
        // Hide all first
        cards.forEach(card => card.style.display = 'none');
        
        // Show relevant
        normalizedDrugs.forEach(drug => {
            const card = document.querySelector(`[data-drug="${drug}"]`);
            if (card) card.style.display = 'block';
        });
        
        // If none found, show all
        const visible = document.querySelectorAll('.toxicology-card[style="display: block;"]');
        if (visible.length === 0) {
            cards.forEach(card => card.style.display = 'block');
        }
    }
    
    // ========== EVENT LISTENERS ==========
    
    // Role selection
    roleCards.forEach(card => {
        card.addEventListener('click', function() {
            const role = this.getAttribute('data-role');
            roleName.textContent = role.charAt(0).toUpperCase() + role.slice(1);
            
            // Animate
            this.style.transform = 'scale(0.95)';
            setTimeout(() => this.style.transform = '', 200);
            
            // Switch screens
            setTimeout(() => {
                roleScreen.classList.remove('active');
                drugScreen.classList.add('active');
            }, 500);
        });
    });
    
    // Check interaction
    checkBtn.addEventListener('click', function() {
        // Get drugs
        const drugs = drugInputs
            .map(input => normalizeDrugName(input.value))
            .filter(value => value);
        
        // Validate
        if (drugs.length < 2) {
            alert('Please enter at least two drugs.');
            return;
        }
        
        // Show loading
        const originalText = checkBtn.innerHTML;
        checkBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Checking...';
        checkBtn.disabled = true;
        
        // Process after delay
        setTimeout(() => {
            // Show original drug names in tags
            const originalDrugs = drugInputs
                .map(input => input.value.trim())
                .filter(value => value);
            generateDrugTags(originalDrugs);
            
            // Check and show results
            const interaction = checkInteraction(drugs);
            displayResults(interaction);
            
            // Switch screens
            drugScreen.classList.remove('active');
            resultScreen.classList.add('active');
            
            // Reset button
            checkBtn.innerHTML = originalText;
            checkBtn.disabled = false;
        }, 1000);
    });
    
    // Clear fields
    clearBtn.addEventListener('click', function() {
        drugInputs.forEach(input => input.value = '');
        drug1.focus();
    });
    
    // Demo buttons
    demoBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const drugs = this.getAttribute('data-drugs').split(', ');
            
            // Clear and fill
            drugInputs.forEach((input, index) => {
                input.value = drugs[index] || '';
            });
            
            // Animate
            drug1.style.transform = 'scale(1.05)';
            setTimeout(() => drug1.style.transform = '', 300);
        });
    });
    
    // Navigation
    backToRoles.addEventListener('click', function() {
        drugScreen.classList.remove('active');
        roleScreen.classList.add('active');
    });
    
    backToInput.addEventListener('click', function() {
        resultScreen.classList.remove('active');
        drugScreen.classList.add('active');
    });
    
    newCheckBtn.addEventListener('click', function() {
        resultScreen.classList.remove('active');
        drugScreen.classList.add('active');
        drugInputs.forEach(input => input.value = '');
        drug1.focus();
    });
    
    // Toxicology
    viewToxicologyBtn.addEventListener('click', function() {
        const drugs = drugInputs
            .map(input => input.value.trim())
            .filter(value => value);
        
        showRelevantToxicology(drugs);
        resultScreen.classList.remove('active');
        toxicologyScreen.classList.add('active');
    });
    
    backToResults.addEventListener('click', function() {
        toxicologyScreen.classList.remove('active');
        resultScreen.classList.add('active');
    });
    
    // Print
    printBtn.addEventListener('click', function() {
        window.print();
    });
    
    // Enter key support
    drugInputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') checkBtn.click();
        });
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl+Enter to check
        if (e.ctrlKey && e.key === 'Enter') checkBtn.click();
        // Escape to go back
        if (e.key === 'Escape') {
            if (toxicologyScreen.classList.contains('active')) backToResults.click();
            else if (resultScreen.classList.contains('active')) backToInput.click();
            else if (drugScreen.classList.contains('active')) backToRoles.click();
        }
    });
    
    // Focus first input
    setTimeout(() => {
        if (drugScreen.classList.contains('active') && !drug1.value) {
            drug1.focus();
        }
    }, 300);
    
    // Initial animations
    setTimeout(() => {
        drugInputs.forEach((input, index) => {
            setTimeout(() => {
                input.style.opacity = '1';
                input.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 500);
    
    // Set initial opacity
    drugInputs.forEach(input => {
        input.style.opacity = '0';
        input.style.transform = 'translateY(10px)';
        input.style.transition = 'all 0.5s ease';
    });
    
    // Welcome log
    console.log('Drug Interaction Checker loaded successfully!');
    console.log('Try: Warfarin + Aspirin (Severe)');
    console.log('Try: Digoxin + Verapamil (Severe)');
    console.log('Try: Metformin + Lisinopril (No interaction)');
});