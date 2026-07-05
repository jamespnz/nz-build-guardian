import { addCheckpointTransaction } from '../data/mock-ledger.js';

export const renderFieldCapture = (containerId, onStateChangeCallback) => {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`FIELD_CAPTURE // Target container #${containerId} not found.`);
        return;
    }

    const formHtml = `
        <div class="bg-slate-900/40 border border-slate-800 p-4 font-mono text-xs text-slate-300 rounded shadow-2xl mt-6">
            <h2 class="text-blue-500 text-[10px] font-bold tracking-widest mb-4 uppercase">
                FIELD_CAPTURE_CONSOLE // REGISTER_NEW_COMPLIANCE_GATE
            </h2>
            
            <form id="gate-capture-form" class="space-y-4">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label class="text-[9px] text-slate-500 block mb-1 uppercase tracking-wider">NZBC Clause Code</label>
                        <input type="text" id="form-clause" placeholder="e.g., G13/AS1" required 
                            class="w-full p-2 border border-slate-800 bg-black text-slate-200 outline-none focus:border-blue-500 rounded font-mono" />
                    </div>
                    <div>
                        <label class="text-[9px] text-slate-500 block mb-1 uppercase tracking-wider">Domain Module Title</label>
                        <input type="text" id="form-title" placeholder="e.g., Foul Water - Drainage" required 
                            class="w-full p-2 border border-slate-800 bg-black text-slate-200 outline-none focus:border-blue-500 rounded font-mono" />
                    </div>
                    <div>
                        <label class="text-[9px] text-slate-500 block mb-1 uppercase tracking-wider">Milestone Valuation (NZD)</label>
                        <input type="number" id="form-valuation" placeholder="e.g., 32000" required 
                            class="w-full p-2 border border-slate-800 bg-black text-slate-200 outline-none focus:border-blue-500 rounded font-mono" />
                    </div>
                </div>

                <div class="flex justify-end pt-2">
                    <button type="submit" class="bg-blue-900/20 border border-blue-500 text-blue-500 px-6 py-2 text-[10px] font-bold hover:bg-blue-500 hover:text-white transition-all rounded uppercase tracking-wider">
                        EXECUTE_LEDGER_WRITE
                    </button>
                </div>
            </form>
        </div>
    `;

    container.innerHTML = formHtml;

    // Attach local state tracking interceptor
    const formElement = document.getElementById('gate-capture-form');
    if (formElement) {
        formElement.addEventListener('submit', (e) => {
            e.preventDefault();
            const clause = document.getElementById('form-clause').value;
            const title = document.getElementById('form-title').value;
            const valuation = document.getElementById('form-valuation').value;

            console.log('CAPTURING_FIELD_ENTRY...', { clause, title, valuation });

            // Write straight to local cache ledger transaction store
            addCheckpointTransaction(clause, title, valuation);
            
            // Re-fire hydration trigger loop callback to refresh upper view matrices
            if (typeof onStateChangeCallback === 'function') {
                onStateChangeCallback();
            }
            
            // Clean fields for next transaction entry iteration
            formElement.reset();
        });
    }
};