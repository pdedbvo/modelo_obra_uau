/* Base compartilhada no Firestore (projeto modelo-obra-uau).
   - Coleção "contratos": um documento por contrato (com itens, aditivos e medições dentro).
   - Documento "config/base": linhas de planejamento (plan) e dados dos empreendimentos (emps).
   Só grava o que mudou. Se o Firestore cair, o app segue com a cópia local do navegador. */
window.BANCO = (function () {
  const firebaseConfig = {
    apiKey: "AIzaSyCAnB2kgI78kijMweXvvtL-sgj2ax_w-ZQ",
    authDomain: "modelo-obra-uau.firebaseapp.com",
    projectId: "modelo-obra-uau",
    storageBucket: "modelo-obra-uau.firebasestorage.app",
    messagingSenderId: "203257889001",
    appId: "1:203257889001:web:f083ebeb201d55cdcd3078"
  };
  let db = null, ok = false;
  const ultimo = new Map();   // id -> JSON gravado por último (para gravar só o que mudou)
  let baseJson = "";
  const limpo = (o) => JSON.parse(JSON.stringify(o));
  // JSON com chaves ordenadas: o Firestore devolve os campos em outra ordem
  const est = (v) => Array.isArray(v) ? "[" + v.map(est).join(",") + "]"
    : (v && typeof v === "object") ? "{" + Object.keys(v).sort().filter(k => v[k] !== undefined).map(k => JSON.stringify(k) + ":" + est(v[k])).join(",") + "}"
    : JSON.stringify(v ?? null);
  const status = (t) => { const e = document.getElementById("sync"); if (e) e.textContent = t; };

  function iniciar({ seed, aoReceber }) {
    try {
      firebase.initializeApp(firebaseConfig);
      db = firebase.firestore();
    } catch (e) { status("Sem conexão com a base · salvando só neste navegador"); return; }

    // base (planejamento e empreendimentos)
    db.doc("config/base").onSnapshot(snap => {
      ok = true;
      if (!snap.exists) { const s = seed(); db.doc("config/base").set(limpo({ plan: s.plan, emps: s.emps })); return; }
      const d = snap.data(); baseJson = est({ plan: d.plan, emps: d.emps });
      aoReceber({ base: d });
    }, err => { console.error(err); status("Erro ao ler a base · confira as regras do Firestore"); });

    // contratos
    let primeira = true;
    db.collection("contratos").onSnapshot(qs => {
      ok = true;
      if (primeira && qs.empty) {
        primeira = false;
        seed().contratos.forEach(c => db.collection("contratos").doc(c.id).set(limpo(c)));
        return;
      }
      primeira = false;
      if (qs.metadata.hasPendingWrites) return;
      const lista = [];
      qs.forEach(d => { const c = d.data(); c.id = d.id; ultimo.set(d.id, est(c)); lista.push(c); });
      status("Base compartilhada · salvo automaticamente");
      aoReceber({ contratos: lista });
    }, err => { console.error(err); status("Erro ao ler contratos · confira as regras do Firestore"); });
  }

  function salvar(S) {
    if (!db || !ok) return;
    const ids = new Set();
    S.contratos.forEach(c => {
      ids.add(c.id);
      const j = est(c);
      if (ultimo.get(c.id) === j) return;
      ultimo.set(c.id, j);
      db.collection("contratos").doc(c.id).set(limpo(c)).catch(e => { console.error(e); status("Falha ao salvar · tente de novo"); });
    });
    [...ultimo.keys()].forEach(id => {
      if (ids.has(id)) return;
      ultimo.delete(id);
      db.collection("contratos").doc(id).delete();
    });
    const b = est({ plan: S.plan, emps: S.emps });
    if (baseJson && b !== baseJson) { baseJson = b; db.doc("config/base").set(limpo({ plan: S.plan, emps: S.emps })); }
  }

  return { iniciar, salvar };
})();
