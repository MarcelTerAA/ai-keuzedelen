/* Colofon: één regel "gemaakt door" onderaan de pagina.
   Tekst aanpassen? Alleen hieronder bij TEKST.
   Plek: <script src="colofon.js" data-doel="#start"></script> zet de regel in dat element
   (ook als het later opnieuw wordt getekend). Zonder data-doel: in de <footer> als die er is,
   anders onderaan de pagina. */
(function(){
  const TEKST = "Gemaakt door Marcel Beekmans, docent ICT &amp; Design College, Ter AA Helmond · ontwikkeld met hulp van AI (Claude)";
  const me = document.currentScript;
  const doel = me && me.dataset.doel;

  const st = document.createElement("style");
  st.textContent = `.colofon{display:block;font-size:13px;line-height:1.4;opacity:.6;text-align:center;font-weight:400;
      letter-spacing:0;text-transform:none;font-style:normal;padding:16px 16px 22px;margin:0}
    footer .colofon, .colofon.in{padding:8px 0 0;text-align:inherit}
    #stage #start > .colofon{position:absolute;left:40px;bottom:-56px;max-width:760px;font-size:16px;padding:0;text-align:left;color:var(--muted)}
    body.mob #stage #start > .colofon{position:static;margin-top:24px;font-size:22px}`;
  document.head.appendChild(st);

  const maak = cls => { const d = document.createElement("div"); d.className = "colofon" + (cls ? " " + cls : ""); d.innerHTML = TEKST; return d; };

  if (doel){
    const zet = () => document.querySelectorAll(doel).forEach(el => {
      if (!el.querySelector(":scope > .colofon")) el.appendChild(maak("in"));
    });
    zet();
    new MutationObserver(zet).observe(document.body, {childList:true, subtree:true});
    return;
  }
  const f = document.querySelector("footer");
  if (f) f.appendChild(maak());
  else document.body.appendChild(maak());
})();
