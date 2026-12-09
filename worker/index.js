const DATA_URL = 'https://huggingface.co/datasets/BAAI-Agents/SWITCH/resolve/main/mcq_hf_1500/data.jsonl';
const ANSWER_URL = 'https://huggingface.co/datasets/BAAI-Agents/SWITCH/resolve/main/restored_answers/mcq_public_test_1500_20260829/answers.jsonl';
const MEDIA_ROOT = 'https://huggingface.co/datasets/BAAI-Agents/SWITCH/resolve/main/mcq_hf_1500/';
const BASIC_MEDIA_ROOT = 'https://huggingface.co/datasets/BAAI-Agents/SWITCH-Basic-v1-open/resolve/main/';
const BASIC_DATA = __BASIC_DATA__;
const page = String.raw`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SWITCH MCQ 标注台</title>
<style>
:root{font:16px system-ui,-apple-system,"PingFang SC",sans-serif;color:#1b3540;background:#f3f7f9}*{box-sizing:border-box}body{margin:0}.shell{max-width:1600px;margin:auto;padding:24px 28px 60px}.hero{background:linear-gradient(110deg,#073d4d,#078a86);color:#fff;border-radius:22px;padding:30px 34px}.hero h1{margin:6px 0;font-size:2.4rem}.hero p{color:#d4f1ee;line-height:1.5}.hero a{color:white}.kicker{font-size:.82rem;letter-spacing:.12em;color:#a6f2e6}.metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:18px 0}.metric,.panel,.table-box{background:white;border:1px solid #dce8eb;border-radius:15px;box-shadow:0 3px 12px #164d5410}.metric{padding:18px}.metric span{color:#5b7480;font-size:.87rem;display:block}.metric b{font-size:1.8rem}.panel{padding:20px;margin:16px 0}.panel h2{font-size:1.08rem;margin:0 0 14px}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.stats h3{font-size:.88rem;color:#5a737e}.chips{display:flex;flex-wrap:wrap;gap:6px}.chip{padding:6px 10px;background:#eff7f7;border-radius:99px;font-size:.84rem}.chip b{color:#087c83;margin-left:7px}.filters{display:grid;grid-template-columns:2fr repeat(3,1fr) auto;gap:11px;align-items:end}label{display:block;color:#496773;font-size:.83rem;font-weight:700;margin-bottom:5px}input,select,textarea,button{font:inherit}input,select,textarea{width:100%;padding:10px;border:1px solid #cbdde0;border-radius:9px;color:#1b3540;background:white}textarea{min-height:94px;resize:vertical}button{background:#fff;border:1px solid #bfd7da;color:#13636b;border-radius:9px;padding:10px;cursor:pointer}button:disabled{opacity:.4}button:hover{background:#e9f5f5}.tools{display:flex;justify-content:space-between;align-items:center;gap:14px;margin:20px 2px 12px}.pager{display:flex;align-items:center;gap:10px}.pager button{padding:6px 10px}.table-box{overflow:auto}table{border-collapse:collapse;width:100%;min-width:1380px;table-layout:fixed}th{background:#e9f2f3;text-align:left;color:#42616c;font-size:.83rem;padding:13px;position:sticky;top:0}td{border-top:1px solid #e4eef0;padding:15px 13px;vertical-align:top;line-height:1.5;overflow-wrap:anywhere}tr:hover td{background:#fcfefe}.id{color:#08707a;font-weight:750;font-size:.87rem}.tag{display:inline-block;background:#e8f5f4;border-radius:6px;color:#0a7478;padding:4px 7px;font-size:.82rem}.muted{color:#7a9298;font-size:.83rem}.query{white-space:pre-wrap;max-height:260px;overflow:auto}.choice{display:flex;gap:6px;margin-bottom:10px}.letter{background:#d8f0ec;border-radius:6px;color:#08777d;padding:2px 6px;height:max-content;font-size:.8rem;font-weight:800}.choice-content{white-space:pre-wrap;min-width:0}.media img,.choice img{width:100%;max-height:150px;object-fit:contain;border:1px solid #e0eaeb;border-radius:8px;background:#f5f8f8}.media video,.choice video{width:100%;max-height:150px;border-radius:8px}.media{display:grid;grid-template-columns:repeat(2,1fr);gap:7px}.edit input{margin-bottom:12px}.status{min-height:18px;color:#098174;font-size:.78rem}.error{color:#b44343}.empty{text-align:center;padding:50px}.footer{color:#718993;font-size:.84rem;margin-top:20px}@media(max-width:900px){.stats{grid-template-columns:1fr}.filters{grid-template-columns:repeat(2,1fr)}.filters>div:first-child{grid-column:1/-1}}@media(max-width:550px){.shell{padding:12px}.metrics{grid-template-columns:repeat(2,1fr)}.filters{grid-template-columns:1fr}.filters>div:first-child{grid-column:auto}.tools{display:block}.pager{margin-top:10px}}
.gt-line{display:flex;gap:7px;align-items:flex-start;margin-bottom:10px}.gt-label{background:#d7f2e3;color:#146245;border-radius:6px;padding:2px 8px;font-weight:800}.gt-text{font-size:.85rem;line-height:1.45;color:#36535b;overflow-wrap:anywhere}.dataset-picker{display:flex;align-items:end;gap:20px}.dataset-picker>div{min-width:240px}.dataset-picker p{margin:0 0 10px}@media(max-width:550px){.dataset-picker{display:block}.dataset-picker>div{min-width:0}.dataset-picker p{margin:10px 0 0}}</style></head><body><div class="shell"><header class="hero"><div class="kicker">BAAI-AGENTS / SWITCH</div><h1>MCQ 标注台</h1><p>查看问题、选项及对应图像和视频。评分与备注保存到共享数据库，刷新后仍可查看。<br><a id="dataset-link" href="https://huggingface.co/datasets/BAAI-Agents/SWITCH" target="_blank" rel="noopener">数据集来源</a></p></header>
<section class="panel" aria-live="polite"><span id="access">正在确认访问权限…</span> <a id="login" href="/signin-with-chatgpt?return_to=%2F" target="_top" hidden>获授权用户登录后编辑</a></section>
<section class="panel"><div class="dataset-picker"><div><label for="dataset">数据集</label><select id="dataset"><option value="full">SWITCH-full</option><option value="basic">SWITCH-basic</option></select></div><p id="dataset-note" class="muted">选择要查看和标注的数据集。</p></div></section>
<section class="metrics"><div class="metric"><span>全部数据</span><b id="total">—</b></div><div class="metric"><span>当前筛选</span><b id="shown">—</b></div><div class="metric"><span>已评分</span><b id="rated">—</b></div><div class="metric"><span>有备注</span><b id="noted">—</b></div></section>
<section class="panel"><h2>当前筛选范围统计</h2><div class="stats"><div><h3>大类别 · task_family</h3><div class="chips" id="stat-family"></div></div><div><h3>子类 · target_form</h3><div class="chips" id="stat-form"></div></div><div><h3>分数（0–5）</h3><div class="chips" id="stat-score"></div></div></div></section>
<section class="panel"><h2>筛选与搜索</h2><div class="filters"><div><label for="search">ID / 问题 / 选项 / 备注</label><input id="search" type="search" placeholder="输入关键词"></div><div><label for="family">大类别</label><select id="family"></select></div><div><label for="form">子类</label><select id="form"></select></div><div><label for="score">分数（0–5）</label><select id="score"></select></div><button id="reset">重置</button></div></section>
<div class="tools"><div><b id="result">加载中…</b> <span class="muted">每页 20 条</span></div><div class="pager"><button id="export">导出 CSV</button><button id="prev">上一页</button><span id="page">—</span><button id="next">下一页</button></div></div>
<div class="table-box"><table><colgroup><col style="width:180px"><col style="width:140px"><col style="width:120px"><col style="width:260px"><col style="width:275px"><col style="width:185px"><col style="width:260px"><col style="width:200px"></colgroup><thead><tr><th>ID</th><th>大类别</th><th>子类</th><th>Query</th><th>Choices</th><th>官方 Ground Truth</th><th>图像 / 视频</th><th>评分与备注</th></tr></thead><tbody id="rows"><tr><td colspan="8" class="empty">正在读取 MCQ 数据…</td></tr></tbody></table></div><p class="footer" id="source-note"></p></div>
<script>
const el=id=>document.getElementById(id);let rows=[],reviews={},groundTruth={},filtered=[],page=0,canEdit=false,dataset='full',loadToken=0;const datasets={full:null,basic:null},LIMIT=20;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mediaUrl=p=>'/media/'+String(p).split('/').map(encodeURIComponent).join('/');
function media(m){if(!m?.path)return '';let url=esc(mediaUrl(m.path));return m.type==='video'?'<video controls preload="none" src="'+url+'"></video>':'<a href="'+url+'" target="_blank"><img loading="lazy" src="'+url+'" alt="数据集图像"></a>'}
function choices(r){return (r.choices||[]).map(c=>'<div class="choice"><span class="letter">'+esc(c.label)+'</span><div class="choice-content">'+esc(c.text||'')+(c.media||[]).map(media).join('')+'</div></div>').join('')}
function groundTruthCell(r){return (groundTruth[r.id]||[]).map(label=>{let c=(r.choices||[]).find(x=>x.label===label);return '<div class="gt-line"><span class="gt-label">'+esc(label)+'</span><span class="gt-text">'+esc(c?.text||((c?.media||[]).length?'对应图像/视频选项':'无文本'))+'</span></div>'}).join('')}
function item(r){let v=reviews[r.id]||{},q=String(r.question||'').replace(/\nA\.\s[\s\S]*$/,'').trim(),m=[];if(r.query_img_path)m.push({type:'image',path:r.query_img_path});if(r.query_video_path)m.push({type:'video',path:r.query_video_path});let edit=canEdit?'<label>分数（0–5）</label><input class="rating" type="number" min="0" max="5" step="any" value="'+esc(v.score??'')+'" placeholder="未评分"><label>备注</label><textarea class="note" maxlength="2000" placeholder="记录观察或问题">'+esc(v.note||'')+'</textarea><div class="status"></div>':'<label>分数（0–5）</label><div>'+(v.score==null?'未评分':esc(v.score))+'</div><label style="margin-top:12px">备注</label><div class="query">'+esc(v.note||'暂无备注')+'</div>';return '<tr data-id="'+esc(r.id)+'"><td><div class="id">'+esc(r.id)+'</div><div class="muted">#'+esc(r.question_index)+'</div></td><td><span class="tag">'+esc(r.task_family)+'</span></td><td><span class="tag">'+esc(r.target_form)+'</span><div class="muted">'+(r.output_schema?.is_multi_select?'多选':'单选')+'</div></td><td><div class="query">'+esc(q)+'</div></td><td>'+choices(r)+'</td><td>'+groundTruthCell(r)+'</td><td><div class="media">'+m.map(media).join('')+'</div></td><td class="edit">'+edit+'</td></tr>'}
function tally(fn){let c={};for(let r of filtered){let k=fn(r);c[k]=(c[k]||0)+1}return Object.entries(c).sort((a,b)=>b[1]-a[1]||String(a[0]).localeCompare(String(b[0])))}
function stats(){for(let [id,fn] of [['stat-family',r=>r.task_family||'未知'],['stat-form',r=>r.target_form||'未知'],['stat-score',r=>reviews[r.id]?.score??'未评分']])el(id).innerHTML=tally(fn).map(([k,n])=>'<span class="chip">'+esc(k)+'<b>'+n+'</b></span>').join('')||'<span class="muted">无数据</span>'}
function options(id,values,label){el(id).innerHTML='<option value="">全部'+label+'</option>'+values.map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('')}
function scoreOptions(){let old=el('score').value,values=[...new Set(rows.map(r=>reviews[r.id]?.score).filter(x=>x!=null))].sort((a,b)=>a-b);el('score').innerHTML='<option value="">全部分数</option><option value="unrated">未评分</option>'+values.map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('');el('score').value=old}
function draw(){let part=filtered.slice(page*LIMIT,(page+1)*LIMIT);el('rows').innerHTML=part.length?part.map(item).join(''):'<tr><td colspan="8" class="empty">没有符合条件的数据</td></tr>';el('result').textContent='共 '+filtered.length.toLocaleString()+' 条结果';el('page').textContent=filtered.length?(page+1)+' / '+Math.ceil(filtered.length/LIMIT):'0 / 0';el('prev').disabled=page===0;el('next').disabled=(page+1)*LIMIT>=filtered.length}
function apply(){let q=el('search').value.trim().toLowerCase(),f=el('family').value,t=el('form').value,s=el('score').value;filtered=rows.filter(r=>{let v=reviews[r.id]||{};return (!f||r.task_family===f)&&(!t||r.target_form===t)&&(!s||(s==='unrated'?v.score==null:String(v.score)===s))&&(!q||[r.id,r.question,...(r.choices||[]).map(x=>x.text),v.note].join(' ').toLowerCase().includes(q))});page=Math.min(page,Math.max(0,Math.ceil(filtered.length/LIMIT)-1));el('total').textContent=rows.length.toLocaleString();el('shown').textContent=filtered.length.toLocaleString();el('rated').textContent=rows.filter(r=>reviews[r.id]?.score!=null).length.toLocaleString();el('noted').textContent=rows.filter(r=>reviews[r.id]?.note).length.toLocaleString();stats();draw()}
async function save(tr){if(!canEdit)return;let id=tr.dataset.id,raw=tr.querySelector('.rating').value,note=tr.querySelector('.note').value,st=tr.querySelector('.status'),score=raw===''?null:Number(raw);if(score!==null&&(!Number.isFinite(score)||score<0||score>5)){st.textContent='分数需在 0–5 之间';st.className='status error';return}st.textContent='保存中…';st.className='status';try{let res=await fetch('/api/reviews/'+encodeURIComponent(id),{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify({score,note})}),data=await res.json();if(!res.ok)throw Error(data.error||'保存失败');reviews[id]=data.review;st.textContent='已保存';scoreOptions();apply()}catch(e){st.textContent=e.message;st.className='status error'}}
function exportCsv(){let data=[['dataset','id','task_family','target_form','ground_truth','score','note','updated_at']];for(let r of rows){let v=reviews[r.id]||{};data.push([dataset,r.id,r.task_family,r.target_form,(groundTruth[r.id]||[]).join(','),v.score??'',v.note??'',v.updated_at??''])}let csv=data.map(a=>a.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\r\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));a.download='switch-'+dataset+'-mcq-reviews.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
for(let id of ['search','family','form','score'])el(id).addEventListener(id==='search'?'input':'change',()=>{page=0;apply()});el('reset').onclick=()=>{for(let id of ['search','family','form','score'])el(id).value='';page=0;apply()};el('prev').onclick=()=>{page--;draw();scrollTo(0,0)};el('next').onclick=()=>{page++;draw();scrollTo(0,0)};el('export').onclick=exportCsv;el('rows').addEventListener('change',e=>{if(e.target.matches('.rating'))save(e.target.closest('tr'))});el('rows').addEventListener('focusout',e=>{if(e.target.matches('.note'))save(e.target.closest('tr'))});
function loadAnswers(text,datasetRows){
 const entries=text.trim().split(/\r?\n/).filter(Boolean).map(JSON.parse);
 if(entries.length!==datasetRows.length)throw Error('官方答案数量与 MCQ 数据不一致');
 const result={};
 for(const a of entries){
  const id=a.source_mcq_hf_1500_id,labels=a.answer_labels;
  if(typeof id!=='string'||!Array.isArray(labels)||!labels.length||result[id])throw Error('官方答案 ID 或标签重复/缺失');
  result[id]=labels.map(String);
 }
 for(const r of datasetRows){
  const valid=new Set((r.choices||[]).map(c=>c.label)),labels=result[r.id];
  if(!labels||labels.some(label=>!valid.has(label)))throw Error('官方答案与选项未能按 ID 对齐');
 }
 return result;
}
const parseRows=text=>text.trim().split(/\r?\n/).filter(Boolean).map(JSON.parse);
async function loadDataset(kind){
 if(datasets[kind])return datasets[kind];
 if(kind==='basic'){
  const response=await fetch('/api/basic-data');
  if(!response.ok)throw Error('SWITCH-basic 读取失败：HTTP '+response.status);
  const data=parseRows(await response.text()),answers={};
  for(const r of data){
   const labels=r.answer_labels,valid=new Set((r.choices||[]).map(c=>c.label));
   if(!r.id.startsWith('basic_')||answers[r.id]||!Array.isArray(labels)||!labels.length||labels.some(label=>!valid.has(label)))throw Error('SWITCH-basic 答案或 ID 校验失败');
   answers[r.id]=labels;
  }
  Object.assign(groundTruth,answers);datasets.basic=data;return data;
 }
 const [a,d]=await Promise.all([fetch('/api/data'),fetch('/api/answers')]);
 if(!a.ok)throw Error('SWITCH-full 读取失败：HTTP '+a.status);
 const data=parseRows(await a.text());
 if(!d.ok)throw Error('官方答案读取失败：HTTP '+d.status);
 Object.assign(groundTruth,loadAnswers(await d.text(),data));datasets.full=data;return data;
}
async function selectDataset(kind){
 const token=++loadToken;el('dataset-note').textContent='正在载入 '+(kind==='basic'?'SWITCH-basic':'SWITCH-full')+'…';
 try{
  const data=await loadDataset(kind);if(token!==loadToken)return;
  rows=data;dataset=kind;page=0;el('dataset').value=kind;
  for(const id of ['search','family','form','score'])el(id).value='';
  options('family',[...new Set(rows.map(r=>r.task_family))].sort(),'大类');options('form',[...new Set(rows.map(r=>r.target_form))].sort(),'子类');scoreOptions();apply();
  el('dataset-note').textContent=(kind==='basic'?'SWITCH-basic':'SWITCH-full')+' · '+rows.length.toLocaleString()+' 条 MCQ；评分与备注按记录分别保存。';
  el('source-note').innerHTML=kind==='basic'?'来源：<a href="https://huggingface.co/datasets/BAAI-Agents/SWITCH-Basic-v1-open" target="_blank" rel="noopener">SWITCH-Basic v1 公开子集</a>。题目与 Ground Truth 来自该数据集的 vqa.json；媒体仍由官方数据集提供。':'来源：<a href="https://huggingface.co/datasets/BAAI-Agents/SWITCH" target="_blank" rel="noopener">SWITCH-full MCQ public test</a>。Ground Truth 使用<a href="https://huggingface.co/datasets/BAAI-Agents/SWITCH/tree/main/restored_answers/mcq_public_test_1500_20260829" target="_blank" rel="noopener">官方恢复答案</a>；其清单标记 186 条待复核。';
  el('dataset-link').href=kind==='basic'?'https://huggingface.co/datasets/BAAI-Agents/SWITCH-Basic-v1-open':'https://huggingface.co/datasets/BAAI-Agents/SWITCH';
  const url=new URL(location.href);if(kind==='basic')url.searchParams.set('dataset','basic');else url.searchParams.delete('dataset');history.replaceState(null,'',url);el('login').href='/signin-with-chatgpt?return_to='+encodeURIComponent(url.pathname+url.search);
 }catch(e){if(token!==loadToken)return;el('dataset').value=dataset;el('dataset-note').textContent='切换失败：'+e.message;if(!rows.length){el('rows').innerHTML='<tr><td colspan="8" class="empty">'+esc(e.message)+'。请稍后重试或切换数据集。</td></tr>';el('result').textContent='加载失败'}else apply()}
}
el('dataset').addEventListener('change',e=>selectDataset(e.target.value));
async function init(){try{
 const [b,c]=await Promise.all([fetch('/api/reviews'),fetch('/api/session')]);
 if(!b.ok)throw Error('评分读取失败：HTTP '+b.status);reviews=await b.json();
 if(!c.ok)throw Error('权限检查失败');let session=await c.json();canEdit=session.canEdit;
 el('access').textContent=canEdit?'你已登录，可以编辑评分和备注。':'公开只读：无需登录即可查看数据、标准答案、评分和备注。';el('login').hidden=canEdit;
 await selectDataset(new URL(location.href).searchParams.get('dataset')==='basic'?'basic':'full');
}catch(e){el('rows').innerHTML='<tr><td colspan="8" class="empty">'+esc(e.message)+'。请稍后刷新重试。</td></tr>';el('result').textContent='加载失败'}}init();
</script></body></html>`;
const json=(v,status=200)=>Response.json(v,{status,headers:{'cache-control':'no-store'}});
function isEditor(request, env) {
  const userId = request.headers.get('oai-authenticated-user-id');
  const email = request.headers.get('oai-authenticated-user-email')?.trim().toLowerCase();
  if (!userId || !email) return false;
  if (env.EDITOR_USER_ID && userId === env.EDITOR_USER_ID) return true;
  return !!email && !!env.EDITOR_EMAILS && env.EDITOR_EMAILS.split(',').some(
    allowed => allowed.trim().toLowerCase() === email
  );
}
export default {async fetch(request,env){
  const path=new URL(request.url).pathname;
  if(path==='/')return new Response(page,{headers:{'content-type':'text/html; charset=utf-8'}});
  if(path==='/api/session')return json({canEdit:isEditor(request,env)});
  if(path==='/api/basic-data')return new Response(BASIC_DATA,{headers:{'content-type':'application/x-ndjson; charset=utf-8','cache-control':'public, max-age=3600'}});
  if(path==='/api/data'){try{let upstream=await fetch(DATA_URL);if(!upstream.ok)return json({error:'数据源暂不可用'},502);return new Response(upstream.body,{headers:{'content-type':'application/x-ndjson; charset=utf-8','cache-control':'public, max-age=3600'}})}catch{return json({error:'数据源暂不可用'},502)}}
  if(path==='/api/answers'){try{let upstream=await fetch(ANSWER_URL);if(!upstream.ok)return json({error:'官方答案暂不可用'},502);return new Response(upstream.body,{headers:{'content-type':'application/x-ndjson; charset=utf-8','cache-control':'public, max-age=3600'}})}catch{return json({error:'官方答案暂不可用'},502)}}
  if(path.startsWith('/media/')){let p=path.slice(7);if(!p||p.includes('..')||!/^[-\w./%]+$/.test(p))return new Response('Bad path',{status:400});let root=p.startsWith('basic/')?BASIC_MEDIA_ROOT:MEDIA_ROOT;if(root===BASIC_MEDIA_ROOT)p=p.slice(6);let h=new Headers();if(request.headers.has('range'))h.set('range',request.headers.get('range'));try{let upstream=await fetch(root+p,{headers:h}),out=new Headers(upstream.headers);out.set('cache-control','public, max-age=86400');out.delete('set-cookie');return new Response(upstream.body,{status:upstream.status,headers:out})}catch{return new Response('Media unavailable',{status:502})}}
  if(path==='/api/reviews'&&request.method==='GET'){if(!env.DB)return json({error:'数据库未配置'},503);try{let result=await env.DB.prepare('SELECT id, score, note, updated_at FROM reviews').all();return json(Object.fromEntries(result.results.map(r=>[r.id,r])))}catch{return json({error:'数据库暂不可用'},503)}}
  let m=path.match(/^\/api\/reviews\/(switch_mcq_\d{6}|basic_[a-z_]+_(?:img|video)2(?:txt|img|video)_\d+)$/);if(m&&request.method==='PUT'){if(!isEditor(request,env))return json({error:'仅授权用户可编辑'},403);if(!env.DB)return json({error:'数据库未配置'},503);let body;try{body=await request.json()}catch{return json({error:'JSON 格式错误'},400)}let score=body.score===null?null:Number(body.score),note=body.note;if(score!==null&&(!Number.isFinite(score)||score<0||score>5))return json({error:'分数需在 0–5 之间'},400);if(typeof note!=='string'||note.length>2000)return json({error:'备注最多 2000 字'},400);try{let review=await env.DB.prepare('INSERT INTO reviews (id, score, note, updated_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP) ON CONFLICT(id) DO UPDATE SET score=excluded.score, note=excluded.note, updated_at=CURRENT_TIMESTAMP RETURNING id, score, note, updated_at').bind(m[1],score,note).first();return json({review})}catch{return json({error:'保存失败'},503)}}
  return new Response('Not found',{status:404});
}};
