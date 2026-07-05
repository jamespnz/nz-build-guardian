import { initializeLedger, getLedger } from './data/mock-ledger.js';
import { renderDashboard } from './components/auditor-terminal.js';
import { renderQSFinancialDashboard } from './components/qs-financial-dashboard.js';
import { renderProfessionalAuditView } from './components/qs-forensic-view.js';
import { renderFieldCapture } from './components/field-capture.js';

document.addEventListener('DOMContentLoaded', () => {
    console.log('STARTING_BOOT_SEQUENCE');
    
    // Ensure data vault is seeded in localStorage
    const baseData = initializeLedger();
    console.log('DATA_VAULT_HYDRATED', baseData);

    const appContainer = document.getElementById('app');
    if (!appContainer) return;

    // Reset layout containers
    appContainer.className = 'p-6 max-w-7xl mx-auto space-y-6 min-h-screen bg-slate-950 text-slate-100 font-mono';
    appContainer.innerHTML = `
        <div class="border-b border-slate-800 pb-4 flex justify-between items-baseline">
            <div>
                <h1 class="text-slate-200 text-xl font-bold tracking-tight">NZ-BUILD-GUARDIAN // WORKSTATION</h1>
                <p class="text-[10px] text-slate-500 uppercase mt-0.5">Protocol: STATEFUL_LOCAL_CACHE_ENGINE</p>
            </div>
            <div class="text-right">
                <span class="text-[9px] text-blue-500 block uppercase font-bold">Execution Context</span>
                <span class="text-xs text-slate-400 font-bold">NZIQS EVALUATION ENGINE</span>
            </div>
        </div>
        
        <div id="financial-dashboard-zone"></div>
        <div id="overview-dashboard-zone"></div>
        <div id="forensic-station-zone"></div>
        <div id="field-capture-zone"></div>
    `;

    const hydrateUI = () => {
        try {
            const currentProjectState = getLedger();
            
            // Clean dynamic mount zones
            document.getElementById('financial-dashboard-zone').innerHTML = '';
            document.getElementById('overview-dashboard-zone').innerHTML = '';
            document.getElementById('forensic-station-zone').innerHTML = '';

            // Run rendering sequence safely
            renderQSFinancialDashboard('financial-dashboard-zone', currentProjectState.checkpoints);
            renderDashboard('overview-dashboard-zone', currentProjectState);

            const remedialTarget = currentProjectState.checkpoints.find(cp => cp.status === 'Remedial');
            if (remedialTarget) {
                renderProfessionalAuditView('forensic-station-zone', remedialTarget);
            }
        } catch (loopError) {
            console.error('HYDRATION_LOOP_FAILED:', loopError);
        }
    };

    // Mount capture panel and link callback loop
    try {
        renderFieldCapture('field-capture-zone', hydrateUI);
    } catch (formError) {
        console.error('FORM_MOUNT_FAILED:', formError);
    }

    // Run first rendering cycle
    hydrateUI();
});