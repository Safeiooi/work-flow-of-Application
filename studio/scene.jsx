import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Player} from '@remotion/player';
import {useCurrentFrame} from 'remotion';
import {cases} from 'case-data';

const duration=90, fps=24, points=[112,350,588];
function Block({x,y,z,w,h,d,top,front,side,label}) {
  const face=(width,height,background,transform)=>({position:'absolute',width,height,background,transform,backfaceVisibility:'hidden',boxShadow:'inset 0 0 0 1px #ffffff30'});
  return <div style={{position:'absolute',width:w,height:h,transformStyle:'preserve-3d',transform:`translate3d(${x}px,${y}px,${z}px)`}}>
    <div style={{...face(w,h,front,`translateZ(${d/2}px)`),display:'grid',placeItems:'center',font:'bold 24px system-ui',color:'#19303c'}}>{label}</div>
    <div style={face(d,h,side,`translateX(${w-d/2}px) rotateY(90deg)`)}/>
    <div style={face(w,d,top,`translateY(${-d/2}px) rotateX(90deg)`)}/>
  </div>;
}
function Station({index,theme,symbol,active}) {
  const b=(params)=><Block top="#f0fcfc" front={theme} side="#57697a" {...params}/>;
  return <div style={{position:'absolute',left:points[index]-36,top:95,width:72,height:75,perspective:610}}>
    <div style={{transformStyle:'preserve-3d',transform:'rotateX(-19deg) rotateY(-28deg)'}}>
      {index===0?b({x:9,y:-12,z:0,w:53,h:81,d:12,label:symbol}):
       index===1?[0,1,2].map(k=><React.Fragment key={k}>{b({x:0,y:k*21,z:0,w:67,h:14,d:39,label:'···'})}</React.Fragment>):
       [0,1].map(k=><React.Fragment key={k}>{b({x:1,y:k*28+7,z:0,w:65,h:22,d:43,label:k===0?'≡':''})}</React.Fragment>)}
    </div>
    <div style={{position:'absolute',bottom:-3,left:2,width:70,height:9,borderRadius:'50%',background:active?theme:'#778998',opacity:active?.6:.25,filter:'blur(4px)'}}/>
  </div>;
}
function Scene({example}) {
  const frame=useCurrentFrame(), step=Math.min(3,Math.floor(frame/duration));
  const route=[0,1,2,1,0], start=route[step],end=route[step+1],forward=step<2;
  const t=Math.max(0,Math.min(1,(frame%duration-7)/68)),x=points[start]+(points[end]-points[start])*t;
  const color=forward?example.theme:'#ffe497';
  return <div style={{width:'100%',height:'100%',position:'relative',overflow:'hidden',background:'radial-gradient(ellipse at 60% 80%,#344959,#192935 80%)',color:'white'}}>
    <div style={{position:'absolute',inset:'90px -80px -70px',backgroundImage:'linear-gradient(#9bbfce27 1px,transparent 1px),linear-gradient(90deg,#9bbfce27 1px,transparent 1px)',backgroundSize:'31px 31px',transform:'perspective(250px) rotateX(52deg)'}}/>
    <strong style={{position:'absolute',top:17,left:22,fontSize:19}}>{example.action}</strong>
    <span style={{position:'absolute',right:20,top:20,color,fontSize:16}}>{forward?'คำขอขาไป →':'← ผลขากลับ'}</span>
    <div style={{position:'absolute',top:165,left:112,width:476,borderTop:'2px dashed #8ea7b3'}}/>
    {example.nodes.map((name,i)=><React.Fragment key={name}><Station index={i} theme={example.theme} symbol={example.symbol} active={i===end}/><strong style={{position:'absolute',top:187,left:points[i]-95,width:190,textAlign:'center',fontSize:18}}>{name}</strong></React.Fragment>)}
    <div style={{position:'absolute',left:x-11,top:150-19*Math.sin(Math.PI*t),width:22,height:22,background:color,border:'2px solid white',borderRadius:forward?'4px':'50%',transform:'rotate(-12deg)',boxShadow:'0 0 15px '+color}}/>
    <div style={{position:'absolute',left:22,top:229,fontSize:16,color:'#eef8ff'}}>{step+1}/4 · {example.legs[step][0]}</div>
  </div>;
}
function Simulator(){
  const first=cases.find(c=>c.id===location.hash.slice(1))||cases[0];
  const [example,setCase]=useState(first), [step,setStep]=useState(0);
  const ref=useRef(null), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function inspect(i){ref.current.pause();ref.current.seekTo(i*duration);setStep(i);}
  function choose(c){inspect(0);setCase(c);history.replaceState(null,'','#'+c.id);if(!reduced)ref.current.play();}
  useEffect(()=>{const p=ref.current;const update=e=>setStep(Math.min(3,Math.floor(e.detail.frame/duration)));p.addEventListener('frameupdate',update);return()=>p.removeEventListener('frameupdate',update);},[]);
  const leg=example.legs[step];
  return <><div className="picker" aria-label="เลือกกรณีศึกษา">{cases.map(c=><button key={c.id} aria-pressed={example.id===c.id} onClick={()=>choose(c)}>{c.name}</button>)}</div>
    <img className="workflow-visual" width="416" height="122" src={'/assets/visuals/scenes/case-'+example.id+'.webp'} alt={example.nodes.join(' → ')} />
    <div className="case-grid"><div><Player ref={ref} component={Scene} inputProps={{example}} compositionWidth={700} compositionHeight={309} durationInFrames={duration*4} fps={fps} controls autoPlay={!reduced} style={{width:'100%',borderRadius:14,overflow:'hidden'}}/>
    <div className="picker hops" aria-label="หยุดดูแต่ละช่วง">{example.legs.map((l,i)=><button key={i} aria-pressed={step===i} onClick={()=>inspect(i)}>{i+1} · {l[0]}</button>)}</div></div>
    <article className="readout"><small>{example.name} · ช่วง {step+1} จาก 4</small><h2>{leg[0]}</h2><p>{leg[1]}</p><pre>{leg[2]}</pre><details key={example.id} onToggle={e=>{if(e.currentTarget.open)ref.current.pause()}}><summary>ถ้า{example.fault}</summary><p>{example.recovery}</p></details></article></div></>;
}
createRoot(document.querySelector('#simulator')).render(<Simulator/>);
