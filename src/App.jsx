import { useState, useEffect, useRef, useMemo } from "react";

const MECHS = {
  site:  { img:"/mechs/scout.png",    label:"SCOUT",    full:"WEBSITE",   desc:"Fast, agile, minimal", price:"£2.5–5K", hp:120, cls:"Light" },
  dash:  { img:"/mechs/sentinel.png", label:"SENTINEL", full:"DASHBOARD", desc:"Balanced command droid", price:"£3–6K", hp:240, cls:"Medium" },
  cmd:   { img:"/mechs/warden.png",   label:"WARDEN",   full:"COMMAND",   desc:"Heavy operations tank", price:"£5–10K", hp:480, cls:"Heavy" },
  full:  { img:"/mechs/titan.png",    label:"TITAN",    full:"FULL OS",   desc:"The complete colossus", price:"£8–15K", hp:960, cls:"Titan" },
};

const ENGINES = [
  { id:"email", label:"EMAIL", full:"Email Engine", pwr:15 },
  { id:"ads", label:"ADS", full:"Ad Pipeline", pwr:20 },
  { id:"workflows", label:"N8N", full:"Workflows", pwr:12 },
  { id:"content", label:"CNTNT", full:"Content Factory", pwr:18 },
  { id:"leads", label:"LEADS", full:"Lead Routing", pwr:14 },
  { id:"feedback", label:"LOOP", full:"Perf Loop", pwr:16 },
];

const KITS = [
  { id:"darkops", label:"DARK OPS", accent:"#06B6D4", filter:"hue-rotate(150deg)", tag:"Tactical" },
  { id:"neon", label:"NEON", accent:"#FF3366", filter:"hue-rotate(300deg)", tag:"Electric" },
  { id:"forge", label:"FORGE", accent:"#D97706", filter:"hue-rotate(0deg)", tag:"Industrial" },
  { id:"minimal", label:"SHOWROOM", accent:"#888", filter:"saturate(0) brightness(0.8) contrast(1.3)", tag:"Luxury" },
  { id:"custom", label:"CUSTOM", accent:"#F59E0B", filter:"hue-rotate(0deg)", tag:"Yours" },
];

const PAINTS = [
  { hex:"#F59E0B", rot:"0deg" },
  { hex:"#EF4444", rot:"330deg" },
  { hex:"#3B82F6", rot:"195deg" },
  { hex:"#10B981", rot:"120deg" },
  { hex:"#8B5CF6", rot:"250deg" },
  { hex:"#EC4899", rot:"310deg" },
  { hex:"#06B6D4", rot:"155deg" },
  { hex:"#F97316", rot:"350deg" },
  { hex:"#14B8A6", rot:"140deg" },
  { hex:"#6366F1", rot:"220deg" },
  { hex:"#D946EF", rot:"275deg" },
  { hex:"#0EA5E9", rot:"170deg" },
];

const A = "#F59E0B";

export default function CustomRig() {
  const [step,setStep]=useState(0);
  const [chassis,setChassis]=useState(null);
  const [engines,setEngines]=useState([]);
  const [kit,setKit]=useState(null);
  const [paint,setPaint]=useState(null);
  const [entered,setEntered]=useState(false);
  const [flicker,setFlicker]=useState(false);
  const [mechKey,setMechKey]=useState(0);
  const [contactOpen,setContactOpen]=useState(false);
  const [form,setForm]=useState({name:"",email:"",biz:"",msg:""});
  const [submitted,setSubmitted]=useState(false);
  const [sparks,setSparks]=useState([]);
  const sid=useRef(0);

  const mech=chassis?MECHS[chassis]:null;
  const kitData=kit?KITS.find(k=>k.id===kit):null;
  const paintData=paint?PAINTS.find(p=>p.hex===paint):null;
  const accent=paint||kitData?.accent||A;
  const totalPwr=engines.reduce((s,id)=>s+(ENGINES.find(e=>e.id===id)?.pwr||0),0);

  // Build the CSS filter for the mech image
  const mechFilter = useMemo(()=>{
    if(paintData) return `hue-rotate(${paintData.rot})`;
    if(kitData) return kitData.filter;
    return "hue-rotate(0deg)";
  },[kitData,paintData]);

  useEffect(()=>{
    const l=document.createElement("link");
    l.href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;700;900&family=IBM+Plex+Mono:wght@400;500;600;700&family=Chakra+Petch:wght@300;400;600;700&display=swap";
    l.rel="stylesheet";document.head.appendChild(l);
  },[]);

  const fire=(n=8)=>{const s=Array.from({length:n},()=>({id:sid.current++,x:44+Math.random()*12,y:15+Math.random()*30,vx:(Math.random()-.5)*6,vy:-Math.random()*4-1}));setSparks(p=>[...p,...s]);setTimeout(()=>setSparks(p=>p.filter(x=>!s.includes(x))),1200)};
  const hFlick=()=>{setFlicker(true);setTimeout(()=>setFlicker(false),100)};

  const pickChassis=(id)=>{setChassis(id);setMechKey(k=>k+1);fire(20);hFlick()};
  const togEngine=(id)=>{setEngines(p=>p.includes(id)?p.filter(e=>e!==id):[...p,id]);fire(8);hFlick()};
  const pickKit=(id)=>{setKit(id);setPaint(null);fire(15);hFlick()};
  const pickPaint=(hex)=>{setPaint(hex);fire(10);hFlick()};
  const next=()=>{setStep(p=>Math.min(p+1,5));fire(12);hFlick()};
  const back=()=>{setStep(p=>Math.max(p-1,1));hFlick()};
  const enter=()=>{setEntered(true);setTimeout(()=>setStep(1),800)};

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;700;900&family=IBM+Plex+Mono:wght@400;500;600;700&family=Chakra+Petch:wght@300;400;600;700&display=swap');
    *{box-sizing:border-box;margin:0;padding:0}
    body{overflow:hidden;width:100vw;height:100vh;background:#050508;font-family:'Chakra Petch',sans-serif}
    #root{width:100%;height:100%}
    ::selection{background:#F59E0B40}

    @keyframes scanH{0%{top:-5%}100%{top:105%}}
    @keyframes sparkF{0%{opacity:1;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(var(--sx),var(--sy)) scale(0)}}
    @keyframes slideU{from{transform:translateY(60px);opacity:0}to{transform:translateY(0);opacity:1}}
    @keyframes fadeI{from{opacity:0}to{opacity:1}}
    @keyframes breath{0%,100%{opacity:.15}50%{opacity:.4}}
    @keyframes doorO{0%{transform:scaleY(1)}100%{transform:scaleY(0)}}
    @keyframes projPulse{0%,100%{opacity:.3}50%{opacity:.7}}
    @keyframes statI{from{transform:translateX(-15px);opacity:0}to{transform:translateX(0);opacity:1}}

    /* Hologram materialize */
    @keyframes holoReveal{
      0%{clip-path:inset(100% 0 0 0);opacity:0;filter:brightness(3) blur(4px)}
      30%{opacity:1;filter:brightness(2) blur(2px)}
      60%{filter:brightness(1.3) blur(0px)}
      100%{clip-path:inset(0 0 0 0);opacity:1;filter:brightness(1) blur(0)}
    }
    @keyframes holoScanReveal{
      0%{top:100%}
      100%{top:-5%}
    }

    /* Persistent hologram glitch */
    @keyframes holoGlitch{
      0%,92%,100%{transform:translate(0,0);opacity:.95}
      93%{transform:translate(-4px,1px);opacity:.7}
      94%{transform:translate(3px,-1px);opacity:.9}
      95%{transform:translate(-2px,0);opacity:.6;clip-path:inset(20% 0 30% 0)}
      96%{transform:translate(4px,1px);opacity:.85;clip-path:inset(0)}
      97%{transform:translate(0,-2px);opacity:.95}
    }

    /* RGB split for glitch */
    @keyframes rgbSplit{
      0%,90%,100%{text-shadow:none}
      93%{text-shadow:-2px 0 #ff0000,2px 0 #00ffff}
      96%{text-shadow:2px 0 #ff0000,-2px 0 #00ffff}
    }

    /* Hologram flicker */
    @keyframes holoFlicker{
      0%,100%{opacity:.92}
      47%{opacity:.92}
      48%{opacity:.6}
      49%{opacity:.92}
      73%{opacity:.92}
      74%{opacity:.75}
      75%{opacity:.92}
    }

    /* Float */
    @keyframes holoFloat{
      0%,100%{transform:translateY(0)}
      50%{transform:translateY(-8px)}
    }

    /* Scan sweep on mech */
    @keyframes mechScan{
      0%{top:-10%;opacity:0}
      10%{opacity:1}
      90%{opacity:1}
      100%{top:110%;opacity:0}
    }

    /* Engine module dock */
    @keyframes dockIn{from{opacity:0;transform:scale(0.3) translateY(10px)}to{opacity:1;transform:scale(1) translateY(0)}}
  `;

  return(<>
    <style>{css}</style>
    <div style={{width:"100vw",height:"100vh",background:"#050508",position:"relative",overflow:"hidden",color:"#D0D0D0"}}>

      {/* ═══ WORKSHOP ENVIRONMENT (CONSTANT) ═══ */}

      {/* Grid floor */}
      <div style={{position:"absolute",bottom:0,left:0,right:0,height:"50%",zIndex:0}}>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(180deg,transparent 0%,#050508 40%)",zIndex:1}}/>
        <div style={{position:"absolute",inset:0,backgroundImage:`linear-gradient(${A}05 1px,transparent 1px),linear-gradient(90deg,${A}05 1px,transparent 1px)`,backgroundSize:"45px 45px",transform:"perspective(500px) rotateX(60deg)",transformOrigin:"bottom",opacity:.6}}/>
      </div>

      {/* Workshop particles */}
      {Array.from({length:22}).map((_,i)=>(
        <div key={`wp${i}`} style={{position:"absolute",left:`${Math.random()*100}%`,top:`${Math.random()*75}%`,width:1.5,height:1.5,borderRadius:"50%",background:A,opacity:Math.random()*.1+.02,animation:`breath ${4+Math.random()*6}s infinite`,animationDelay:`${-Math.random()*6}s`,zIndex:1}}/>
      ))}

      {/* Workshop scanline */}
      <div style={{position:"absolute",inset:0,zIndex:44,pointerEvents:"none",overflow:"hidden"}}>
        <div style={{position:"absolute",left:0,right:0,height:"1px",background:`linear-gradient(90deg,transparent,${A}08,transparent)`,animation:"scanH 6s linear infinite"}}/>
      </div>

      {/* Vignette */}
      <div style={{position:"absolute",inset:0,zIndex:45,pointerEvents:"none",background:"radial-gradient(ellipse at center,transparent 30%,#050508 100%)"}}/>

      {/* Sparks */}
      {sparks.map(s=>(
        <div key={s.id} style={{position:"absolute",left:`${s.x}%`,top:`${s.y}%`,width:3,height:3,borderRadius:"50%",background:accent,boxShadow:`0 0 8px ${accent}`,animation:"sparkF 1s ease-out forwards","--sx":`${s.vx*50}px`,"--sy":`${s.vy*50}px`,zIndex:90}}/>
      ))}

      {/* ═══ HUD ═══ */}
      <div style={{position:"absolute",inset:0,zIndex:70,pointerEvents:"none",opacity:flicker?.35:1,transition:"opacity .05s"}}>
        {/* Top */}
        <div style={{position:"absolute",top:0,left:0,right:0,padding:"14px 28px",display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:`1px solid ${A}08`,background:"#050508DD",backdropFilter:"blur(8px)"}}>
          <div style={{display:"flex",alignItems:"center",gap:10,pointerEvents:"auto"}}>
            <div style={{width:8,height:8,background:A,transform:"rotate(45deg)"}}/>
            <span style={{fontFamily:"'Orbitron'",fontWeight:900,fontSize:15,letterSpacing:4,animation:"rgbSplit 8s infinite"}}>CUSTOM<span style={{color:A}}>RIG</span></span>
            <span style={{fontFamily:"'IBM Plex Mono'",fontSize:8,color:"#333",letterSpacing:2}}>BUILD STATION</span>
          </div>
          {step>0&&step<=5&&<div style={{fontFamily:"'IBM Plex Mono'",fontSize:9,letterSpacing:2,display:"flex",gap:3}}>
            {["FRAME","ENGINE","ARMOR","PAINT","DONE"].map((s2,i)=>(
              <span key={s2} style={{color:i+1<step?A:i+1===step?"#fff":"#2A2A2A"}}>{s2}{i<4?" · ":""}</span>
            ))}
          </div>}
        </div>
        {/* Bottom */}
        {step>0&&<div style={{position:"absolute",bottom:0,left:0,right:0,padding:"10px 28px",borderTop:`1px solid ${A}08`,background:"#050508DD",backdropFilter:"blur(8px)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{display:"flex",gap:20,fontFamily:"'IBM Plex Mono'",fontSize:9,letterSpacing:1}}>
            <span style={{color:"#444"}}>FRAME <span style={{color:chassis?A:"#222"}}>{mech?.label||"—"}</span></span>
            <span style={{color:"#444"}}>MODS <span style={{color:engines.length?A:"#222"}}>{engines.length}</span></span>
            <span style={{color:"#444"}}>ARMOR <span style={{color:kit?accent:"#222"}}>{kitData?.label||"—"}</span></span>
            <span style={{color:"#444"}}>PWR <span style={{color:A}}>{totalPwr+(mech?.hp||0)}</span></span>
          </div>
          <span style={{fontFamily:"'IBM Plex Mono'",fontSize:8,color:"#222",letterSpacing:2}}>HOLOGRAPHIC PROJECTION</span>
        </div>}
        {/* Corners */}
        {[[0,0],[1,0],[0,1],[1,1]].map(([x,y],i)=>(
          <div key={i} style={{position:"absolute",[y?"bottom":"top"]:14,[x?"right":"left"]:14,width:14,height:14,borderTop:!y?`1px solid ${A}10`:"none",borderBottom:y?`1px solid ${A}10`:"none",borderLeft:!x?`1px solid ${A}10`:"none",borderRight:x?`1px solid ${A}10`:"none"}}/>
        ))}
      </div>

      {/* ═══ ENTRANCE ═══ */}
      {step===0&&(
        <div style={{position:"absolute",inset:0,zIndex:80,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",opacity:entered?0:1,transition:"opacity .6s"}}>
          {entered&&<div style={{position:"absolute",inset:0,background:"#050508",zIndex:90,transformOrigin:"top",animation:"doorO .8s ease-in-out forwards"}}/>}
          <div style={{textAlign:"center",animation:"fadeI 1.5s ease"}}>
            <div style={{fontFamily:"'Orbitron'",fontSize:"clamp(28px,5.5vw,56px)",fontWeight:900,letterSpacing:6,marginBottom:6,animation:"rgbSplit 5s infinite"}}>CUSTOM<span style={{color:A}}>RIG</span></div>
            <div style={{fontFamily:"'IBM Plex Mono'",fontSize:10,letterSpacing:8,color:"#333",marginBottom:48}}>DESIGN & AUTOMATION WORKSHOP</div>
            <button onClick={enter} style={{background:"transparent",border:`1px solid ${A}`,color:A,padding:"16px 48px",cursor:"pointer",pointerEvents:"auto",fontFamily:"'Orbitron'",fontSize:13,fontWeight:700,letterSpacing:6,transition:"all .3s"}}
              onMouseEnter={e=>{e.currentTarget.style.background=A;e.currentTarget.style.color="#050508";e.currentTarget.style.boxShadow=`0 0 50px ${A}30`}}
              onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color=A;e.currentTarget.style.boxShadow="none"}}
            >ENTER WORKSHOP</button>
          </div>
        </div>
      )}

      {/* ═══ MECH HOLOGRAM ═══ */}
      {step>=1&&(
        <div style={{position:"absolute",top:0,left:"50%",transform:"translateX(-50%)",width:380,height:"calc(100vh - 240px)",zIndex:10,display:"flex",alignItems:"center",justifyContent:"center"}}>

          {/* Projection base glow */}
          <div style={{position:"absolute",bottom:0,left:"50%",transform:"translateX(-50%)",width:250,height:8,borderRadius:"50%",background:`radial-gradient(ellipse,${accent}30,transparent)`,animation:"projPulse 3s infinite",transition:"background 1s"}}/>
          <div style={{position:"absolute",bottom:8,left:"50%",transform:"translateX(-50%)",width:180,height:2,background:`linear-gradient(90deg,transparent,${accent}30,transparent)`,transition:"background 1s"}}/>

          {chassis ? (
            <div key={mechKey} style={{position:"relative",width:"100%",maxWidth:300,animation:"holoFloat 5s ease-in-out infinite"}}>

              {/* The mech image */}
              <div style={{position:"relative",animation:"holoReveal 1.2s cubic-bezier(.16,1,.3,1) forwards"}}>
                <img
                  src={mech.img}
                  alt={mech.label}
                  style={{
                    width:"100%",height:"auto",display:"block",
                    filter:`${mechFilter} drop-shadow(0 0 20px ${accent}40)`,
                    animation:"holoGlitch 6s infinite, holoFlicker 4s infinite",
                    transition:"filter 1s ease",
                  }}
                />

                {/* Hologram scan line sweeping over mech */}
                <div style={{position:"absolute",left:0,right:0,height:3,background:`linear-gradient(180deg,transparent,${accent}40,transparent)`,animation:"mechScan 3s linear infinite",pointerEvents:"none",zIndex:2}}/>

                {/* Subtle RGB split overlay (duplicate image offset) */}
                <img
                  src={mech.img}
                  alt=""
                  style={{
                    position:"absolute",top:0,left:0,width:"100%",height:"auto",
                    filter:`${mechFilter} brightness(0.5)`,
                    mixBlendMode:"screen",
                    opacity:0.15,
                    transform:"translateX(2px)",
                    animation:"holoGlitch 6s infinite",
                    pointerEvents:"none",
                    transition:"filter 1s ease",
                  }}
                />

                {/* Horizontal glitch slices */}
                <div style={{position:"absolute",inset:0,pointerEvents:"none",overflow:"hidden"}}>
                  {[20,35,55,72].map(pct=>(
                    <div key={pct} style={{
                      position:"absolute",top:`${pct}%`,left:0,right:0,height:2,
                      background:`${accent}10`,
                      animation:`holoGlitch 6s infinite`,
                      animationDelay:`${pct*0.02}s`,
                    }}/>
                  ))}
                </div>
              </div>

              {/* Mech label */}
              <div style={{textAlign:"center",marginTop:8,animation:"fadeI .8s ease .8s both"}}>
                <div style={{fontFamily:"'Orbitron'",fontSize:14,fontWeight:900,color:accent,letterSpacing:4,textShadow:`0 0 20px ${accent}40`,transition:"all .8s",animation:"rgbSplit 8s infinite"}}>{mech.label}</div>
                <div style={{fontFamily:"'IBM Plex Mono'",fontSize:9,color:"#555",letterSpacing:2,marginTop:2}}>{mech.hp} HP · {mech.cls} CLASS · {mech.full}</div>
              </div>

              {/* Engine modules floating around mech */}
              {engines.map((eid,i)=>{
                const eng=ENGINES.find(e=>e.id===eid);
                const angle=-90+(i/(Math.max(engines.length,1)))*360;
                const rad=angle*Math.PI/180;
                const rx=160,ry=80;
                return(
                  <div key={eid} style={{
                    position:"absolute",
                    top:`calc(45% + ${Math.sin(rad)*ry}px)`,
                    left:`calc(50% + ${Math.cos(rad)*rx}px)`,
                    transform:"translate(-50%,-50%)",
                    animation:`dockIn .5s cubic-bezier(.16,1,.3,1) ${i*0.08}s both`,
                    zIndex:5,
                  }}>
                    <div style={{
                      padding:"4px 8px",background:`${accent}10`,border:`1px solid ${accent}35`,
                      borderRadius:2,backdropFilter:"blur(4px)",
                      fontFamily:"'IBM Plex Mono'",fontSize:7,fontWeight:700,
                      color:accent,letterSpacing:1,whiteSpace:"nowrap",
                      boxShadow:`0 0 10px ${accent}15`,
                      transition:"all .8s",
                    }}>
                      {eng.label} <span style={{opacity:.5}}>+{eng.pwr}</span>
                    </div>
                    {/* Connection line to mech center */}
                    <div style={{
                      position:"absolute",top:"50%",
                      [Math.cos(rad)>0?"right":"left"]:"100%",
                      width:20,height:1,
                      background:`linear-gradient(${Math.cos(rad)>0?"90deg":"270deg"},${accent}30,transparent)`,
                      transition:"background .8s",
                    }}/>
                  </div>
                );
              })}
            </div>
          ):(
            <div style={{textAlign:"center"}}>
              <div style={{width:120,height:180,border:`1px dashed ${A}12`,borderRadius:4,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px",animation:"breath 3s infinite"}}>
                <span style={{fontFamily:"'Orbitron'",fontSize:36,color:"#1A1A1A"}}>?</span>
              </div>
              <div style={{fontFamily:"'IBM Plex Mono'",fontSize:10,color:"#2A2A2A",letterSpacing:3}}>AWAITING FRAME SELECTION</div>
            </div>
          )}
        </div>
      )}

      {/* ═══ STEP PANELS ═══ */}
      {step>=1&&(
        <div style={{position:"absolute",bottom:48,left:0,right:0,zIndex:60,padding:"0 24px",pointerEvents:"auto"}}>

          {/* STEP 1: CHASSIS */}
          {step===1&&(
            <div style={{animation:"slideU .5s ease"}}>
              <div style={{textAlign:"center",marginBottom:14}}>
                <div style={{fontFamily:"'Orbitron'",fontSize:10,letterSpacing:6,color:A,marginBottom:4}}>STEP 01</div>
                <div style={{fontFamily:"'Orbitron'",fontSize:20,fontWeight:900,letterSpacing:3}}>SELECT FRAME</div>
              </div>
              <div style={{display:"flex",gap:10,justifyContent:"center",maxWidth:800,margin:"0 auto"}}>
                {Object.entries(MECHS).map(([id,m])=>(
                  <div key={id} onClick={()=>pickChassis(id)} style={{
                    flex:1,padding:"14px 10px",textAlign:"center",
                    background:chassis===id?`${A}08`:"#0A0A12CC",
                    border:`1px solid ${chassis===id?A:"#181818"}`,
                    borderRadius:2,cursor:"pointer",transition:"all .3s",
                    backdropFilter:"blur(8px)",position:"relative",overflow:"hidden",
                  }}
                    onMouseEnter={e=>{if(chassis!==id)e.currentTarget.style.borderColor=A+"40"}}
                    onMouseLeave={e=>{if(chassis!==id)e.currentTarget.style.borderColor="#181818"}}
                  >
                    {chassis===id&&<div style={{position:"absolute",top:0,left:0,right:0,height:2,background:A}}/>}
                    <div style={{fontFamily:"'Orbitron'",fontSize:13,fontWeight:900,letterSpacing:2,color:chassis===id?A:"#555",marginBottom:2,transition:"color .3s"}}>{m.label}</div>
                    <div style={{fontFamily:"'IBM Plex Mono'",fontSize:9,color:"#444",marginBottom:4}}>{m.full}</div>
                    <div style={{fontSize:11,color:"#444",marginBottom:6}}>{m.desc}</div>
                    <div style={{fontFamily:"'IBM Plex Mono'",fontSize:8,color:"#333",marginBottom:6}}>HP {m.hp} · {m.cls}</div>
                    <div style={{fontFamily:"'Orbitron'",fontSize:12,fontWeight:700,color:chassis===id?A:"#3A3A3A",transition:"color .3s"}}>{m.price}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: ENGINES */}
          {step===2&&(
            <div style={{animation:"slideU .5s ease"}}>
              <div style={{textAlign:"center",marginBottom:14}}>
                <div style={{fontFamily:"'Orbitron'",fontSize:10,letterSpacing:6,color:A,marginBottom:4}}>STEP 02</div>
                <div style={{fontFamily:"'Orbitron'",fontSize:20,fontWeight:900,letterSpacing:3}}>INSTALL MODULES</div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,maxWidth:640,margin:"0 auto"}}>
                {ENGINES.map(e=>(
                  <div key={e.id} onClick={()=>togEngine(e.id)} style={{
                    padding:"12px",background:engines.includes(e.id)?`${A}08`:"#0A0A12CC",
                    border:`1px solid ${engines.includes(e.id)?A:"#181818"}`,
                    borderRadius:2,cursor:"pointer",transition:"all .3s",position:"relative",overflow:"hidden",
                    backdropFilter:"blur(8px)",
                  }}
                    onMouseEnter={e2=>{if(!engines.includes(e.id))e2.currentTarget.style.borderColor=A+"40"}}
                    onMouseLeave={e2=>{if(!engines.includes(e.id))e2.currentTarget.style.borderColor="#181818"}}
                  >
                    {engines.includes(e.id)&&<div style={{position:"absolute",top:0,left:0,right:0,height:2,background:A}}/>}
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}>
                      <span style={{fontFamily:"'Orbitron'",fontSize:9,fontWeight:700,color:engines.includes(e.id)?A:"#555",transition:"color .3s"}}>{e.full}</span>
                      <span style={{fontFamily:"'IBM Plex Mono'",fontSize:8,color:A}}>+{e.pwr}</span>
                    </div>
                  </div>
                ))}
              </div>
              {engines.length>0&&<div style={{textAlign:"center",marginTop:10,fontFamily:"'IBM Plex Mono'",fontSize:10,color:A,letterSpacing:2}}>TOTAL POWER: {totalPwr} · {engines.length} SYSTEM{engines.length>1?"S":""} ONLINE</div>}
            </div>
          )}

          {/* STEP 3: ARMOR/KIT */}
          {step===3&&(
            <div style={{animation:"slideU .5s ease"}}>
              <div style={{textAlign:"center",marginBottom:16}}>
                <div style={{fontFamily:"'Orbitron'",fontSize:10,letterSpacing:6,color:A,marginBottom:4}}>STEP 03</div>
                <div style={{fontFamily:"'Orbitron'",fontSize:20,fontWeight:900,letterSpacing:3}}>APPLY ARMOR</div>
                <div style={{fontFamily:"'IBM Plex Mono'",fontSize:9,color:"#444",marginTop:4}}>Watch the hologram shift</div>
              </div>
              <div style={{display:"flex",gap:12,justifyContent:"center",maxWidth:700,margin:"0 auto"}}>
                {KITS.map(k=>(
                  <div key={k.id} onClick={()=>pickKit(k.id)} style={{
                    flex:1,padding:"16px 10px",textAlign:"center",
                    background:kit===k.id?`${k.accent}08`:"#0A0A12CC",
                    border:`2px solid ${kit===k.id?k.accent:"#181818"}`,
                    borderRadius:2,cursor:"pointer",transition:"all .4s",
                    boxShadow:kit===k.id?`0 0 25px ${k.accent}20,inset 0 0 20px ${k.accent}05`:"none",
                    backdropFilter:"blur(8px)",
                  }}
                    onMouseEnter={e=>{if(kit!==k.id)e.currentTarget.style.borderColor=k.accent+"40"}}
                    onMouseLeave={e=>{if(kit!==k.id)e.currentTarget.style.borderColor="#181818"}}
                  >
                    <div style={{width:20,height:20,borderRadius:"50%",background:k.accent,margin:"0 auto 8px",boxShadow:`0 0 12px ${k.accent}40`,transition:"box-shadow .4s"}}/>
                    <div style={{fontFamily:"'Orbitron'",fontSize:11,fontWeight:700,letterSpacing:2,color:kit===k.id?k.accent:"#555",transition:"color .3s"}}>{k.label}</div>
                    <div style={{fontFamily:"'IBM Plex Mono'",fontSize:8,color:"#444",marginTop:2}}>{k.tag}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: PAINT */}
          {step===4&&(
            <div style={{animation:"slideU .5s ease"}}>
              <div style={{textAlign:"center",marginBottom:16}}>
                <div style={{fontFamily:"'Orbitron'",fontSize:10,letterSpacing:6,color:A,marginBottom:4}}>STEP 04</div>
                <div style={{fontFamily:"'Orbitron'",fontSize:20,fontWeight:900,letterSpacing:3}}>PAINT JOB</div>
              </div>
              <div style={{display:"flex",flexWrap:"wrap",gap:14,justifyContent:"center",maxWidth:440,margin:"0 auto"}}>
                {PAINTS.map(p=>(
                  <div key={p.hex} onClick={()=>pickPaint(p.hex)} style={{
                    width:40,height:40,borderRadius:"50%",background:p.hex,cursor:"pointer",
                    border:paint===p.hex?"3px solid #fff":"3px solid transparent",
                    boxShadow:paint===p.hex?`0 0 20px ${p.hex}50`:"none",
                    transition:"all .3s",transform:paint===p.hex?"scale(1.25)":"scale(1)",
                  }}/>
                ))}
              </div>
            </div>
          )}

          {/* STEP 5: COMPLETE */}
          {step===5&&(
            <div style={{animation:"slideU .6s ease"}}>
              <div style={{textAlign:"center",marginBottom:14}}>
                <div style={{fontFamily:"'Orbitron'",fontSize:10,letterSpacing:6,color:accent,animation:"rgbSplit 4s infinite"}}>BUILD COMPLETE</div>
                <div style={{fontFamily:"'Orbitron'",fontSize:20,fontWeight:900,letterSpacing:3,marginTop:4}}>YOUR RIG</div>
              </div>
              <div style={{maxWidth:520,margin:"0 auto",background:"#0A0A12DD",backdropFilter:"blur(12px)",border:`1px solid ${accent}15`,borderRadius:2,overflow:"hidden"}}>
                <div style={{height:2,background:`linear-gradient(90deg,transparent,${accent},transparent)`}}/>
                {[["FRAME",`${mech?.label} (${mech?.full})`,`${mech?.hp} HP`],["MODULES",engines.map(e=>ENGINES.find(o=>o.id===e)?.label).join(" · ")||"NONE",`+${totalPwr}`],["ARMOR",kitData?.label||"DEFAULT",""],["PAINT",paint||"STOCK",""],["TOTAL PWR",`${totalPwr+(mech?.hp||0)}`,""],["EST.",mech?.price||"—",""]].map(([l,v,x],i)=>(
                  <div key={l} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 18px",borderBottom:i<5?`1px solid ${accent}08`:"none",animation:`statI .4s ease ${i*.06}s both`}}>
                    <span style={{fontFamily:"'IBM Plex Mono'",fontSize:9,color:"#444",letterSpacing:2}}>{l}</span>
                    <div style={{display:"flex",gap:8,alignItems:"center"}}>
                      {x&&<span style={{fontFamily:"'IBM Plex Mono'",fontSize:8,color:accent}}>{x}</span>}
                      <span style={{fontFamily:"'Orbitron'",fontSize:11,fontWeight:700,color:"#D0D0D0"}}>{v}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{textAlign:"center",marginTop:14}}>
                <button onClick={()=>setContactOpen(true)} style={{background:accent,color:"#050508",border:"none",padding:"12px 36px",borderRadius:2,cursor:"pointer",fontFamily:"'Orbitron'",fontSize:11,fontWeight:700,letterSpacing:4,boxShadow:`0 0 30px ${accent}25`,transition:"all .3s"}}
                  onMouseEnter={e=>e.currentTarget.style.boxShadow=`0 0 50px ${accent}40`}
                  onMouseLeave={e=>e.currentTarget.style.boxShadow=`0 0 30px ${accent}25`}
                >REQUEST THIS BUILD</button>
              </div>
            </div>
          )}

          {/* Nav */}
          {step>=1&&step<=4&&(
            <div style={{display:"flex",justifyContent:"center",gap:14,marginTop:14}}>
              {step>1&&<button onClick={back} style={{background:"transparent",border:"1px solid #222",color:"#555",padding:"10px 24px",fontFamily:"'IBM Plex Mono'",fontSize:10,letterSpacing:2,cursor:"pointer"}}>← BACK</button>}
              <button onClick={next} style={{background:`${A}12`,border:`1px solid ${A}`,color:A,padding:"10px 24px",fontFamily:"'Orbitron'",fontSize:11,fontWeight:700,letterSpacing:3,cursor:"pointer",transition:"all .3s"}}
                onMouseEnter={e=>{e.currentTarget.style.background=A;e.currentTarget.style.color="#050508"}}
                onMouseLeave={e=>{e.currentTarget.style.background=`${A}12`;e.currentTarget.style.color=A}}
              >NEXT →</button>
            </div>
          )}
        </div>
      )}

      {/* ═══ CONTACT ═══ */}
      {contactOpen&&(
        <div style={{position:"absolute",inset:0,zIndex:200,background:"#050508E8",backdropFilter:"blur(16px)",display:"flex",alignItems:"center",justifyContent:"center",animation:"fadeI .3s"}}>
          <div style={{width:400,background:"#0A0A12",border:`1px solid ${accent}20`,borderRadius:2,overflow:"hidden"}}>
            <div style={{height:2,background:`linear-gradient(90deg,transparent,${accent},transparent)`}}/>
            <div style={{padding:24}}>
              <div style={{fontFamily:"'Orbitron'",fontSize:14,fontWeight:900,letterSpacing:3,marginBottom:3}}>REQUEST BUILD</div>
              <div style={{fontFamily:"'IBM Plex Mono'",fontSize:8,color:"#444",letterSpacing:2,marginBottom:18}}>24HR RESPONSE</div>
              <div style={{display:"flex",flexDirection:"column",gap:10}}>
                {[["name","NAME"],["email","EMAIL"],["biz","BUSINESS"]].map(([k,p])=>(
                  <input key={k} value={form[k]} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} placeholder={p}
                    style={{background:"#111",border:"1px solid #1A1A1A",padding:"10px 14px",color:"#D0D0D0",fontFamily:"'Chakra Petch'",fontSize:13,outline:"none",borderRadius:2,transition:"border-color .3s"}}
                    onFocus={e=>e.target.style.borderColor=accent} onBlur={e=>e.target.style.borderColor="#1A1A1A"}/>
                ))}
                <textarea value={form.msg} onChange={e=>setForm(f=>({...f,msg:e.target.value}))} placeholder="YOUR PROJECT" rows={3}
                  style={{background:"#111",border:"1px solid #1A1A1A",padding:"10px 14px",color:"#D0D0D0",fontFamily:"'Chakra Petch'",fontSize:13,outline:"none",borderRadius:2,resize:"vertical",transition:"border-color .3s"}}
                  onFocus={e=>e.target.style.borderColor=accent} onBlur={e=>e.target.style.borderColor="#1A1A1A"}/>
              </div>
              <div style={{display:"flex",gap:10,marginTop:14}}>
                <button onClick={()=>setContactOpen(false)} style={{flex:1,padding:"10px",background:"transparent",border:"1px solid #1A1A1A",color:"#555",fontFamily:"'IBM Plex Mono'",fontSize:10,letterSpacing:2,cursor:"pointer"}}>CANCEL</button>
                <button onClick={()=>setSubmitted(true)} style={{flex:2,padding:"10px",background:submitted?"#10B981":accent,color:"#050508",border:"none",fontFamily:"'Orbitron'",fontSize:11,fontWeight:700,letterSpacing:3,cursor:"pointer",transition:"background .3s"}}>{submitted?"✓ RECEIVED":"SEND"}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  </>);
}
