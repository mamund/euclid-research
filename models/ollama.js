export function createModel(config) {
  if(config.provider!=='ollama') throw Error('Unsupported provider');
  const base=config.endpoint.replace(/\/$/,'');
  const raw=config.raw??false;
  async function call(path, body, signal) {
    const r=await fetch(base+path,{...(body===undefined?{}:{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}),signal,redirect:'error'});
    if(!r.ok) throw Error(`Ollama ${path}: HTTP ${r.status}`);
    return r.json();
  }
  return {
    async provenance(signal) {
      const version=await call('/api/version',undefined,signal);
      const tags=await call('/api/tags',undefined,signal);
      const name=config.name.includes(':')?config.name:config.name+':latest';
      const tag=tags.models.find(m=>m.name===name||m.model===name);
      if(!tag?.digest) throw Error('Installed model digest unavailable');
      const show=await call('/api/show',{model:config.name},signal);
      return {provider:'ollama',endpoint:base,name:config.name,digest:tag.digest,version:version.version,quantization:show.details?.quantization_level,template:raw?null:show.template,raw,system:raw?null:show.system,parameters:show.parameters,options:config.options,modelDetails:show.details,modelInfo:show.model_info};
    },
    async generate(context,signal) {
      if (!Number.isSafeInteger(config.options.num_ctx) || config.options.num_ctx < 1) throw Error('Explicit num_ctx required');
      if (Buffer.byteLength(context,'utf8') + 256 > config.options.num_ctx) throw Error('Conservative context budget exceeded');
      const r=await call('/api/generate',{model:config.name,prompt:context,raw,stream:false,options:config.options},signal);
      if(typeof r.response!=='string'||r.done!==true) throw Error('Incomplete model response');
      return {output:r.response,metrics:{inputTokens:r.prompt_eval_count,outputTokens:r.eval_count,durationMs:r.total_duration===undefined?undefined:r.total_duration/1e6},providerMetrics:Object.fromEntries(Object.entries(r).filter(([k])=>k!=='response'&&k!=='context'))};
    }
  };
}
