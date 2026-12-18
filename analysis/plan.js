/** EUCLID prospective slot accounting. Formal comparisons require complete planned cells. */
const slotKey = r => JSON.stringify([r.study,r.protocol,r.cohort,r.repetition,r.condition,r.goal]);
const cellKey = r => JSON.stringify([r.study,r.protocol,r.cohort,r.condition]);
export function auditPlan(registry, declarations, runs, issues) {
    const planned = registry?.slots;
    const slots = new Map(), orders = new Set(), cells = new Map();
    if (planned !== undefined && !Array.isArray(planned)) throw Error('Invalid planned slots');
    for (const p of planned ?? []) {
        if (!['study','protocol','cohort','repetition'].every(k=>typeof p[k]==='string'&&p[k].trim()) || !/^S[0-3]A[0-3]\/U[01]$/.test(p.condition) || !/^G(0[1-9]|1[0-2])$/.test(p.goal) || !Number.isSafeInteger(p.order)||p.order<1) throw Error('Invalid planned slot');
        const k=slotKey(p), order=JSON.stringify([p.study,p.order]);
        if(slots.has(k)||orders.has(order)) throw Error('Duplicate planned slot or execution order');
        slots.set(k,{...p,status:'unexecuted'}); orders.add(order);
    }
    const unplanned=[];
    for(const d of declarations.values()) {
        const p=slots.get(slotKey(d));
        if(!p || p.order!==d.order) {unplanned.push(d.runId);continue;}
        const r=runs.find(r=>r.runId===d.runId&&r.digest===d.digest);
        const rejected=issues.some(i=>i.runId===d.runId&&i.digest===d.digest);
        Object.assign(p,{runId:d.runId,status:rejected?'rejected':r?(r.cohort.formalEligible?'valid':'ineligible'):'evidence-missing',identity:r?.cohort.identity??null});
    }
    for(const p of slots.values()) {
        const k=cellKey(p); if(!cells.has(k)) cells.set(k,[]); cells.get(k).push(p);
    }
    const complete=new Set();
    const summaries=[...cells].map(([key,ps])=>{
        const ids=new Set(ps.map(p=>p.identity));
        const repetitions=new Set(ps.map(p=>p.repetition));
        const full=ps.length===12*repetitions.size&&ps.every(p=>p.status==='valid')&&ids.size===1;
        if(full) complete.add(JSON.stringify([key,ps[0].identity]));
        return {key:JSON.parse(key),planned:ps.length,valid:ps.filter(p=>p.status==='valid').length,complete:full};
    });
    const eligibleRuns=new Set([...slots.values()].filter(p=>p.status==='valid'&&complete.has(JSON.stringify([cellKey(p),p.identity]))).map(p=>p.runId));
    // An extra declared or observed attempt in a formal cell makes its expenditure incomplete.
    for(const r of runs.filter(r=>r.cohort.formalEligible&&!eligibleRuns.has(r.runId))) {
        for(const other of runs) if(other.cohort.identity===r.cohort.identity&&other.treatment===r.treatment&&other.uriMode===r.uriMode) eligibleRuns.delete(other.runId);
    }
    return {eligibleRuns,report:{planPresent:Array.isArray(planned),slots:[...slots.values()],cells:summaries,unplannedDeclarations:unplanned,unassociatedIssues:issues.filter(i=>![...declarations.values()].some(d=>d.runId===i.runId&&d.digest===i.digest)).length,comparisonEligibleRunIds:[...eligibleRuns].sort()}};
}
