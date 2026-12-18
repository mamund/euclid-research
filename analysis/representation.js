/** EUCLID representation accounting at documented envelope locations. */
const object = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const bytes = v => Buffer.byteLength(JSON.stringify(v));
export function measureRepresentation(body) {
    const result = {bodyBytes:Buffer.byteLength(body),representationType:null,representationKind:'unsupported',domainBytes:null,semanticBytes:null,affordanceBytes:null,titles:null,descriptions:null,constraints:null,methods:null,inputDefinitions:null};
    if (!body.length) return {...result,representationKind:'empty'};
    let b; try { b=JSON.parse(body); } catch { return result; }
    if (!object(b) || b.type !== 'application/json' || !Object.hasOwn(b,'data')) return {...result,representationKind:'other-json'};
    const a=b.affordances??[], m=b.metadata??{};
    if (!object(m)||!Array.isArray(a)||a.some(x=>!object(x)||(x.inputs!==undefined&&(!Array.isArray(x.inputs)||x.inputs.some(y=>!object(y)))) )|| (m.properties!==undefined&&(!object(m.properties)||Object.values(m.properties).some(x=>!object(x))))) return result;
    const locations=[m,...Object.values(m.properties??{}),...a,...a.flatMap(x=>x.inputs??[])];
    const annotations=locations.map(x=>Object.fromEntries(['title','description','constraints','bodyConstraints'].filter(k=>Object.hasOwn(x,k)).map(k=>[k,x[k]])));
    return {...result,representationType:b.type,representationKind:'envelope',domainBytes:bytes(b.data),semanticBytes:annotations.reduce((n,x)=>n+(Object.keys(x).length?bytes(x):0),0),affordanceBytes:Object.hasOwn(b,'affordances')?bytes(a):0,titles:locations.filter(x=>typeof x.title==='string').length,descriptions:locations.filter(x=>typeof x.description==='string').length,constraints:locations.reduce((n,x)=>n+['constraints','bodyConstraints'].reduce((s,k)=>s+(object(x[k])?Object.keys(x[k]).length:0),0),0),methods:a.filter(x=>typeof x.method==='string').length,inputDefinitions:a.reduce((n,x)=>n+(x.inputs?.length??0),0)};
}
export function representationTotals(rows) {
    const supported=rows.filter(r=>r.representationKind==='envelope');
    return {representationResponses:rows.length,representationCovered:supported.length,responseBodyBytes:rows.reduce((n,r)=>n+r.bodyBytes,0),...Object.fromEntries(['domainBytes','semanticBytes','affordanceBytes','titles','descriptions','constraints','methods','inputDefinitions'].map(k=>[k,supported.length?supported.reduce((n,r)=>n+r[k],0):null]))};
}
