const STORAGE_KEY = 'NZ_BUILD_GUARDIAN_LEDGER';

const defaultProject = {
    id: "550e8400-e29b-41d4-a716-446655440000",
    name: "Auckland Waterfront Villa",
    siteAddress: "42 Waterfront Dr, Auckland",
    totalContractValue: 2450000.00,
    // ... Locate the defaultProject object inside src/data/mock-ledger.js and update the checkpoints array:

    // ... Locate the defaultProject object inside src/data/mock-ledger.js and overwrite the checkpoints array with this version:

    checkpoints: [
        {
            id: "cp-001",
            clauseCode: "B1/AS1",
            title: "Structure - Foundations",
            status: "Remedial",
            aiConfidenceScore: 0.89,
            milestoneValuation: 185000.00,
            // Clean Australasian residential timber pile/slab foundation formwork prep
            evidenceUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop&v=nz_foundation",
            qsNotes: "Visual inspection of slab perimeter confirms 665 mesh overlap is restricted to approx 140mm in the northern footing. This fails the B1/AS1 minimum requirement of 225mm. DPM continuity appears acceptable.",
            remedialInstructions: "Site instruction issued: Re-tie 665 mesh in northern footing to ensure minimum 225mm overlap. Call for re-inspection prior to concrete pour."
        },
        {
            id: "cp-002",
            clauseCode: "E2/AS1",
            title: "External Moisture - Cavity & Flashing",
            status: "Shipped",
            aiConfidenceScore: 0.98,
            milestoneValuation: 45000.00,
            // Clean modern residential terrace house architecture with white renders and sharp roofs
            evidenceUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop&v=2026_townhouse",
            qsNotes: "Verification of rigid air barrier and cavity battens at 600mm centers. Head flashings installed with required 10mm cover. Compliant with E2/AS1.",
            remedialInstructions: ""
        },
        {
            id: "cp-003",
            clauseCode: "G13/AS1",
            title: "Foul Water - Drainage",
            status: "Pending_Audit",
            aiConfidenceScore: 0.00,
            milestoneValuation: 32000.00,
            evidenceUrl: "",
            qsNotes: "Awaiting site team image upload for branch drain gradient mapping.",
            remedialInstructions: ""
        }
    ]
};

export const initializeLedger = () => {
    if (!localStorage.getItem(STORAGE_KEY)) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProject));
        console.log('LEDGER_ENGINE // INITIAL_SEED_EXECUTED');
    }
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
};

export const getLedger = () => {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || initializeLedger();
};

export const addCheckpointTransaction = (clauseCode, title, valuation) => {
    const project = getLedger();
    const newCheckpoint = {
        id: `cp-${Date.now()}`,
        clauseCode,
        title,
        status: "Pending_Audit",
        aiConfidenceScore: 0.00,
        milestoneValuation: Number(valuation) || 0,
        evidenceUrl: "",
        qsNotes: "Transaction logged locally. Awaiting on-site imagery execution loop.",
        remedialInstructions: ""
    };
    
    project.checkpoints.push(newCheckpoint);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
    console.log(`LEDGER_ENGINE // TRANSACTION_LOGGED // ${clauseCode}`);
    return project;
};