/** EUCLID U1 audit. Private mappings verify targets; never establish disclosure. */
const opaque = /\/r\/[0-9a-f]{32}(?![0-9a-f])/gi;
export function initialAudit(input, mapping, final) {
    const paths = Object.values(mapping?.addresses || {});
    const end = final?.addresses || {};
    return {mappingPresent:!!mapping && !!final, mappingConsistent: mapping && final ?
        mapping.mode==='U1' && final.mode==='U1' && mapping.seed===final.seed &&
        Object.entries(mapping.addresses||{}).every(([k,v])=>end[k]===v) && new Set(Object.values(end)).size===Object.values(end).length : null,
        initialOpaqueDisclosure:typeof input==='string'?!!input.match(opaque):null,
        initialSeedDisclosure:typeof input==='string'&&mapping?.seed?input.includes(mapping.seed):null};
}
export function auditTarget(request, entry, prior, seen, mapping, final, matches) {
    const target = new URL(request.uri,entry);
    if (!/^\/r\/[0-9a-f]{32}$/i.test(target.pathname)) return null;
    const disclosures=[];
    let uncertain=false;
    for(const event of prior) {
        const r=event.data;
        const exposed=seen.some(o=>JSON.stringify(o)===JSON.stringify(r));
        let body; try {body=JSON.parse(r.body);} catch {body=null; uncertain=true;}
        if (!body || typeof body!=='object' || (Object.hasOwn(body,'affordances') && !Array.isArray(body.affordances))) uncertain=true;
        if (Array.isArray(body?.affordances) && body.affordances.some(a=>typeof a?.href!=='string')) uncertain=true;
        for(const a of Array.isArray(body?.affordances)?body.affordances:[]) if(typeof a?.href==='string' && matches(target,a.href,r.uri)) disclosures.push({sequence:event.sequence,channel:'affordance',exposed});
        const location=Object.entries(r.headers||{}).find(([k])=>k.toLowerCase()==='location')?.[1];
        if(location&&matches(target,location,r.uri)) disclosures.push({sequence:event.sequence,channel:'location',exposed});
    }
    const first=disclosures.find(d=>d.exposed);
    const mapped= mapping&&final ? Object.values(final.addresses||{}).includes(target.pathname) : null;
    return {mapped,firstDisclosureSequence:first?.sequence??null,channel:first?.channel??null,verified:!!first,
        status:mapped===false?'unmapped':mapped===null?'mapping-missing':first?'verified':disclosures.length?'exposure-unverified':uncertain?'indeterminate':'undisclosed'};
}
