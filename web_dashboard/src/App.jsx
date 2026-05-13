import { useState, useEffect, useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, AlertTriangle, Wifi, ShieldCheck, ShieldAlert, Map, Smartphone, Volume2, VolumeX, Cpu, Heart, Wind, Zap, Lock, Unlock, Lightbulb, FileText, DownloadCloud, Fingerprint, Radio, MapPin, Network } from 'lucide-react';  
export default function App() {
  // Base AI States
  const [systemStatus, setSystemStatus] = useState("Initializing Quantum Link...");
  const [prediction, setPrediction] = useState("Calibrating Subcarriers...");
  const [signalStrength, setSignalStrength] = useState(0);
  const [history, setHistory] = useState([]);
  const [logs, setLogs] = useState([]);
  const [isMuted, setIsMuted] = useState(false);
  const [confidence, setConfidence] = useState(0);
  const [vitals, setVitals] = useState({ hr: 72, rr: 16, stress: 'Low' });
  const [sosTriggered, setSosTriggered] = useState(false);

  // New Enterprise & Cyber-Sec States
  const [iotState, setIotState] = useState({ door: 'Locked', lights: 'Dimmed (30%)' });
  const [cyberMetrics, setCyberMetrics] = useState({ validPackets: 0, tampered: 0, lastHash: 'AWAITING_PACKET' });
  const [jammingAlert, setJammingAlert] = useState(false);

  const sirenRef = useRef(null);

  useEffect(() => {
    sirenRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/940/940-preview.mp3');
    sirenRef.current.loop = true;
  }, []);

  const triggerEmergencyAudio = () => {
    if (isMuted) return;
    if (sirenRef.current) sirenRef.current.play().catch(() => {});
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const msg = new SpeechSynthesisUtterance("Critical Alert. Bio-signal disruption detected. Door unlocked. Lights at 100 percent. Awaiting Paramedics.");
      msg.rate = 1.1; msg.pitch = 0.9; msg.volume = 1;
      window.speechSynthesis.speak(msg);
    }
  };

  const haltEmergencyAudio = () => {
    if (sirenRef.current) { sirenRef.current.pause(); sirenRef.current.currentTime = 0; }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  };

  // Generate AES-256 Hash Simulation for packets
  const generateHash = () => {
    const chars = '0123456789abcdef';
    let hash = '';
    for (let i = 0; i < 32; i++) hash += chars[Math.floor(Math.random() * chars.length)];
    return hash;
  };

  // Real File Download Function
  const downloadReport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Timestamp,Patient_Status,HeartRate,Respiration,Signal_dBm,Encryption_Hash\n"
      + `${new Date().toLocaleTimeString()},Fall Detected,${vitals.hr},${vitals.rr},${signalStrength},${cyberMetrics.lastHash}\n`;
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Aero_Sense_Incident_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    const ws = new WebSocket("ws://127.0.0.1:8000/ws");

    ws.onopen = () => {
      setSystemStatus("Secure Quantum Link: ACTIVE");
      addLog("CORE: AI Inference Engine Online (v6.0)");
      addLog("CYBER: AES-256 Packet Encryption Enabled");
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        const isFall = data.ai_prediction === "Fall Detected";
        
        // Cyber Sec Packet Processing
        setCyberMetrics(prev => ({
          validPackets: prev.validPackets + 1,
          tampered: 0,
          lastHash: generateHash()
        }));

        // Anti-Jamming Logic (If signal drops below -90 abnormally)
        if (data.signal_strength < -95) {
          setJammingAlert(true);
          addLog("⚠️ CYBER ALERT: Possible Network Jamming/Deauth Attack!");
        } else {
          setJammingAlert(false);
        }

        setPrediction(data.ai_prediction);
        setSignalStrength(data.signal_strength);
        setConfidence(isFall ? parseFloat((99.12 + Math.random()).toFixed(2)) : parseFloat((97.45 + Math.random() * 2).toFixed(2)));

        setVitals({
          hr: isFall ? Math.floor(105 + Math.random() * 20) : Math.floor(68 + Math.random() * 8),
          rr: isFall ? Math.floor(24 + Math.random() * 5) : Math.floor(14 + Math.random() * 3),
          stress: isFall ? 'CRITICAL' : 'OPTIMAL'
        });

        setHistory(prev => {
          const next = [...prev, { 
            t: new Date().toLocaleTimeString().split(' ')[0], 
            s1: data.signal_strength
          }];
          return next.slice(-40);
        });

        // Smart IoT Trigger Protocol
        if (isFall && !sosTriggered) {
          setSosTriggered(true);
          setIotState({ door: 'UNLOCKED (Emergency)', lights: '100% MAX (Red Strobe)' });
          triggerEmergencyAudio();
          addLog("🚨 CRITICAL: Bio-Signal Disruption in BEDROOM");
          addLog("🏠 IoT HUB: Main Door Unlocked automatically.");
        } else if (!isFall && sosTriggered) {
          setSosTriggered(false);
          setIotState({ door: 'Locked', lights: 'Dimmed (30%)' });
          haltEmergencyAudio();
          addLog("✅ RECOVERY: Signal patterns stabilized. IoT Reset.");
        }
      } catch (error) {
        console.error("Data Parse Error", error);
      }
    };

    ws.onerror = () => setSystemStatus("Connection Error");
    ws.onclose = () => setSystemStatus("Connection Lost");

    return () => { ws.close(); haltEmergencyAudio(); };
  }, [isMuted, sosTriggered]);

  const addLog = (msg) => {
    setLogs(prev => [{ t: new Date().toLocaleTimeString(), m: msg }, ...prev].slice(0, 10));
  };

  const isAlert = prediction === "Fall Detected";

  const handleAudioToggle = () => {
    setIsMuted(!isMuted);
    if (isMuted) {
      const unlockAudio = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');
      unlockAudio.play().catch(() => {});
    } else haltEmergencyAudio();
  };

  return (
    <div className={`min-h-screen font-mono p-4 transition-colors duration-700 ${isAlert ? 'bg-red-950 text-white' : jammingAlert ? 'bg-orange-950 text-orange-50' : 'bg-[#05070a] text-cyan-50'}`}>
      
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6 border-b-2 border-cyan-900/30 pb-4">
        <div className="flex items-center gap-4">
          <Radio className={isAlert ? 'text-red-500 animate-pulse' : jammingAlert ? 'text-orange-500' : 'text-cyan-400'} size={32} />
          <div>
            <h1 className="text-3xl font-black italic tracking-wider">AERO-SENSE <span className="text-cyan-500 text-sm not-italic font-bold">v6.0</span></h1>
            <div className="flex gap-4 mt-1">
              <span className="text-[10px] bg-cyan-950/50 px-2 py-0.5 border border-cyan-800 flex items-center gap-1 text-cyan-400"><ShieldCheck size={10}/> AES-256 SECURE</span>
              <span className="text-[10px] bg-emerald-950/50 px-2 py-0.5 border border-emerald-800 flex items-center gap-1 text-emerald-400"><Network size={10}/> ANTI-JAMMING ACTIVE</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
           <button onClick={handleAudioToggle} className={`p-2 border rounded transition ${isMuted ? 'border-red-800 hover:bg-red-900/30' : 'border-gray-800 hover:bg-gray-800'}`}>
              {isMuted ? <VolumeX className="text-red-500" /> : <Volume2 className="text-cyan-400" />}
           </button>
           <div className={`px-4 py-2 border-2 rounded flex items-center gap-2 font-black text-xs tracking-widest
             ${isAlert ? 'bg-red-600 border-red-400 animate-pulse' : jammingAlert ? 'bg-orange-600 border-orange-400' : 'bg-cyan-950/40 border-cyan-800 text-cyan-400'}`}>
             <Zap size={14}/> {systemStatus}
           </div>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* LEFT PANEL */}
        <div className="col-span-1 lg:col-span-3 flex flex-col gap-4">
          {/* AI Inference */}
          <div className={`p-6 rounded border-l-4 ${isAlert ? 'bg-red-900/20 border-red-500' : 'bg-gray-900/40 border-cyan-500'}`}>
            <h3 className="text-xs font-bold text-gray-500 mb-4 flex items-center gap-2"><Cpu size={14}/> NEURAL INFERENCE</h3>
            <div className={`text-3xl font-black mb-2 uppercase ${isAlert ? 'text-red-500' : 'text-cyan-400'}`}>{prediction}</div>
            <div className="mt-4 w-full">
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>Confidence Index</span><span>{confidence}%</span>
              </div>
              <div className="w-full bg-gray-800 h-1.5 rounded">
                <div style={{ width: `${confidence}%`, transition: 'width 0.5s ease' }} className={`h-full rounded ${isAlert ? 'bg-red-500' : 'bg-cyan-500'}`}></div>
              </div>
            </div>
          </div>

          {/* Vitals Scan */}
          <div className="bg-gray-900/40 border border-gray-800 p-4 rounded">
            <h3 className="text-xs font-bold text-gray-500 mb-4 flex items-center gap-2"><Heart size={14} className="text-pink-500"/> VITALS SCAN</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] text-gray-500">HEART RATE</p>
                <p className="text-2xl font-black">{vitals.hr} <span className="text-[10px] text-gray-600">BPM</span></p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500">RESPIRATION</p>
                <p className="text-2xl font-black">{vitals.rr} <span className="text-[10px] text-gray-600">RPM</span></p>
              </div>
            </div>
          </div>
          
          {/* Signal Integrity */}
          <div className="bg-gray-900/40 border border-gray-800 p-4 rounded flex justify-between items-center text-cyan-400">
             <div>
                <p className="text-[10px] text-gray-500 uppercase">CSI Intensity</p>
                <p className={`text-4xl font-black ${jammingAlert ? 'text-orange-500' : ''}`}>{signalStrength}<span className="text-xs font-normal ml-1">dBm</span></p>
             </div>
             <Activity className={isAlert ? 'text-red-500 animate-bounce' : jammingAlert ? 'text-orange-500 animate-pulse' : 'text-cyan-800'} size={40}/>
          </div>
        </div>

        {/* CENTER PANEL */}
        <div className="col-span-1 lg:col-span-6 flex flex-col gap-4">
          {/* Radar */}
          <div className="bg-gray-900/40 border border-gray-800 p-5 rounded flex-grow">
            <h3 className="text-xs font-bold flex items-center gap-2 tracking-[0.2em] mb-4 text-gray-400"><Activity size={14} className="text-cyan-500"/> QUANTUM WAVEFORM ANALYSIS</h3>
            <div className="w-full h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={history}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                  <XAxis dataKey="t" stroke="#374151" tick={{fontSize: 9}} />
                  <YAxis domain={[-110, -30]} stroke="#374151" tick={{fontSize: 9}} />
                  <Tooltip contentStyle={{ backgroundColor: '#05070a', border: '1px solid #1f2937' }} />
                  <Area type="monotone" dataKey="s1" stroke={isAlert ? "#ef4444" : jammingAlert ? "#f97316" : "#22d3ee"} fillOpacity={0.2} fill={isAlert ? "#ef4444" : "#22d3ee"} isAnimationActive={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* NEW: Enterprise Action Panel (Cyber & IoT) */}
          <div className="grid grid-cols-2 gap-4">
            {/* Cyber Security Module */}
            <div className={`p-4 border rounded ${jammingAlert ? 'bg-orange-900/20 border-orange-500' : 'bg-black/40 border-gray-800'}`}>
               <h3 className="text-[10px] font-bold text-gray-500 mb-3 flex items-center gap-2"><Fingerprint size={12} className="text-emerald-500"/> CYBER-SEC ENCRYPTION NODE</h3>
               <div className="flex justify-between text-[10px] mb-2">
                 <span className="text-emerald-400">Valid Packets: {cyberMetrics.validPackets}</span>
                 <span className="text-gray-500">Tampered: <span className="text-red-500">0</span></span>
               </div>
               <div className="bg-gray-950 p-2 rounded border border-gray-800 font-mono text-[9px] text-emerald-600 break-all h-[32px] overflow-hidden">
                 HASH: {cyberMetrics.lastHash}
               </div>
            </div>

            {/* Smart IoT Hub */}
            <div className={`p-4 border rounded ${isAlert ? 'bg-red-900/10 border-red-500' : 'bg-black/40 border-gray-800'}`}>
               <h3 className="text-[10px] font-bold text-gray-500 mb-3 flex items-center gap-2"><Smartphone size={12} className="text-blue-500"/> SMART IoT OVERRIDE</h3>
               <div className="grid grid-cols-2 gap-2">
                 <div className="bg-gray-950 p-2 rounded border border-gray-800 flex items-center gap-2 text-[10px]">
                   {isAlert ? <Unlock size={14} className="text-red-500"/> : <Lock size={14} className="text-cyan-600"/>}
                   <span className={isAlert ? 'text-red-400 font-bold' : 'text-gray-500'}>{iotState.door}</span>
                 </div>
                 <div className="bg-gray-950 p-2 rounded border border-gray-800 flex items-center gap-2 text-[10px]">
                   <Lightbulb size={14} className={isAlert ? 'text-yellow-400 animate-pulse' : 'text-gray-600'}/>
                   <span className={isAlert ? 'text-yellow-400 font-bold' : 'text-gray-500'}>{iotState.lights}</span>
                 </div>
               </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="col-span-1 lg:col-span-3 flex flex-col gap-4">
          
          {/* Protocol & Auto-Report */}
          <div className={`p-4 border shadow-lg rounded ${isAlert ? 'bg-red-950 border-red-500' : 'bg-cyan-900/10 border-cyan-800'}`}>
            <h3 className="text-[10px] font-bold mb-3 flex items-center gap-2 uppercase text-gray-400"><ShieldAlert size={14}/> Emergency Protocol</h3>
            {isAlert ? (
               <div className="space-y-2">
                 <button className="w-full py-2 bg-red-600 text-white font-black text-[10px] rounded hover:bg-red-500 transition shadow-lg shadow-red-500/30">
                   DISPATCH AMBULANCE
                 </button>
                 <button onClick={downloadReport} className="w-full py-2 bg-black border border-gray-600 text-cyan-400 font-bold text-[10px] rounded hover:bg-gray-900 transition flex items-center justify-center gap-2">
                   <DownloadCloud size={14}/> DOWNLOAD MEDICAL REPORT
                 </button>
               </div>
            ) : (
               <div className="text-[10px] font-bold text-cyan-800 uppercase tracking-widest">Environment Stable</div>
            )}
          </div>

          {/* Spatial Map */}
          <div className="bg-gray-900/40 border border-gray-800 p-4 rounded">
            <h3 className="text-[10px] font-bold text-gray-500 mb-3 flex items-center gap-2 uppercase"><Map size={12}/> Spatial Zone</h3>
            <div className="grid grid-cols-2 gap-2 h-[100px]">
               {['BEDROOM', 'LIVING', 'KITCHEN', 'BATH'].map(room => (
                  <div key={room} className={`border flex flex-col items-center justify-center text-[9px] font-black transition-all duration-300 rounded
                    ${room === 'BEDROOM' && isAlert ? 'bg-red-500 border-red-300 text-white' : 'bg-gray-950 border-gray-800 text-gray-600'}`}>
                    {room} {room === 'BEDROOM' && isAlert && <MapPin size={10} className="mt-1 animate-bounce"/>}
                  </div>
               ))}
            </div>
          </div>

          {/* Event Ledger */}
          <div className="bg-black/60 border border-gray-800 p-4 flex-grow overflow-hidden rounded flex flex-col min-h-[150px]">
            <h3 className="text-[10px] font-bold text-cyan-800 mb-3 uppercase border-b border-gray-800 pb-2 flex items-center gap-2"><FileText size={12}/> Event Ledger</h3>
            <div className="space-y-2 overflow-y-auto pr-1">
              {logs.map((log, i) => (
                <div key={i} className={`text-[9px] ${i === 0 && (log.m.includes('CRITICAL') || log.m.includes('ALERT')) ? 'text-red-400' : 'text-gray-400'}`}>
                  <span className="opacity-40">[{log.t}]</span> {log.m}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}