/* Shared Google Scholar snapshot, published by the CV repository. */
(async () => {
  const root = document.querySelector(".scholar-record");
  if (!root) return;
  const base = "/miloes114-academic-cv/";
  try {
    const res = await fetch(base + "scholar-metrics.json", {cache:"no-cache"});
    if (!res.ok) throw new Error("Metrics unavailable");
    const data = await res.json();
    for (const node of root.querySelectorAll("[data-metric]")) {
      const n = data.metrics?.[node.dataset.metric]?.all;
      if (Number.isInteger(n) && n >= 0) node.textContent = n;
    }
    const es = root.lang === "es";
    const date = new Date(data.as_of + "T12:00:00Z");
    const formatted = new Intl.DateTimeFormat(es ? "es-ES" : "en-GB",{dateStyle:"long",timeZone:"UTC"}).format(date);
    const approximate = data.annual_status !== "verified";
    root.querySelector("[data-scholar-caption]").textContent = es
      ? "Google Scholar: " + formatted + ". " + (approximate ? "Recuentos anuales aproximados. " : "") + "Tendencia lineal exploratoria, no una predicción. El año en curso se excluye del ajuste."
      : "Google Scholar: " + formatted + ". " + (approximate ? "Approximate annual counts. " : "") + "Exploratory linear trend, not a forecast. The current year is excluded from the fit.";
    const chart = root.querySelector("[data-scholar-chart]");
    const reveal = () => {if(chart.naturalWidth>0) chart.hidden=false;};
    chart.addEventListener("load", reveal, {once:true});
    chart.src=base+"citations-trend.svg?v="+encodeURIComponent(data.as_of);
    if(chart.complete) reveal();
    const pdf = await fetch(base+"Camilo_Escobar_Sierra_Publication_List.pdf",{method:"HEAD"});
    if(pdf.ok && (pdf.headers.get("content-type")||"").includes("pdf")) root.querySelector("[data-publication-link]").hidden=false;
  } catch (e) {
    // Keep the dated, verified baseline visible if the shared data are unavailable.
  }
})();
