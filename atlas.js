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
  for(const [tag,value] of [['small',n+' / 08 · '+owner],['h3',title],['p',intro],['h4','ลงมือทำ'],['p',work],['h4','สิ่งที่ส่งมอบ'],['p',artifact],['h4','เกณฑ์ตรวจรับ'],['p',check],['h4','คำถามสำหรับทีม'],['p',task],['small','แนวคิดจาก '+sources]]){
    const el=document.createElement(tag);el.textContent=value;panel.append(el);
    if(value===intro){const strip=new Image(416,122);strip.className='workflow-visual';strip.loading='lazy';strip.src='/assets/visuals/scenes/dev-'+(i+1)+'.webp';strip.alt=["มือถือ → ค้นหาปัญหา → บันทึก","บันทึก → ทางเลือก → ตรวจงาน","ทางเลือก → โครงหน้าจอ → มือถือ","หน้าจอ → โค้ด → ฐานข้อมูล","บันทึก → โค้ด → เซิร์ฟเวอร์","มือถือ → ตรวจงาน → บันทึก","โค้ด → จุดรับคำขอ → วัดผล","วัดผล → ค้นหาปัญหา → หน้าจอ"][i];panel.append(strip);const image=document.createElement('div');panel.append(image);drawPicture(image,buildPictures[i]);}
  }
}
show(0);
