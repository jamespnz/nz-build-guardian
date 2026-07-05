export const renderDashboard = (containerId, project) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Calculate structural metrics cleanly from our static array properties
    const totalGates = project.checkpoints.length;
    const completedGates = project.checkpoints.filter(cp => cp.status === 'Shipped').length;
    
    const dashboardHtml = `
        <div class="bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-silver-300 rounded shadow-2xl">
            <div class="flex justify-between items-center border-b border-slate-800 pb-2 mb-4">
                <div class="flex items-center gap-2">
                    <span class="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span class="text-emerald-500 font-bold tracking-wider text-[10px]">SYSTEM_STATUS // RUNNING_LOCAL_LEDGER</span>
                </div>
                <div class="text-slate-500 text-[10px]">VER: 1.0.0_MVP</div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4 border-b border-slate-900 pb-4">
                <div>
                    <span class="text-[9px] text-slate-500 block">PROJECT_ID</span>
                    <span class="text-slate-300 select-all font-bold text-[11px]">${project.id}</span>
                </div>
                <div>
                    <span class="text-[9px] text-slate-500 block">SITE_ADDRESS</span>
                    <span class="text-slate-300 font-bold text-[11px]">${project.siteAddress}</span>
                </div>
                <div>
                    <span class="text-[9px] text-slate-500 block">CONTRACT_VALUE</span>
                    <span class="text-slate-300 font-bold text-[11px]">$${project.totalContractValue.toLocaleString()} NZD</span>
                </div>
                <div>
                    <span class="text-[9px] text-slate-500 block">COMPLIANCE_PROGRESS</span>
                    <span class="text-blue-400 font-bold text-[11px]">${completedGates} / ${totalGates} GATES PASSED</span>
                </div>
            </div>

            <div>
                <span class="text-[9px] text-blue-500 block mb-2 font-bold tracking-wider">ACTIVE_COMPLIANCE_LEDGER</span>
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="border-b border-slate-800 text-slate-500 text-[10px] uppercase tracking-wider">
                                <th class="pb-2 pr-4 font-medium">Clause</th>
                                <th class="pb-2 px-4 font-medium">Domain Module</th>
                                <th class="pb-2 px-4 font-medium">Milestone Value</th>
                                <th class="pb-2 pl-4 font-medium text-right">Audit Status</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-900 text-[11px]">
                            ${project.checkpoints.map(cp => `
                                <tr class="hover:bg-slate-900/40 transition-colors">
                                    <td class="py-2 pr-4 text-blue-400 font-bold">${cp.clauseCode}</td>
                                    <td class="py-2 px-4 text-slate-300">${cp.title}</td>
                                    <td class="py-2 px-4 text-slate-400">$${cp.milestoneValuation.toLocaleString()}</td>
                                    <td class="py-2 pl-4 text-right font-bold">
                                        <span class="${
                                            cp.status === 'Shipped' ? 'text-emerald-500' :
                                            cp.status === 'Remedial' ? 'text-red-500 border border-red-900 bg-red-950/20 px-1 py-0.5' :
                                            'text-amber-500'
                                        }">[ ${cp.status.toUpperCase()} ]</span>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;

    container.insertAdjacentHTML('beforeend', dashboardHtml);
};