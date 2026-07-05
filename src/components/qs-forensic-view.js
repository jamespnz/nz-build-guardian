export const renderProfessionalAuditView = (containerId, checkpoint) => {
    const container = document.getElementById(containerId);
    if (!container || !checkpoint) return;

    const auditHtml = `
        <div class="border-t-2 border-blue-900 pt-4 bg-navy-950/40 p-4 font-mono mt-6">
            <div class="flex justify-between items-center mb-4">
                <h2 class="text-blue-400 text-sm font-bold tracking-widest">
                    FORENSIC_INSPECTION_STATION // ${checkpoint.clauseCode}
                </h2>
                <span class="text-[10px] text-slate-500">REF_ID: ${checkpoint.id}</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="border border-slate-800 bg-black aspect-video flex items-center justify-center relative overflow-hidden rounded">
                    ${checkpoint.evidenceUrl 
                        ? `<img src="${checkpoint.evidenceUrl}" class="object-cover h-full w-full opacity-70" alt="Site Evidence" />`
                        : `<div class="text-slate-700 text-[10px] uppercase tracking-wider">No_Visual_Evidence_Attached</div>`
                    }
                    <div class="absolute top-2 left-2 bg-navy-900/90 px-2 py-1 text-[9px] text-emerald-500 border border-emerald-900 font-bold">
                        AI_CONFIDENCE: ${(checkpoint.aiConfidenceScore * 100).toFixed(0)}%
                    </div>
                </div>

                <div class="space-y-4">
                    <div>
                        <label class="text-[9px] text-blue-500 block mb-1 uppercase tracking-wider">QS_AI_Forensic_Notes</label>
                        <div class="p-2 border border-slate-800 bg-navy-900/60 text-slate-300 text-[11px] leading-relaxed italic rounded select-none">
                            "${checkpoint.qsNotes}"
                        </div>
                    </div>

                    <div>
                        <label class="text-[9px] text-red-500 block mb-1 uppercase tracking-wider">Draft_Site_Instruction</label>
                        <textarea id="qs-instruction" class="w-full p-2 border border-slate-800 bg-black text-slate-200 text-[11px] focus:border-blue-500 outline-none h-20 rounded resize-none" readonly>${checkpoint.remedialInstructions || 'No remedial actions required for this state.'}</textarea>
                    </div>

                    <div class="flex gap-2">
                        <button onclick="window.print()" class="bg-blue-900/20 border border-blue-500 text-blue-500 px-3 py-2 text-[10px] font-bold hover:bg-blue-500 hover:text-white transition-all rounded">
                            [ GENERATE_FSI_PDF ]
                        </button>
                        <button class="flex-grow bg-emerald-900/20 border border-emerald-500 text-emerald-500 py-2 text-[10px] font-bold opacity-50 cursor-not-allowed rounded">
                            AUTHORIZE_AS_QS
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.insertAdjacentHTML('beforeend', auditHtml);
};