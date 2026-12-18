/** EUCLID descriptive matched comparisons. Never pools unmatched goals or imputes missing costs. */
const axes = ['S','A','U'];
const condition = r => `${r.treatment}/${r.uriMode}`;
const values = r => ({success:r.outcome==='success'?1:r.outcome==='failure'?0:null,
    unintendedChanges:r.unintendedChanges??null,
    tokens:Number.isFinite(r.inputTokens)&&Number.isFinite(r.outputTokens)?r.inputTokens+r.outputTokens:null,
    requests:r.requests,errors:r.errors});
const objectives = ['success','unintendedChanges','tokens','requests','errors'];
const complexity = g => ({G01:'C1',G02:'C1',G03:'C2',G04:'C2',G05:'C3',G06:'C3',G07:'C3',G08:'C4',G09:'C4',G10:'C4',G11:'C5',G12:'C6'})[g]??null;
function stats(xs) {
    const a=xs.filter(Number.isFinite).sort((a,b)=>a-b), n=a.length;
    return {n,missing:xs.length-n,sum:n?a.reduce((s,x)=>s+x,0):null,mean:n?a.reduce((s,x)=>s+x,0)/n:null,median:n?(a[Math.floor((n-1)/2)]+a[Math.floor(n/2)])/2:null,min:n?a[0]:null,max:n?a[n-1]:null};
}
export function dominates(a,b) {
    if(objectives.some(k=>!Number.isFinite(a[k])||!Number.isFinite(b[k]))) return false;
    return objectives.every(k=>k==='success'?a[k]>=b[k]:a[k]<=b[k])&&objectives.some(k=>k==='success'?a[k]>b[k]:a[k]<b[k]);
}
export function compare(runs) {
    const groups=new Map();
    for(const r of runs) {
        const key=JSON.stringify([r.model,r.configuration,r.specification,r.controls,r.validity,r.cohort?.identity??null,r.cohort?.formalEligible===true]);
        if(!groups.has(key)) groups.set(key,[]);
        groups.get(key).push(r);
    }
    const cohorts=[];
    for(const [key,rs] of groups) {
        const cells=new Map();
        for(const r of rs) { const c=condition(r); if(!cells.has(c)) cells.set(c,new Map()); const g=cells.get(c); if(!g.has(r.goal)) g.set(r.goal,[]); g.get(r.goal).push(r); }
        const names=[...cells.keys()].sort(), contrasts=[], strata=[], frontier=[];
        const formal=rs[0].cohort?.formalEligible===true;
        const goals=formal?Array.from({length:12},(_,i)=>`G${String(i+1).padStart(2,"0")}`):[...new Set(rs.map(r=>r.goal))].sort();
        const meanValues=rows=>Object.fromEntries(objectives.map(k=>[k,rows.length&&rows.every(r=>Number.isFinite(values(r)[k]))?stats(rows.map(r=>values(r)[k])).mean:null]));
        const goalComplexity = g => rs[0].specification?.goals?.version==='0.4'?complexity(g):null;
        for(const c of names) for(const level of ['all',...new Set(goals.map(goalComplexity).filter(Boolean))]) {
            const subset=rs.filter(r=>condition(r)===c&&(level==='all'||(r.specification?.goals?.version==='0.4'?complexity(r.goal):null)===level));
            strata.push({condition:c,complexity:level,attempts:subset.length,metrics:Object.fromEntries(objectives.map(k=>[k,stats(subset.map(r=>values(r)[k]))]))});
        }
        for(let i=0;i<names.length;i++) for(let j=i+1;j<names.length;j++) {
            const a=names[i],b=names[j], av=[a[1],a[3],a[6]],bv=[b[1],b[3],b[6]], changed=axes.filter((_,k)=>av[k]!==bv[k]);
            if(changed.length!==1) continue;
            const axis=changed[0], idx=axes.indexOf(axis), adjacent=Math.abs(Number(av[idx])-Number(bv[idx]))===1;
            const pairs=[],excluded=[];
            for(const goal of goals) {
                const x=cells.get(a).get(goal)||[],y=cells.get(b).get(goal)||[];
                if(formal?(!x.length||!y.length):(x.length!==1||y.length!==1)) {excluded.push({goal,left:x.length,right:y.length});continue;}
                const v=meanValues(x),w=meanValues(y);
                pairs.push({goal,complexity:goalComplexity(goal),leftRun:x.length===1?x[0].runId:null,rightRun:y.length===1?y[0].runId:null,leftRuns:x.map(r=>r.runId),rightRuns:y.map(r=>r.runId),delta:Object.fromEntries(objectives.map(k=>[k,Number.isFinite(v[k])&&Number.isFinite(w[k])?w[k]-v[k]:null]))});
            }
            contrasts.push({left:a,right:b,axis,adjacent,pairs,excluded,byComplexity:Object.fromEntries([...new Set(pairs.map(p=>p.complexity).filter(Boolean))].map(c=>[c,Object.fromEntries(objectives.map(k=>[k,stats(pairs.filter(p=>p.complexity===c).map(p=>p.delta[k]))]))])),delta:Object.fromEntries(objectives.map(k=>[k,stats(pairs.map(p=>p.delta[k]))]))});
        }
        // Compare within URI mode and recorded apparatus generation, using identical goal sets.
        for(const mode of ['U0','U1']) {
            const ns=names.filter(n=>n.endsWith(mode)); if(!ns.length) continue;
            const eligible=[],excluded=[];
            for(const c of ns) {
                const g=cells.get(c), rows=goals.flatMap(id=>g.get(id)||[]);
                if(goals.some(id=>formal?!g.get(id)?.length:g.get(id)?.length!==1)||rows.some(r=>objectives.some(k=>!Number.isFinite(values(r)[k])))) {excluded.push(c);continue;}
                eligible.push({condition:c,...Object.fromEntries(objectives.map(k=>[k,stats(goals.map(id=>meanValues(g.get(id))[k])).mean]))});
            }
            frontier.push({uriMode:mode,goals,excluded,conditions:eligible.map(a=>({...a,dominatedBy:eligible.filter(b=>dominates(b,a)).map(b=>b.condition)}))});
        }
        cohorts.push({identity:JSON.parse(key),formal,strata,contrasts,frontier});
    }
    return {limitations:['Development contrasts retain single-trial rules; formal contrasts use equal-weight goal means without arbitrary run pairing.','State objective counts unintended net business changes; unknown measurements exclude conditions from Pareto comparison.','Development apparatus provenance is incomplete; all comparisons are descriptive.','Complexity mapping applies to reference goal suite v0.4 only.'],cohorts};
}
export function report(result) {
    const lines=['# EUCLID descriptive comparison report','','Descriptive evidence; no causal or inferential claims.','',...result.limitations.map(x=>`- ${x}`)];
    for(const [i,c] of result.cohorts.entries()) {
        lines.push('',`## Cohort ${i+1}`,'','### RQ1 and RQ2: matched contrasts','','Right minus left; means across matched goals. Nonadjacent contrasts are not marginal level effects.','','| Left | Right | Axis | Adjacent | Pairs | Δ success | Δ tokens | Δ requests | Δ errors |','|---|---|---|---|---:|---:|---:|---:|---:|');
        const fmt=x=>x===null?'unknown':x.toFixed(2);
        for(const x of c.contrasts) lines.push(`| ${x.left} | ${x.right} | ${x.axis} | ${x.adjacent?'yes':'no'} | ${x.pairs.length} | ${fmt(x.delta.success.mean)} | ${fmt(x.delta.tokens.mean)} | ${fmt(x.delta.requests.mean)} | ${fmt(x.delta.errors.mean)} |`);
        lines.push('','### RQ3: descriptive Pareto sets','');
        for(const f of c.frontier) lines.push(`- ${f.uriMode}: ${f.conditions.filter(x=>!x.dominatedBy.length).map(x=>x.condition).join(', ')||'none eligible'}. Excluded: ${f.excluded.join(', ')||'none'}.`);
    }
    return lines.join('\n')+'\n';
}
