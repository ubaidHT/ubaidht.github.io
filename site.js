/* Publication list.
 *
 * New paper: copy an entry, paste it at the top of PUBS and edit it.
 * selected: true also puts it on the front page.
 * Titles and abstracts are LaTeX, typeset by MathJax ($...$).
 */

const VENUE_COLORS = {
  "Phys. Rev. D": "#ffa500",
  "JHEP": "#0054a6",
  "Eur. Phys. J. C": "#00897b",
  "PoS": "#6c757d",
  "Moriond": "#6c757d",
  "PhD Thesis": "#b31b1b",
  "arXiv": "#b31b1b"
};

const PUBS = [
  {
    year: 2026, type: "article", selected: true, venue: "arXiv",
    title: String.raw`Three-loop sum-integrals and the free energy of hot $\mathcal{N}=1$ and $\mathcal{N}=2$ supersymmetric Yang-Mills theories`,
    authors: ["U. Tantary", "Q. Du"],
    journal: "arXiv", details: "2612.48587 [hep-th] (2026)",
    doi: "", arxiv: "2612.48587",
    abstract: String.raw`We show that the cancellation found by Arnold and Zhai in the three-loop free energy of hot gauge theories follows from a single integration by parts at fixed Matsubara frequency. For massless boson and fermion loops, we derive a first-order differential equation relating the $00$ component of the one-loop self-energy to its trace in $d$ spatial dimensions. At $d=3$, the terms that cancel form a total derivative in the radial momentum. We use the $d$-dimensional equation to reduce the hard three-loop sum-integrals in pure $\mathcal{N}=1$ and $\mathcal{N}=2$ supersymmetric Yang-Mills theories with gauge group $SU(N_c)$. We calculate the soft contribution in a three-dimensional effective theory and obtain the free energy through order $\lambda^{5/2}$ in the ’t Hooft coupling $\lambda=g^2N_c$. For $\mathcal{N}=1$, we recover the QCD result for one adjoint Majorana fermion after conversion of the coupling. For $\mathcal{N}=2$, we determine the electric and scalar mass parameters at two loops and evaluate the three-loop vacuum diagrams with two different masses. Neither theory has a term of order $\lambda^{5/2}\ln\lambda$.`
  },
  {
    year: 2026, type: "article", selected: true, venue: "Phys. Rev. D",
    title: String.raw`Two-loop hard-thermal-loop-resummed thermodynamics for pure $\mathcal{N}=2$ supersymmetric Yang-Mills theory`,
    authors: ["Q. Du", "B. Luo", "U. Tantary"],
    journal: "Phys. Rev. D", details: "114, 116001 (2026)",
    doi: "10.1103/1vxt-556p", arxiv: "2610.21116",
    abstract: String.raw`We compute the two-loop hard-thermal-loop resummed thermodynamic potential of pure four-dimensional $\mathcal{N}=2$ supersymmetric Yang-Mills theory using regularization by dimensional reduction. Our result is gauge invariant and was renormalized using vacuum energy, gluon mass $m_d$ and quark mass $m_q$ counterterms. The thermal mass parameters are determined self-consistently and numerically from gap equations incorporating the running coupling. Based on these solutions, we numerically calculate the scaled pressure, entropy density, energy density, and trace anomaly and compare them with the results in the static perturbative limit through $\mathcal{O}(\lambda^2)$. For the first three quantities, next-to-leading-order (NLO) corrections are positive and have discernible effects at small coupling, and reduce the renormalization-scale dependence at relatively large couplings. We assess $m_q$-prescription dependence by comparing these results with those obtained by setting $m_q=0$. We find that it has a substantial impact on $m_d$ and the scalar mass $m_s$ at large couplings, and it reverses the signs of the NLO corrections to the first three quantities and qualitatively alters the trace anomaly.`
  },
  {
    year: 2026, type: "article", selected: true, venue: "Phys. Rev. D",
    title: String.raw`$\mathcal{N}=2$ supersymmetric Yang-Mills thermodynamics from effective field theory`,
    authors: ["U. Tantary", "Q. Du"],
    journal: "Phys. Rev. D", details: "114, 105011 (2026)",
    doi: "10.1103/6x79-kw1b", arxiv: "2607.23620",
    abstract: String.raw`We compute the weak-coupling free energy density of pure four-dimensional $\mathcal{N}=2$ supersymmetric Yang-Mills (SYM) theory through second order in the ’t Hooft coupling $\lambda$ at finite temperature using effective-field-theory (EFT) methods. The contribution from the hard scale $T$ is obtained from massless three-loop vacuum diagrams in the full theory and that from the electric scale $\sqrt{\lambda}\,T$ from a two-loop calculation in the dimensionally reduced three-dimensional effective theory. In contrast to $\mathcal{N}=4$ SYM, the theory is asymptotically free; the coupling-renormalization counterterm, together with the EFT unit-operator counterterm, cancels all $1/\epsilon$ poles. The remaining renormalization-scale dependence is fixed by the one-loop beta function. The expansion reproduces earlier results through order $\lambda^{3/2}$, and the order-$\lambda^2$ term is new.`
  },
  {
    year: 2026, type: "article", selected: false, venue: "Eur. Phys. J. C",
    title: String.raw`Constrained Padé ensembles for thermal $\mathcal{N}=4$ SYM with the exact $\mathcal{O}(\lambda^{5/2})$ coefficient`,
    authors: ["U. Tantary", "Q. Du"],
    journal: "Eur. Phys. J. C", details: "86, 1036 (2026)",
    doi: "10.1140/epjc/s10052-026-16307-6", arxiv: "2604.16109",
    abstract: String.raw`We revisit the constrained log-subtracted two-point Padé (LSTP) ensemble for thermal $\mathcal{N}=4$ supersymmetric Yang-Mills (SYM) thermodynamics in four spacetime dimensions after upgrading the weak-coupling truncation from $\mathcal{O}(\lambda^2)$ to the exact $\mathcal{O}(\lambda^{5/2})$ coefficient. We keep the LSTP interpolation ansatz unchanged and shift the weak-side matching points to the regime where the new term is numerically significant. Within the same parameter scan the admissible set collapses from 9 nominal survivors (3 distinct curves) to a single distinct curve, the crossover range shrinks to a unique value, and the pointwise band width drops to zero within numerical resolution. The Hermite-Padé (HP) central curve does not coincide with the unique LSTP survivor, so the updated weak-side matching removes the LSTP scan uncertainty but not the difference between the two routes. The minimal HP extension that also carries the exact coefficient is uniquely determined and develops a spurious pole-zero pair at small coupling. Away from that pair the HP and LSTP curves still differ, so this difference persists at the same weak-coupling order.`
  },
  {
    year: 2026, type: "article", selected: true, venue: "Phys. Rev. D",
    title: String.raw`$\mathcal{N}=4$ supersymmetric Yang-Mills thermodynamics to order $\lambda^{5/2}$`,
    authors: ["M. E. Carrington", "G. Kunstatter", "U. Tantary"],
    journal: "Phys. Rev. D", details: "113, 125026 (2026)",
    doi: "10.1103/7nd9-j9qh", arxiv: "2604.05919",
    abstract: String.raw`We calculate the resummed perturbative free energy of $\mathcal{N}=4$ supersymmetric Yang-Mills in four spacetime dimensions ($\text{SYM}_{4,4}$) to order $\lambda^{5/2}$ in the ’t Hooft coupling at finite temperature and zero chemical potential. All infrared divergences cancel when we include contributions from $\text{SYM}_{4,4}$ ring diagrams and the final result is both ultraviolet and infrared finite. Our result has special significance since order $\lambda^{5/2}$ is the highest order calculation that can be done with perturbation theory, because there are nonperturbative effects associated with the magnetic mass scale that come into play at order $\lambda^3$. We compare results obtained with regularization by dimensional reduction (RDR), which preserves supersymmetry, and canonical dimensional regularization (DR). We also compare with a generalized Padé approximant constructed by matching the weak coupling result at order $\lambda^2$ and the large $N_c$ strong coupling result at order $\lambda^{-3/2}$. Finally we make a comparison between our result and the QCD free energy and show that $\text{SYM}_{4,4}$ has better convergence properties.`
  },
  {
    year: 2026, type: "article", selected: false, venue: "Phys. Rev. D",
    title: String.raw`Constrained Padé ensembles for thermal $\mathcal{N}=4$ SYM: Quantified uncertainties and next-order predictions`,
    authors: ["U. Tantary"],
    journal: "Phys. Rev. D", details: "113, 085017 (2026)",
    doi: "10.1103/ks69-drw2", arxiv: "2510.22583",
    abstract: String.raw`We quantify the transition between weak and strong coupling in thermal $\mathcal{N}=4$ supersymmetric Yang-Mills theory in four space-time dimensions by constructing an admissible ensemble of log-aware Padé approximants that incorporate the weak- and strong-coupling expansions through $\mathcal{O}(\lambda^2)$ and $\mathcal{O}(\lambda^{-3/2})$ ($\lambda$ is the ’t Hooft coupling), including the nonanalytic $\lambda^{3/2}$ and $\lambda^2\log\lambda$ terms. This replaces single-curve estimates with a reproducible uncertainty band and a well-defined central curve across the intermediate regime. The framework is predictive, setting testable benchmarks for forthcoming perturbative and holographic calculations.`
  },
  {
    year: 2022, type: "article", selected: false, venue: "Phys. Rev. D",
    title: String.raw`Scheme dependence of two-loop hard thermal loop perturbation theory resummed $\text{SYM}_{4,4}$ thermodynamics`,
    authors: ["Q. Du", "U. Tantary", "M. Strickland"],
    journal: "Phys. Rev. D", details: "105, 074004 (2022)",
    doi: "10.1103/PhysRevD.105.074004", arxiv: "2201.03510",
    abstract: String.raw`The resummed thermodynamics of $\mathcal{N}=4$ supersymmetric Yang-Mills theory in four space-time dimensions has been calculated previously to two loop order within hard thermal loop perturbation theory (HTLpt) using the canonical dimensional regularization (DRG) scheme. Herein, we revisit this calculation using the regularization by dimensional reduction (RDR) scheme. Since the RDR scheme manifestly preserves supersymmetry it is the preferred scheme; however, it is important to assess if and by how much the resummed perturbative results depend on the regularization scheme used. Comparing predictions for the scaled entropy obtained using the DRG and RDR schemes we find that for $\lambda \lesssim 6$ they are numerically very similar. We then compare the results obtained in both schemes with the strict perturbative result, which is accurate up to order $\lambda^2$, and a generalized Padé approximant constructed from the known large-$N_c$ weak- and strong-coupling expansions. Comparing the strict perturbative expansion of the two-loop HTLpt result with the perturbative expansion to order $\lambda^2$, we find that both the DRG and RDR HTLpt calculations result in the same scheme-independent predictions for the coefficients at order $\lambda$, $\lambda^{3/2}$, and $\lambda^2\log\lambda$; however, at order $\lambda^2$ there is a residual regularization scheme dependence.`
  },
  {
    year: 2022, type: "article", selected: false, venue: "Phys. Rev. D",
    title: String.raw`$\mathcal{N}=4$ supersymmetric Yang-Mills thermodynamics from effective field theory`,
    authors: ["J. O. Andersen", "Q. Du", "M. Strickland", "U. Tantary"],
    journal: "Phys. Rev. D", details: "105, 015006 (2022)",
    doi: "10.1103/PhysRevD.105.015006", arxiv: "2111.12160",
    abstract: String.raw`The free energy density of $\mathcal{N}=4$ supersymmetric Yang-Mills theory in four space-time dimensions is derived through second order in the ’t Hooft coupling $\lambda$ at finite temperature using effective-field theory methods. The contributions to the free energy density at this order come from the hard scale $T$ and the soft scale $\sqrt{\lambda}\,T$. The effects of the scale $T$ are encoded in the coefficients of an effective three-dimensional field theory that is obtained by dimensional reduction at finite temperature. The effects of the electric scale $\sqrt{\lambda}\,T$ are taken into account by perturbative calculations in the effective theory.`
  },
  {
    year: 2021, type: "article", selected: false, venue: "JHEP",
    title: String.raw`$\mathcal{N}=4$ supersymmetric Yang-Mills thermodynamics to order $\lambda^2$`,
    authors: ["Q. Du", "M. Strickland", "U. Tantary"],
    journal: "JHEP", details: "08 (2021) 064",
    doi: "10.1007/JHEP08(2021)064", arxiv: "2105.02101",
    abstract: String.raw`We calculate the resummed perturbative free energy of $\mathcal{N}=4$ supersymmetric Yang-Mills in four spacetime dimensions ($\text{SYM}_{4,4}$) through second order in the ’t Hooft coupling $\lambda$ at finite temperature and zero chemical potential. Our final result is ultraviolet finite and all infrared divergences generated at three-loop level are canceled by summing over $\text{SYM}_{4,4}$ ring diagrams. Non-analytic terms at $\mathcal{O}(\lambda^{3/2})$ and $\mathcal{O}(\lambda^2\log\lambda)$ are generated by dressing the $A_0$ and scalar propagators. The gauge-field Debye mass $m_D$ and the scalar thermal mass $M_D$ are determined from their corresponding finite-temperature self-energies. Based on this, we obtain the three-loop thermodynamic functions of $\text{SYM}_{4,4}$ to $\mathcal{O}(\lambda^2)$. We compare our final result with prior results obtained in the weak- and strong-coupling limits and construct a generalized Padé approximant that interpolates between the weak-coupling result and the large-$N_c$ strong-coupling result. Our results suggest that the $\mathcal{O}(\lambda^2)$ weak-coupling result for the scaled entropy density is a quantitatively reliable approximation to the scaled entropy density for $0 \le \lambda \lesssim 2$.`
  },
  {
    year: 2020, type: "article", selected: false, venue: "JHEP",
    title: String.raw`Two-loop HTL-resummed thermodynamics for $\mathcal{N}=4$ supersymmetric Yang-Mills theory`,
    authors: ["Q. Du", "M. Strickland", "U. Tantary", "B.-W. Zhang"],
    journal: "JHEP", details: "09 (2020) 038",
    doi: "10.1007/JHEP09(2020)038", arxiv: "2006.02617",
    abstract: String.raw`We compute the two-loop hard-thermal-loop (HTL) resummed thermodynamic potential for $\mathcal{N}=4$ supersymmetric Yang-Mills (SYM). Our final result is manifestly gauge-invariant and was renormalized using only simple vacuum energy, gluon mass, scalar mass, and quark mass counter terms. The HTL mass parameters $m_D$, $M_D$, and $m_q$ are then determined self-consistently using a variational prescription which results in a set of coupled gap equations. Based on this, we obtain the two-loop HTL-resummed thermodynamic functions of $\mathcal{N}=4$ SYM. We compare our final result with known results obtained in the weak- and strong-coupling limits. We also compare to previously obtained approximately self-consistent HTL resummations and Padé approximants. We find that the two-loop HTL resummed results for the scaled entropy density is a quantitatively reliable approximation to the scaled entropy density for $0 \le \lambda \lesssim 2$ and is in agreement with previous approximately self-consistent HTL resummation results for $\lambda \lesssim 6$.`
  },
  {
    year: 2019, type: "article", selected: true, venue: "JHEP",
    title: "Exact solution for the non-equilibrium attractor in number-conserving relaxation time approximation",
    authors: ["M. Strickland", "U. Tantary"],
    journal: "JHEP", details: "10 (2019) 069",
    doi: "10.1007/JHEP10(2019)069", arxiv: "1903.03145",
    abstract: String.raw`We extend previous studies of the conformal 0+1d kinetic non-equilibrium attractor in relaxation time approximation by enforcing number conservation through the introduction of a dynamical fugacity (chemical potential). We derive two coupled integral equations for the effective temperature and fugacity which are then solved numerically to obtain the exact solution. The resulting solutions exhibit convergence to a unique non-equilibrium attractor when the scaled moments of the distribution function are plotted as a function of the rescaled time $\overline{w}=\tau/\tau_{\rm eq}$. This occurs even though the system is out of chemical equilibrium at late times. In addition, compared to the case where number conservation was not imposed, we find that the moments converge to their respective attractors more quickly, particularly for moments with $m=0$. Finally, we compare the resulting attractor moments with predictions from different hydrodynamic frameworks.`
  },
  {
    year: 2022, type: "proceedings", selected: false, venue: "Moriond",
    title: String.raw`Effective field theory treatment of $\mathcal{N}=4$ supersymmetric Yang-Mills thermodynamics`,
    authors: ["U. Tantary", "J. O. Andersen", "Q. Du", "M. Strickland"],
    journal: "Moriond QCD", details: "(2022)",
    doi: "", arxiv: "2205.09177",
    abstract: String.raw`At finite temperature the free energy density of $\mathcal{N}=4$ supersymmetric Yang-Mills can be calculated using resummed perturbation theory through the order $\lambda^{5/2}$. Effective field theory methods provide a useful alternative approach to streamline these calculations. In this proceedings contribution, I review recent work with my collaborators where we used effective field theory methods to calculate the free energy density of $\mathcal{N}=4$ supersymmetric Yang-Mills in four spacetime dimensions through second order in the ’t Hooft coupling $\lambda$. At this order the contributions to the free energy density come from the hard scale $T$ and the soft scale $\sqrt{\lambda}\,T$. The contribution from the scale $T$ enters through the coefficients in the effective Lagrangian obtained by dimensional reduction and the effects of the scale $gT$ can be calculated using perturbative methods in the effective theory.`
  },
  {
    year: 2022, type: "proceedings", selected: false, venue: "PoS",
    title: String.raw`Some recent advances in the understanding of $\mathcal{N}=4$ supersymmetric Yang-Mills thermodynamics`,
    authors: ["U. Tantary", "Q. Du", "M. Strickland"],
    journal: "PoS", details: "PANIC2021, 225 (2022)",
    doi: "10.22323/1.380.0225", arxiv: "2203.02364",
    abstract: String.raw`The interest in the thermodynamics of supersymmetric Yang-Mills started after Maldacena proposed the duality between string theory on AdS backgrounds and the large-$N$ limit of SYM theories. One of the motivations to study the thermal properties of $\mathcal{N}=4$ supersymmetric Yang-Mills in four dimensions is that at high temperatures, the weak-coupling limit of this theory has many similarities with high temperature quantum chromodynamics (QCD). In this proceedings contribution, I review recent work with my collaborators where we calculate the resummed perturbative free energy of $\mathcal{N}=4$ supersymmetric Yang-Mills in four spacetime dimensions through second order in the ’t Hooft coupling $\lambda$ at finite temperature and zero chemical potential. We compare our final result with prior results obtained in the weak- and strong-coupling limits and construct a generalized Padé approximant that interpolates between the weak-coupling result and the large-$N_c$ strong-coupling result.`
  },
  {
    year: 2024, type: "thesis", selected: false, venue: "PhD Thesis",
    title: String.raw`Thermodynamics of $\mathcal{N}=4$ supersymmetric Yang-Mills theory using direct resummation and effective field theory methods`,
    authors: ["U. Tantary"],
    journal: "Ph.D. thesis", details: "Kent State University (2024)",
    doi: "", arxiv: "", abstract: ""
  }
];

/* ---------- rendering ---------- */

function pubHTML(p, i) {
  const authors = p.authors
    .map(a => (a === "U. Tantary" ? "<em>U. Tantary</em>" : a))
    .join(", ");
  const color = VENUE_COLORS[p.venue] || "var(--global-theme-color)";
  const links = [];
  if (p.abstract) links.push(`<a class="btn abstract-btn" data-target="abs-${i}">Abs</a>`);
  if (p.doi) links.push(`<a class="btn" href="https://doi.org/${p.doi}">DOI</a>`);
  if (p.arxiv) links.push(`<a class="btn" href="https://arxiv.org/abs/${p.arxiv}">arXiv</a>`);
  if (p.arxiv) links.push(`<a class="btn" href="https://arxiv.org/pdf/${p.arxiv}">PDF</a>`);
  return `<li><div class="pub-row">
    <div class="abbr"><span class="badge" style="background-color:${color}">${p.venue}</span></div>
    <div class="entry">
      <div class="title">${p.title}</div>
      <div class="author">${authors}</div>
      <div class="periodical"><em>${p.journal}</em>, ${p.details}</div>
      ${links.length ? `<div class="links">${links.join("")}</div>` : ""}
      ${p.abstract ? `<div class="abstract" id="abs-${i}"><p>${p.abstract}</p></div>` : ""}
    </div>
  </div></li>`;
}

function renderList(el, list) {
  el.innerHTML = list.map(p => pubHTML(p, PUBS.indexOf(p))).join("");
}

function renderByYear(el, list) {
  const years = [...new Set(list.map(p => p.year))].sort((a, b) => b - a);
  el.innerHTML = years.map(y =>
    `<h2 class="bibliography">${y}</h2><ol class="bibliography">` +
    list.filter(p => p.year === y).map(p => pubHTML(p, PUBS.indexOf(p))).join("") +
    `</ol>`
  ).join("");
}

const sel = document.getElementById("selected-pubs");
if (sel) renderList(sel, PUBS.filter(p => p.selected));

const all = document.getElementById("all-pubs");
if (all) renderByYear(all, PUBS.filter(p => p.type === "article"));

const proc = document.getElementById("proceedings");
if (proc) renderList(proc, PUBS.filter(p => p.type === "proceedings"));

const thes = document.getElementById("thesis");
if (thes) renderList(thes, PUBS.filter(p => p.type === "thesis"));

/* ---------- photos ----------
   Upload a photo into the photos/ folder on GitHub and it appears on the
   photos page. The file name becomes the caption, so "Florence 2023.jpg"
   shows as "Florence 2023". Photos with the latest year come first.
*/

const IMAGE_FILE = /\.(jpe?g|png|webp|gif)$/i;

function photoYear(name) {
  const m = name.match(/(19|20)\d\d/g);
  return m ? Number(m[m.length - 1]) : 0;
}

function escapeHTML(t) {
  return t.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

async function loadGallery(el) {
  let files = [];
  try {
    const r = await fetch("https://api.github.com/repos/ubaidHT/ubaidht.github.io/contents/photos");
    if (r.ok) files = (await r.json()).filter(f => f.type === "file" && IMAGE_FILE.test(f.name));
  } catch (e) {}

  if (!files.length) {
    el.outerHTML = `<p class="gallery-empty">Photos coming soon.</p>`;
    return;
  }

  files.sort((a, b) => photoYear(b.name) - photoYear(a.name) || a.name.localeCompare(b.name));
  el.innerHTML = files.map(f => {
    const src = "photos/" + encodeURIComponent(f.name);
    const caption = escapeHTML(f.name.replace(IMAGE_FILE, "").replace(/[_-]+/g, " "));
    return `<figure><a href="${src}"><img src="${src}" alt="${caption}" loading="lazy"></a>` +
           `<figcaption>${caption}</figcaption></figure>`;
  }).join("");
}

const gal = document.getElementById("gallery");
if (gal) loadGallery(gal);

/* Clicking a photo shows the whole picture fitted to the screen, instead of
   opening the full-size file, which some browsers show zoomed in. */
if (gal) {
  const box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML = `<img alt=""><p></p>`;
  document.body.appendChild(box);
  const close = () => box.classList.remove("open");
  box.addEventListener("click", close);
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });

  document.addEventListener("click", e => {
    const a = e.target.closest(".gallery a");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const img = a.querySelector("img");
    box.querySelector("img").src = a.getAttribute("href");
    box.querySelector("img").alt = img.alt;
    box.querySelector("p").textContent = img.alt;
    box.classList.add("open");
  });
}

document.addEventListener("click", e => {
  const b = e.target.closest(".abstract-btn");
  if (!b) return;
  e.preventDefault();
  document.getElementById(b.dataset.target).classList.toggle("open");
});

/* ---------- light / dark ---------- */

const toggle = document.getElementById("light-toggle");
if (toggle) {
  toggle.addEventListener("click", () => {
    const t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("theme", t); } catch (e) {}
  });
}

const yr = document.getElementById("year");
if (yr) yr.textContent = new Date().getFullYear();
