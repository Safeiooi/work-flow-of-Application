import {drawPicture,buildPictures} from './illustrations.js';
import {stages} from './build-stages.js';
const panel=document.querySelector('#chapter'), list=document.querySelector('#chapters');
const buttons=stages.map(([n,title],i)=>{
  const button=document.createElement('button');button.textContent=n+'  '+title;
  button.onclick=()=>{show(i);if(matchMedia('(max-width:680px)').matches)panel.scrollIntoView({block:'start'});};
  list.append(button);return button;
});
function show(i){
  const [n,title,owner,intro,work,artifact,check,task,sources]=stages[i];
  buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));panel.replaceChildren();
  for(const [tag,value] of [['small',n+' / 08 · '+owner],['h3',title],['p',intro],['h4','ลงมือทำ'],['p',work],['h4','สิ่งที่ส่งมอบ'],['p',artifact],['h4','เกณฑ์ตรวจรับ'],['p',check],['h4','คำถามที่ต้องตกลงร่วมกัน'],['p',task],['small','อ้างอิง '+sources]]){
    const el=document.createElement(tag);el.textContent=value;panel.append(el);
    if(value===intro){const image=document.createElement('div');panel.append(image);drawPicture(image,buildPictures[i]);}
  }
}
show(0);
