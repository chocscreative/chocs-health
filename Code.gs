const OWNER='chocscreative@gmail.com';
const HEAD=['ID','Date','Category','Description','Value','Unit','Source','Recorded'];
function guard_(){
  if(Session.getEffectiveUser().getEmail().toLowerCase()!==OWNER ||
     Session.getActiveUser().getEmail().toLowerCase()!==OWNER) throw Error('Sign in to Google as '+OWNER);
}
function doGet(){guard_();return HtmlService.createHtmlOutputFromFile('Index').setTitle('Chocs Health').addMetaTag('viewport','width=device-width, initial-scale=1');}
function sheet_(){
  const props=PropertiesService.getScriptProperties();
  const id=props.getProperty('SHEET_ID');
  if(id)return SpreadsheetApp.openById(id).getSheetByName('Log');
  const book=SpreadsheetApp.create('Chocs Health | Private Log');
  const log=book.getSheets()[0].setName('Log');
  log.appendRow(HEAD).setFrozenRows(1);
  props.setProperty('SHEET_ID',book.getId());
  return log;
}
function locked_(fn){
  guard_();
  const lock=LockService.getScriptLock();
  lock.waitLock(15000);
  try{return fn(sheet_());}finally{try{SpreadsheetApp.flush();}finally{lock.releaseLock();}}
}
function getLog(){return locked_(s=>({url:s.getParent().getUrl(),rows:s.getDataRange().getValues().slice(1).map(r=>r.map(v=>v instanceof Date?v.toISOString():v))}));}
function saveLog(rows){
  if(!Array.isArray(rows)||!rows.length||rows.length>500)throw Error('Provide 1–500 entries');
  const allowed=['Food','Water','Steps','Weight','Exercise','Sleep','Medication','Calories','Protein','Fibre','Notes'];
  const clean=rows.map(r=>{
    if(!r||typeof r.id!=='string'||!/^[a-zA-Z0-9_-]{1,100}$/.test(r.id)||!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||!allowed.includes(r.category)||typeof r.text!=='string'||!r.text.trim()||r.text.length>1000||typeof r.unit!=='string'||r.unit.length>20||typeof r.source!=='string'||r.source.length>80||(r.value!==''&&(!Number.isFinite(r.value)||r.value<0)))throw Error('An entry has invalid fields');
    return [r.id,r.date,r.category,r.text,r.value,r.unit,r.source,new Date().toISOString()];
  });
  return locked_(s=>{
    const count=s.getLastRow()-1;
    const existing=new Set(count?s.getRange(2,1,count,1).getDisplayValues().flat():[]);
    const fresh=clean.filter(r=>{if(existing.has(r[0]))return false;existing.add(r[0]);return true;});
    if(fresh.length){
      const range=s.getRange(count+2,1,fresh.length,HEAD.length);
      range.setNumberFormat('@');
      range.setValues(fresh.map(r=>r.map(v=>typeof v==='string'&&/^[=+@-]/.test(v)?"'"+v:v)));
    }
    return fresh.length;
  });
}
