import { useState } from "react";

const WORD_CATEGORIES = [
  ["Adobo","Sinigang","Lechon","Pancit","Lumpia","Tinola","Kare Kare","Sisig","Fried Rice","Halo Halo"],
  ["Mango","Banana","Papaya","Pineapple","Coconut","Watermelon","Guava","Calamansi","Apple (Fruit)","Orange (Fruit)"],
  ["Eggplant","Ampalaya","Okra","Sitaw","Cabbage","Kalabasa","Carrot","Potato","Onion","Garlic"],
  ["Jeepney","Tricycle","Bus","Taxi","Motorcycle","Bike","Car","Van","Pedicab","Boat"],
  ["Dog","Cat","Carabao","Goat","Chicken (Animal)","Duck","Pig","Horse","Fish","Frog"],
  ["Jollibee","McDo","Chowking","Mang Inasal","Greenwich","KFC","Burger King","Andoks","7-Eleven","Sari Sari Store"],
  ["Coke","Sprite","Royal","Coffee","Iced Tea","Buko Juice","Milo","Water","Milk","Hot Chocolate"],
  ["Rice","Bread","Egg","Hotdog","Corned Beef","Tocino","Longganisa","Bangus","Sardines","Tuna (Fish)"],
  ["School","Church","Mall","Palengke","Hospital","Barangay Hall","Park","Beach","Airport","Hotel"],
  ["Phone","Laptop","TV","Headphones","Charger","Keyboard (Computer)","Mouse (Computer Mouse)","Camera","Watch (Wrist Watch)","Speaker (Audio)"],
];

function maxImpostors(n) { return Math.max(1, Math.floor(n / 3)); }
function pickWord() {
  const cat = WORD_CATEGORIES[Math.floor(Math.random() * WORD_CATEGORIES.length)];
  return [...cat].sort(() => Math.random() - 0.5)[0];
}
function assignRoles(names, impostorCount) {
  const indices = [...Array(names.length).keys()].sort(() => Math.random() - 0.5);
  const impostorSet = new Set(indices.slice(0, impostorCount));
  const mainWord = pickWord();
  return names.map((name, i) => ({
    name, word: impostorSet.has(i) ? "IMPOSTOR" : mainWord,
    isImpostor: impostorSet.has(i), locked: false,
  }));
}

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Inter', sans-serif; }
  @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
  @keyframes floatY { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-8px); } }
  @keyframes spinSlow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
  @keyframes cardFloat { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-5px)} }
  @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
  .fade-up { animation: fadeUp 0.45s cubic-bezier(0.16,1,0.3,1) both; }
  .float { animation: floatY 3s ease-in-out infinite; }
  .card-float { animation: cardFloat 2.8s ease-in-out infinite; }
  input::placeholder { color: rgba(255,255,255,0.2); }
  input:focus { outline: none; border-color: rgba(139,92,246,0.6) !important; box-shadow: 0 0 0 3px rgba(139,92,246,0.15); }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(139,92,246,0.4); border-radius: 99px; }
`;

function Orbs() {
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:0, overflow:"hidden" }}>
      <div style={{ position:"absolute", top:"-20%", left:"-10%", width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)" }} />
      <div style={{ position:"absolute", bottom:"-15%", right:"-10%", width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle, rgba(236,72,153,0.12) 0%, transparent 70%)" }} />
      <div style={{ position:"absolute", top:"40%", left:"60%", width:300, height:300, borderRadius:"50%", background:"radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)" }} />
    </div>
  );
}

function Btn({ children, onClick, variant="primary", style={} }) {
  const [hov, setHov] = useState(false);
  const base = {
    width:"100%", padding:"15px 24px", borderRadius:14, border:"none",
    fontFamily:"inherit", fontWeight:800, fontSize:15, cursor:"pointer",
    transition:"all 0.2s cubic-bezier(0.16,1,0.3,1)", letterSpacing:0.3,
  };
  const variants = {
    primary: {
      background: hov ? "linear-gradient(135deg,#8b5cf6,#6d28d9)" : "linear-gradient(135deg,#7c3aed,#5b21b6)",
      color:"#fff", boxShadow: hov ? "0 8px 30px rgba(124,58,237,0.5)" : "0 4px 15px rgba(124,58,237,0.3)",
      transform: hov ? "translateY(-2px)" : "translateY(0)",
    },
    danger: {
      background: hov ? "linear-gradient(135deg,#ef4444,#b91c1c)" : "linear-gradient(135deg,#dc2626,#991b1b)",
      color:"#fff", boxShadow: hov ? "0 8px 30px rgba(220,38,38,0.5)" : "0 4px 15px rgba(220,38,38,0.3)",
      transform: hov ? "translateY(-2px)" : "translateY(0)",
    },
    amber: {
      background: hov ? "linear-gradient(135deg,#f59e0b,#b45309)" : "linear-gradient(135deg,#d97706,#92400e)",
      color:"#fff", boxShadow: hov ? "0 8px 30px rgba(245,158,11,0.5)" : "0 4px 15px rgba(245,158,11,0.25)",
      transform: hov ? "translateY(-2px)" : "translateY(0)",
    },
    ghost: {
      background: hov ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.04)",
      color:"rgba(255,255,255,0.7)", border:"1px solid rgba(255,255,255,0.1)",
      transform: hov ? "translateY(-1px)" : "translateY(0)",
    },
  };
  return (
    <button style={{...base,...variants[variant],...style}} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} onClick={onClick}>
      {children}
    </button>
  );
}

function NumPicker({ label, value, min, max, onChange, color }) {
  const atMin = value <= min, atMax = value >= max;
  return (
    <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:12 }}>
      <span style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:"rgba(255,255,255,0.35)" }}>{label}</span>
      <div style={{ display:"flex", alignItems:"center", gap:16 }}>
        <button onClick={()=>!atMin&&onChange(value-1)} style={{
          width:38, height:38, borderRadius:"50%", border:`1.5px solid ${atMin?"rgba(255,255,255,0.08)":"rgba(255,255,255,0.18)"}`,
          background: atMin?"transparent":"rgba(255,255,255,0.07)", color: atMin?"rgba(255,255,255,0.2)":"rgba(255,255,255,0.8)",
          fontSize:20, fontWeight:700, cursor: atMin?"default":"pointer", transition:"all 0.15s", fontFamily:"inherit",
        }}>−</button>
        <span style={{ fontSize:52, fontWeight:900, color, minWidth:52, textAlign:"center", lineHeight:1, filter:`drop-shadow(0 0 16px ${color}80)` }}>{value}</span>
        <button onClick={()=>!atMax&&onChange(value+1)} style={{
          width:38, height:38, borderRadius:"50%", border:`1.5px solid ${atMax?"rgba(255,255,255,0.08)":"rgba(255,255,255,0.18)"}`,
          background: atMax?"transparent":"rgba(255,255,255,0.07)", color: atMax?"rgba(255,255,255,0.2)":"rgba(255,255,255,0.8)",
          fontSize:20, fontWeight:700, cursor: atMax?"default":"pointer", transition:"all 0.15s", fontFamily:"inherit",
        }}>+</button>
      </div>
      <span style={{ fontSize:11, color:"rgba(255,255,255,0.2)" }}>max {max}</span>
    </div>
  );
}

function Card({ player, onReveal, forceReveal }) {
  const [flipped, setFlipped] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [hov, setHov] = useState(false);
  const isOpen = flipped || forceReveal;

  const handleClick = () => {
    if (player.locked || flipped || forceReveal) return;
    setFlipped(true); onReveal();
    let c = 3; setCountdown(c);
    const iv = setInterval(() => { c--; if (c<=0){clearInterval(iv);setFlipped(false);setCountdown(null);}else setCountdown(c); }, 1000);
  };

  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} onClick={handleClick}
      className={player.locked || forceReveal ? "" : "card-float"}
      style={{ perspective:1000, cursor: player.locked||forceReveal?"default":"pointer", width:140, height:186 }}>
      <div style={{
        position:"relative", width:"100%", height:"100%", transformStyle:"preserve-3d",
        transition:"transform 0.65s cubic-bezier(0.4,0,0.2,1)",
        transform: isOpen ? "rotateY(180deg)" : hov&&!player.locked ? "rotateY(12deg) rotateX(-4deg) scale(1.04)" : "rotateY(0)",
      }}>
        {/* FRONT */}
        <div style={{
          position:"absolute", inset:0, backfaceVisibility:"hidden", borderRadius:20, overflow:"hidden",
          background: player.locked ? "rgba(255,255,255,0.03)" : "linear-gradient(145deg,#2d1b69,#1a0f42)",
          border: player.locked ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(139,92,246,0.3)",
          boxShadow: player.locked ? "none" : hov ? "0 20px 50px rgba(124,58,237,0.4), inset 0 1px 0 rgba(255,255,255,0.12)" : "0 8px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)",
          display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", userSelect:"none",
        }}>
          {!player.locked && <div style={{ position:"absolute", top:0, left:0, right:0, height:"50%", background:"linear-gradient(180deg,rgba(255,255,255,0.06),transparent)", borderRadius:"20px 20px 0 0" }} />}
          {player.locked ? (
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6, opacity:0.25 }}>
              <span style={{ fontSize:28 }}>🔒</span>
              <span style={{ fontSize:10, letterSpacing:2, fontWeight:700 }}>LOCKED</span>
            </div>
          ) : (
            <>
              <span style={{ fontSize:38, marginBottom:10 }}>🎭</span>
              <span style={{ fontSize:13, fontWeight:800, textAlign:"center", padding:"0 14px", color:"#e2d9f3", letterSpacing:0.3 }}>{player.name}</span>
              <div style={{ marginTop:14, fontSize:9, fontWeight:700, letterSpacing:2.5, textTransform:"uppercase",
                background:"linear-gradient(90deg,#a78bfa,#f472b6,#a78bfa)", backgroundSize:"200% auto",
                WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", animation:"shimmer 2.5s linear infinite",
              }}>tap to reveal</div>
            </>
          )}
        </div>
        {/* BACK */}
        <div style={{
          position:"absolute", inset:0, backfaceVisibility:"hidden", transform:"rotateY(180deg)", borderRadius:20, overflow:"hidden",
          background: player.isImpostor ? "linear-gradient(145deg,#450a0a,#7f1d1d)" : "linear-gradient(145deg,#0f172a,#1e1b4b)",
          border: `1px solid ${player.isImpostor?"rgba(239,68,68,0.4)":"rgba(139,92,246,0.3)"}`,
          boxShadow: player.isImpostor ? "0 0 30px rgba(239,68,68,0.25)" : "0 8px 24px rgba(0,0,0,0.5)",
          display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", userSelect:"none",
        }}>
          <div style={{ position:"absolute", top:0, left:0, right:0, height:"40%", background:"linear-gradient(180deg,rgba(255,255,255,0.05),transparent)" }} />
          <div style={{ fontSize:10, letterSpacing:2, fontWeight:600, color:"rgba(255,255,255,0.3)", marginBottom:12, textTransform:"uppercase" }}>{player.name}</div>
          {player.isImpostor ? (
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
              <span style={{ fontSize:30 }}>😈</span>
              <span style={{ fontSize:18, fontWeight:900, color:"#fca5a5", letterSpacing:2, textShadow:"0 0 20px rgba(239,68,68,0.8)" }}>IMPOSTOR</span>
            </div>
          ) : (
            <span style={{ fontSize:20, fontWeight:900, color:"#c4b5fd", textAlign:"center", padding:"0 12px", textShadow:"0 0 20px rgba(167,139,250,0.7)", lineHeight:1.3 }}>{player.word}</span>
          )}
          {countdown !== null && (
            <div style={{
              marginTop:16, width:42, height:42, borderRadius:"50%",
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:20, fontWeight:900,
              background: countdown===1?"rgba(239,68,68,0.2)":countdown===2?"rgba(251,191,36,0.2)":"rgba(52,211,153,0.2)",
              border:`2px solid ${countdown===1?"#ef4444":countdown===2?"#fbbf24":"#34d399"}`,
              color: countdown===1?"#ef4444":countdown===2?"#fbbf24":"#34d399",
            }}>{countdown}</div>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoRow({ emoji, text }) {
  return (
    <div style={{ display:"flex", gap:12, padding:"12px 0", borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
      <span style={{ fontSize:18, lineHeight:1.5 }}>{emoji}</span>
      <span style={{ fontSize:13, color:"rgba(255,255,255,0.65)", lineHeight:1.7 }}>{text}</span>
    </div>
  );
}

function ExRow({ ok, text, note }) {
  return (
    <div style={{ display:"flex", gap:10, padding:"10px 12px", borderRadius:10, marginBottom:6, background: ok?"rgba(52,211,153,0.06)":"rgba(239,68,68,0.06)", border:`1px solid ${ok?"rgba(52,211,153,0.15)":"rgba(239,68,68,0.15)"}` }}>
      <span style={{ fontSize:13 }}>{ok?"✅":"❌"}</span>
      <div>
        <div style={{ fontSize:12, color: ok?"#6ee7b7":"#fca5a5" }}>"{text}"</div>
        {note && <div style={{ fontSize:10, color:"rgba(255,255,255,0.3)", marginTop:3 }}>{note}</div>}
      </div>
    </div>
  );
}

const BG = { minHeight:"100vh", background:"#0b0b14", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", fontFamily:"'Inter',sans-serif", color:"#fff", padding:"24px 16px" };
const GLASS = { background:"rgba(255,255,255,0.04)", backdropFilter:"blur(24px)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:24, padding:"28px 24px" };

export default function App() {
  const [step, setStep] = useState("setup");
  const [showHow, setShowHow] = useState(false);
  const [playerCount, setPlayerCount] = useState(4);
  const [impostorCount, setImpostorCount] = useState(1);
  const [names, setNames] = useState(Array(4).fill(""));
  const [players, setPlayers] = useState([]);
  const [allRevealed, setAllRevealed] = useState(false);

  const setPC = n => { setPlayerCount(n); setNames(Array(n).fill("")); setImpostorCount(c=>Math.min(c,maxImpostors(n))); };
  const setIC = n => setImpostorCount(n);

  const startGame = () => {
    const filled = names.map((n,i)=>n.trim()||`Player ${i+1}`);
    setPlayers(assignRoles(filled,impostorCount));
    setAllRevealed(false); setStep("game");
  };

  const handleReveal = idx => setTimeout(()=>setPlayers(p=>p.map((x,i)=>i===idx?{...x,locked:true}:x)),4000);
  const allLocked = players.length>0 && players.every(p=>p.locked);
  const restart = () => { setStep("setup"); setPlayers([]); setNames(Array(playerCount).fill("")); setAllRevealed(false); };

  // HOW TO PLAY
  if (showHow) return (
    <div style={BG}>
      <style>{css}</style>
      <Orbs />
      <div className="fade-up" style={{ position:"relative", zIndex:1, maxWidth:480, width:"100%" }}>
        <div style={{ textAlign:"center", marginBottom:24 }}>
          <div style={{ fontSize:44, marginBottom:8 }}>📖</div>
          <h2 style={{ fontSize:24, fontWeight:900, letterSpacing:0.5 }}>How to Play</h2>
          <p style={{ color:"rgba(255,255,255,0.35)", fontSize:13, marginTop:6 }}>Master the art of deception</p>
          <div style={{ display:"inline-flex", gap:10, marginTop:12, padding:"7px 18px", borderRadius:99, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.08)", fontSize:12, fontWeight:600 }}>
            <span style={{ color:"#a78bfa" }}>👥 {playerCount - impostorCount} crew</span>
            <span style={{ color:"rgba(255,255,255,0.15)" }}>·</span>
            <span style={{ color:"#f87171" }}>😈 {impostorCount} impostor{impostorCount>1?"s":""}</span>
          </div>
        </div>

        <div style={{...GLASS, marginBottom:14}}>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, color:"#a78bfa", marginBottom:14, textTransform:"uppercase" }}>🎯 Goal</div>
          <p style={{ fontSize:13, color:"rgba(255,255,255,0.65)", lineHeight:1.8 }}>
            Everyone gets the same secret word — except the <span style={{ color:"#f87171", fontWeight:700 }}>{impostorCount} impostor{impostorCount>1?"s":""}</span> who only see <span style={{ color:"#fca5a5", fontStyle:"italic" }}>"IMPOSTOR"</span>. Figure out who's faking before they fool you!
          </p>
        </div>

        <div style={{...GLASS, marginBottom:14}}>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, color:"#a78bfa", marginBottom:14, textTransform:"uppercase" }}>🕹️ Steps</div>
          <InfoRow emoji="1️⃣" text="Each player secretly taps their card to see their word." />
          <InfoRow emoji="2️⃣" text="The card auto-flips back after 3 seconds and locks forever." />
          <InfoRow emoji="3️⃣" text="Take turns giving one vague clue about your word." />
          <InfoRow emoji="4️⃣" text="Discuss then vote — who do you think is the impostor?" />
          <InfoRow emoji="5️⃣" text='Hit "Reveal All" to expose everyone and see if you were right!' />
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:14 }}>
          <div style={{...GLASS}}>
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, color:"#34d399", marginBottom:12, textTransform:"uppercase" }}>✅ Allowed</div>
            <p style={{ fontSize:11, color:"rgba(255,255,255,0.3)", marginBottom:10 }}>Word is "Adobo":</p>
            <ExRow ok text='"My lola makes this every Sunday."' />
            <ExRow ok text='"It smells really strong when cooking."' />
            <ExRow ok text='"You can make it with different meats."' />
          </div>
          <div style={{...GLASS}}>
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, color:"#f87171", marginBottom:12, textTransform:"uppercase" }}>❌ Banned</div>
            <ExRow text='"It has soy sauce and vinegar."' note="Too obvious!" />
            <ExRow text='"Rhymes with Mojo."' note="Reveals the word!" />
            <ExRow text='"Starts with A."' note="No letter hints!" />
          </div>
        </div>

        <div style={{...GLASS, marginBottom:20}}>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, color:"#f87171", marginBottom:10, textTransform:"uppercase" }}>😈 Impostor Strategy</div>
          <p style={{ fontSize:13, color:"rgba(255,255,255,0.65)", lineHeight:1.8 }}>You don't know the word — listen carefully to others and give something vague that could mean anything. Stay cool! Guess the word correctly before being voted out and <span style={{ color:"#fbbf24", fontWeight:700 }}>you win!</span></p>
        </div>

        <Btn variant="ghost" onClick={()=>setShowHow(false)}>← Back to Setup</Btn>
      </div>
    </div>
  );

  // SETUP
  if (step==="setup") return (
    <div style={BG}>
      <style>{css}</style>
      <Orbs />
      <div className="fade-up" style={{ position:"relative", zIndex:1, width:"100%", maxWidth:360 }}>
        <div style={{ textAlign:"center", marginBottom:36 }}>
          <div className="float" style={{ fontSize:52, marginBottom:12 }}>🎭</div>
          <h1 style={{ fontSize:38, fontWeight:900, letterSpacing:2, background:"linear-gradient(135deg,#a78bfa 0%,#f472b6 50%,#fb923c 100%)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>IMPOSTOR</h1>
          <p style={{ fontSize:11, letterSpacing:4, color:"rgba(255,255,255,0.3)", marginTop:6, textTransform:"uppercase" }}>Word Deception Game</p>
        </div>

        <div style={{...GLASS, marginBottom:12}}>
          <div style={{ display:"flex", gap:0, alignItems:"stretch" }}>
            <NumPicker label="Players" value={playerCount} min={3} max={12} color="#a78bfa" onChange={setPC} />
            <div style={{ width:1, background:"rgba(255,255,255,0.07)", margin:"0 4px" }} />
            <NumPicker label="Impostors" value={impostorCount} min={1} max={maxImpostors(playerCount)} color="#f87171" onChange={setIC} />
          </div>
          <div style={{ textAlign:"center", marginTop:20, padding:"8px 0 2px" }}>
            <span style={{ fontSize:12, color:"rgba(255,255,255,0.25)", fontWeight:600 }}>
              {playerCount - impostorCount} crewmates &nbsp;·&nbsp; {impostorCount} impostor{impostorCount>1?"s":""}
            </span>
          </div>
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          <Btn onClick={()=>setStep("names")}>Next →</Btn>
          <Btn variant="ghost" onClick={()=>setShowHow(true)}>📖 How to Play</Btn>
        </div>
      </div>
    </div>
  );

  // NAMES
  if (step==="names") return (
    <div style={BG}>
      <style>{css}</style>
      <Orbs />
      <div className="fade-up" style={{ position:"relative", zIndex:1, width:"100%", maxWidth:360 }}>
        <div style={{ textAlign:"center", marginBottom:28 }}>
          <div style={{ fontSize:40, marginBottom:10 }}>📝</div>
          <h2 style={{ fontSize:24, fontWeight:900 }}>Enter Names</h2>
          <p style={{ fontSize:12, color:"rgba(255,255,255,0.3)", marginTop:6 }}>{playerCount} players · {impostorCount} impostor{impostorCount>1?"s":""}</p>
        </div>
        <div style={{...GLASS, marginBottom:12}}>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {names.map((n,i)=>(
              <div key={i} style={{ display:"flex", alignItems:"center", gap:10 }}>
                <span style={{ fontSize:12, fontWeight:700, color:"rgba(255,255,255,0.2)", minWidth:18, textAlign:"right" }}>{i+1}</span>
                <input value={n} onChange={e=>{const a=[...names];a[i]=e.target.value;setNames(a);}}
                  placeholder={`Player ${i+1}`}
                  style={{ flex:1, padding:"11px 14px", borderRadius:11, background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.09)", color:"#fff", fontSize:14, fontFamily:"inherit", transition:"all 0.2s" }}
                />
              </div>
            ))}
          </div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          <Btn onClick={startGame}>🎮 Start Game!</Btn>
          <Btn variant="ghost" onClick={()=>setStep("setup")}>← Back</Btn>
        </div>
      </div>
    </div>
  );

  // GAME
  return (
    <div style={BG}>
      <style>{css}</style>
      <Orbs />
      <div className="fade-up" style={{ position:"relative", zIndex:1, display:"flex", flexDirection:"column", alignItems:"center", width:"100%" }}>
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ fontSize:40, marginBottom:8 }}>🕵️</div>
          <h2 style={{ fontSize:26, fontWeight:900 }}>Reveal Your Word</h2>
          <p style={{ fontSize:12, color:"rgba(255,255,255,0.3)", marginTop:6, letterSpacing:0.5 }}>Tap your card privately — flips back in 3 seconds</p>
        </div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:18, justifyContent:"center", maxWidth:700, padding:"0 12px" }}>
          {players.map((p,i)=><Card key={i} player={p} onReveal={()=>handleReveal(i)} forceReveal={allRevealed} />)}
        </div>
        <div style={{ display:"flex", gap:10, marginTop:36, flexWrap:"wrap", justifyContent:"center" }}>
          {allLocked && !allRevealed && <Btn variant="amber" onClick={()=>setAllRevealed(true)} style={{ width:"auto", padding:"14px 32px" }}>👁️ Reveal All</Btn>}
          <Btn variant="ghost" onClick={restart} style={{ width:"auto", padding:"14px 28px" }}>🔄 New Game</Btn>
        </div>
      </div>
    </div>
  );
}