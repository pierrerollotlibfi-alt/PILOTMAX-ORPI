import { useState } from "react";
export default function Login({ onLogin }) {
  var [email,   setEmail]   = useState("");
  var [pwd,     setPwd]     = useState("");
  var [error,   setError]   = useState("");
  var [loading, setLoading] = useState(false);

  function submit() {
    if (!email.trim()) { setError("Veuillez saisir votre email"); return; }
    setLoading(true); setError("");
    setTimeout(function() {
      var err = onLogin(email.trim(), pwd);
      if (err) { setError(err); setLoading(false); }
    }, 300);
  }

  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(145deg,#1D3557 0%,#2a4a7a 50%,#E63946 100%)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,fontFamily:"var(--font)"}}>
      <div style={{background:"#fff",borderRadius:22,padding:"38px 34px",width:"100%",maxWidth:420,boxShadow:"0 40px 100px rgba(0,0,0,0.25)",position:"relative",zIndex:1}}>
        <div style={{display:"flex",justifyContent:"center",marginBottom:26}}>
          <div style={{background:"#E63946",borderRadius:14,padding:"12px 24px",display:"inline-block"}}>
            <div style={{color:"#fff",fontWeight:900,fontSize:18,letterSpacing:1}}>ORPI</div>
            <div style={{color:"rgba(255,255,255,0.7)",fontSize:9,letterSpacing:3}}>DÉCLIC IMMO</div>
          </div>
        </div>
        <h1 style={{textAlign:"center",fontSize:20,fontWeight:800,color:"#1D3557",marginBottom:4}}>{"Pilotage Commercial"}</h1>
        <p style={{textAlign:"center",color:"#94A3B8",fontSize:13,marginBottom:24}}>{"ORPI Pro Amiens · Connexion"}</p>

        {error && <div className="alert alert-danger" style={{marginBottom:14}}>{"⚠️ "+error}</div>}

        <div className="form-group" style={{marginBottom:12}}>
          <label className="form-label">{"Adresse email"}</label>
          <input type="email" className="form-input" placeholder="votre@email.fr" value={email} onChange={function(e){setEmail(e.target.value);setError("");}} onKeyDown={function(e){if(e.key==="Enter")submit();}} autoComplete="email"/>
        </div>
        <div className="form-group" style={{marginBottom:8}}>
          <label className="form-label">{"Mot de passe"}</label>
          <input type="password" className="form-input" placeholder="••••••••" value={pwd} onChange={function(e){setPwd(e.target.value);setError("");}} onKeyDown={function(e){if(e.key==="Enter")submit();}} autoComplete="current-password"/>
        </div>
        <div className="alert alert-warning" style={{marginBottom:16,fontSize:12}}>
          {"💡 Première connexion manager ? Laissez le mot de passe vide — vous créerez le vôtre."}
        </div>
        <button className="btn btn-primary" style={{width:"100%",padding:13,fontSize:15,justifyContent:"center",boxShadow:"0 4px 16px rgba(230,57,70,0.35)"}} onClick={submit} disabled={loading}>
          {loading ? "Connexion…" : "Se connecter →"}
        </button>
        <div style={{marginTop:18,padding:"12px 14px",background:"#F8FAFC",borderRadius:10,fontSize:12,color:"#64748B",lineHeight:2,border:"1px solid #E2E8F0"}}>
          <div style={{fontWeight:800,color:"#334155",marginBottom:4}}>{"Accès de démonstration :"}</div>
          <div>{"🟠 Senior : s.martin@orpi-amiens.fr / martin2024"}</div>
          <div>{"🟢 Junior : t.dupont@orpi-amiens.fr / dupont2024"}</div>
        </div>
        <div style={{marginTop:12,display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
          <span style={{fontSize:12,color:"#10B981",fontWeight:700}}>{"💾 Données sauvegardées automatiquement"}</span>
        </div>
      </div>
    </div>
  );
}
