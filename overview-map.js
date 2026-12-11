import { L } from './assets/i18n.js';
const ns = 'http://www.w3.org/2000/svg';
const colors = ['#173B63', '#087F82', '#854D0E'];
const tints = ['#E8F0FB', '#E0F2F1', '#FFF4D6'];
const stations = [
  ['applicant', L('ผู้ประกอบการ', 'Operator'), L('ตอบแบบประเมิน', 'Answers form'), 'M-7 7q1-6 7-6t7 6 M3.5-5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0'],
  ['assess', L('แบบประเมิน', 'Assessment'), L('ตรวจกฎ', 'Rule check'), 'M-6-8h12v16h-12z M-3-3l1.5 1.5L1-4.5 M-3 3l1.5 1.5L1 1.5 M3-3h1 M3 3h1'],
  ['identity', L('ยืนยันตัวตน', 'Identity'), 'Digital ID', 'M0-8l7 3v4c0 5-3 8-7 9-4-1-7-4-7-9v-4z M-3 0l2 2 4-4'],
  ['hub', L('ระบบกลาง', 'Central hub'), L('สร้างคำขอย่อย', 'Splits the case'), 'M-8-7h6v5h-6z M2-7h6v5H2z M-3 3h6v5h-6z M-5-2v2h10v-2 M0 0v3'],
  ['agency', L('หน่วยงานอนุญาต', 'Agency'), L('ตรวจและพิจารณา', 'Reviews'), 'M-8-3l8-5 8 5z M-7 7h14 M-5-1v6 M0-1v6 M5-1v6'],
  ['hub-return', L('ระบบกลาง', 'Central hub'), L('บันทึกผลรายคำขอ', 'Records results'), 'M-8-7h6v5h-6z M2-7h6v5H2z M-3 3h6v5h-6z M-5-2v2h10v-2 M0 0v3'],
  ['notify', L('การแจ้งเตือน', 'Notification'), L('บอกสิ่งที่ต้องทำ', 'Says what to do'), 'M-6 4V-1a6 6 0 0 1 12 0v5l2 2h-16z M-2 8a2 2 0 0 0 4 0'],
  ['dashboard', L('หน้าติดตาม', 'Tracker'), L('สถานะรายใบ', 'Per license'), 'M-8-6h16v11H-8z M-5-2h4 M-5 1h7 M3-2h2 M-3 8h6'],
  ['worker', L('งานเบื้องหลัง', 'Background'), L('นัดตรวจ · ต่ออายุ', 'Visits · renewal'), 'M-7-5h14v12h-14z M-7-1h14 M-4-8v4 M4-8v4 M-3 3l2 2 4-4'],
];
const links = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[5,8]];
const compactLayout = [[56,44],[175,44],[294,44],[294,141],[175,141],[175,245],[56,245],[56,340],[294,340]];
const wideLayout = [[90,45],[278,45],[466,45],[654,45],[842,45],[654,152],[466,152],[278,152],[842,231]];

function el(tag, attrs, parent) {
  const node = document.createElementNS(ns, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  parent.append(node);
  return node;
}
function roundedRoute(points) {
  let d = 'M' + points[0].join(' ');
  for (let i = 1; i < points.length - 1; i++) {
    const [x,y] = points[i], prev = points[i-1], next = points[i+1];
    const r = Math.min(10, Math.hypot(x-prev[0], y-prev[1])/2, Math.hypot(x-next[0], y-next[1])/2);
    d += ' L' + (x + Math.sign(prev[0]-x)*r) + ' ' + (y + Math.sign(prev[1]-y)*r);
    d += ' Q' + x + ' ' + y + ' ' + (x + Math.sign(next[0]-x)*r) + ' ' + (y + Math.sign(next[1]-y)*r);
  }
  return d + ' L' + points.at(-1).join(' ');
}

export function mountOverviewMap(container, onSelect) {
  let compact, paths, cards, lengths, packet, previous = -1, current = 0, fraction = 0;
  const groupFor = i => i < 4 ? 0 : i < 7 ? 1 : 2;
  function draw(narrow) {
    compact = narrow;
    const pos = narrow ? compactLayout : wideLayout;
    const halfW = narrow ? 46 : 60, halfH = narrow ? 31 : 32;
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', narrow ? '0 0 350 384' : '0 0 932 280');
    svg.setAttribute('role','group');
    svg.setAttribute('aria-label',L('เส้นทางคำขอ เลือกสถานีเพื่อหยุดดูข้อมูล', 'Application route. Choose a station to stop and see its data'));
    const defs = el('defs',{},svg);
    colors.forEach((color,i) => {
      const marker = el('marker',{id:'tip-'+i,viewBox:'0 0 10 10',refX:8.5,refY:5,markerWidth:5,markerHeight:5,orient:'auto'},defs);
      el('path',{d:'M1 1 9 5 1 9Z',fill:color},marker);
    });
    paths = links.map(([a,b],i) => {
      const [x,y] = pos[a], [xx,yy] = pos[b];
      let points;
      if (y === yy) {
        const dir = Math.sign(xx-x);
        points = [[x+dir*halfW,y],[xx-dir*(halfW+2),yy]];
      } else if (x === xx) {
        points = [[x,y+halfH],[xx,yy-halfH-2]];
      } else {
        // Leave the source vertically, turn into the receiver from the side.
        points = [[x,y+halfH],[x,yy],[xx-Math.sign(xx-x)*(halfW+2),yy]];
      }
      const group = groupFor(i);
      return el('path',{d:roundedRoute(points),fill:'none',stroke:colors[group],
        'stroke-width':2.5,'stroke-linecap':'round','stroke-dasharray':i===7?'6 4':'none',
        'marker-end':'url(#tip-'+group+')','data-overview-path':i},svg);
    });
    cards = stations.map(([id,label,caption,icon],k) => {
      const i = Math.max(0,k-1), [x,y] = pos[k];
      const group = el('g',{transform:'translate('+x+' '+y+')',role:'button',tabindex:0,
        class:'station','data-overview-node':id,'data-overview-leg':i,'aria-label':label+' · '+caption},svg);
      const choose = () => onSelect(i);
      group.addEventListener('click',choose);
      group.addEventListener('keydown',event => {
        if (event.key==='Enter' || event.key===' ') { event.preventDefault(); choose(); }
      });
      const theme = k < 5 ? 0 : k < 8 ? 1 : 2;
      el('rect',{x:-halfW,y:-halfH,width:2*halfW,height:2*halfH,rx:10,fill:tints[theme],stroke:colors[theme],'stroke-width':1.1},group);
      el('path',{d:icon,transform:'translate(0 -18) scale(.72)',fill:'none',stroke:colors[theme],'stroke-width':1.8,'stroke-linecap':'round','stroke-linejoin':'round'},group);
      el('text',{'text-anchor':'middle',y:4,fill:'#242039','font-size':narrow?12:14,'font-weight':650},group).textContent=label;
      el('text',{'text-anchor':'middle',y:20,fill:'#56556b','font-size':narrow?10.5:11},group).textContent=caption;
      return group;
    });
    packet = el('g',{'data-overview-packet':'','pointer-events':'none','aria-hidden':'true'},svg);
    el('circle',{r:11,fill:'white',stroke:'none'},packet);
    el('path',{class:'parcel','stroke-width':1.6,'stroke-linejoin':'round'},packet);
    el('path',{class:'parcel-mark',fill:'none','stroke-width':1.55,'stroke-linecap':'round','stroke-linejoin':'round'},packet);
    container.replaceChildren(svg);
    lengths = paths.map(path => path.getTotalLength());
    previous = -1;
  }
  function update(index, progress) {
    current=index; fraction=progress;
    if (index !== previous) {
      const [from,to] = links[index], group=groupFor(index);
      paths.forEach((p,i) => { p.setAttribute('opacity',i===index?'1':'.53'); p.setAttribute('stroke-width',i===index?'3.7':'2.2'); });
      cards.forEach((card,k) => {
        card.classList.toggle('sending',k===from);
        card.classList.toggle('receiving',k===to);
        card.setAttribute('aria-pressed',String(k===to));
      });
      const glyph = packet.children[1], mark=packet.children[2];
      glyph.setAttribute('d', ['M-8-5.5H8v11H-8Z','M-7-6H7v10H0l-4 4V4h-3Z','M0-8 8 0 0 8-8 0Z'][group]);
      glyph.setAttribute('fill',['#ff91da','#b8fa88','#c2b1ff'][group]);
      glyph.setAttribute('stroke',colors[group]);
      mark.setAttribute('d',['M-7-4.5 0 1l7-5.5','M-4-1l2 2 4-4','M-3 0h6'][group]);
      mark.setAttribute('stroke',colors[group]);
      previous=index;
    }
    const t = Math.max(0,Math.min(1,(progress-.08)/.75));
    const point=paths[index].getPointAtLength(lengths[index]*t);
    packet.setAttribute('transform','translate('+point.x.toFixed(2)+' '+point.y.toFixed(2)+')');
  }
  draw(container.getBoundingClientRect().width<650);
  update(0,0);
  const observer = new ResizeObserver(entries => {
    const narrow = entries[0].contentRect.width<650;
    if (narrow!==compact) {draw(narrow);update(current,fraction);}
  });
  observer.observe(container);
  return {update,destroy(){observer.disconnect();}};
}
