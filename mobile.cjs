const fs=require('fs');const path=__dirname+'/.sites-checkout/worker/page.html';let p=fs.readFileSync(path,'utf8');
p=p.replace('اسحب الجدول أفقيًا على الجوال لرؤية كل الخانات.','على الجوال تظهر إحصائيات كل لاعب كاملة داخل بطاقته.');
p=p.replace("td.className='metric '+(field==='points'?'points':'');","td.className='metric '+(field==='points'?'points':'');td.dataset.label=fields[field];");
p=p.replace('</style>',`@media(max-width:850px){
  .group,.tablewrap,#grid{min-width:0;max-width:100%}.tablewrap{overflow:visible}
  table{display:block;min-width:0;width:100%}thead{display:none}tbody{display:grid;gap:12px;padding:12px}
  tbody tr{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;padding:12px;background:#14261d;border:1px solid #34473b;border-radius:10px}
  tbody td,tbody tr:last-child td{border:0;padding:0;min-width:0}
  tbody td.rank{grid-column:1;width:auto;padding:0;align-self:center;font-size:18px}
  tbody td.name{grid-column:2 / -1;text-align:right;align-self:center;font-size:16px;overflow-wrap:anywhere}
  tbody td.metric{width:auto;text-align:center;padding:8px 2px;background:#0e1d15;border-radius:6px;font-size:17px}
  td.metric::before{content:attr(data-label);display:block;font-size:14px;font-weight:400;color:#b6c4b9;margin-bottom:5px;line-height:1.5}
  .num{width:100%;min-width:0;padding:6px 1px;font-size:16px}
  .toolbar{gap:8px}.toolbar input[type=search]{width:100%;min-width:0;flex-basis:100%}
  .toolbar button{min-width:0;font-size:14px}header .brand{letter-spacing:1px;font-size:16px}
  .stats{gap:22px}.grouphead{padding:16px}main{padding:24px 12px}
}</style>`);
fs.writeFileSync(path,p);
