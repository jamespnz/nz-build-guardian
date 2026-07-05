export const renderQSFinancialDashboard = (containerId, checkpoints) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const totalAtRisk = checkpoints
        .filter(m => m.status === 'Remedial' || m.status === 'Pending_Audit')
        .reduce((sum, m) => sum + Number(m.milestoneValuation), 0);

    const certifiedValue = checkpoints
        .filter(m => m.status === 'Shipped')
        .reduce((sum, m) => sum + Number(m.milestoneValuation), 0);

    const ratio = (totalAtRisk / (totalAtRisk + certifiedValue || 1)) * 100;

    const dashboardHtml = `
        <div class="border border-amber-900/50 bg-amber-950/10 p-4 font-mono mb-6">
            <h2 class="text-amber-500 text-[10px] font-bold tracking-widest mb-3 uppercase">
                COMMERCIAL_RISK_EXPOSURE // NZIQS_FINANCIAL_GATE
            </h2>
            
            <div class="grid grid-cols-3 gap-4">
                <div class="border-l-2 border-red-600 pl-3">
                    <span class="text-[9px] text-slate-500 block">CAPITAL_AT_RISK</span>
                    <span class="text-red-500 text-lg font-bold">$${totalAtRisk.toLocaleString()}</span>
                </div>
                
                <div class="border-l-2 border-emerald-600 pl-3">
                    <span class="text-[9px] text-slate-500 block">CERTIFIED_FOR_RELEASE</span>
                    <span class="text-emerald-500 text-lg font-bold">$${certifiedValue.toLocaleString()}</span>
                </div>

                <div class="border-l-2 border-blue-600 pl-3">
                    <span class="text-[9px] text-slate-500 block">AUDIT_BLOCK_RATIO</span>
                    <span class="text-blue-400 text-lg font-bold">${ratio.toFixed(1)}%</span>
                </div>
            </div>

            <div class="mt-4 text-[9px] text-amber-600/70 italic uppercase">
                >> ${totalAtRisk > 0 
                    ? 'ALERT: Progress payment certification suppressed due to non-compliant checkpoints.' 
                    : 'STATUS: All critical compliance milestones cleared for draw-down.'}
            </div>
        </div>
    `;

    container.insertAdjacentHTML('beforeend', dashboardHtml);
};