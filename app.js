const HREF = id => (id === "start" ? "index" : id) + ".html";
const GLOSS = [["Acoustic impedance", "Density times wave speed. The mismatch of impedance between two materials sets how much of a wave reflects at their boundary."], ["Acoustoelectric effect", "Slowing and damping of a surface wave by mobile charge in a film on a piezoelectric surface."], ["Anisotropic", "Having properties that depend on direction. Single crystals are anisotropic."], ["Anti-resonance (f a )", "The frequency just above resonance where a resonator draws the least current."], ["Aperture", "The overlap length of IDT fingers; the width of the launched beam."], ["Apodisation", "Varying the finger overlap along an IDT to shape its frequency response and lower sidelobes."], ["AT, BT, ST cut", "Named rotated Y cuts of quartz, chosen for their temperature behaviour."], ["BAW", "Bulk acoustic wave: a wave travelling through the interior of a solid."], ["Bleustein–Gulyaev wave", "A shear-horizontal surface wave that exists only in piezoelectric crystals."], ["Christoffel equation", "The 3×3 eigenvalue problem that gives the three bulk wave speeds and polarizations for a chosen direction."], ["Class (point group)", "The complete set of symmetry operations of a crystal. There are 32."], ["Compliance", "The inverse of stiffness: strain produced per unit stress."], ["Coupling coefficient (K²)", "A measure of how effectively electrical and mechanical energy convert into each other."], ["Coupling-of-modes (COM)", "The standard design model: two counter-travelling waves coupled by distributed reflection and transduction."], ["Crystal system", "One of seven families of unit-cell shape: triclinic, monoclinic, orthorhombic, tetragonal, trigonal, hexagonal, cubic."], ["Curie temperature", "The temperature above which a ferroelectric loses its spontaneous polarization."], ["Cut", "The orientation of a wafer’s surface, and of the wave on it, relative to the crystal axes."], ["Decibel (dB)", "A logarithmic measure of a ratio: 20 log₁₀ of an amplitude ratio."], ["Delay line", "Two transducers separated by a path; the output is a delayed copy of the input."], ["Diffraction", "Spreading of a beam of finite width as it travels."], ["Direct piezoelectric effect", "Strain produces electric polarization and surface charge."], ["Dispersion", "Wave speed depending on frequency, or equivalently on thickness measured in wavelengths."], ["Eigenvalue, eigenvector", "A direction a matrix does not turn, and the factor by which it stretches that direction."], ["Euler angles", "Three successive rotation angles that define any orientation."], ["FBAR, SMR", "Thin-film bulk resonators: on a free membrane (FBAR) or solidly mounted on an acoustic mirror (SMR)."], ["Ferroelectric", "A polar crystal whose polarization can be reversed by an electric field."], ["Free surface", "A boundary carrying no stress. Electrically free: not shorted by metal."], ["Gauge factor", "Fractional frequency change per unit strain of a strain sensor."], ["Group velocity", "The speed of a wave packet and of the energy it carries, dω/dk."], ["IDT (IDE)", "Interdigital transducer: two interleaved comb electrodes that launch and detect surface waves."], ["Insertion loss", "Signal lost between input and output at the passband peak, in dB."], ["Inversion centre", "A point through which every atom has an identical partner on the opposite side. Its presence forbids piezoelectricity."], ["Isotropic", "The same in all directions. Glasses and fine-grained polycrystals are isotropic on average."], ["Lamb wave", "A guided wave in a plate, either flexure (A) or dilation (S) type."], ["Lattice", "The regular grid of points on which a crystal’s pattern repeats."], ["Leaky SAW", "A surface wave that also radiates part of its energy into the bulk."], ["Longitudinal (L) wave", "Particle motion along the direction of travel."], ["Love wave", "A shear-horizontal wave guided in a slow layer on a faster substrate."], ["Metallised surface", "A surface covered by a thin conductor that forces the potential to zero."], ["Mode", "One of the distinct wave patterns a structure supports, each with its own speed."], ["Partial wave", "One of the decaying components that are added together to form a surface wave."], ["Permittivity", "How much electric displacement an electric field produces in a material."], ["Phase velocity", "The speed at which a crest of the wave moves."], ["Piezoelectric", "Converting between mechanical and electrical energy through the crystal structure."], ["Plane strain, plane stress", "Two-dimensional simplifications: no strain along the third axis, or no stress on the faces normal to it."], ["Polar axis", "A direction in a crystal that no symmetry operation reverses."], ["Polarization (of a wave)", "The direction in which particles move."], ["Poling", "Aligning the polarization of the grains of a ferroelectric ceramic with a strong field so that it becomes piezoelectric."], ["Poynting angle", "The angle between the direction of energy flow and the direction of the wave vector."], ["Q (quality factor)", "Centre frequency divided by resonance width; a measure of low loss."], ["QCM", "Quartz crystal microbalance: a thickness-shear resonator used to weigh thin films."], ["Quasi-longitudinal, quasi-transverse", "Bulk waves in a crystal whose polarization is close to, but not exactly, along or across the direction of travel."], ["Rayleigh wave", "The surface wave with elliptical particle motion in the vertical plane."], ["Resonance (f s )", "The frequency at which a resonator responds most strongly."], ["Reverse piezoelectric effect", "An electric field produces strain."], ["Sagittal plane", "The plane containing the surface normal and the direction of travel."], ["SAW", "Surface acoustic wave: a wave bound to the surface of a solid."], ["Sezawa wave", "The second Rayleigh-type mode of a slow film on a faster substrate."], ["Shear", "Deformation that changes angles without changing volume."], ["Shear-horizontal (SH, TH) wave", "A transverse wave whose particle motion is parallel to the surface."], ["Slowness", "The inverse of phase velocity, 1/v."], ["Smith chart", "A circular plot of the reflection coefficient with grid lines of constant resistance and reactance."], ["SPUDT", "Single-phase unidirectional transducer: an IDT with built-in reflectors that radiates mainly one way."], ["Standing wave", "The stationary pattern formed by two equal waves travelling in opposite directions."], ["Stiffening (piezoelectric)", "The increase in effective stiffness, and so in wave speed, caused by the electric field a wave generates."], ["Stiffness", "Stress produced per unit strain."], ["Stopband", "The band of frequencies in which a periodic grating or layer stack reflects strongly."], ["Strain", "Change of length per unit length, or change of angle."], ["Stress", "Force per unit area inside a material."], ["Symmetry operation", "A rotation, reflection or inversion that leaves a crystal looking unchanged."], ["TCD", "Temperature coefficient of delay: fractional change of delay per degree."], ["Transverse (T) wave", "Particle motion at right angles to the direction of travel."], ["Triple transit", "An echo that crosses a delay line three times before being detected."], ["Unit cell", "The smallest box that builds the whole crystal when repeated."], ["Viscous penetration depth", "The thickness of liquid dragged along by a surface oscillating in its own plane."], ["Voigt notation", "The convention of numbering the six stress or strain components 1 to 6 so that matrices can be used."]];
/* ---------- physics: materials, rotation, Christoffel, Rayleigh, Love, Lamb ---------- */
const P = (() => {
  const Z = (r, c) => Array.from({ length: r }, () => new Array(c).fill(0));
  function sym(c) { for (let i = 0; i < 6; i++) for (let j = 0; j < i; j++) c[i][j] = c[j][i]; return c; }
  function build(cls, k) {
    const c = Z(6, 6), e = Z(3, 6), eps = Z(3, 3);
    if (cls === 'trig') {
      c[0][0] = c[1][1] = k.c11; c[0][1] = k.c12; c[0][2] = c[1][2] = k.c13; c[2][2] = k.c33;
      c[3][3] = c[4][4] = k.c44; c[5][5] = (k.c11 - k.c12) / 2;
      c[0][3] = k.c14; c[1][3] = -k.c14; c[4][5] = k.c14;
      if (k.e15 !== undefined) { e[0][4] = e[1][3] = k.e15; e[1][1] = k.e22; e[1][0] = -k.e22; e[0][5] = -k.e22; e[2][0] = e[2][1] = k.e31; e[2][2] = k.e33; }
      if (k.e11 !== undefined) { e[0][0] = k.e11; e[0][1] = -k.e11; e[0][3] = k.e14; e[1][4] = -k.e14; e[1][5] = -k.e11; }
    } else if (cls === 'hex') {
      c[0][0] = c[1][1] = k.c11; c[0][1] = k.c12; c[0][2] = c[1][2] = k.c13; c[2][2] = k.c33;
      c[3][3] = c[4][4] = k.c44; c[5][5] = (k.c11 - k.c12) / 2;
      e[0][4] = e[1][3] = k.e15; e[2][0] = e[2][1] = k.e31; e[2][2] = k.e33;
    } else if (cls === 'cub' || cls === 'iso') {
      c[0][0] = c[1][1] = c[2][2] = k.c11; c[0][1] = c[0][2] = c[1][2] = k.c12; c[3][3] = c[4][4] = c[5][5] = k.c44;
      if (k.e14) e[0][3] = e[1][4] = e[2][5] = k.e14;
    }
    sym(c);
    eps[0][0] = eps[1][1] = k.exx || 1; eps[2][2] = k.ezz || k.exx || 1;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) c[i][j] *= 1e10;
    for (let i = 0; i < 3; i++) eps[i][i] *= 1e-11;
    return { c, e, eps, rho: k.rho };
  }
  // material constants ([c] x1e10 N/m2, [e] C/m2, [eps] x1e-11 F/m)
  const M = {
    LiNbO3: { name: 'Lithium niobate LiNbO₃', sys: 'Trigonal', cls: '3m', piezo: true, ...build('trig', { c11: 20.3, c12: 5.3, c13: 7.5, c14: 0.9, c33: 24.5, c44: 6.0, rho: 4700, e15: 3.7, e22: 2.5, e31: 0.2, e33: 1.3, exx: 38.9, ezz: 25.7 }) },
    LiTaO3: { name: 'Lithium tantalate LiTaO₃', sys: 'Trigonal', cls: '3m', piezo: true, ...build('trig', { c11: 22.9, c12: 4.4, c13: 8.12, c14: -1.04, c33: 27.98, c44: 9.68, rho: 7450, e15: 2.72, e22: 1.67, e31: -0.38, e33: 1.09, exx: 37.7, ezz: 37.9 }) },
    SiO2: { name: 'Quartz SiO₂', sys: 'Trigonal', cls: '32', piezo: true, ...build('trig', { c11: 8.67, c12: 0.70, c13: 1.19, c14: -1.79, c33: 10.72, c44: 5.79, rho: 2648, e11: 0.171, e14: -0.04, exx: 4.4, ezz: 4.6 }) },
    LGS: { name: 'Langasite La₃Ga₅SiO₁₄', sys: 'Trigonal', cls: '32', piezo: true, ...build('trig', { c11: 18.9, c12: 10.4, c13: 8.9, c14: 1.5, c33: 24.5, c44: 5.8, rho: 5739, e11: -0.405, e14: 0.115, exx: 19.1, ezz: 51.8 }) },
    Al2O3: { name: 'Alumina Al₂O₃', sys: 'Trigonal', cls: '3̄m', piezo: false, ...build('trig', { c11: 49.7, c12: 16.3, c13: 11.1, c14: -2.35, c33: 49.8, c44: 14.7, rho: 3986, exx: 9.3, ezz: 11.5 }) },
    ZnO: { name: 'Zinc oxide ZnO', sys: 'Hexagonal', cls: '6mm', piezo: true, ...build('hex', { c11: 20.9, c12: 12.11, c13: 10.51, c33: 21.09, c44: 4.25, rho: 5676, e15: -0.48, e31: -0.57, e33: 1.32, exx: 8.55, ezz: 10.2 }) },
    CdS: { name: 'Cadmium sulfide CdS', sys: 'Hexagonal', cls: '6mm', piezo: true, ...build('hex', { c11: 8.56, c12: 5.32, c13: 4.62, c33: 9.36, c44: 1.49, rho: 4824, e15: -0.21, e31: -0.24, e33: 0.44, exx: 9.02, ezz: 9.53 }) },
    GaAs: { name: 'Gallium arsenide GaAs', sys: 'Cubic', cls: '4̄3m', piezo: true, ...build('cub', { c11: 11.88, c12: 5.38, c44: 5.94, rho: 5307, e14: 0.154, exx: 9.73 }) },
    BGO: { name: 'Bismuth germanium oxide Bi₁₂GeO₂₀', sys: 'Cubic', cls: '23', piezo: true, ...build('cub', { c11: 12.8, c12: 3.05, c44: 2.55, rho: 9230, e14: 0.99, exx: 34.2 }) },
    Si: { name: 'Silicon Si', sys: 'Cubic', cls: 'm3m', piezo: false, ...build('cub', { c11: 16.56, c12: 6.39, c44: 7.59, rho: 2329, exx: 11.7 }) },
    Iso: { name: 'Isotropic solid (example)', sys: 'Isotropic', cls: '—', piezo: false, ...build('iso', { c11: 10.7, c12: 5.1, c44: 2.8, rho: 2700, exx: 1 }) },
  };
  const VI = [[0, 5, 4], [5, 1, 3], [4, 3, 2]];
  const rad = d => d * Math.PI / 180;
  // Euler (phi, theta, psi): about Z, then about new x, then about new z. Rows = rotated axes x,y,z in crystal XYZ.
  function euler(phi, theta, psi) {
    const a = rad(phi), b = rad(theta), g = rad(psi);
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cg = Math.cos(g), sg = Math.sin(g);
    return [
      [cg * ca - cb * sa * sg, cg * sa + cb * ca * sg, sg * sb],
      [-sg * ca - cb * sa * cg, -sg * sa + cb * ca * cg, cg * sb],
      [sb * sa, -sb * ca, cb]];
  }
  function rotC(c, a) {
    const o = Z(6, 6);
    for (let i = 0; i < 3; i++) for (let j = i; j < 3; j++) for (let k = 0; k < 3; k++) for (let l = k; l < 3; l++) {
      let s = 0;
      for (let p = 0; p < 3; p++) { const ap = a[i][p]; if (!ap) continue;
        for (let q = 0; q < 3; q++) { const aq = ap * a[j][q]; if (!aq) continue;
          for (let r = 0; r < 3; r++) { const ar = aq * a[k][r]; if (!ar) continue;
            for (let t = 0; t < 3; t++) s += ar * a[l][t] * c[VI[p][q]][VI[r][t]]; } } }
      o[VI[i][j]][VI[k][l]] = s;
    }
    return o;
  }
  function rotE(e, a) {
    const o = Z(3, 6);
    for (let k = 0; k < 3; k++) for (let i = 0; i < 3; i++) for (let j = i; j < 3; j++) {
      let s = 0;
      for (let p = 0; p < 3; p++) for (let q = 0; q < 3; q++) for (let r = 0; r < 3; r++) s += a[k][p] * a[i][q] * a[j][r] * e[p][VI[q][r]];
      o[k][VI[i][j]] = s;
    }
    return o;
  }
  function rotEps(m, a) {
    const o = Z(3, 3);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { let s = 0; for (let p = 0; p < 3; p++) for (let q = 0; q < 3; q++) s += a[i][p] * a[j][q] * m[p][q]; o[i][j] = s; }
    return o;
  }
  function rotate(mat, a) { return { c: rotC(mat.c, a), e: rotE(mat.e, a), eps: rotEps(mat.eps, a), rho: mat.rho }; }
  function jacobi(A) {
    const a = A.map(r => r.slice()), v = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    for (let it = 0; it < 60; it++) {
      let off = Math.abs(a[0][1]) + Math.abs(a[0][2]) + Math.abs(a[1][2]);
      if (off < 1e-9 * (Math.abs(a[0][0]) + Math.abs(a[1][1]) + Math.abs(a[2][2]) + 1e-300)) break;
      for (let p = 0; p < 2; p++) for (let q = p + 1; q < 3; q++) {
        if (Math.abs(a[p][q]) < 1e-300) continue;
        const th = (a[q][q] - a[p][p]) / (2 * a[p][q]);
        const t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
        for (let k = 0; k < 3; k++) { const x = a[k][p], y = a[k][q]; a[k][p] = c * x - s * y; a[k][q] = s * x + c * y; }
        for (let k = 0; k < 3; k++) { const x = a[p][k], y = a[q][k]; a[p][k] = c * x - s * y; a[q][k] = s * x + c * y; }
        for (let k = 0; k < 3; k++) { const x = v[k][p], y = v[k][q]; v[k][p] = c * x - s * y; v[k][q] = s * x + c * y; }
      }
    }
    return [0, 1, 2].map(i => ({ val: a[i][i], vec: [v[0][i], v[1][i], v[2][i]] }));
  }
  // Christoffel. n = unit propagation vector, piezo = include stiffening. Returns three {v, pol}.
  function gamma(mat, n, piezo) {
    const G = Z(3, 3), { c, e, eps, rho } = mat;
    for (let i = 0; i < 3; i++) for (let k = i; k < 3; k++) {
      let s = 0; for (let j = 0; j < 3; j++) for (let l = 0; l < 3; l++) s += c[VI[i][j]][VI[k][l]] * n[j] * n[l];
      G[i][k] = G[k][i] = s;
    }
    if (piezo) {
      const g = [0, 0, 0]; let en = 0;
      for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) g[i] += e[k][VI[i][j]] * n[k] * n[j];
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) en += eps[i][j] * n[i] * n[j];
      for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) G[i][k] += g[i] * g[k] / en;
    }
    return G;
  }
  function christoffel(mat, n, piezo) { return jacobi(gamma(mat, n, piezo)).map(r => ({ v: Math.sqrt(Math.max(r.val, 0) / mat.rho), pol: r.vec })); }
  // label the three modes: L (most along n), Tperp (most along plane normal m), Tpar
  function modes(mat, n, m, piezo) {
    const r = christoffel(mat, n, piezo), dot = (a, b) => Math.abs(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
    let iL = 0; for (let i = 1; i < 3; i++) if (dot(r[i].pol, n) > dot(r[iL].pol, n)) iL = i;
    const rest = [0, 1, 2].filter(i => i !== iL);
    const iP = dot(r[rest[0]].pol, m) >= dot(r[rest[1]].pol, m) ? rest[0] : rest[1];
    const iT = rest[0] === iP ? rest[1] : rest[0];
    return { L: r[iL], Tperp: r[iP], Tpar: r[iT] };
  }
  const SECT = { XY: { u: [1, 0, 0], w: [0, 1, 0], m: [0, 0, 1] }, XZ: { u: [1, 0, 0], w: [0, 0, 1], m: [0, 1, 0] }, YZ: { u: [0, 1, 0], w: [0, 0, 1], m: [1, 0, 0] } };
  function dirIn(sec, deg) { const s = SECT[sec], c = Math.cos(rad(deg)), q = Math.sin(rad(deg)); return [0, 1, 2].map(i => c * s.u[i] + q * s.w[i]); }
  // Rayleigh wave on an isotropic half space
  function rayleigh(c11, c44, rho) {
    const vL = Math.sqrt(c11 / rho), vT = Math.sqrt(c44 / rho), k2 = (vT / vL) ** 2;
    const f = x => (2 - x * x) ** 2 - 4 * Math.sqrt(1 - x * x) * Math.sqrt(1 - k2 * x * x);
    let lo = 0.3, hi = 0.99999;
    for (let i = 0; i < 80; i++) { const mid = (lo + hi) / 2; if (f(lo) * f(mid) <= 0) hi = mid; else lo = mid; }
    const xi = (lo + hi) / 2, v = xi * vT;
    const q = Math.sqrt(1 - k2 * xi * xi), s = Math.sqrt(1 - xi * xi); // decay constants in units of k
    return { v, vL, vT, q, s,
      ux: kz => Math.exp(-q * kz) - (2 * q * s / (1 + s * s)) * Math.exp(-s * kz),
      uz: kz => q * (Math.exp(-q * kz) - (2 / (1 + s * s)) * Math.exp(-s * kz)) };
  }
  // Love waves: layer (mu1, rho1, thickness h in wavelengths) on substrate (mu2, rho2)
  function love(mu1, rho1, mu2, rho2, hOverLam) {
    const v1 = Math.sqrt(mu1 / rho1), v2 = Math.sqrt(mu2 / rho2), kh = 2 * Math.PI * hOverLam, out = [];
    const f = v => { const q = Math.sqrt(v * v / (v1 * v1) - 1), s = Math.sqrt(1 - v * v / (v2 * v2)); return mu1 * q * Math.sin(q * kh) - mu2 * s * Math.cos(q * kh); };
    const N = 4000; let pv = v1 * (1 + 1e-9), pf = f(pv);
    for (let i = 1; i <= N; i++) {
      const v = v1 + (v2 - v1) * i / N * (1 - 1e-9), fv = f(v);
      if (pf * fv < 0) { let a = pv, b = v; for (let j = 0; j < 60; j++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; }
        const vr = (a + b) / 2; out.push({ v: vr, q: Math.sqrt(vr * vr / (v1 * v1) - 1), s: Math.sqrt(1 - vr * vr / (v2 * v2)) }); }
      pv = v; pf = fv;
    }
    return { v1, v2, kh, modes: out };
  }
  // Lamb waves in an isotropic plate of thickness 2h (kh given). Real-valued Rayleigh-Lamb functions.
  function lamb(c11, c44, rho, kh, vmax) {
    const vL = Math.sqrt(c11 / rho), vT = Math.sqrt(c44 / rho);
    const cs = x2 => x2 >= 0 ? Math.cos(Math.sqrt(x2) * kh) : Math.cosh(Math.sqrt(-x2) * kh);
    const sd = x2 => { const a = Math.sqrt(Math.abs(x2)); return a < 1e-9 ? kh : (x2 >= 0 ? Math.sin(a * kh) / a : Math.sinh(a * kh) / a); }; // sin(ph)/p
    const sm = x2 => { const a = Math.sqrt(Math.abs(x2)); return x2 >= 0 ? a * Math.sin(a * kh) : -a * Math.sinh(a * kh); }; // p sin(ph)
    const P2 = v => v * v / (vL * vL) - 1, Q2 = v => v * v / (vT * vT) - 1; // in units of k^2
    const fS = v => { const p = P2(v), q = Q2(v); return (1 - q) ** 2 * cs(p) * sd(q) + 4 * sm(p) * cs(q); };
    const fA = v => { const p = P2(v), q = Q2(v); return (1 - q) ** 2 * sd(p) * cs(q) + 4 * sm(q) * cs(p); };
    const roots = f => { const r = [], N = 6000, v0 = vT * 0.05; let pv = v0, pf = f(pv);
      for (let i = 1; i <= N; i++) { const v = v0 + (vmax - v0) * i / N, fv = f(v);
        if (pf * fv < 0) { let a = pv, b = v; for (let j = 0; j < 60; j++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } r.push((a + b) / 2); }
        pv = v; pf = fv; }
      return r; };
    return { vL, vT, S: roots(fS), A: roots(fA), P2, Q2 };
  }

  /* ---------- symmetry: point groups, invariant patterns, compliance, Bond matrix ---------- */
  const mm3 = (A, B) => A.map((r, i) => B[0].map((_, j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
  const rotAx = (ax, deg) => { const t = rad(deg), c = Math.cos(t), s = Math.sin(t), n = Math.hypot(...ax), [x, y, z] = ax.map(v => v / n), C = 1 - c;
    return [[c + x * x * C, x * y * C - z * s, x * z * C + y * s], [y * x * C + z * s, c + y * y * C, y * z * C - x * s], [z * x * C - y * s, z * y * C + x * s, c + z * z * C]]; };
  const neg = A => A.map(r => r.map(v => -v)), mir = ax => { const n = Math.hypot(...ax), u = ax.map(v => v / n); return [0, 1, 2].map(i => [0, 1, 2].map(j => (i === j ? 1 : 0) - 2 * u[i] * u[j])); };
  const OPS = {
    inv: { a: neg([[1, 0, 0], [0, 1, 0], [0, 0, 1]]), t: 'inversion through the centre', k: 'inv' },
    C2y: { a: rotAx([0, 1, 0], 180), t: '2-fold rotation about Y', k: 'rot', ax: [0, 1, 0], n: 2 }, C2z: { a: rotAx([0, 0, 1], 180), t: '2-fold rotation about Z', k: 'rot', ax: [0, 0, 1], n: 2 },
    C2x: { a: rotAx([1, 0, 0], 180), t: '2-fold rotation about X', k: 'rot', ax: [1, 0, 0], n: 2 },
    C3z: { a: rotAx([0, 0, 1], 120), t: '3-fold rotation about Z', k: 'rot', ax: [0, 0, 1], n: 3 }, C4z: { a: rotAx([0, 0, 1], 90), t: '4-fold rotation about Z', k: 'rot', ax: [0, 0, 1], n: 4 },
    C6z: { a: rotAx([0, 0, 1], 60), t: '6-fold rotation about Z', k: 'rot', ax: [0, 0, 1], n: 6 }, C3d: { a: rotAx([1, 1, 1], 120), t: '3-fold rotation about the cube diagonal', k: 'rot', ax: [1, 1, 1], n: 3 },
    S4z: { a: neg(rotAx([0, 0, 1], 90)), t: '4-fold rotation about Z followed by inversion (4̄)', k: 'roti', ax: [0, 0, 1], n: 4 }, S3z: { a: neg(rotAx([0, 0, 1], 120)), t: '3-fold rotation about Z followed by inversion (3̄)', k: 'roti', ax: [0, 0, 1], n: 3 },
    S6z: { a: neg(rotAx([0, 0, 1], 60)), t: '6-fold rotation about Z followed by inversion (6̄)', k: 'roti', ax: [0, 0, 1], n: 6 },
    mx: { a: mir([1, 0, 0]), t: 'mirror in the YZ plane', k: 'mir', ax: [1, 0, 0] }, my: { a: mir([0, 1, 0]), t: 'mirror in the XZ plane', k: 'mir', ax: [0, 1, 0] }, mz: { a: mir([0, 0, 1]), t: 'mirror in the XY plane', k: 'mir', ax: [0, 0, 1] }
  };
  const CLASSES = [
    ['1', 'Triclinic', []], ['1̄', 'Triclinic', ['inv']],
    ['2', 'Monoclinic', ['C2y']], ['m', 'Monoclinic', ['my']], ['2/m', 'Monoclinic', ['C2y', 'my']],
    ['2mm', 'Orthorhombic', ['C2z', 'my']], ['222', 'Orthorhombic', ['C2z', 'C2x']], ['mmm', 'Orthorhombic', ['mx', 'my', 'mz']],
    ['4', 'Tetragonal', ['C4z']], ['4̄', 'Tetragonal', ['S4z']], ['4/m', 'Tetragonal', ['C4z', 'mz']], ['422', 'Tetragonal', ['C4z', 'C2x']], ['4mm', 'Tetragonal', ['C4z', 'my']], ['4̄2m', 'Tetragonal', ['S4z', 'C2x']], ['4/mmm', 'Tetragonal', ['C4z', 'mz', 'mx']],
    ['3', 'Trigonal', ['C3z']], ['3̄', 'Trigonal', ['S3z']], ['32', 'Trigonal', ['C3z', 'C2x']], ['3m', 'Trigonal', ['C3z', 'mx']], ['3̄m', 'Trigonal', ['S3z', 'mx']],
    ['6', 'Hexagonal', ['C6z']], ['6̄', 'Hexagonal', ['S6z']], ['6/m', 'Hexagonal', ['C6z', 'mz']], ['622', 'Hexagonal', ['C6z', 'C2x']], ['6mm', 'Hexagonal', ['C6z', 'mx']], ['6̄m2', 'Hexagonal', ['S6z', 'mx']], ['6/mmm', 'Hexagonal', ['C6z', 'mz', 'mx']],
    ['23', 'Cubic', ['C2z', 'C3d']], ['m3', 'Cubic', ['C2z', 'C3d', 'inv']], ['432', 'Cubic', ['C4z', 'C3d']], ['m3m', 'Cubic', ['C4z', 'C3d', 'inv']], ['4̄3m', 'Cubic', ['S4z', 'C3d']]
  ];
  function closure(gens) {
    const key = A => A.map(r => r.map(v => Math.round(v * 1e4) / 1e4 + 0).join(',')).join(';');
    const G = [[[1, 0, 0], [0, 1, 0], [0, 0, 1]]], seen = new Set([key(G[0])]);
    for (let i = 0; i < G.length; i++) for (const g of gens) { const h = mm3(g, G[i]), k = key(h); if (!seen.has(k)) { seen.add(k); G.push(h); } }
    return G;
  }
  function rank(rows) { const A = rows.map(r => r.slice()); let rk = 0; const m = A.length, n = A[0].length;
    for (let c = 0; c < n && rk < m; c++) { let p = rk; for (let i = rk; i < m; i++) if (Math.abs(A[i][c]) > Math.abs(A[p][c])) p = i; if (Math.abs(A[p][c]) < 1e-8) continue;
      [A[rk], A[p]] = [A[p], A[rk]]; for (let i = rk + 1; i < m; i++) { const f = A[i][c] / A[rk][c]; for (let j = c; j < n; j++) A[i][j] -= f * A[rk][j]; } rk++; }
    return rk; }
  /* average generic tensors over the group -> forced pattern; rank of averaged basis -> number of independent constants */
  function invariant(gens) {
    const G = closure(gens.map(k => OPS[k].a)), n = G.length;
    const avg = (T, rot, R, Cc) => { const o = Z(R, Cc); for (const g of G) { const r = rot(T, g); for (let i = 0; i < R; i++) for (let j = 0; j < Cc; j++) o[i][j] += r[i][j] / n; } return o; };
    let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return 0.3 + (seed / 2147483647) * 2; };
    const c0 = Z(6, 6), e0 = Z(3, 6), p0 = Z(3, 3);
    for (let i = 0; i < 6; i++) for (let j = i; j < 6; j++) c0[i][j] = c0[j][i] = rnd() * (i === j ? 3 : 1);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) e0[i][j] = rnd();
    for (let i = 0; i < 3; i++) for (let j = i; j < 3; j++) p0[i][j] = p0[j][i] = rnd() * (i === j ? 3 : 1);
    const c = avg(c0, rotC, 6, 6), e = avg(e0, rotE, 3, 6), eps = avg(p0, rotEps, 3, 3);
    const flat = M => [].concat(...M), rows = [];
    for (let i = 0; i < 6; i++) for (let j = i; j < 6; j++) { const b = Z(6, 6); b[i][j] = b[j][i] = 1; rows.push(flat(avg(b, rotC, 6, 6))); }
    const nc = rank(rows); rows.length = 0;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) { const b = Z(3, 6); b[i][j] = 1; rows.push(flat(avg(b, rotE, 3, 6))); }
    const ne = rank(rows); rows.length = 0;
    for (let i = 0; i < 3; i++) for (let j = i; j < 3; j++) { const b = Z(3, 3); b[i][j] = b[j][i] = 1; rows.push(flat(avg(b, rotEps, 3, 3))); }
    const np = rank(rows);
    return { G, order: n, c, e, eps, nc, ne, np, centro: G.some(g => Math.abs(g[0][0] + 1) < 1e-6 && Math.abs(g[1][1] + 1) < 1e-6 && Math.abs(g[2][2] + 1) < 1e-6 && Math.abs(g[0][1]) < 1e-6 && Math.abs(g[0][2]) < 1e-6 && Math.abs(g[1][2]) < 1e-6) };
  }
  function inv6(Min) { const n = 6, A = Min.map((r, i) => r.concat([0, 1, 2, 3, 4, 5].map(j => i === j ? 1 : 0)));
    for (let c = 0; c < n; c++) { let p = c; for (let i = c; i < n; i++) if (Math.abs(A[i][c]) > Math.abs(A[p][c])) p = i; [A[c], A[p]] = [A[p], A[c]]; const d = A[c][c]; for (let j = 0; j < 2 * n; j++) A[c][j] /= d;
      for (let i = 0; i < n; i++) if (i !== c) { const f = A[i][c]; if (f) for (let j = 0; j < 2 * n; j++) A[i][j] -= f * A[c][j]; } }
    return A.map(r => r.slice(n)); }
  /* piezoelectric strain matrix [d] = [e][s], in C/N */
  function dMatrix(mat) { const s = inv6(mat.c), d = Z(3, 6); for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) for (let k = 0; k < 6; k++) d[i][j] += mat.e[i][k] * s[k][j]; return d; }
  const PAIR = [[0, 0], [1, 1], [2, 2], [1, 2], [0, 2], [0, 1]];
  function bondM(a) { const M = Z(6, 6); for (let I = 0; I < 6; I++) for (let J = 0; J < 6; J++) { const [i, j] = PAIR[I], [k, l] = PAIR[J]; M[I][J] = k === l ? a[i][k] * a[j][k] : a[i][k] * a[j][l] + a[i][l] * a[j][k]; } return M; }
  return { M, euler, rotate, christoffel, modes, SECT, dirIn, rayleigh, love, lamb, rad, VI, OPS, CLASSES, invariant, gamma, dMatrix, bondM, rotAx, inv6 };
})();
if (typeof module !== 'undefined') module.exports = P;

/* ---------- general surface-wave solver for piezoelectric half-spaces (partial-wave method) ---------- */
const SAW = (() => {
  const VI = P.VI, EPS0 = 8.854e-12 / 1e-10;
  const cx = (re, im = 0) => [re, im], add = (a, b) => [a[0] + b[0], a[1] + b[1]], sub = (a, b) => [a[0] - b[0], a[1] - b[1]], mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  const div = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }, abs = a => Math.hypot(a[0], a[1]);
  function det3(m, r, c) { const R = [0, 1, 2, 3].filter(i => i !== r), Cc = [0, 1, 2, 3].filter(i => i !== c), a = (i, j) => m[R[i]][Cc[j]];
    return add(sub(mul(a(0, 0), sub(mul(a(1, 1), a(2, 2)), mul(a(1, 2), a(2, 1)))), mul(a(0, 1), sub(mul(a(1, 0), a(2, 2)), mul(a(1, 2), a(2, 0))))), mul(a(0, 2), sub(mul(a(1, 0), a(2, 1)), mul(a(1, 1), a(2, 0))))); }
  function det4(m) { let d = [0, 0]; for (let c = 0; c < 4; c++) { const t = mul(m[0][c], det3(m, 0, c)); d = c % 2 ? sub(d, t) : add(d, t); } return d; }
  /* scaled tensors: c/1e10, e as is, eps/1e-10 */
  function prep(mat) { const c = mat.c.map(r => r.map(v => v / 1e10)), e = mat.e, eps = mat.eps.map(r => r.map(v => v / 1e-10));
    /* Gamma(b) = G0 + b G1 + b^2 G2 with d = (1,0,b) */
    const Z3 = () => [[0, 0, 0], [0, 0, 0], [0, 0, 0]], G = [Z3(), Z3(), Z3()], g = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], ed = [0, 0, 0];
    const pw = (j, l) => (j === 2 ? 1 : 0) + (l === 2 ? 1 : 0);
    for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) for (const j of [0, 2]) for (const l of [0, 2]) G[pw(j, l)][i][k] += c[VI[i][j]][VI[k][l]];
    for (let i = 0; i < 3; i++) for (const k of [0, 2]) for (const j of [0, 2]) g[pw(k, j)][i] += e[k][VI[i][j]];
    for (const j of [0, 2]) for (const k of [0, 2]) ed[pw(j, k)] += eps[j][k];
    return { c, e, eps, G, g, ed, rho: mat.rho / 1e10 }; }
  function Lmat(p, b, rv2) { const b2 = mul(b, b), q = (a0, a1, a2) => add(add([a0, 0], [a1 * b[0], a1 * b[1]]), [a2 * b2[0], a2 * b2[1]]), m = [];
    for (let i = 0; i < 3; i++) { m.push([]); for (let k = 0; k < 3; k++) { const v = q(p.G[0][i][k], p.G[1][i][k], p.G[2][i][k]); m[i].push(i === k ? [v[0] - rv2, v[1]] : v); } m[i].push(q(p.g[0][i], p.g[1][i], p.g[2][i])); }
    m.push([m[0][3], m[1][3], m[2][3], (v => [-v[0], -v[1]])(q(p.ed[0], p.ed[1], p.ed[2]))]); return m; }
  const ROOTS9 = Array.from({ length: 9 }, (_, j) => [Math.cos(2 * Math.PI * j / 9), Math.sin(2 * Math.PI * j / 9)]);
  function polyRoots(p, rv2) {
    const vals = ROOTS9.map(b => det4(Lmat(p, b, rv2))), co = [];
    for (let m = 0; m <= 8; m++) { let s = [0, 0]; for (let j = 0; j < 9; j++) { const a = -2 * Math.PI * j * m / 9; s = add(s, mul(vals[j], [Math.cos(a), Math.sin(a)])); } co.push([s[0] / 9, s[1] / 9]); }
    const lead = co[8], c = co.map(v => div(v, lead));
    let r = Array.from({ length: 8 }, (_, i) => { const a = 0.4 + 2 * Math.PI * i / 8; return [1.1 * Math.cos(a), 1.1 * Math.sin(a)]; });
    for (let it = 0; it < 200; it++) { let mx = 0; const nr = r.map((z, i) => { let pv = [1, 0]; for (let m = 7; m >= 0; m--) pv = add(mul(pv, z), c[m]); let dn = [1, 0]; for (let j = 0; j < 8; j++) if (j !== i) dn = mul(dn, sub(z, r[j])); const dz = div(pv, dn); mx = Math.max(mx, abs(dz)); return sub(z, dz); }); r = nr; if (mx < 1e-13) break; }
    return r; }
  function nullVec(m) { let best = null, bn = -1; for (let r = 0; r < 4; r++) { const v = [0, 1, 2, 3].map(c => { const d = det3(m, r, c); return (r + c) % 2 ? [-d[0], -d[1]] : d; }), n = Math.hypot(...v.map(abs)); if (n > bn) { bn = n; best = v; } } return best.map(x => [x[0] / bn, x[1] / bn]); }
  /* boundary determinant at velocity v; metal = shorted surface. Returns {d: |det|, real: number of non-decaying roots} */
  function bdet(p, v, metal) {
    const rv2 = p.rho * v * v, roots = polyRoots(p, rv2), dec = roots.filter(b => b[1] < -1e-7).sort((a, b) => a[1] - b[1]);
    if (dec.length !== 4) return { d: NaN, n: dec.length };
    const B = [[], [], [], []];
    dec.forEach((b, n) => { const al = nullVec(Lmat(p, b, rv2)), d = [[1, 0], [0, 0], b];
      for (let i = 0; i < 3; i++) { let s = [0, 0]; for (let k = 0; k < 3; k++) for (const l of [0, 2]) s = add(s, mul([p.c[VI[2][i]][VI[k][l]], 0], mul(d[l], al[k]))); for (const k of [0, 2]) s = add(s, mul([p.e[k][VI[2][i]], 0], mul(d[k], al[3]))); B[i][n] = s; }
      if (metal) B[3][n] = al[3]; else { let s = [0, 0]; for (let k = 0; k < 3; k++) for (const l of [0, 2]) s = add(s, mul([p.e[2][VI[k][l]], 0], mul(d[l], al[k]))); for (const k of [0, 2]) s = sub(s, mul([p.eps[2][k], 0], mul(d[k], al[3]))); B[3][n] = add(s, mul([0, EPS0], al[3])); } });
    return { d: abs(det4(B)), n: 4 }; }
  /* find surface-wave velocities for a rotated material: scan below the bulk limit, refine minima */
  function solve(mat, metal, opts = {}) {
    const p = prep(mat), bulk = P.christoffel(mat, [1, 0, 0], true).map(m => m.v).sort((a, b) => a - b);
    let hi = bulk[2] * 1.02; const lo = bulk[0] * 0.55, N = opts.N || 260, pts = [];
    for (let i = 0; i <= N; i++) { const v = lo + (hi - lo) * i / N, r = bdet(p, v, metal); if (r.n !== 4) { hi = v; break; } pts.push([v, r.d]); }
    const out = []; const med = pts.map(q => q[1]).sort((a, b) => a - b)[Math.floor(pts.length / 2)] || 1;
    for (let i = 1; i < pts.length - 1; i++) if (pts[i][1] < pts[i - 1][1] && pts[i][1] <= pts[i + 1][1]) {
      let a = pts[i - 1][0], b = pts[i + 1][0]; const gr = 0.6180339887; let c1 = b - gr * (b - a), c2 = a + gr * (b - a), f1 = bdet(p, c1, metal).d, f2 = bdet(p, c2, metal).d;
      for (let k = 0; k < 44; k++) { if (!(f1 > f2)) { b = c2; c2 = c1; f2 = f1; c1 = b - gr * (b - a); f1 = bdet(p, c1, metal).d; } else { a = c1; c1 = c2; f1 = f2; c2 = a + gr * (b - a); f2 = bdet(p, c2, metal).d; } }
      const v = (a + b) / 2, d = bdet(p, v, metal).d; if (d < med * 1e-7) out.push({ v, d: d / med }); }
    return { waves: out, limit: hi, bulk }; }
  return { solve, bdet, prep };
})();
if (typeof module !== 'undefined' && typeof window === 'undefined') module.exports = SAW;

/* ---------- core: scene framework, theme colours, drawing helpers ---------- */
const TAU = Math.PI * 2;
const Scenes = {}, Insts = [];
function scene(name, def) { Scenes[name] = def; }
const C = {};
function readColors() {
  const cs = getComputedStyle(document.documentElement), g = k => cs.getPropertyValue(k).trim();
  Object.assign(C, { bg: g('--bg'), panel: g('--panel'), stage: g('--stage'), ink: g('--ink'), mute: g('--mute'), line: g('--line'), acc: g('--acc'), soft: g('--acc-soft'), L: g('--wL'), Tp: g('--wTp'), Ts: g('--wTs'), ok: g('--ok') });
}
const FM = '"IBM Plex Mono",ui-monospace,monospace', FS = '"Bricolage Grotesque","Avenir Next","Segoe UI",system-ui,sans-serif';
const fmt = (x, d = 1) => { const s = Number(x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); return /^-0(\.0+)?$/.test(s) ? s.slice(1) : s; };
const ov = s => String(s).replace(/(\d)\u0304/g, '<span class="ov">$1</span>');
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
/* drawing helpers bound to a 2D context */
function G(ctx, w, h) {
  const g = { ctx, w, h, narrow: w < 560 };
  g.line = (x1, y1, x2, y2, col, lw = 1, dash) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); };
  g.arrow = (x1, y1, x2, y2, col, lw = 1.6, head = 7) => { const a = Math.atan2(y2 - y1, x2 - x1), d = Math.hypot(x2 - x1, y2 - y1); if (d < 1.5) return; ctx.save(); ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); const hd = Math.min(head, d * 0.6); ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - hd * Math.cos(a - 0.4), y2 - hd * Math.sin(a - 0.4)); ctx.lineTo(x2 - hd * Math.cos(a + 0.4), y2 - hd * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill(); ctx.restore(); };
  g.dot = (x, y, r, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };
  g.text = (s, x, y, col = C.mute, size = 12, align = 'left', font = FS, base = 'alphabetic') => { ctx.fillStyle = col; ctx.font = `${size}px ${font}`; ctx.textAlign = align; ctx.textBaseline = base; ctx.fillText(s, x, y); };
  g.rect = (x, y, ww, hh, fill, stroke) => { if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, ww, hh); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.strokeRect(x + .5, y + .5, ww, hh); } };
  g.path = (pts, col, lw = 1.5, dash, close) => { if (pts.length < 2) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); if (close) ctx.closePath(); ctx.stroke(); ctx.restore(); };
  /* axes frame: returns mappers. r = {x,y,w,h} */
  g.frame = (r, o) => {
    const X = v => r.x + (v - o.x0) / (o.x1 - o.x0) * r.w, Y = v => r.y + r.h - (v - o.y0) / (o.y1 - o.y0) * r.h;
    ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1;
    (o.xt || []).forEach(v => { g.line(X(v), r.y, X(v), r.y + r.h, C.line, 1); g.text(o.xf ? o.xf(v) : String(v), X(v), r.y + r.h + 14, C.mute, 11, 'center', FM); });
    (o.yt || []).forEach(v => { g.line(r.x, Y(v), r.x + r.w, Y(v), C.line, 1); g.text(o.yf ? o.yf(v) : String(v), r.x - 6, Y(v) + 4, C.mute, 11, 'right', FM); });
    ctx.strokeStyle = C.mute; ctx.strokeRect(r.x + .5, r.y + .5, r.w, r.h); ctx.restore();
    if (o.xl) g.text(o.xl, r.x + r.w / 2, r.y + r.h + 30, C.mute, 12, 'center');
    if (o.yl) { ctx.save(); ctx.translate(r.x - (o.ylo || 40), r.y + r.h / 2); ctx.rotate(-Math.PI / 2); g.text(o.yl, 0, 0, C.mute, 12, 'center'); ctx.restore(); }
    if (o.title) g.text(o.title, r.x, r.y - 8, C.ink, 12.5, 'left');
    return { X, Y };
  };
  /* mix a colour with transparency */
  g.alpha = (a, fn) => { ctx.save(); ctx.globalAlpha = a; fn(); ctx.restore(); };
  return g;
}
/* minimal complex arithmetic for Lamb mode shapes */
const Cx = {
  c: (re, im = 0) => ({ re, im }), add: (a, b) => ({ re: a.re + b.re, im: a.im + b.im }), sub: (a, b) => ({ re: a.re - b.re, im: a.im - b.im }),
  mul: (a, b) => ({ re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re }),
  div: (a, b) => { const d = b.re * b.re + b.im * b.im || 1e-300; return { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d }; },
  sqrtReal: x => x >= 0 ? { re: Math.sqrt(x), im: 0 } : { re: 0, im: Math.sqrt(-x) },
  cos: a => ({ re: Math.cos(a.re) * Math.cosh(a.im), im: -Math.sin(a.re) * Math.sinh(a.im) }),
  sin: a => ({ re: Math.sin(a.re) * Math.cosh(a.im), im: Math.cos(a.re) * Math.sinh(a.im) }),
  scale: (a, s) => ({ re: a.re * s, im: a.im * s })
};
/* Lamb mode shape: returns f(zOverH in [-1,1]) -> {ux:{re,im}, uz:{re,im}} (k = 1, z up positive) */
function lambShape(L, v, kh, symmetric) {
  const p = Cx.sqrtReal(L.P2(v)), q = Cx.sqrtReal(L.Q2(v)), I = Cx.c(0, 1), q2m1 = Cx.c(L.Q2(v) - 1, 0);
  const ph = Cx.scale(p, kh), qh = Cx.scale(q, kh);
  let B;
  if (symmetric) B = Cx.div(Cx.mul(Cx.mul(Cx.c(0, 2), p), Cx.sin(ph)), Cx.mul(q2m1, Cx.sin(qh)));
  else B = Cx.div(Cx.mul(Cx.mul(Cx.c(0, -2), p), Cx.cos(ph)), Cx.mul(q2m1, Cx.cos(qh)));
  const raw = zr => { const pz = Cx.scale(p, zr * kh), qz = Cx.scale(q, zr * kh);
    if (symmetric) return { ux: Cx.sub(Cx.mul(I, Cx.cos(pz)), Cx.mul(Cx.mul(q, B), Cx.cos(qz))), uz: Cx.add(Cx.scale(Cx.mul(p, Cx.sin(pz)), -1), Cx.mul(Cx.mul(I, B), Cx.sin(qz))) };
    return { ux: Cx.add(Cx.mul(I, Cx.sin(pz)), Cx.mul(Cx.mul(q, B), Cx.sin(qz))), uz: Cx.add(Cx.mul(p, Cx.cos(pz)), Cx.mul(Cx.mul(I, B), Cx.cos(qz))) }; };
  let mx = 1e-12; for (let i = 0; i <= 20; i++) { const u = raw(-1 + i / 10); mx = Math.max(mx, Math.hypot(u.ux.re, u.ux.im), Math.hypot(u.uz.re, u.uz.im)); }
  return zr => { const u = raw(zr); return { ux: Cx.scale(u.ux, 1 / mx), uz: Cx.scale(u.uz, 1 / mx) }; };
}
/* ---------- instance wiring ---------- */
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches, TIME = 0, last = 0;
function mount() {
  document.querySelectorAll('figure.fig[data-scene]').forEach(fig => {
    const def = Scenes[fig.dataset.scene]; if (!def) { console.error('no scene', fig.dataset.scene); return; }
    const S = Object.assign({}, def.state ? def.state() : {}, fig.dataset.opts ? JSON.parse(fig.dataset.opts) : {});
    const canvas = fig.querySelector('canvas'), inst = { def, S, fig, canvas, ctx: canvas.getContext('2d'), vis: false, outs: {}, cache: {} };
    fig.querySelectorAll('[data-o]').forEach(el => inst.outs[el.dataset.o] = el);
    inst.out = (k, html) => { const el = inst.outs[k]; if (el && el._v !== html) { el.innerHTML = html; el._v = html; } };
    fig.querySelectorAll('[data-k]').forEach(el => {
      const k = el.dataset.k, lab = fig.querySelector(`output[data-for="${k}"]`);
      const rd = () => el.type === 'checkbox' ? el.checked : (el.type === 'range' || el.type === 'number' || el.dataset.num !== undefined) ? parseFloat(el.value) : el.value;
      const show = () => { if (lab) lab.textContent = (el.dataset.fmt ? (+el.value).toFixed(+el.dataset.fmt) : el.value) + (lab.dataset.unit || el.dataset.unit || ''); };
      if (S[k] !== undefined && el.type !== 'checkbox') el.value = S[k]; else if (S[k] !== undefined) el.checked = S[k];
      S[k] = rd(); show();
      el.addEventListener('input', () => { S[k] = rd(); show(); if (def.onInput) def.onInput(S, k, inst); });
      inst['el_' + k] = el; el._show = show;
    });
    inst.set = (k, v) => { S[k] = v; const el = inst['el_' + k]; if (el) { el.value = v; el._show(); } };
    fig.querySelectorAll('[data-act]').forEach(b => b.addEventListener('click', () => def.actions[b.dataset.act](S, inst)));
    if (def.init) def.init(S, inst);
    Insts.push(inst);
  });
  const io = new IntersectionObserver(es => es.forEach(e => { const i = Insts.find(x => x.canvas === e.target); if (i) i.vis = e.isIntersecting; }), { rootMargin: '120px' });
  Insts.forEach(i => io.observe(i.canvas));
}
function sizeCanvas(inst) {
  const w = inst.canvas.clientWidth; if (!w) return false;
  const ar = w < 560 ? (inst.def.arN || inst.def.ar * 1.5) : inst.def.ar, h = Math.round(w * ar), dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (inst.w !== w || inst.h !== h || inst.dpr !== dpr) { inst.canvas.width = w * dpr; inst.canvas.height = h * dpr; inst.canvas.style.height = h + 'px'; inst.w = w; inst.h = h; inst.dpr = dpr; }
  inst.ctx.setTransform(dpr, 0, 0, dpr, 0, 0); return true;
}
let colorTick = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; if (playing) TIME += dt;
  if (now - colorTick > 700) { readColors(); colorTick = now; }
  for (const inst of Insts) {
    if (!inst.vis || !inst.fig.offsetParent) continue;
    if (!sizeCanvas(inst)) continue;
    inst.ctx.clearRect(0, 0, inst.w, inst.h);
    try { inst.def.draw(G(inst.ctx, inst.w, inst.h), inst.S, TIME, inst, dt); } catch (e) { if (!inst.err) { inst.err = true; console.error('scene ' + inst.fig.dataset.scene, e); } }
  }
  requestAnimationFrame(frame);
}
function route() {
  const id = document.body.dataset.page || 'start';
  document.querySelectorAll('#toc a').forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === HREF(id) ? 'true' : 'false'));
  if (typeof navPill === 'function') navPill(); if (typeof journeyVisit === 'function') journeyVisit(id);
}
function boot() {
  readColors(); mount(); if (typeof journeyInit === 'function') journeyInit(); if (typeof fxInit === 'function') fxInit(); route();
  const pb = document.getElementById('playBtn'), lab = () => pb.textContent = playing ? 'Pause animations' : 'Play animations';
  lab(); pb.addEventListener('click', () => { playing = !playing; lab(); });
  requestAnimationFrame(frame);
}

/* ================= Chapter 1 ================= */
const EX_ISO = { c11: 10.7e10, c44: 2.8e10, rho: 2700 };
const WT_INFO = {
  L: ['Longitudinal bulk wave (L, or P wave)', 'Particles move back and forth along the direction of travel. Zones of compression and stretching run through the whole solid. This is the fastest wave a solid supports.'],
  TV: ['Transverse vertical bulk wave (TV)', 'Particles move up and down, at right angles to the direction of travel. The material shears without changing volume, which makes this wave slower than the L wave.'],
  TH: ['Transverse horizontal bulk wave (TH, also called SH)', 'Particles move sideways, in and out of the page here, again at right angles to the direction of travel. The dots swell as they come toward you and shrink as they move away.'],
  R: ['Rayleigh surface wave', 'An L part and a TV part locked together under a free surface. Each particle traces an ellipse, and the motion fades within about two wavelengths of depth. This is the wave most SAW devices use.'],
  Love: ['Love wave', 'A sideways (TH) wave trapped in a slow thin layer bonded to a faster substrate. Motion is largest at the surface and dies away inside the substrate.'],
  BG: ['Bleustein–Gulyaev wave', 'A sideways (TH) surface wave that exists only because the crystal is piezoelectric. It needs no added layer, and it reaches several wavelengths deep.'],
  Lamb: ['Lamb wave (flexure mode A0)', 'A plate has two free surfaces close together, so the L and TV parts are guided by both. In this lowest flexure mode the plate bends like a ribbon.']
};
scene('wavetypes', {
  ar: 0.4, arN: 0.78,
  state: () => ({ type: 'L' }),
  draw(g, S, t, inst) {
    const { w, h } = g, nx = g.narrow ? 22 : 40, type = S.type;
    const rows = type === 'Lamb' ? 7 : 11, lam = (type === 'R' || type === 'Lamb') ? 8 : 9, k = TAU / lam, om = TAU * 0.42;
    const dx = (w - 60) / (nx - 1), dz = Math.min(dx * 1.35, (h - 104) / 10), x0 = 30, y0 = 64 + (type === 'Lamb' ? 2 * dz : 0), A = 0.36;
    const c = inst.cache;
    if (!c.ray) { c.ray = P.rayleigh(EX_ISO.c11, EX_ISO.c44, EX_ISO.rho); c.w0 = Math.abs(c.ray.uz(0)); }
    const hL = 3;
    if (!c.love || c.loveLam !== lam) { c.love = P.love(3.12e10, 2203, 7.95e10, 2329, hL / lam).modes[0]; c.loveLam = lam; }
    if (!c.lamb) { const L = P.lamb(EX_ISO.c11, EX_ISO.c44, EX_ISO.rho, k * 3, 9000); c.lamb = lambShape(L, L.A[0], k * 3, false); }
    const disp = (i, j, tt) => {
      const th = k * i - om * tt, s = Math.sin(th), co = Math.cos(th), kz = k * j;
      switch (type) {
        case 'L': return [A * s, 0, 0];
        case 'TV': return [0, 0, A * s];
        case 'TH': return [0, A * 1.2 * s, 0];
        case 'R': return [1.7 * A * c.ray.ux(kz) / c.w0 * s, 0, 1.7 * A * c.ray.uz(kz) / c.w0 * co];
        case 'Love': { const m = c.love, a = j <= hL ? Math.cos(m.q * kz) : Math.cos(m.q * k * hL) * Math.exp(-m.s * k * (j - hL)); return [0, A * 1.5 * a * s, 0]; }
        case 'BG': return [0, A * 1.5 * Math.exp(-0.085 * kz) * s, 0];
        case 'Lamb': { const u = c.lamb(1 - 2 * j / (rows - 1)); return [1.5 * A * (u.ux.re * co - u.ux.im * s), 0, -1.5 * A * (u.uz.re * co - u.uz.im * s)]; }
      }
    };
    const pos = (i, j, tt) => { const u = disp(i, j, tt); return [x0 + (i + u[0] + 0.55 * u[1]) * dx, y0 + (j + u[2]) * dz - 0.55 * u[1] * dz, u[1]]; };
    const surf = type === 'R' || type === 'Love' || type === 'BG';
    if (type === 'Love') { g.alpha(0.5, () => g.rect(x0 - 10, y0 - dz * 0.5, w - 40, dz * (hL + 0.5), C.soft)); g.text('slow layer', w - 34, y0 + dz * 1.2, C.acc, 11.5, 'right'); g.text('faster substrate', w - 34, y0 + dz * (hL + 1.5), C.mute, 11.5, 'right'); }
    if (surf) { g.line(x0 - 10, y0 - dz * 0.62, w - 20, y0 - dz * 0.62, C.mute, 1, [4, 4]); g.text('free surface', x0 - 8, y0 - dz * 0.62 - 6, C.mute, 11.5); }
    if (type === 'Lamb') { g.text('free surface (top)', x0 - 8, y0 - dz * 0.9, C.mute, 11.5); g.text('free surface (bottom)', x0 - 8, y0 + (rows - 1) * dz + dz * 1.2, C.mute, 11.5); }
    const col = { L: C.L, TV: C.Tp, TH: C.Ts, R: C.acc, Love: C.Ts, BG: C.Ts, Lamb: C.acc }[type];
    for (let j = 0; j < rows; j++) for (let i = 0; i < nx; i++) { const p = pos(i, j, t), r = 2.3 + (p[2] / A) * 0.9; g.ctx.globalAlpha = j === 0 ? 1 : 0.62; g.dot(p[0], p[1], Math.max(1, r), j === 0 ? col : C.ink); }
    g.ctx.globalAlpha = 1;
    /* traced particles */
    const ti = Math.round(nx * 0.3), tj = [0, type === 'Lamb' ? rows - 1 : (type === 'Love' ? hL + 2 : 5)];
    tj.forEach(j => { const pts = []; for (let m = 0; m <= 48; m++) { const p = pos(ti, j, m / 48 * TAU / om); pts.push([p[0], p[1]]); } g.path(pts, C.acc, 1.4); const p = pos(ti, j, t); g.dot(p[0], p[1], 4.2, C.acc); });
    g.arrow(w * 0.62, 26, w * 0.62 + 90, 26, C.ink, 1.6); g.text('direction of travel', w * 0.62 - 8, 30, C.ink, 12, 'right');
    g.text('teal loops: path of one particle over a full cycle', x0 - 8, h - 10, C.mute, 11.5);
    inst.out('desc', `<b style="color:var(--ink)">${WT_INFO[type][0]}.</b> ${WT_INFO[type][1]}`);
  }
});
scene('scale', {
  ar: 0.42, arN: 0.95,
  state: () => ({ we: 5, v: 3995 }),
  draw(g, S, t, inst) {
    const { w, h } = g, lam = 4 * S.we, f = S.v / (lam * 1e-6), lamEM = 3e8 / f;
    const A = g.narrow ? { x: 20, y: 30, w: w - 40, h: h * 0.42 } : { x: 24, y: 34, w: w * 0.52, h: h - 78 };
    const B = g.narrow ? { x: 54, y: h * 0.62, w: w - 80, h: h * 0.22 } : { x: w * 0.66, y: 60, w: w * 0.3, h: h - 130 };
    /* IDT drawing: finger width fixed on screen, scale bar gives the real size */
    const n = g.narrow ? 12 : 16, fw = A.w / (2 * n + 1), top = A.y + 30, bot = A.y + A.h;
    g.rect(A.x, top - 8, A.w, 8, C.acc); g.rect(A.x, bot, A.w, 8, C.mute);
    for (let i = 0; i < n; i++) { const x = A.x + fw * (2 * i + 0.5), up = i % 2 === 0; g.rect(x, up ? top : top + 14, fw, bot - top - 14, up ? C.acc : C.mute); }
    const pts = []; for (let x = 0; x <= A.w; x += 2) pts.push([A.x + x, top - 22 + 9 * Math.sin(TAU * (x / (4 * fw)) - t * 5)]);
    g.path(pts, C.L, 1.8);
    g.text('+', A.x - 10, top - 1, C.acc, 13, 'center', FM); g.text('−', A.x - 10, bot + 8, C.mute, 13, 'center', FM);
    const bx = A.x + fw * 0.5, by = bot + 24; g.line(bx, by, bx + 4 * fw, by, C.ink, 1.5); g.line(bx, by - 4, bx, by + 4, C.ink, 1.5); g.line(bx + 4 * fw, by - 4, bx + 4 * fw, by + 4, C.ink, 1.5);
    g.text(`λ = 4 × ${fmt(S.we, 1)} µm = ${fmt(lam, 1)} µm`, bx + 4 * fw + 10, by + 4, C.ink, 12.5, 'left', FM);
    /* log comparison of wavelengths */
    const lo = -6.5, hi = 2.5, X = v => B.x + (Math.log10(v) - lo) / (hi - lo) * B.w;
    g.text('Wavelength at this frequency (log scale)', B.x - 30, B.y - 14, C.ink, 12.5);
    [[-6, '1 µm'], [-3, '1 mm'], [0, '1 m'], [2, '100 m']].forEach(([e, s]) => { g.line(X(10 ** e), B.y, X(10 ** e), B.y + B.h, C.line); g.text(s, X(10 ** e), B.y + B.h + 14, C.mute, 11, 'center', FM); });
    const bh = B.h * 0.28; g.rect(X(10 ** lo), B.y + B.h * 0.12, X(lam * 1e-6) - X(10 ** lo), bh, C.L); g.rect(X(10 ** lo), B.y + B.h * 0.58, X(lamEM) - X(10 ** lo), bh, C.Ts);
    g.text('acoustic', X(lam * 1e-6) + 6, B.y + B.h * 0.12 + bh * 0.7, C.L, 12); g.text('radio', X(lamEM) + 6, B.y + B.h * 0.58 + bh * 0.7, C.Ts, 12);
    inst.out('f', (f >= 1e9 ? fmt(f / 1e9, 3) + ' GHz' : fmt(f / 1e6, 2) + ' MHz'));
    inst.out('lam', fmt(lam, 1) + ' µm'); inst.out('em', lamEM >= 1 ? fmt(lamEM, 2) + ' m' : fmt(lamEM * 100, 1) + ' cm'); inst.out('ratio', '× ' + fmt(3e8 / S.v, 0));
  }
});
/* ================= Chapter 2 ================= */
scene('stress', {
  ar: 0.42, arN: 0.9,
  state: () => ({ mode: 'normal' }),
  draw(g, S, t, inst) {
    const { w, h } = g, s = 0.13 * Math.sin(t * 2.2), cx = g.narrow ? w / 2 : w * 0.3, cy = g.narrow ? h * 0.33 : h / 2, a = Math.min(g.narrow ? w * 0.22 : w * 0.13, h * 0.3);
    let M;
    if (S.mode === 'normal') M = [[1 + s, 0], [0, 1 - 0.3 * s]]; else if (S.mode === 'shear') M = [[1, s], [s, 1]]; else M = [[1 + s * 0.6, 0], [0, 1 + s * 0.6]];
    const tr = (x, y) => [cx + (M[0][0] * x + M[0][1] * y) * a, cy - (M[1][0] * x + M[1][1] * y) * a];
    g.ctx.setLineDash([4, 4]); g.ctx.strokeStyle = C.mute; g.ctx.strokeRect(cx - a, cy - a, 2 * a, 2 * a); g.ctx.setLineDash([]);
    const n = 6; g.ctx.fillStyle = C.soft; g.ctx.beginPath(); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach((p, i) => { const q = tr(p[0], p[1]); i ? g.ctx.lineTo(q[0], q[1]) : g.ctx.moveTo(q[0], q[1]); }); g.ctx.closePath(); g.ctx.fill();
    for (let i = 0; i <= n; i++) { const u = -1 + 2 * i / n; g.path([tr(u, -1), tr(u, 1)], C.acc, i % n ? 0.7 : 1.8); g.path([tr(-1, u), tr(1, u)], C.acc, i % n ? 0.7 : 1.8); }
    const L = 34 * s / 0.13, col = C.L;
    const face = (x, y, dx, dy) => { const p = tr(x, y); if (Math.abs(L) > 2) g.arrow(p[0], p[1], p[0] + dx * L, p[1] - dy * L, col, 2); };
    if (S.mode === 'normal') { [-0.5, 0, 0.5].forEach(v => { face(1, v, 1, 0); face(-1, v, -1, 0); }); }
    else if (S.mode === 'shear') { [-0.5, 0.5].forEach(v => { face(v, 1, 1, 0); face(v, -1, -1, 0); face(1, v, 0, 1); face(-1, v, 0, -1); }); }
    else { [-0.5, 0.5].forEach(v => { face(1, v, 1, 0); face(-1, v, -1, 0); face(v, 1, 0, 1); face(v, -1, 0, -1); }); }
    g.arrow(cx - a - 34, cy + a + 22, cx - a - 4, cy + a + 22, C.mute, 1.2, 5); g.text('x', cx - a, cy + a + 26, C.mute, 12, 'left', FM); g.arrow(cx - a - 34, cy + a + 22, cx - a - 34, cy + a - 8, C.mute, 1.2, 5); g.text('z', cx - a - 38, cy + a - 12, C.mute, 12, 'center', FM);
    /* Voigt list */
    const lx = g.narrow ? 24 : w * 0.56, ly = g.narrow ? h * 0.66 : 46, rowh = g.narrow ? 0 : 0;
    const comp = [['1', 'σx', 'Sx', 'pull along x'], ['2', 'σy', 'Sy', 'pull along y'], ['3', 'σz', 'Sz', 'pull along z'], ['4', 'τyz', 'γyz', 'shear in the yz plane'], ['5', 'τxz', 'γxz', 'shear in the xz plane'], ['6', 'τxy', 'γxy', 'shear in the xy plane']];
    const act = S.mode === 'normal' ? [0] : S.mode === 'shear' ? [4] : [0, 1, 2];
    g.text('The six entries of the stress vector {T} and strain vector {S}', lx, ly - 16, C.ink, 12.5);
    const cols = g.narrow ? 2 : 1, rh = g.narrow ? 22 : Math.min(30, (h - 80) / 6);
    comp.forEach((c, i) => { const x = lx + (g.narrow ? (i % 2) * (w / 2 - 20) : 0), y = ly + (g.narrow ? Math.floor(i / 2) : i) * rh + 10, on = act.includes(i);
      if (on) g.rect(x - 6, y - 14, g.narrow ? w / 2 - 28 : w * 0.38, rh - 4, C.soft);
      g.text(c[0], x, y, on ? C.acc : C.mute, 12.5, 'left', FM); g.text(c[1], x + 22, y, on ? C.L : C.ink, 13, 'left', FM); g.text(c[2], x + 64, y, on ? C.acc : C.ink, 13, 'left', FM); if (!g.narrow) g.text(c[3], x + 110, y, C.mute, 12); });
  }
});
scene('piezo', {
  ar: 0.36, arN: 0.72,
  state: () => ({ mode: 'direct' }),
  draw(g, S, t, inst) {
    const { w, h } = g, s = Math.sin(t * 2), cx = w * 0.46, cy = h * 0.52, W = Math.min(w * 0.42, 330) * (1 + 0.04 * s), H = Math.min(h * 0.4, 130) * (1 - 0.1 * s);
    const x0 = cx - W / 2, y0 = cy - H / 2;
    g.rect(x0, y0, W, H, C.panel, C.mute);
    const nx = 9, ny = 4;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = x0 + (i + 0.5) * W / nx, y = y0 + (j + 0.5) * H / ny; g.dot(x - 5, y, 5, C.Ts); g.dot(x + 5, y - 7 * s, 5, C.L); g.text('−', x - 5, y + 3.5, C.panel, 10, 'center', FM); g.text('+', x + 5, y - 7 * s + 3.5, C.panel, 10, 'center', FM); }
    g.rect(x0 - 4, y0 - 7, W + 8, 6, C.ink); g.rect(x0 - 4, y0 + H + 1, W + 8, 6, C.ink);
    const nq = Math.round(Math.abs(s) * 8);
    for (let i = 0; i < nq; i++) { const x = cx + (i - (nq - 1) / 2) * 22; g.text(s > 0 ? '+' : '−', x, y0 - 12, s > 0 ? C.L : C.Ts, 15, 'center', FM); g.text(s > 0 ? '−' : '+', x, y0 + H + 22, s > 0 ? C.Ts : C.L, 15, 'center', FM); }
    g.arrow(x0 + W + 16, cy + 16, x0 + W + 16, cy + 16 - 30 * s, C.acc, 2.2); g.text('P', x0 + W + 24, cy + 4, C.acc, 13, 'left', FM);
    if (S.mode === 'direct') {
      [-0.3, 0, 0.3].forEach(u => { const x = cx + u * W; g.arrow(x, y0 - 34 - 26 * Math.max(s, 0) - 6, x, y0 - 30, C.ink, 2); g.arrow(x, y0 + H + 34 + 26 * Math.max(s, 0) + 12, x, y0 + H + 30, C.ink, 2); });
      g.text('force in → voltage out', 20, 24, C.ink, 13);
      const mx = Math.min(w - 54, x0 + W + 90), my = cy; g.ctx.strokeStyle = C.mute; g.ctx.lineWidth = 1.5; g.ctx.beginPath(); g.ctx.arc(mx, my, 30, 0, TAU); g.ctx.stroke();
      g.arrow(mx, my + 8, mx + 24 * Math.sin(s * 1.1), my + 8 - 24 * Math.cos(s * 1.1), C.L, 2); g.text('V', mx, my + 24, C.mute, 12, 'center', FM);
      g.path([[x0 + W + 4, y0 - 4], [mx, y0 - 4], [mx, my - 30]], C.mute, 1.2); g.path([[x0 + W + 4, y0 + H + 4], [mx, y0 + H + 4], [mx, my + 30]], C.mute, 1.2);
    } else {
      g.text('voltage in → strain out', 20, 24, C.ink, 13);
      const mx = Math.max(40, x0 - 70), my = cy; g.ctx.strokeStyle = C.mute; g.ctx.lineWidth = 1.5; g.ctx.beginPath(); g.ctx.arc(mx, my, 22, 0, TAU); g.ctx.stroke();
      const pts = []; for (let i = -14; i <= 14; i++) pts.push([mx + i, my - 8 * Math.sin(i / 14 * Math.PI + t * 2)]); g.path(pts, C.L, 1.6);
      g.path([[x0 - 4, y0 - 4], [mx, y0 - 4], [mx, my - 22]], C.mute, 1.2); g.path([[x0 - 4, y0 + H + 4], [mx, y0 + H + 4], [mx, my + 22]], C.mute, 1.2);
      g.text('thickness ' + (s > 0 ? 'shrinks' : 'grows'), cx, y0 + H + 46, C.mute, 12, 'center');
    }
  }
});
scene('chain', {
  ar: 0.26, arN: 0.5,
  state: () => ({ c: 107, rho: 2700 }),
  draw(g, S, t, inst, dt) {
    const { w, h } = g, v = Math.sqrt(S.c * 1e9 / S.rho), n = g.narrow ? 18 : 30, x0 = 30, L = w - 60, y = h * 0.5;
    S._x = ((S._x || 0) + dt * v / 6000 * 0.42) % 1.3;
    const xc = S._x - 0.15, r = clamp(3 + Math.cbrt(S.rho / 1000) * 2.6, 4, 10), lw = clamp(0.6 + Math.log10(S.c / 10) * 1.6, 0.6, 4);
    const px = i => { const u = i / (n - 1); return x0 + (u + 0.035 * Math.exp(-((u - xc) ** 2) / 0.004) * Math.sign(1)) * L; };
    for (let i = 0; i < n - 1; i++) { const a = px(i), b = px(i + 1), pts = [[a, y]]; for (let m = 1; m < 8; m++) pts.push([a + (b - a) * m / 8, y + (m % 2 ? -6 : 6)]); pts.push([b, y]); g.path(pts, C.mute, lw); }
    for (let i = 0; i < n; i++) g.dot(px(i), y, r, C.acc);
    g.text('stiffer springs = larger c → faster', x0, 22, C.mute, 12); g.text('heavier masses = larger ρ → slower', x0, h - 12, C.mute, 12);
    inst.out('v', fmt(v, 0) + ' m/s'); inst.out('lam', fmt(v / 100e6 * 1e6, 1) + ' µm');
  }
});
/* ================= Chapter 3 ================= */
function proj3(S, w, h, sc) { const cy = Math.cos(S.yaw), sy = Math.sin(S.yaw), cp = Math.cos(S.pitch), sp = Math.sin(S.pitch); return v => { const x1 = v[0] * cy - v[1] * sy, y1 = v[0] * sy + v[1] * cy, z1 = v[2]; return [w / 2 + sc * x1, h / 2 - sc * (y1 * sp + z1 * cp), y1 * cp - z1 * sp]; }; }
scene('euler', {
  ar: 0.6, arN: 0.95,
  state: () => ({ phi: 0, theta: 38, psi: 0, preset: '0,38,0', yaw: -0.62, pitch: 0.42, seq: null }),
  init(S, inst) {
    const cv = inst.canvas; let drag = null;
    cv.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => { if (!drag) return; S.yaw += (e.clientX - drag[0]) * 0.008; S.pitch = clamp(S.pitch + (e.clientY - drag[1]) * 0.008, -0.2, 1.4); drag = [e.clientX, e.clientY]; });
    cv.addEventListener('pointerup', () => drag = null); cv.addEventListener('pointercancel', () => drag = null);
    cv.style.cursor = 'grab'; cv.style.touchAction = 'none';
  },
  onInput(S, k, inst) { if (k === 'preset') { const a = S.preset.split(',').map(Number); inst.set('phi', a[0]); inst.set('theta', a[1]); inst.set('psi', a[2]); } S.seq = null; },
  actions: { play(S) { S.seq = 0; } },
  draw(g, S, t, inst, dt) {
    const { w, h } = g, sc = Math.min(w, h * 1.5) * 0.2, pr = proj3(S, w, h + 30, sc);
    let a = S.phi, b = S.theta, c = S.psi, stage = 0;
    if (S.seq !== null) { S.seq += dt / 1.6; const q = S.seq; const e = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
      if (q < 1) { a *= e(q); b = 0; c = 0; stage = 1; } else if (q < 2) { b *= e(q - 1); c = 0; stage = 2; } else if (q < 3) { c *= e(q - 2); stage = 3; } else S.seq = null; }
    const R = P.euler(a, b, c), O = pr([0, 0, 0]);
    const ax = (v, lab, col, lw, len = 1.25) => { const p = pr(v.map(x => x * len)); g.arrow(O[0], O[1], p[0], p[1], col, lw); g.text(lab, p[0] + (p[0] - O[0]) * 0.08, p[1] + (p[1] - O[1]) * 0.08 + 4, col, 13.5, 'center', FM); };
    ax([1, 0, 0], 'X', C.mute, 1.2, 1.5); ax([0, 1, 0], 'Y', C.mute, 1.2, 1.5); ax([0, 0, 1], 'Z', C.mute, 1.2, 1.5);
    const cmb = (u, v, z = 0) => [0, 1, 2].map(i => R[0][i] * u + R[1][i] * v + R[2][i] * z);
    const quad = (z, fill, al) => { const p = [[-0.95, -0.6], [0.95, -0.6], [0.95, 0.6], [-0.95, 0.6]].map(q => pr(cmb(q[0], q[1], z))); g.ctx.globalAlpha = al; g.ctx.fillStyle = fill; g.ctx.beginPath(); p.forEach((q, i) => i ? g.ctx.lineTo(q[0], q[1]) : g.ctx.moveTo(q[0], q[1])); g.ctx.closePath(); g.ctx.fill(); g.ctx.globalAlpha = 1; g.path(p, C.acc, 1.2, null, true); };
    quad(-0.08, C.acc, 0.18); quad(0, C.acc, 0.3);
    const wv = []; for (let u = -0.85; u <= 0.85; u += 0.03) { const p = pr(cmb(u, 0, 0.07 * Math.sin(u * 14 - t * 5) * (0.5 + 0.5 * Math.cos(u * 1.6)))); wv.push([p[0], p[1]]); } g.path(wv, C.L, 1.8);
    ax(R[0], 'x', C.L, 2.2); ax(R[1], 'y', C.Tp, 2.2); ax(R[2], 'z', C.Ts, 2.2);
    if (stage) g.text(['', 'Step 1: turn by φ about Z', 'Step 2: tilt by θ about the new x', 'Step 3: turn by ψ about the new z'][stage], 16, 24, C.acc, 13.5);
    g.text('capital letters: crystal axes · small letters: device axes · the plate is the wafer, z is its surface normal, the wave runs along x', 16, h - 10, C.mute, 11);
    g.text('drag to turn the view', w - 14, 22, C.mute, 11.5, 'right');
    const f = x => (Math.abs(x) < 5e-4 ? 0 : x).toFixed(3), vec = r => '(' + r.map(f).join(', ') + ')';
    inst.out('x', vec(R[0])); inst.out('z', vec(R[2]));
    inst.out('a', '<table style="width:auto">' + R.map(r => '<tr>' + r.map(x => `<td class="num" style="border:0;padding:1px 8px">${f(x)}</td>`).join('') + '</tr>').join('') + '</table>');
  }
});
function heat(g, M, r, title, unit, scale, dec) {
  const rows = M.length, cols = M[0].length, cw = r.w / cols, ch = r.h / rows; let mx = 1e-30; M.forEach(a => a.forEach(v => mx = Math.max(mx, Math.abs(v))));
  g.text(title, r.x, r.y - 7, C.ink, 12.5); g.text(unit, r.x + r.w, r.y - 7, C.mute, 11, 'right', FM);
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const v = M[i][j], z = Math.abs(v) < mx * 1e-6;
    g.rect(r.x + j * cw, r.y + i * ch, cw, ch, C.panel);
    if (!z) { g.ctx.globalAlpha = 0.18 + 0.6 * Math.abs(v) / mx; g.rect(r.x + j * cw, r.y + i * ch, cw, ch, v > 0 ? C.acc : C.L); g.ctx.globalAlpha = 1; }
    g.ctx.strokeStyle = C.line; g.ctx.strokeRect(r.x + j * cw + .5, r.y + i * ch + .5, cw, ch);
    if (cw > 30) g.text(z ? '0' : (v * scale).toFixed(dec), r.x + j * cw + cw / 2, r.y + i * ch + ch / 2 + 4, z ? C.mute : C.ink, Math.min(12, cw * 0.27), 'center', FM); }
}
scene('rotmat', {
  ar: 0.52, arN: 1.75,
  state: () => ({ mat: 'SiO2', phi: 0, theta: 0, psi: 0, spin: false }),
  draw(g, S, t, inst, dt) {
    if (S.spin && playing) { S._p = ((S._p === undefined ? S.phi : S._p) + dt * 24) % 360; inst.set('phi', Math.round(S._p)); } else S._p = S.phi;
    const key = [S.mat, S.phi, S.theta, S.psi].join('|'), c = inst.cache;
    if (c.key !== key) { c.key = key; c.m0 = P.M[S.mat]; c.m = P.rotate(c.m0, P.euler(S.phi, S.theta, S.psi)); let d = 0, mx = 0, nz = 0;
      for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { d = Math.max(d, Math.abs(c.m.c[i][j] - c.m0.c[i][j])); mx = Math.max(mx, Math.abs(c.m0.c[i][j])); if (j >= i && Math.abs(c.m.c[i][j]) > 1e4) nz++; }
      let de = 0; for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) de = Math.max(de, Math.abs(c.m.e[i][j] - c.m0.e[i][j]));
      c.same = d / mx < 1e-6 && de < 1e-6; c.nz = nz; }
    const { w, h } = g, m = c.m;
    if (g.narrow) { const s = w - 40; heat(g, m.c, { x: 20, y: 34, w: s, h: s }, '[c′] stiffness', '×10¹⁰ N/m²', 1e-10, 1); heat(g, m.e, { x: 20, y: s + 74, w: s, h: s / 2 }, '[e′] piezoelectric', 'C/m²', 1, 2); heat(g, m.eps, { x: 20, y: s * 1.5 + 114, w: s / 2, h: s / 2 }, '[ϵ′] permittivity', '×10⁻¹¹ F/m', 1e11, 1); }
    else { const s = Math.min(h - 56, w * 0.46); heat(g, m.c, { x: 20, y: 36, w: s, h: s }, '[c′] stiffness', '×10¹⁰ N/m²', 1e-10, 1); const x2 = s + 48, w2 = w - x2 - 20, h2 = Math.min(w2 / 2, (h - 110) * 0.5); heat(g, m.e, { x: x2, y: 36, w: w2, h: h2 }, '[e′] piezoelectric', 'C/m²', 1, 2); const s3 = Math.min(h - h2 - 100, w2 * 0.5); heat(g, m.eps, { x: x2, y: h2 + 76, w: s3, h: s3 }, '[ϵ′] permittivity', '×10⁻¹¹ F/m', 1e11, 1); }
    inst.out('same', c.same ? '<b style="color:var(--ok)">identical to the unrotated crystal</b>' : 'different from the unrotated crystal');
    inst.out('nz', c.nz + ' of 21'); inst.out('cls', ov(`${c.m0.sys}, class ${c.m0.cls}`) + (c.m0.piezo ? '' : ' (not piezoelectric)'));
  }
});
/* ================= Chapter 5 ================= */
function bawModes(mat, n, m) {
  const u = P.modes(mat, n, m, false), r = P.christoffel(mat, n, true), dot = (a, b) => Math.abs(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
  let iL = 0; for (let i = 1; i < 3; i++) if (dot(r[i].pol, n) > dot(r[iL].pol, n)) iL = i;
  const rest = [0, 1, 2].filter(i => i !== iL).sort((a, b) => r[a].v - r[b].v), slow = u.Tperp.v <= u.Tpar.v ? 'Tperp' : 'Tpar', fast = slow === 'Tperp' ? 'Tpar' : 'Tperp';
  const s = { L: r[iL] }; s[slow] = r[rest[0]]; s[fast] = r[rest[1]]; return { u, s };
}
scene('christoffel', {
  ar: 0.56, arN: 1.9,
  state: () => ({ mat: 'LiNbO3', sec: 'XY', ang: 0, piezo: true, sweep: false, wave: 'Tpar' }),
  draw(g, S, t, inst, dt) {
    if (S.sweep && playing) { S._a = ((S._a === undefined ? S.ang : S._a) + dt * 14) % 360; inst.set('ang', Math.round(S._a)); } else S._a = S.ang;
    const c = inst.cache, key = S.mat + S.sec, mat = P.M[S.mat], sec = P.SECT[S.sec];
    if (c.key !== key) { c.key = key; c.d = []; c.sortS = [[], [], []]; c.sortU = [[], [], []]; let smax = 0;
      for (let d = 0; d < 360; d++) { const n = P.dirIn(S.sec, d), r = bawModes(mat, n, sec.m); c.d.push(r);
        ['L', 'Tperp', 'Tpar'].forEach(k => { smax = Math.max(smax, 1 / r.u[k].v, 1 / r.s[k].v); });
        const a = [r.s.L.v, r.s.Tperp.v, r.s.Tpar.v].sort((x, y) => x - y), b = [r.u.L.v, r.u.Tperp.v, r.u.Tpar.v].sort((x, y) => x - y); a.forEach((v, i) => c.sortS[i].push(v)); b.forEach((v, i) => c.sortU[i].push(v)); }
      c.smax = smax; }
    const { w, h } = g, pz = S.piezo && mat.piezo, set = pz ? 's' : 'u', sorted = pz ? c.sortS : c.sortU;
    const R = g.narrow ? (w - 70) / 2 : Math.min(h - 70, w * 0.5 - 50) / 2, cx = g.narrow ? w / 2 : 36 + R + 10, cy = 38 + R;
    const tick = Math.pow(10, Math.floor(Math.log10(c.smax))) * (c.smax / Math.pow(10, Math.floor(Math.log10(c.smax))) > 4 ? 2 : 1), sc = R / (Math.ceil(c.smax / tick) * tick);
    for (let s = tick; s * sc <= R + 1; s += tick) { g.ctx.strokeStyle = C.line; g.ctx.beginPath(); g.ctx.arc(cx, cy, s * sc, 0, TAU); g.ctx.stroke(); g.text((s * 1e4).toFixed(1), cx + 3, cy - s * sc + 12, C.mute, 10.5, 'left', FM); }
    g.line(cx - R - 8, cy, cx + R + 8, cy, C.line); g.line(cx, cy - R - 8, cx, cy + R + 8, C.line);
    g.text(S.sec[0], cx + R + 12, cy + 4, C.ink, 13, 'left', FM); g.text(S.sec[1], cx, cy - R - 12, C.ink, 13, 'center', FM);
    g.text('slowness 1/v, ×10⁻⁴ s/m', cx - R - 8, cy + R + 22, C.mute, 11.5);
    const cols = { L: C.L, Tperp: C.Ts, Tpar: C.Tp }, dash = { L: [7, 3, 2, 3], Tperp: null, Tpar: [6, 4] };
    const curve = (st, k, lw, al) => { g.ctx.save(); g.ctx.globalAlpha = al; g.ctx.strokeStyle = cols[k]; g.ctx.lineWidth = lw; if (dash[k]) g.ctx.setLineDash(dash[k]); g.ctx.beginPath(); let prev = null;
      for (let d = 0; d <= 360; d++) { const s = 1 / c.d[d % 360][st][k].v, x = cx + s * sc * Math.cos(P.rad(d)), y = cy - s * sc * Math.sin(P.rad(d)); if (prev === null || Math.abs(s - prev) > c.smax * 0.03) g.ctx.moveTo(x, y); else g.ctx.lineTo(x, y); prev = s; } g.ctx.stroke(); g.ctx.restore(); };
    ['L', 'Tperp', 'Tpar'].forEach(k => { if (pz) curve('u', k, 1, 0.55); curve(set, k, 2.2, 1); });
    const ai = ((Math.round(S.ang) % 360) + 360) % 360, cur = c.d[ai], ar = P.rad(S.ang), nx = Math.cos(ar), ny = -Math.sin(ar);
    g.line(cx, cy, cx + (R + 6) * nx, cy + (R + 6) * ny, C.ink, 1.2);
    ['L', 'Tperp', 'Tpar'].forEach(k => { const s = 1 / cur[set][k].v; g.dot(cx + s * sc * nx, cy + s * sc * ny, 4.5, cols[k]); });
    /* power-flow (Poynting) angle from the slope of the sorted velocity branch */
    const pf = k => { const v = cur[set][k].v; let rk = 0, best = 1e9; for (let i = 0; i < 3; i++) { const dd = Math.abs(sorted[i][ai] - v); if (dd < best) { best = dd; rk = i; } } const a = sorted[rk]; return Math.atan((a[(ai + 1) % 360] - a[(ai + 359) % 360]) / (2 * P.rad(1)) / v); };
    const psi = pf(S.wave), sW = 1 / cur[set][S.wave].v, px = cx + sW * sc * nx, py = cy + sW * sc * ny, ea = ar + psi;
    g.arrow(px, py, px + 46 * Math.cos(ea), py - 46 * Math.sin(ea), cols[S.wave], 2.4);
    /* beam panel */
    const B = g.narrow ? { x: 20, y: cy + R + 44, w: w - 40, h: w * 0.62 } : { x: w * 0.54, y: 34, w: w * 0.44, h: h - 64 };
    g.rect(B.x, B.y, B.w, B.h, C.panel, C.line);
    g.ctx.save(); g.ctx.beginPath(); g.ctx.rect(B.x, B.y, B.w, B.h); g.ctx.clip();
    const bx = B.x + B.w / 2, by = B.y + B.h / 2, ex = Math.cos(ea), ey = -Math.sin(ea), hw = Math.min(B.w, B.h) * 0.2, Lb = B.w + B.h;
    g.ctx.beginPath(); g.ctx.moveTo(bx - ex * Lb + ey * hw, by - ey * Lb - ex * hw); g.ctx.lineTo(bx + ex * Lb + ey * hw, by + ey * Lb - ex * hw); g.ctx.lineTo(bx + ex * Lb - ey * hw, by + ey * Lb + ex * hw); g.ctx.lineTo(bx - ex * Lb - ey * hw, by - ey * Lb + ex * hw); g.ctx.closePath();
    g.ctx.globalAlpha = 0.14; g.ctx.fillStyle = cols[S.wave]; g.ctx.fill(); g.ctx.globalAlpha = 1; g.ctx.clip();
    const sp = 22, ph = (t * 34 * cur[set][S.wave].v / 5000) % sp;
    for (let q = -Lb; q < Lb; q += sp) { const ox = bx + (q + ph) * nx, oy = by + (q + ph) * ny; g.line(ox - ny * Lb, oy + nx * Lb, ox + ny * Lb, oy - nx * Lb, cols[S.wave], 1.6); }
    g.ctx.restore();
    g.arrow(bx, by, bx + 70 * nx, by + 70 * ny, C.ink, 2); g.text('wave vector', bx + 76 * nx, by + 76 * ny + 4, C.ink, 11.5, nx < 0 ? 'right' : 'left');
    g.arrow(bx, by, bx + 70 * ex, by + 70 * ey, cols[S.wave], 2.6); 
    g.text('Wavefronts and energy flow of the selected wave', B.x + 8, B.y + 18, C.ink, 12.5); g.text(`energy leaves the wave vector by ${fmt(psi * 180 / Math.PI, 1)}°`, B.x + 8, B.y + B.h - 10, cols[S.wave], 12);
    const nm = { L: 'L', Tperp: 'T(⊥)', Tpar: 'T(∥)' }, cv = { L: '--wL', Tperp: '--wTs', Tpar: '--wTp' }, n3 = P.dirIn(S.sec, S.ang), f2 = x => (Math.abs(x) < 5e-3 ? 0 : x).toFixed(2);
    let rows = ''; ['L', 'Tperp', 'Tpar'].forEach(k => { const vu = cur.u[k].v, vs = cur.s[k].v, K2 = mat.piezo ? Math.max(0, 1 - (vu / vs) ** 2) * 100 : 0, p = cur[set][k].pol;
      rows += `<tr><td style="color:var(${cv[k]});font-weight:600">${nm[k]}</td><td class="num">${fmt(vu, 1)}</td><td class="num">${mat.piezo ? fmt(vs, 1) : '—'}</td><td class="num">${mat.piezo ? fmt(K2, 2) + ' %' : '—'}</td><td class="num">(${p.map(f2).join(', ')})</td><td class="num">${fmt(pf(k) * 180 / Math.PI, 1)}°</td></tr>`; });
    inst.out('tbl', `<table><tr><th>Wave</th><th class="num">v, no coupling (m/s)</th><th class="num">v, stiffened (m/s)</th><th class="num">K²</th><th class="num">Polarization (X, Y, Z)</th><th class="num">Energy-flow angle</th></tr>${rows}</table>`);
    inst.out('n', '(' + n3.map(f2).join(', ') + ')');
  }
});

/* ================= Chapter 6 ================= */
scene('rayleigh', {
  ar: 0.5, arN: 1.25,
  state: () => ({ nu: 0.3228, amp: 1 }),
  draw(g, S, t, inst) {
    const c = inst.cache;
    if (c.nu !== S.nu) { c.nu = S.nu; const c44 = 2.8e10, c11 = c44 * 2 * (1 - S.nu) / (1 - 2 * S.nu); c.r = P.rayleigh(c11, c44, 2700); c.w0 = Math.abs(c.r.uz(0));
      c.zc = null; for (let z = 0.005; z < 1; z += 0.005) if (c.r.ux(TAU * z) < 0) { c.zc = z; break; } }
    const r = c.r, { w, h } = g, A = g.narrow ? { x: 46, y: 30, w: w - 66, h: h * 0.5 } : { x: 50, y: 34, w: w * 0.58, h: h - 70 };
    const B = g.narrow ? { x: 60, y: h * 0.62, w: w - 90, h: h * 0.3 } : { x: w * 0.74, y: 44, w: w * 0.22, h: h - 96 };
    const nx = g.narrow ? 28 : 44, nz = 16, waves = g.narrow ? 2.2 : 3.2, lam = A.w / waves, k = TAU / lam, depth = 2 * lam, zsc = A.h / depth, amp = 9 * S.amp * (g.narrow ? 0.8 : 1), om = 2.6;
    const pt = (x, z, tt) => { const th = k * x - om * tt, kz = TAU * z / lam; return [A.x + x + amp * r.ux(kz) / c.w0 * Math.sin(th), A.y + z * zsc + amp * r.uz(kz) / c.w0 * Math.cos(th)]; };
    g.ctx.save(); g.ctx.beginPath(); g.ctx.rect(A.x - 14, A.y - 26, A.w + 28, A.h + 40); g.ctx.clip();
    for (let j = 0; j <= nz; j++) { const z = depth * j / nz, pts = []; for (let i = 0; i <= nx * 2; i++) pts.push(pt(A.w * i / (nx * 2), z, t)); g.path(pts, j === 0 ? C.acc : C.mute, j === 0 ? 2.2 : 0.8); }
    for (let i = 0; i <= nx; i++) { const pts = []; for (let j = 0; j <= nz; j++) pts.push(pt(A.w * i / nx, depth * j / nz, t)); g.path(pts, C.mute, 0.8); }
    [0, 0.25, 0.6, 1.1].forEach(zl => { const x = lam * (g.narrow ? 0.9 : 1.5), z = zl * lam, pts = []; for (let m = 0; m <= 40; m++) pts.push(pt(x, z, m / 40 * TAU / om)); g.path(pts, C.L, 1.6); const p = pt(x, z, t); g.dot(p[0], p[1], 3.8, C.L); });
    g.ctx.restore();
    [0, 0.5, 1, 1.5, 2].forEach(v => g.text(v ? v + 'λ' : '0', A.x - 18, A.y + v * lam * zsc + 4, C.mute, 11, 'right', FM));
    g.text('depth', A.x - 18, A.y - 14, C.mute, 11, 'right'); g.arrow(A.x + A.w * 0.6, A.y - 18, A.x + A.w * 0.6 + 70, A.y - 18, C.ink, 1.5); g.text('wave travels', A.x + A.w * 0.6 - 8, A.y - 14, C.ink, 12, 'right');
    /* depth profile */
    const F = g.frame(B, { x0: -0.5, x1: 1.2, y0: 2, y1: 0, xt: [-0.5, 0, 0.5, 1], yt: [0, 0.5, 1, 1.5, 2], yf: v => v + 'λ', xl: 'relative amplitude', title: 'Amplitude against depth' });
    g.line(F.X(0), B.y, F.X(0), B.y + B.h, C.mute, 1);
    const p1 = [], p2 = []; for (let z = 0; z <= 2.001; z += 0.02) { p1.push([F.X(r.ux(TAU * z) / c.w0), F.Y(z)]); p2.push([F.X(-r.uz(TAU * z) / c.w0), F.Y(z)]); }
    g.path(p1, C.L, 2, [7, 3, 2, 3]); g.path(p2, C.Tp, 2, [6, 4]);
    g.text('ux, along travel', B.x + B.w - 4, B.y + B.h - 22, C.L, 11.5, 'right'); g.text('uz, vertical', B.x + B.w - 4, B.y + B.h - 8, C.Tp, 11.5, 'right');
    if (c.zc) g.dot(F.X(0), F.Y(c.zc), 3.5, C.L);
    inst.out('vr', fmt(r.v, 1) + ' m/s'); inst.out('vt', fmt(r.vT, 1) + ' m/s'); inst.out('vl', fmt(r.vL, 1) + ' m/s'); inst.out('ratio', (r.v / r.vT).toFixed(4)); inst.out('zc', c.zc ? c.zc.toFixed(2) + ' λ' : '—'); inst.out('ell', (Math.abs(r.uz(0) / r.ux(0))).toFixed(2));
  }
});
scene('metal', {
  ar: 0.4, arN: 0.85,
  state: () => ({ preset: '3487.76,3403.75', vf: 3487.76, vm: 3403.75 }),
  onInput(S, k, inst) { if (k === 'preset') { const a = S.preset.split(',').map(Number); inst.set('vf', a[0]); inst.set('vm', a[1]); } },
  draw(g, S, t, inst, dt) {
    const { w, h } = g, K2 = 2 * (1 - S.vm / S.vf), ex = 6, lam = g.narrow ? 70 : 96, x0 = 20, W = w - 40;
    S._pf = ((S._pf || 0) + dt * 60) % (lam * 400); S._pm = ((S._pm || 0) + dt * 60 * (1 - ex * (1 - S.vm / S.vf))) % (lam * 400);
    const lane = (y, ph, metal, label) => {
      const hh = h * 0.2;
      for (let x = 0; x < W; x += 3) { const s = Math.sin(TAU * (x - ph) / lam), col = s > 0 ? C.L : C.Ts, a = Math.abs(s);
        for (let d = 0; d < 6; d++) { g.ctx.globalAlpha = a * 0.5 * Math.exp(-d * 0.55); g.rect(x0 + x, y + d * hh / 6, 3, hh / 6 + 0.5, col); }
        if (!metal) for (let d = 0; d < 5; d++) { g.ctx.globalAlpha = a * 0.36 * Math.exp(-d * 0.7); g.rect(x0 + x, y - (d + 1) * hh / 7, 3, hh / 7 + 0.5, col); } }
      g.ctx.globalAlpha = 1;
      const pts = []; for (let x = 0; x <= W; x += 3) pts.push([x0 + x, y + 3 * Math.sin(TAU * (x - ph) / lam + 1.2)]); g.path(pts, C.ink, 1.6);
      if (metal) g.rect(x0, y - 6, W, 5, C.Tp);
      g.text(label, x0, y - hh * 0.9 - 4, C.ink, 12.5);
      const xc = ((ph + lam * 0.25) % W + W) % W; g.line(x0 + xc, y - hh * 0.8, x0 + xc, y + hh, C.ink, 1.4, [3, 3]);
    };
    lane(h * 0.3, S._pf, false, `Free surface: the electric field reaches into the air, v = ${fmt(S.vf, 2)} m/s`);
    lane(h * 0.74, S._pm, true, `Metallised surface: the film shorts the field, v = ${fmt(S.vm, 2)} m/s`);
    g.text(`speed gap drawn ${ex}× larger than real`, w - 20, h - 8, C.mute, 11, 'right');
    inst.out('k2', isFinite(K2) ? fmt(K2 * 100, 2) + ' %' : '—'); inst.out('dv', fmt(S.vf - S.vm, 2) + ' m/s'); inst.out('k', isFinite(K2) && K2 > 0 ? Math.sqrt(K2).toFixed(3) : '—');
  }
});
/* ================= Chapter 7 ================= */
const TCD_PRESET = { ln128: [15.4, -59.6, 0], lnyz: [7.5, -86.5, 0], st: [13.7, 13.7, 0.032], lt112: [16, -2, 0] };
scene('tcd', {
  ar: 0.5, arN: 1.2,
  state: () => ({ mat: 'ln128', T: 60, alpha: 15.4, tcv: -59.6, c2: 0 }),
  onInput(S, k, inst) { if (k === 'mat') { const p = TCD_PRESET[S.mat]; inst.set('alpha', p[0]); inst.set('tcv', p[1]); S.c2 = p[2]; } else if (k === 'alpha' || k === 'tcv') S.c2 = 0; },
  draw(g, S, t, inst, dt) {
    const { w, h } = g, dT = S.T - 25, tcd = S.alpha - S.tcv, dtau = tcd * dT + S.c2 * dT * dT, ex = 100;
    const fl = S.alpha * dT * 1e-6 * ex, fd = dtau * 1e-6 * ex;
    const A = g.narrow ? { x: 20, y: 40, w: w - 40, h: h * 0.3 } : { x: 24, y: 46, w: w * 0.5, h: h * 0.5 };
    const B = g.narrow ? { x: 62, y: h * 0.58, w: w - 86, h: h * 0.3 } : { x: w * 0.64, y: 46, w: w * 0.32, h: h - 100 };
    const L0 = A.w * 0.8, lane = (y, L, frac, col, lab) => {
      g.rect(A.x, y, L + 40, 26, C.panel, C.mute);
      for (let i = 0; i < 4; i++) { g.rect(A.x + 6 + i * 6, y + 4, 3, 18, C.acc); g.rect(A.x + 14 + L + i * 6, y + 4, 3, 18, C.acc); }
      const xs = A.x + 18, xe = A.x + 18 + L, x = xs + (xe - xs) * frac; const pts = [];
      for (let u = -16; u <= 16; u++) pts.push([x + u, y - 4 - 12 * Math.exp(-u * u / 50) * Math.cos(u * 0.9)]); g.path(pts, col, 2);
      g.text(lab, A.x, y - 22, C.ink, 12);
    };
    S._ph = ((S._ph || 0) + dt * 0.33) % 1.25;
    const tt = S._ph;
    lane(A.y + 20, L0, clamp(tt, 0, 1), C.mute, 'Reference at 25 °C');
    lane(A.y + A.h * 0.62 + 20, L0 * (1 + fl), clamp(tt / (1 + fd), 0, 1), dtau > 0 ? C.L : C.Ts, `Same device at ${S.T} °C`);
    g.text(`changes drawn ${ex}× larger than real`, A.x, A.y + A.h + 46, C.mute, 11);
    const ymax = Math.max(1000, Math.ceil(Math.abs(tcd) * 95 / 1000) * 1000 + 0), F = g.frame(B, { x0: -40, x1: 120, y0: -ymax, y1: ymax, xt: [-40, 0, 25, 80, 120], yt: [-ymax, -ymax / 2, 0, ymax / 2, ymax], xl: 'temperature (°C)', title: 'Delay change Δτ/τ (ppm)', yf: v => fmt(v, 0) });
    const pts = []; for (let T = -40; T <= 120; T += 2) { const d = T - 25; pts.push([F.X(T), F.Y(clamp(tcd * d + S.c2 * d * d, -ymax, ymax))]); } g.path(pts, C.acc, 2);
    g.dot(F.X(S.T), F.Y(clamp(dtau, -ymax, ymax)), 5, C.L); g.line(F.X(25), B.y, F.X(25), B.y + B.h, C.mute, 1, [3, 3]);
    inst.out('tcd', fmt(tcd, 1) + ' ppm/°C'); inst.out('dl', fmt(S.alpha * dT, 0) + ' ppm'); inst.out('dv', fmt(S.tcv * dT, 0) + ' ppm'); inst.out('dt', fmt(dtau, 0) + ' ppm'); inst.out('df', fmt(-dtau * 200e6 * 1e-6 / 1e3, 1) + ' kHz');
  }
});
/* ================= Chapter 8 ================= */
const LOVE_MAT = [3.12e10, 2203, 7.95e10, 2329];
scene('love', {
  ar: 0.5, arN: 1.3,
  state: () => ({ hl: 2, mode: 1 }),
  draw(g, S, t, inst) {
    const c = inst.cache;
    if (!c.disp) { c.disp = []; for (let i = 0; i <= 78; i++) { const hl = 0.1 + i * 0.05; c.disp.push([hl, P.love(...LOVE_MAT, hl).modes.map(m => m.v)]); } }
    if (c.hl !== S.hl) { c.hl = S.hl; c.L = P.love(...LOVE_MAT, S.hl); }
    const L = c.L, n = L.modes.length, mi = clamp(S.mode, 1, n) - 1, m = L.modes[mi], { w, h } = g;
    const A = g.narrow ? { x: 56, y: 36, w: w - 86, h: h * 0.36 } : { x: 60, y: 40, w: w * 0.34, h: h - 92 };
    const B = g.narrow ? { x: 56, y: h * 0.58, w: w - 86, h: h * 0.3 } : { x: w * 0.56, y: 40, w: w * 0.4, h: h - 92 };
    const zmax = S.hl + 1.5, F = g.frame(A, { x0: -1.1, x1: 1.1, y0: zmax, y1: 0, xt: [-1, 0, 1], yt: [0, S.hl, zmax], yf: v => v === 0 ? 'surface' : v === S.hl ? 'h' : (v.toFixed(1) + 'λ'), xl: 'sideways displacement uy', title: `Mode ${mi + 1} profile through the depth`, ylo: 46 });
    g.alpha(0.6, () => g.rect(A.x + 1, A.y + 1, A.w - 1, F.Y(S.hl) - A.y - 1, C.soft));
    g.line(A.x, F.Y(S.hl), A.x + A.w, F.Y(S.hl), C.acc, 1.2); g.line(F.X(0), A.y, F.X(0), A.y + A.h, C.mute, 1);
    g.text('layer', A.x + A.w - 6, A.y + 14, C.acc, 11.5, 'right'); g.text('substrate', A.x + A.w - 6, F.Y(S.hl) + 14, C.mute, 11.5, 'right');
    const prof = z => z <= S.hl ? Math.cos(m.q * TAU * z) : Math.cos(m.q * TAU * S.hl) * Math.exp(-m.s * TAU * (z - S.hl)), osc = Math.cos(t * 2.4);
    const env = [], env2 = [], cur = []; for (let z = 0; z <= zmax + 1e-9; z += zmax / 160) { env.push([F.X(prof(z)), F.Y(z)]); env2.push([F.X(-prof(z)), F.Y(z)]); cur.push([F.X(prof(z) * osc), F.Y(z)]); }
    g.path(env, C.Ts, 1, [3, 3]); g.path(env2, C.Ts, 1, [3, 3]); g.path(cur, C.Ts, 2.4);
    const F2 = g.frame(B, { x0: 0, x1: 4, y0: 3.6, y1: 6.0, xt: [0, 1, 2, 3, 4], yt: [L.v1 / 1e3, 4.5, 5.25, L.v2 / 1e3], yf: v => v.toFixed(2), xl: 'layer thickness h / λ', title: 'Phase velocity of each mode (km/s)', ylo: 44 });
    g.line(B.x, F2.Y(L.v1 / 1e3), B.x + B.w, F2.Y(L.v1 / 1e3), C.acc, 1, [4, 3]); g.line(B.x, F2.Y(L.v2 / 1e3), B.x + B.w, F2.Y(L.v2 / 1e3), C.mute, 1, [4, 3]);
    g.text('bulk TH speed in the substrate', B.x + B.w - 4, F2.Y(L.v2 / 1e3) - 5, C.mute, 11, 'right'); g.text('bulk TH speed in the layer', B.x + B.w - 4, F2.Y(L.v1 / 1e3) + 14, C.acc, 11, 'right');
    for (let k = 0; k < 8; k++) { const pts = []; c.disp.forEach(d => { if (d[1][k]) pts.push([F2.X(d[0]), F2.Y(d[1][k] / 1e3)]); }); g.path(pts, k === mi ? C.Ts : C.mute, k === mi ? 2.4 : 1); }
    g.dot(F2.X(S.hl), F2.Y(m.v / 1e3), 5, C.L);
    inst.out('v', fmt(m.v, 1) + ' m/s'); inst.out('n', String(n)); inst.out('all', L.modes.slice(0, 6).map((x, i) => `<span style="${i === mi ? 'color:var(--wTs);font-weight:600' : ''}">${fmt(x.v, 1)}</span>`).join(' · ') + ' m/s');
  }
});
scene('lamb', {
  ar: 0.5, arN: 1.3,
  state: () => ({ kh: 3, mode: 'A0' }),
  draw(g, S, t, inst) {
    const c = inst.cache, M = EX_ISO;
    if (!c.disp) { c.disp = []; for (let i = 0; i <= 48; i++) { const kh = 0.2 + i * 0.1, L = P.lamb(M.c11, M.c44, M.rho, kh, 9000); c.disp.push([kh, L.A, L.S]); } c.vr = P.rayleigh(M.c11, M.c44, M.rho).v; }
    const key = S.kh + S.mode;
    if (c.key !== key) { c.key = key; const L = P.lamb(M.c11, M.c44, M.rho, S.kh, 60000), sym = S.mode[0] === 'S', idx = +S.mode[1], list = sym ? L.S : L.A; c.L = L; c.v = list[idx]; c.shape = c.v ? lambShape(L, c.v, S.kh, sym) : null; }
    const { w, h } = g, A = g.narrow ? { x: 20, y: 30, w: w - 40, h: h * 0.38 } : { x: 24, y: 30, w: w * 0.52, h: h - 60 };
    const B = g.narrow ? { x: 54, y: h * 0.58, w: w - 80, h: h * 0.3 } : { x: w * 0.64, y: 44, w: w * 0.32, h: h - 100 };
    const lam = A.w / 3, k = TAU / lam, th = Math.min(S.kh / Math.PI * lam, A.h * 0.9), cy = A.y + A.h / 2, nz = 8, nx = g.narrow ? 30 : 48, amp = Math.min(11, th * 0.28 + 3), om = 2.6;
    if (c.shape) {
      const pt = (x, zr) => { const u = c.shape(zr), ph = k * x - om * t, co = Math.cos(ph), si = Math.sin(ph); return [A.x + x + amp * (u.ux.re * co - u.ux.im * si), cy - zr * th / 2 - amp * (u.uz.re * co - u.uz.im * si)]; };
      g.ctx.save(); g.ctx.beginPath(); g.ctx.rect(A.x - 12, A.y - 10, A.w + 24, A.h + 20); g.ctx.clip();
      for (let j = 0; j <= nz; j++) { const zr = -1 + 2 * j / nz, pts = []; for (let i = 0; i <= nx * 2; i++) pts.push(pt(A.w * i / (nx * 2), zr)); g.path(pts, (j === 0 || j === nz) ? C.acc : C.mute, (j === 0 || j === nz) ? 2.2 : 0.8); }
      for (let i = 0; i <= nx; i++) { const pts = []; for (let j = 0; j <= nz; j++) pts.push(pt(A.w * i / nx, -1 + 2 * j / nz)); g.path(pts, C.mute, 0.8); }
      g.ctx.restore();
    } else g.text('This mode has no root below 60 km/s at this thickness. Try a thicker plate.', A.x + 10, cy, C.mute, 12.5);
    g.text(`plate thickness 2h = ${(S.kh / Math.PI).toFixed(2)} λ`, A.x, A.y + A.h + 22, C.mute, 12);
    const F = g.frame(B, { x0: 0, x1: 5, y0: 0, y1: 9, xt: [0, 1, 2, 3, 4, 5], yt: [0, 3, 6, 9], xl: 'kh  (h = half thickness)', title: 'Phase velocity (km/s)', ylo: 30 });
    g.line(B.x, F.Y(c.vr / 1e3), B.x + B.w, F.Y(c.vr / 1e3), C.mute, 1, [4, 3]); g.text('Rayleigh speed', B.x + B.w - 4, F.Y(c.vr / 1e3) + 13, C.mute, 10.5, 'right');
    [['A', 0], ['S', 0], ['A', 1], ['S', 1]].forEach(([f, i]) => { const pts = [], on = S.mode === f + i; c.disp.forEach(d => { const v = (f === 'A' ? d[1] : d[2])[i]; if (v && v < 9000) pts.push([F.X(d[0]), F.Y(v / 1e3)]); }); g.path(pts, f === 'A' ? C.Tp : C.Ts, on ? 2.6 : 1.2, f === 'A' ? [6, 4] : null); if (pts.length) { const q = pts[Math.floor(pts.length * (i ? 0.45 : 0.25))]; g.text(f + i, q[0] + (f === 'A' && !i ? 8 : -6), q[1] + (f === 'A' && !i ? 14 : -7), f === 'A' ? C.Tp : C.Ts, 11.5, 'center', FM); } });
    if (c.v && c.v < 9000) g.dot(F.X(S.kh), F.Y(c.v / 1e3), 5, C.L);
    inst.out('v', c.v ? fmt(c.v, 1) + ' m/s' : 'not present'); inst.out('vr', fmt(c.vr, 1) + ' m/s');
    inst.out('what', S.mode[0] === 'A' ? 'Flexure (asymmetric): top and bottom surfaces move up and down together, the plate bends.' : 'Dilation (symmetric): top and bottom surfaces move apart and together, the plate breathes.');
  }
});
/* ================= Chapter 9 ================= */
const QCUT = { AT: -54.75, CT: -52, ST: -47.25, DT: -142, BT: -139 };
scene('qcm', {
  ar: 0.46, arN: 1.1,
  state: () => ({ cut: 'AT', thick: 330, film: 0 }),
  draw(g, S, t, inst) {
    const c = inst.cache;
    if (c.cut !== S.cut) { c.cut = S.cut; const m = P.rotate(P.M.SiO2, P.euler(0, QCUT[S.cut], 0)); c.v = P.christoffel(m, [0, 0, 1], true).sort((a, b) => a.v - b.v)[0].v; }
    const f0 = c.v / (2 * S.thick * 1e-6), df = -2 * f0 * f0 * 19300 * S.film * 1e-9 / (2648 * c.v), { w, h } = g;
    const A = g.narrow ? { x: 24, y: 40, w: w - 48, h: h * 0.36 } : { x: 28, y: 44, w: w * 0.5, h: h - 96 };
    const B = g.narrow ? { x: 54, y: h * 0.6, w: w - 80, h: h * 0.28 } : { x: w * 0.66, y: 44, w: w * 0.3, h: h - 100 };
    const th = clamp(S.thick / 500, 0.12, 1) * A.h * 0.62, cy = A.y + A.h / 2, nx = 26, nz = 8, s = Math.sin(t * 3), amp = 12;
    const pt = (u, zr) => [A.x + 14 + u * (A.w - 28) + amp * Math.sin(zr * Math.PI / 2) * s, cy - zr * th / 2];
    for (let j = 0; j <= nz; j++) g.path([pt(0, -1 + 2 * j / nz), pt(1, -1 + 2 * j / nz)], C.mute, 0.8);
    for (let i = 0; i <= nx; i++) { const pts = []; for (let j = 0; j <= nz; j++) pts.push(pt(i / nx, -1 + 2 * j / nz)); g.path(pts, C.mute, 0.8); }
    const e1 = pt(0.18, 1), e2 = pt(0.82, 1), e3 = pt(0.18, -1), e4 = pt(0.82, -1), ft = S.film / 300 * 9;
    g.rect(e1[0], e1[1] - 5, e2[0] - e1[0], 5, C.Tp); g.rect(e3[0], e3[1], e4[0] - e3[0], 5, C.Tp);
    if (S.film > 0) { g.rect(e1[0] + 20, e1[1] - 5 - ft - 1, e2[0] - e1[0] - 40, ft + 1, C.L); g.text(`added film, ${S.film} nm`, (e1[0] + e2[0]) / 2, e1[1] - ft - 12, C.L, 11.5, 'center'); }
    g.arrow(A.x + A.w * 0.5 - 30, cy + th / 2 + 26, A.x + A.w * 0.5 + 30, cy + th / 2 + 26, C.ink, 1.4); g.arrow(A.x + A.w * 0.5 + 30, cy + th / 2 + 26, A.x + A.w * 0.5 - 30, cy + th / 2 + 26, C.ink, 1.4);
    g.text('faces slide sideways in opposite directions (thickness shear)', A.x, A.y - 14, C.ink, 12.5); g.text('electrodes', e2[0] + 8, e2[1] - 1, C.Tp, 11.5);
    const span = Math.max(4, Math.ceil(Math.abs(df) / 1e3 * 1.4)), F = g.frame(B, { x0: -span, x1: span * 0.4, y0: 0, y1: 1.1, xt: [-span, -span / 2, 0], yt: [], xl: 'shift from the bare crystal (kHz)', title: 'Resonance peak' });
    const lor = (x, x0) => 1 / (1 + ((x - x0) / (span * 0.035)) ** 2), p0 = [], p1 = [];
    for (let x = -span; x <= span * 0.4; x += span / 200) { p0.push([F.X(x), F.Y(lor(x, 0))]); p1.push([F.X(x), F.Y(lor(x, df / 1e3))]); }
    g.path(p0, C.mute, 1.2, [4, 3]); g.path(p1, C.acc, 2.2);
    inst.out('v', fmt(c.v, 0) + ' m/s'); inst.out('f', fmt(f0 / 1e6, 4) + ' MHz'); inst.out('df', S.film ? fmt(df / 1e3, 2) + ' kHz' : '0'); inst.out('lam', fmt(2 * S.thick, 0) + ' µm');
  }
});
scene('fork', {
  ar: 0.3, arN: 0.6,
  draw(g, S, t) {
    const { w, h } = g, cx = w / 2, by = h - 26, L = h - 80, gap = 34, pw = 22, s = Math.sin(t * 5), A = 13;
    g.rect(cx - gap / 2 - pw, by - 16, gap + 2 * pw, 30, C.acc);
    [-1, 1].forEach(sd => { const l = [], r = []; for (let i = 0; i <= 30; i++) { const u = i / 30, d = sd * A * s * u * u, y = by - 16 - u * L, x = cx + sd * (gap / 2) + d; l.push([x, y]); r.push([x + sd * pw, y]); }
      g.ctx.fillStyle = C.acc; g.ctx.beginPath(); l.forEach((p, i) => i ? g.ctx.lineTo(p[0], p[1]) : g.ctx.moveTo(p[0], p[1])); r.reverse().forEach(p => g.ctx.lineTo(p[0], p[1])); g.ctx.closePath(); g.ctx.fill();
      const tip = l[30]; g.arrow(tip[0] + sd * pw / 2, tip[1] - 14, tip[0] + sd * pw / 2 + sd * 26 * s, tip[1] - 14, C.L, 2); });
    g.text('prongs flex in opposite directions,', 16, h - 28, C.mute, 12); g.text('so the base stays still', 16, h - 12, C.mute, 12);
  }
});
const FCUT = { c128: [3991.8, '128° Rt.-YX(∥) LiNbO₃'], c64: [4785.2, '64° Rt.-YX(∥) LiNbO₃ (leaky)'], c41: [4834.0, '41° Rt.-YX(∥) LiNbO₃ (leaky)'], yz: [3484.0, 'YZ LiNbO₃'] };
scene('filter', {
  ar: 0.62, arN: 1.3,
  state: () => ({ cut: 'c128', we: 5, N: 20, film: 0 }),
  draw(g, S, t, inst) {
    const { w, h } = g, v = FCUT[S.cut][0], lamU = 4 * S.we, f0 = v / (lamU * 1e-6), sh = S.film === 600 ? 195.3 / 197.75 : S.film === 800 ? 192.9 / 197.75 : 1, il = S.film === 600 ? 2.2 : S.film === 800 ? 4.3 : 0, fc = f0 * sh;
    const A = { x: 20, y: 30, w: w - 40, h: g.narrow ? h * 0.3 : h * 0.34 }, B = { x: 62, y: A.y + A.h + 56, w: w - 90, h: h - (A.y + A.h + 56) - 44 };
    g.rect(A.x, A.y, A.w, A.h, C.panel, C.line);
    const nd = Math.min(S.N, g.narrow ? 6 : 10), fw = clamp(A.w * 0.012, 3, 7), lam = 4 * fw, iw = nd * lam, xi = A.x + 26, xo = A.x + A.w - 26 - iw;
    const idt = (x0, col) => { g.rect(x0 - 2, A.y + 10, iw + 2, 5, col); g.rect(x0 - 2, A.y + A.h - 15, iw + 2, 5, C.mute); for (let i = 0; i < nd * 2; i++) { const up = i % 2 === 0; g.rect(x0 + i * 2 * fw, up ? A.y + 15 : A.y + 24, fw, A.h - 39, up ? col : C.mute); } };
    const s0 = xi + iw + 14, s1 = xo - 14;
    if (S.film) { g.alpha(0.55, () => g.rect(s0, A.y + 16, s1 - s0, A.h - 32, C.soft)); g.text(`sensing film, ${S.film} nm`, (s0 + s1) / 2, A.y + A.h - 20, C.acc, 11.5, 'center'); }
    /* crests: phase(x) is piecewise linear, slower (shorter wavelength) under the film */
    const slow = S.film ? 1 + (1 / sh - 1) * 12 : 1, k = TAU / lam, x1 = xi + iw, ph = x => x < s0 ? k * (x - x1) : x < s1 ? k * (s0 - x1) + k * slow * (x - s0) : k * (s0 - x1) + k * slow * (s1 - s0) + k * (x - s1);
    const om = 3.2, tot = ph(xo + iw);
    for (let m = Math.ceil((-om * t) / TAU) - 1; ; m++) { const target = m * TAU + om * t; if (target > tot) break; if (target < 0) continue; let lo = x1, hi = xo + iw; for (let i = 0; i < 22; i++) { const mid = (lo + hi) / 2; if (ph(mid) < target) lo = mid; else hi = mid; } g.alpha(0.75, () => g.line(lo, A.y + 20, lo, A.y + A.h - 20, C.L, 2)); }
    for (let m = 0; m < 6; m++) { const x = xi - ((om * t / k + m * lam) % (xi - A.x)); if (x > A.x + 2) g.alpha(0.3 * (x - A.x) / (xi - A.x), () => g.line(x, A.y + 20, x, A.y + A.h - 20, C.L, 2)); }
    idt(xi, C.acc); idt(xo, C.acc);
    g.text('transmitting IDT', xi, A.y - 8, C.ink, 12); g.text('receiving IDT', xo + iw, A.y - 8, C.ink, 12, 'right');
    g.text(`${S.N} finger pairs each (first ${nd} drawn)`, A.x, A.y + A.h + 16, C.mute, 11);
    /* frequency response */
    const fl = f0 * 0.72 / 1e6, fh = f0 * 1.28 / 1e6, tk = [0.8, 0.9, 1, 1.1, 1.2].map(x => x * f0 / 1e6);
    const F = g.frame(B, { x0: fl, x1: fh, y0: -60, y1: 3, xt: tk, xf: x => fmt(x, f0 > 4e8 ? 0 : 1), yt: [-60, -40, -20, 0], xl: 'frequency (MHz)', title: 'Frequency response, relative to the bare peak (dB)', ylo: 36 });
    const resp = (f, c0, off) => { const X = S.N * Math.PI * (f - c0) / c0, sc = Math.abs(X) < 1e-9 ? 1 : Math.sin(X) / X; return Math.max(-60, 40 * Math.log10(Math.abs(sc) + 1e-9) - off); };
    const pa = [], pb = []; for (let i = 0; i <= 600; i++) { const f = (fl + (fh - fl) * i / 600) * 1e6; pa.push([F.X(f / 1e6), F.Y(resp(f, f0, 0))]); pb.push([F.X(f / 1e6), F.Y(resp(f, fc, il))]); }
    if (S.film) g.path(pa, C.mute, 1, [4, 3]); g.path(pb, C.acc, 2);
    g.line(F.X(fc / 1e6), B.y, F.X(fc / 1e6), B.y + B.h, C.L, 1, [3, 3]);
    inst.out('lam', fmt(lamU, 1) + ' µm'); inst.out('f', fmt(fc / 1e6, 2) + ' MHz'); inst.out('bw', fmt(2 * f0 / S.N / 1e6, 2) + ' MHz'); inst.out('v', fmt(v, 0) + ' m/s');
  }
});
const LEAK = { c128: [0, 199.59, 'Pure surface wave. Everything stays within about a wavelength of the surface.'], c64: [22, 239.26, 'Leaky wave. Part of the energy radiates into the bulk at an angle as the wave travels.'], c41: [30, 241.70, 'Stronger leaky wave. More of the energy heads down into the substrate.'], yz: [0, 174.20, 'Rayleigh wave at the surface plus a separate bulk TH wave deep down. The two are not coupled, so both run parallel to the surface.'] };
scene('leaky', {
  ar: 0.4, arN: 0.75,
  state: () => ({ cut: 'c64' }),
  draw(g, S, t, inst) {
    const { w, h } = g, [ang, fc, txt] = LEAK[S.cut], top = 44, x0 = 20, W = w - 40, H = h - top - 16, lam = g.narrow ? 26 : 30, xs = x0 + 70;
    g.rect(x0, top, W, H, C.panel, C.line);
    for (let i = 0; i < 6; i++) g.rect(x0 + 14 + i * lam / 2, top - 6, lam / 4, 6, i % 2 ? C.mute : C.acc);
    g.text('IDT', x0 + 14, top - 12, C.ink, 12); g.text('substrate, side view', x0 + W - 8, top + H - 8, C.mute, 11.5, 'right');
    g.ctx.save(); g.ctx.beginPath(); g.ctx.rect(x0, top, W, H); g.ctx.clip();
    const sp = t * 40, leak = ang > 0, Ld = leak ? W * (ang > 25 ? 0.45 : 0.7) : 1e9;
    for (let x = xs - ((sp) % lam) - lam; x < x0 + W; x += lam) { const xx = x + ((sp) % lam) * 2 - 0; }
    for (let m = -2; m < W / lam + 2; m++) { const x = xs + m * lam + (sp % lam); if (x < xs - 4 || x > x0 + W) continue; const a = Math.exp(-(x - xs) / Ld);
      for (let d = 0; d < 7; d++) { g.ctx.globalAlpha = a * Math.exp(-d * 0.5); g.rect(x - 2, top + d * 6, 4, 6, C.L); } }
    g.ctx.globalAlpha = 1;
    if (leak) { const a = P.rad(ang), dx = Math.cos(a), dy = Math.sin(a), sp2 = (t * 46) % lam;
      g.ctx.beginPath(); g.ctx.moveTo(xs, top + 30); g.ctx.lineTo(x0 + W + 200, top + 30); g.ctx.lineTo(x0 + W + 200, top + 30 + (x0 + W + 200 - xs) * Math.tan(a)); g.ctx.closePath(); g.ctx.clip();
      for (let q = -lam; q < W * 1.6; q += lam) { const ox = xs + (q + sp2) * dx, oy = top + (q + sp2) * dy; g.ctx.globalAlpha = 0.55 * clamp(1 - q / (W * 1.4), 0.15, 1); g.line(ox + dy * 600, oy - dx * 600, ox - dy * 600, oy + dx * 600, C.Ts, 2); }
      g.ctx.globalAlpha = 1; }
    if (S.cut === 'yz') { const sp3 = (t * 41) % lam; for (let m = -2; m < W / lam + 2; m++) { const x = xs - 30 + m * lam + sp3; if (x < xs - 30) continue; g.ctx.globalAlpha = 0.5; g.line(x, top + H * 0.42, x, top + H * 0.9, C.Ts, 2); } g.ctx.globalAlpha = 1; }
    g.ctx.restore();
    const tag = (tx, x, y, col) => { g.ctx.font = `12px ${FS}`; const tw = g.ctx.measureText(tx).width; g.rect(x - 5, y - 13, tw + 10, 18, C.panel, C.line); g.text(tx, x, y, col, 12); };
    if (leak) tag('bulk part, heading down', x0 + W * 0.55, top + H * 0.55, C.Ts); if (S.cut === 'yz') tag('independent bulk TH wave', x0 + W * 0.5, top + H * 0.36, C.Ts);
    tag('surface part', x0 + W * 0.5, top + (leak ? 16 : 62), C.L);
    inst.out('f', fmt(fc, 2) + ' MHz'); inst.out('v', fmt(fc * 20, 0) + ' m/s'); inst.out('txt', txt);
  }
});
scene('reson', {
  ar: 0.36, arN: 0.7,
  state: () => ({ ng: 60 }),
  draw(g, S, t, inst) {
    const { w, h } = g, G = Math.tanh(S.ng * 0.015), x0 = 20, W = w - 40, ys = h * 0.66, lam = g.narrow ? 16 : 20, iw = W * 0.22, gw = W * 0.3, xi = x0 + (W - iw) / 2;
    g.rect(x0, ys, W, h - ys - 14, C.panel, C.line);
    const nd = Math.floor(gw / (lam / 2)), shown = Math.min(nd, Math.round(S.ng / 2));
    for (let i = 0; i < iw / (lam / 2); i++) g.rect(xi + i * lam / 2, ys - 6, lam / 4, 6, i % 2 ? C.mute : C.acc);
    for (let i = 0; i < shown; i++) { g.rect(xi - 10 - (i + 1) * lam / 2, ys - 6, lam / 4, 6, C.Ts); g.rect(xi + iw + 10 + i * lam / 2, ys - 6, lam / 4, 6, C.Ts); }
    const amp = (h * 0.34) * (0.25 + 0.75 * G * G), k = TAU / lam, pen = 1 / (0.015 * 2 / lam * 2), osc = Math.cos(t * 5);
    const env = x => { if (x >= xi - 10 && x <= xi + iw + 10) return 1; const d = x < xi ? xi - 10 - x : x - (xi + iw + 10); const edge = shown * lam / 2; return d <= edge ? Math.exp(-d / pen) : Math.exp(-edge / pen); };
    const p = [], e1 = []; for (let x = x0; x <= x0 + W; x += 1.5) { const e = env(x); p.push([x, ys - 22 - amp * 0.5 - amp * 0.5 * e * Math.cos(k * (x - xi)) * osc]); e1.push([x, ys - 22 - amp * 0.5 - amp * 0.5 * e]); }
    g.path(e1, C.mute, 1, [3, 3]); g.path(p, C.L, 1.8);
    g.text('IDT', xi + iw / 2, ys + 18, C.acc, 12, 'center'); g.text('reflector grating', xi - 10 - gw / 2, ys + 18, C.Ts, 12, 'center'); g.text('reflector grating', xi + iw + 10 + gw / 2, ys + 18, C.Ts, 12, 'center');
    g.text('standing wave trapped between the gratings', x0, 20, C.ink, 12.5);
    inst.out('g', (G * 100).toFixed(1) + ' %'); inst.out('loss', ((1 - G * G) * 100).toFixed(1) + ' %');
  }
});

/* ================= extra depth for chapters 1 to 4 ================= */
scene('waveanat', {
  ar: 0.3, arN: 0.62,
  state: () => ({ f: 200, v: 4000 }),
  draw(g, S, t, inst) {
    const { w, h } = g, lam = S.v / S.f, x0 = 30, W = w - 60, span = 100, px = W / span, y0 = h * 0.52, A = h * 0.2, om = TAU * 0.5 * S.f / 200, k = TAU / (lam * px);
    g.line(x0, y0, x0 + W, y0, C.line);
    const pts = []; for (let x = 0; x <= W; x += 2) pts.push([x0 + x, y0 - A * Math.sin(k * x - om * t)]); g.path(pts, C.acc, 2.2);
    const xp = W * 0.2, yp = y0 - A * Math.sin(k * xp - om * t); g.line(x0 + xp, y0 - A - 6, x0 + xp, y0 + A + 6, C.mute, 1, [3, 3]); g.dot(x0 + xp, yp, 6, C.L);
    g.arrow(x0 + xp + 12, yp, x0 + xp + 12, yp - 22 * Math.cos(k * xp - om * t) * -1, C.L, 1.6, 5);
    const ph = ((om * t / k) % (lam * px) + lam * px) % (lam * px), xa = x0 + ph + lam * px * 0.25 + Math.ceil((W * 0.45 - ph) / (lam * px)) * lam * px;
    if (xa + lam * px < x0 + W) { const yb = y0 - A - 14; g.line(xa, yb, xa + lam * px, yb, C.ink, 1.4); g.line(xa, yb - 4, xa, yb + 4, C.ink, 1.4); g.line(xa + lam * px, yb - 4, xa + lam * px, yb + 4, C.ink, 1.4); g.text('λ', xa + lam * px / 2, yb - 6, C.ink, 13, 'center', FM); }
    g.arrow(x0 + W - 110, h - 16, x0 + W - 20, h - 16, C.acc, 1.6); g.text('pattern moves at the phase velocity v', x0 + W - 118, h - 12, C.acc, 12, 'right');
    g.text('red particle only moves up and down', x0, 20, C.L, 12); g.text(`window: ${span} µm wide, strongly slowed down`, x0, h - 12, C.mute, 11);
    inst.out('lam', fmt(lam, 2) + ' µm'); inst.out('T', fmt(1000 / S.f, 2) + ' ns'); inst.out('pv', fmt(TAU * S.f * 1e6 * 1e-9, 2) + ' m/s'); inst.out('n', fmt(1000 / lam, 0));
  }
});
scene('delayline', {
  ar: 0.42, arN: 0.9,
  state: () => ({ L: 160, v: 3995 }),
  draw(g, S, t, inst) {
    const { w, h } = g, tau = S.L * 1e-6 / S.v * 1e9, tmax = 140, cyc = 4.2, tn = (t % cyc) / (cyc - 0.6) * tmax, x0 = 24, W = w - 48;
    const A = { x: x0, y: 34, w: W, h: h * 0.2 }, B = { x: x0 + 34, y: A.y + A.h + 46, w: W - 44, h: h - (A.y + A.h + 46) - 40 };
    g.rect(A.x, A.y, A.w, A.h, C.panel, C.mute);
    const gp = clamp(S.L / 400, 0.1, 1) * (A.w - 150), xi = A.x + (A.w - gp) / 2 - 20, xo = xi + gp + 20;
    for (let i = 0; i < 5; i++) { g.rect(xi - 22 + i * 5, A.y + 5, 2.5, A.h - 10, C.acc); g.rect(xo + i * 5, A.y + 5, 2.5, A.h - 10, C.acc); }
    const fr = tn / tau, xpu = xi + (xo - xi) * fr;
    if (fr <= 1.25) { const pts = []; for (let u = -18; u <= 18; u++) pts.push([xpu + u, A.y - 4 - 12 * Math.exp(-u * u / 60) * Math.cos(u * 0.8)]); g.path(pts, C.L, 2); }
    g.line(xi, A.y + A.h + 10, xo, A.y + A.h + 10, C.ink, 1.2); g.text(`path ${S.L} µm`, (xi + xo) / 2, A.y + A.h + 24, C.ink, 11.5, 'center', FM);
    g.text('input', xi - 12, A.y - 8, C.ink, 11.5, 'center'); g.text('output', xo + 12, A.y - 8, C.ink, 11.5, 'center');
    const F = g.frame(B, { x0: 0, x1: tmax, y0: -1.2, y1: 1.2, xt: [0, 20, 40, 60, 80, 100, 120, 140], yt: [0], yf: () => '0', xl: 'time (ns)', title: 'Voltage at the output electrodes', ylo: 24 });
    const sig = tt => { const u = (tt - tau - 9) / 6; return Math.exp(-u * u) * Math.cos((tt - tau) * 1.25); }, pts2 = [];
    for (let tt = 0; tt <= Math.min(tn, tmax); tt += 0.25) pts2.push([F.X(tt), F.Y(sig(tt))]); g.path(pts2, C.acc, 1.8);
    g.line(F.X(Math.min(tn, tmax)), B.y, F.X(Math.min(tn, tmax)), B.y + B.h, C.L, 1, [3, 3]); if (tau < tmax) { g.line(F.X(tau), B.y, F.X(tau), B.y + B.h, C.mute, 1, [2, 4]); g.text('first arrival', F.X(tau) + 4, B.y + 12, C.mute, 11); }
    inst.out('tau', fmt(tau, 1) + ' ns'); inst.out('em', fmt(S.L * 1e-6 / 3e8 * 1e15, 0) + ' fs');
  }
});
function mkProj(yaw, pitch, cx, cy, sc) { const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch); return v => { const x1 = v[0] * cyw - v[1] * syw, y1 = v[0] * syw + v[1] * cyw; return [cx + sc * x1, cy - sc * (y1 * sp + v[2] * cp), y1 * cp - v[2] * sp]; }; }
function dragView(S, inst) { const cv = inst.canvas; let d = null; cv.addEventListener('pointerdown', e => { d = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); S.held = true; }); cv.addEventListener('pointermove', e => { if (!d) return; S.yaw += (e.clientX - d[0]) * 0.008; S.pitch = clamp(S.pitch + (e.clientY - d[1]) * 0.008, -0.3, 1.45); d = [e.clientX, e.clientY]; }); const up = () => { d = null; S.held = false; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.style.cursor = 'grab'; cv.style.touchAction = 'none'; }
const AXN = ['x', 'y', 'z'];
scene('cube3d', {
  ar: 0.5, arN: 0.95,
  state: () => ({ comp: 'sx', yaw: -0.6, pitch: 0.38 }),
  init: dragView,
  draw(g, S, t, inst) {
    const { w, h } = g, pr = mkProj(S.yaw, S.pitch, g.narrow ? w / 2 : w * 0.36, h * 0.52, Math.min(w, h * 1.6) * 0.135), s = 0.75 + 0.25 * Math.sin(t * 2.4);
    const V = []; for (let i = 0; i < 8; i++) V.push([(i & 1) * 2 - 1, ((i >> 1) & 1) * 2 - 1, ((i >> 2) & 1) * 2 - 1]);
    [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(e => { const a = pr(V[e[0]]), b = pr(V[e[1]]); g.line(a[0], a[1], b[0], b[1], C.mute, 1.2); });
    const O = pr([0, 0, 0]); ['x', 'y', 'z'].forEach((n, i) => { const v = [0, 0, 0]; v[i] = 2.1; const p = pr(v), q0 = [0, 0, 0]; q0[i] = 1; const q = pr(q0); g.line(q[0], q[1], p[0], p[1], C.line, 1); g.text(n, p[0] + 6, p[1] + 4, C.mute, 13, 'left', FM); });
    const def = { sx: [0, 0], sy: [1, 1], sz: [2, 2], tyz: [1, 2], txz: [0, 2], txy: [0, 1] }[S.comp], [i, j] = def;
    const arr = (face, sign, dir, col) => { const b = [0, 0, 0]; b[face] = sign; const e = b.slice(); e[dir] += sign * 0.8 * s; const p = pr(b), q = pr(e); g.dot(p[0], p[1], 3, col); g.arrow(p[0], p[1], q[0], q[1], col, 2.6, 9); };
    if (i === j) { arr(i, 1, i, C.L); arr(i, -1, i, C.L); }
    else { arr(i, 1, j, C.L); arr(i, -1, j, C.L); arr(j, 1, i, C.Ts); arr(j, -1, i, C.Ts); }
    const tx = g.narrow ? 20 : w * 0.64, ty = g.narrow ? h - 78 : h * 0.3, nm = i === j ? `σ${AXN[i]}` : `τ${AXN[i]}${AXN[j]}`;
    if (i === j) { g.text(`${nm}: normal stress`, tx, ty, C.L, 14); g.text(`acts on the two faces that cut the ${AXN[i]} axis,`, tx, ty + 22, C.mute, 12.5); g.text(`and pulls straight out along ${AXN[i]}.`, tx, ty + 40, C.mute, 12.5); }
    else { g.text(`${nm}: shear stress`, tx, ty, C.L, 14); g.text(`red: on the ${AXN[i]} faces, pointing along ${AXN[j]}`, tx, ty + 22, C.L, 12.5); g.text(`blue: on the ${AXN[j]} faces, pointing along ${AXN[i]}`, tx, ty + 40, C.Ts, 12.5); g.text('The two pairs are always equal. Otherwise the', tx, ty + 62, C.mute, 12.5); g.text('cube would start to spin.', tx, ty + 80, C.mute, 12.5); }
    g.text('drag to turn', w - 14, 20, C.mute, 11.5, 'right');
  }
});
scene('strain', {
  ar: 0.4, arN: 0.85,
  state: () => ({ mode: 'stretch' }),
  draw(g, S, t, inst) {
    const { w, h } = g, s = 0.5 + 0.5 * Math.sin(t * 2), cx = g.narrow ? w / 2 : w * 0.32, cy = g.narrow ? h * 0.4 : h * 0.52, a = Math.min(g.narrow ? w * 0.26 : w * 0.17, h * 0.34), n = 6;
    const u = (x, z) => { switch (S.mode) { case 'shift': return [0.3 * s, 0]; case 'rot': return [-0.3 * s * z, 0.3 * s * x]; case 'stretch': return [0.3 * s * x, 0]; case 'shear': return [0.3 * s * z, 0]; case 'pure': return [0.15 * s * z, 0.15 * s * x]; } };
    const P0 = (x, z) => [cx + x * a, cy - z * a], P1 = (x, z) => { const d = u(x, z); return [cx + (x + d[0]) * a, cy - (z + d[1]) * a]; };
    for (let i = 0; i <= n; i++) { const q = -1 + 2 * i / n; g.path([P0(q, -1), P0(q, 1)], C.line, 1, [3, 3]); g.path([P0(-1, q), P0(1, q)], C.line, 1, [3, 3]); }
    for (let i = 0; i <= n; i++) { const q = -1 + 2 * i / n; g.path([P1(q, -1), P1(q, 1)], C.acc, 1); g.path([P1(-1, q), P1(1, q)], C.acc, 1); }
    for (let i = 0; i <= n; i += 2) for (let j = 0; j <= n; j += 2) { const x = -1 + 2 * i / n, z = -1 + 2 * j / n, p = P0(x, z), q = P1(x, z); g.arrow(p[0], p[1], q[0], q[1], C.L, 1.6, 5); }
    const info = { shift: ['Every point moves by the same amount.', 'Nothing is stretched. All strains are zero.', 'ux = constant'], rot: ['The block turns as a rigid body.', 'Displacement varies from point to point, yet nothing deforms. Strain is zero.', '∂uz/∂x = −∂ux/∂z, so γxz = 0'], stretch: ['Displacement along x grows with x.', 'Normal strain: change of length per unit length.', 'εx = ∂ux/∂x'], shear: ['Displacement along x grows with z.', 'Shear strain: right angles are lost.', 'γxz = ∂ux/∂z + ∂uz/∂x'], pure: ['Both shear terms contribute equally.', 'Same shear strain, with no net rotation.', 'γxz = ∂ux/∂z + ∂uz/∂x'] }[S.mode];
    const tx = g.narrow ? 20 : w * 0.6, ty = g.narrow ? h - 70 : h * 0.34; g.text(info[0], tx, ty, C.ink, 13); g.text(info[1], tx, ty + 22, C.mute, 12.5); g.text(info[2], tx, ty + 50, C.acc, 14, 'left', FM);
    g.text('red arrows: displacement u of each point', tx, g.narrow ? h - 8 : h - 16, C.L, 11.5);
  }
});
scene('isocalc', {
  ar: 0.42, arN: 1.05,
  state: () => ({ E: 74.1, nu: 0.323, rho: 2700 }),
  draw(g, S, t, inst) {
    const { w, h } = g, E = S.E * 1e9, nu = S.nu, lam = E * nu / ((1 + nu) * (1 - 2 * nu)), mu = E / (2 * (1 + nu)), c = [];
    for (let i = 0; i < 6; i++) { c.push([]); for (let j = 0; j < 6; j++) c[i].push(i < 3 && j < 3 ? (i === j ? lam + 2 * mu : lam) : (i === j ? mu : 0)); }
    const s = g.narrow ? w - 40 : Math.min(h - 56, w * 0.42); heat(g, c, { x: 20, y: 36, w: s, h: s }, '[c] of an isotropic solid', 'GPa', 1e-9, 1);
    const tx = g.narrow ? 20 : s + 56, ty = g.narrow ? s + 70 : 60, L = [['top-left 3×3 block', 'normal stresses ↔ normal strains'], ['diagonal of that block', 'c₁₁ = λ + 2μ'], ['off-diagonal of that block', 'c₁₂ = λ  (the Poisson coupling)'], ['bottom-right diagonal', 'c₄₄ = μ  (shear stiffness)'], ['everything else', '0: pulling never causes shear']];
    L.forEach((r, i) => { g.text(r[0], tx, ty + i * (g.narrow ? 30 : 38), C.mute, 12); g.text(r[1], tx, ty + i * (g.narrow ? 30 : 38) + 15, C.ink, 13); });
    inst.out('lam', fmt(lam / 1e9, 1) + ' GPa'); inst.out('mu', fmt(mu / 1e9, 1) + ' GPa'); inst.out('c11', fmt((lam + 2 * mu) / 1e9, 1) + ' GPa');
    inst.out('vl', fmt(Math.sqrt((lam + 2 * mu) / S.rho), 0) + ' m/s'); inst.out('vt', fmt(Math.sqrt(mu / S.rho), 0) + ' m/s'); inst.out('ps', fmt(E / (1 - nu * nu) / 1e9, 1) + ' GPa'); inst.out('pe', fmt((lam + 2 * mu) / 1e9, 1) + ' GPa');
  }
});
scene('rot2d', {
  ar: 0.46, arN: 0.95,
  state: () => ({ ang: 30 }),
  draw(g, S, t, inst) {
    const { w, h } = g, cx = g.narrow ? w / 2 : w * 0.34, cy = h * 0.56, R = Math.min(g.narrow ? w * 0.36 : w * 0.24, h * 0.4), a = P.rad(S.ang), c = Math.cos(a), s = Math.sin(a), v = [0.6, 0.75];
    const P2 = (x, y) => [cx + x * R, cy - y * R];
    g.arrow(...P2(-1.15, 0), ...P2(1.2, 0), C.mute, 1.2); g.arrow(...P2(0, -0.9), ...P2(0, 1.15), C.mute, 1.2); g.text('X', ...P2(1.26, -0.03), C.mute, 13, 'left', FM); g.text('Y', ...P2(0.04, 1.18), C.mute, 13, 'left', FM);
    g.arrow(...P2(-1.1 * c, -1.1 * s), ...P2(1.2 * c, 1.2 * s), C.L, 1.8); g.arrow(...P2(0.8 * s, -0.8 * c), ...P2(-1.1 * s, 1.1 * c), C.Tp, 1.8); g.text('x', ...P2(1.28 * c, 1.28 * s), C.L, 13, 'center', FM); g.text('y', ...P2(-1.18 * s, 1.18 * c), C.Tp, 13, 'center', FM);
    const vx = v[0] * c + v[1] * s, vy = -v[0] * s + v[1] * c;
    g.path([P2(v[0], v[1]), P2(vx * c, vx * s)], C.L, 1, [3, 3]); g.path([P2(v[0], v[1]), P2(-vy * s, vy * c)], C.Tp, 1, [3, 3]); g.path([P2(v[0], v[1]), P2(v[0], 0)], C.mute, 1, [2, 3]); g.path([P2(v[0], v[1]), P2(0, v[1])], C.mute, 1, [2, 3]);
    g.line(...P2(0, 0), ...P2(vx * c, vx * s), C.L, 4); g.line(...P2(0, 0), ...P2(-vy * s, vy * c), C.Tp, 4);
    g.arrow(...P2(0, 0), ...P2(v[0], v[1]), C.ink, 2.6, 9); g.text('v', ...P2(v[0] + 0.05, v[1] + 0.05), C.ink, 14, 'left', FM);
    g.ctx.strokeStyle = C.acc; g.ctx.lineWidth = 1.5; g.ctx.beginPath(); g.ctx.arc(cx, cy, R * 0.3, 0, -a, a > 0); g.ctx.stroke(); g.text(S.ang + '°', ...P2(0.4 * Math.cos(a / 2), 0.4 * Math.sin(a / 2)), C.acc, 12, 'center', FM);
    const tx = g.narrow ? 20 : w * 0.66, ty = g.narrow ? 24 : h * 0.3;
    if (!g.narrow) { g.text('The arrow v does not move.', tx, ty, C.ink, 13); g.text('Only the axes used to describe it turn,', tx, ty + 20, C.mute, 12.5); g.text('so its two components change.', tx, ty + 38, C.mute, 12.5); g.text('Thick bars: the new components.', tx, ty + 64, C.mute, 12.5); }
    const f = x => x.toFixed(3);
    inst.out('old', `(${f(v[0])}, ${f(v[1])})`); inst.out('new', `(${f(vx)}, ${f(vy)})`); inst.out('a', `<table style="width:auto"><tr><td class="num" style="border:0;padding:1px 8px">${f(c)}</td><td class="num" style="border:0;padding:1px 8px">${f(s)}</td></tr><tr><td class="num" style="border:0;padding:1px 8px">${f(-s)}</td><td class="num" style="border:0;padding:1px 8px">${f(c)}</td></tr></table>`); inst.out('len', f(Math.hypot(vx, vy)));
  }
});
scene('stressrot', {
  ar: 0.46, arN: 0.95,
  state: () => ({ ang: 30 }),
  draw(g, S, t, inst) {
    const { w, h } = g, cx = g.narrow ? w / 2 : w * 0.36, cy = h * 0.52, R = Math.min(g.narrow ? w * 0.17 : w * 0.11, h * 0.2), a = P.rad(S.ang), c = Math.cos(a), s = Math.sin(a);
    const bw = Math.min(w * 0.3, R * 3.3), bh = Math.min(R * 2.0, h * 0.4); g.rect(cx - bw, cy - bh, 2 * bw, 2 * bh, C.panel, C.line);
    [-0.6, 0, 0.6].forEach(q => { g.arrow(cx + bw, cy + q * bh, cx + bw + 34, cy + q * bh, C.mute, 2); g.arrow(cx - bw, cy + q * bh, cx - bw - 34, cy + q * bh, C.mute, 2); });
    g.text('pull σ along X', cx, cy - bh - 8, C.mute, 12, 'center');
    const T2 = (x, y) => [cx + (x * c - y * s) * R, cy - (x * s + y * c) * R];
    g.ctx.fillStyle = C.soft; g.ctx.beginPath(); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach((p, i) => { const q = T2(p[0], p[1]); i ? g.ctx.lineTo(q[0], q[1]) : g.ctx.moveTo(q[0], q[1]); }); g.ctx.closePath(); g.ctx.fill(); g.path([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(p => T2(p[0], p[1])), C.acc, 1.8, null, true);
    const sx = c * c, sy = s * s, tau = -s * c, L = R * 1.05;
    const ar = (x, y, dx, dy, m, col) => { if (Math.abs(m) < 0.02) return; const p = T2(x, y), q = T2(x + dx * m * L / R, y + dy * m * L / R); g.arrow(p[0], p[1], q[0], q[1], col, 2.4, 8); };
    ar(1, 0, 1, 0, sx, C.L); ar(-1, 0, -1, 0, sx, C.L); ar(0, 1, 0, 1, sy, C.L); ar(0, -1, 0, -1, sy, C.L);
    ar(1, 0.0, 0, 1, tau, C.Ts); ar(-1, 0, 0, -1, tau, C.Ts); ar(0, 1, 1, 0, tau, C.Ts); ar(0, -1, -1, 0, tau, C.Ts);
    const e1 = T2(1.9, 0), e2 = T2(0, 1.9); g.text('x', e1[0], e1[1] + 4, C.L, 13, 'center', FM); g.text('y', e2[0], e2[1] + 4, C.Tp, 13, 'center', FM);
    const tx = g.narrow ? 20 : w * 0.7, ty = g.narrow ? 22 : h * 0.3;
    if (!g.narrow) { g.text('red: normal stress on the', tx, ty, C.L, 12.5); g.text('faces of the turned element', tx, ty + 17, C.L, 12.5); g.text('blue: shear stress on them', tx, ty + 42, C.Ts, 12.5); g.text('At 45° the same pull looks', tx, ty + 72, C.mute, 12.5); g.text('like equal tension plus', tx, ty + 89, C.mute, 12.5); g.text('the largest possible shear.', tx, ty + 106, C.mute, 12.5); }
    const f = x => (Math.abs(x) < 5e-4 ? 0 : x).toFixed(3);
    inst.out('sx', f(sx) + ' σ'); inst.out('sy', f(sy) + ' σ'); inst.out('t', f(tau) + ' σ'); inst.out('sum', f(sx + sy) + ' σ');
  }
});
scene('bond', {
  ar: 0.46, arN: 1.5,
  state: () => ({ axis: 'Z', ang: 30 }),
  draw(g, S, t, inst) {
    const { w, h } = g, a = P.rotAx({ X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1] }[S.axis], -S.ang), M = P.bondM(a);
    if (g.narrow) { const s = w - 40; heat(g, a, { x: 20, y: 36, w: s * 0.5, h: s * 0.5 }, '[a], 3×3', '', 1, 2); heat(g, M, { x: 20, y: s * 0.5 + 76, w: s, h: s }, '[M], 6×6', '', 1, 2); }
    else { const s = Math.min(h - 56, w * 0.44), s3 = s * 0.5; heat(g, a, { x: 20, y: 36, w: s3, h: s3 }, '[a], 3×3: rotates vectors', '', 1, 2); heat(g, M, { x: w - 20 - s, y: 36, w: s, h: s }, '[M], 6×6: rotates the stress column', '', 1, 2);
      g.text('rows and columns 1 to 3: normal parts', 20, s3 + 70, C.mute, 12); g.text('rows and columns 4 to 6: shear parts', 20, s3 + 88, C.mute, 12); g.text('off-diagonal blocks mix the two', 20, s3 + 106, C.mute, 12); }
  }
});
/* ---------- crystals ---------- */
const CELLS = {
  cubic: [1, 1, 1, 90, 90, 90, 'a = b = c, all angles 90°', 'four 3-fold axes along the cube diagonals', 'Si, GaAs, Bi₁₂GeO₂₀'],
  tetragonal: [1, 1, 1.5, 90, 90, 90, 'a = b ≠ c, all angles 90°', 'one 4-fold axis (along c)', 'BaTiO₃, TeO₂, TiO₂'],
  orthorhombic: [1, 1.35, 1.75, 90, 90, 90, 'a ≠ b ≠ c, all angles 90°', 'three mutually perpendicular 2-fold axes or mirrors', 'Ba₂NaNb₅O₁₅'],
  hexagonal: [1, 1, 1.55, 90, 90, 120, 'a = b ≠ c, γ = 120°, α = β = 90°', 'one 6-fold axis (along c)', 'ZnO, CdS'],
  trigonal: [1, 1, 1.55, 90, 90, 120, 'usually drawn on the hexagonal cell: a = b ≠ c, γ = 120°', 'one 3-fold axis (along c)', 'quartz, LiNbO₃, LiTaO₃, langasite, Al₂O₃'],
  monoclinic: [1, 1.3, 1.6, 90, 112, 90, 'a ≠ b ≠ c, one angle (β) not 90°', 'one 2-fold axis or one mirror', ''],
  triclinic: [1, 1.3, 1.6, 78, 108, 68, 'a ≠ b ≠ c, no angle fixed', 'none (at most a centre of inversion)', '']
};
scene('cell', {
  ar: 0.5, arN: 0.95,
  state: () => ({ sys: 'trigonal', yaw: -0.5, pitch: 0.42 }),
  init: dragView,
  draw(g, S, t, inst, dt) {
    if (!S.held && playing) S.yaw += dt * 0.25;
    const { w, h } = g, p = CELLS[S.sys], [a, b, c] = p, al = P.rad(p[3]), be = P.rad(p[4]), ga = P.rad(p[5]);
    const va = [a, 0, 0], vb = [b * Math.cos(ga), b * Math.sin(ga), 0], cx_ = c * Math.cos(be), cy_ = c * (Math.cos(al) - Math.cos(be) * Math.cos(ga)) / Math.sin(ga), vc = [cx_, cy_, Math.sqrt(Math.max(0, c * c - cx_ * cx_ - cy_ * cy_))];
    const hexy = S.sys === 'hexagonal' || S.sys === 'trigonal', rng = hexy ? [-1, 0, 1] : [0, 1, 2];
    const at = (i, j, k) => [0, 1, 2].map(q => i * va[q] + j * vb[q] + k * vc[q]), ctr = hexy ? at(0.5, 0.5, 0.5).map((v, q) => q === 2 ? vc[2] * 0.5 : 0) : at(1, 1, 1);
    const pr0 = mkProj(S.yaw, S.pitch, g.narrow ? w / 2 : w * 0.38, h * 0.5, Math.min(w, h * 1.5) * (hexy ? 0.15 : 0.12)), pr = v => pr0([v[0] - ctr[0], v[1] - ctr[1], v[2] - ctr[2]]);
    const seg = (A, B, col, lw) => { const q1 = pr(A), q2 = pr(B); g.line(q1[0], q1[1], q2[0], q2[1], col, lw); };
    const kk = hexy ? [0, 1] : [0, 1, 2];
    for (const i of rng) for (const j of rng) for (const k of kk) {
      if (hexy && Math.abs(i - j) > 1 && false) continue;
      if (rng.includes(i + 1)) seg(at(i, j, k), at(i + 1, j, k), C.line, 1); if (rng.includes(j + 1)) seg(at(i, j, k), at(i, j + 1, k), C.line, 1); if (kk.includes(k + 1)) seg(at(i, j, k), at(i, j, k + 1), C.line, 1);
      if (hexy && rng.includes(i + 1) && rng.includes(j + 1)) seg(at(i, j, k), at(i + 1, j + 1, k), C.line, 1);
    }
    [[0, 0, 0, 1, 0, 0], [0, 0, 0, 0, 1, 0], [0, 0, 0, 0, 0, 1], [1, 0, 0, 1, 1, 0], [1, 0, 0, 1, 0, 1], [0, 1, 0, 1, 1, 0], [0, 1, 0, 0, 1, 1], [0, 0, 1, 1, 0, 1], [0, 0, 1, 0, 1, 1], [1, 1, 0, 1, 1, 1], [1, 0, 1, 1, 1, 1], [0, 1, 1, 1, 1, 1]].forEach(e => seg(at(e[0], e[1], e[2]), at(e[3], e[4], e[5]), C.acc, 2.2));
    const pts = []; for (const i of rng) for (const j of rng) for (const k of kk) pts.push(pr(at(i, j, k))); pts.sort((x, y) => y[2] - x[2]).forEach(q => g.dot(q[0], q[1], 4.2, C.ink));
    [[va, 'a', C.L], [vb, 'b', C.Tp], [vc, 'c', C.Ts]].forEach(([v, n, col]) => { const o = pr([0, 0, 0]), q = pr(v); g.arrow(o[0], o[1], q[0], q[1], col, 2.6, 9); g.text(n, q[0] + 8, q[1] - 6, col, 14, 'left', FM); });
    g.text('teal box: one unit cell · dots: lattice points · drag to turn', 16, h - 10, C.mute, 11.5);
    inst.out('shape', p[6]); inst.out('sym', p[7]); inst.out('ex', p[8] || 'none');
  }
});
const MOTIF = [[0.95, 0.3, 0], [0.95, 0.3, 0.62], [1.25, 0.48, 0.45], [0.95, 0.3, 0.3]];
const applyM = (A, v) => [0, 1, 2].map(i => A[i][0] * v[0] + A[i][1] * v[1] + A[i][2] * v[2]);
function drawMotif(g, pr, A, col, alpha, lw = 2) { const p = MOTIF.map(v => pr(applyM(A, v))); g.ctx.globalAlpha = alpha; g.line(p[0][0], p[0][1], p[1][0], p[1][1], col, lw); g.ctx.fillStyle = col; g.ctx.beginPath(); g.ctx.moveTo(p[1][0], p[1][1]); g.ctx.lineTo(p[2][0], p[2][1]); g.ctx.lineTo(p[3][0], p[3][1]); g.ctx.closePath(); g.ctx.fill(); g.dot(p[0][0], p[0][1], 3, col); g.ctx.globalAlpha = 1; }
function drawElement(g, pr, op) {
  if (!op) return; const u = op.ax ? op.ax.map(v => v / Math.hypot(...op.ax)) : null;
  if (op.k === 'rot' || op.k === 'roti') { const a = pr(u.map(v => -1.7 * v)), b = pr(u.map(v => 1.7 * v)); g.line(a[0], a[1], b[0], b[1], C.acc, 1.6, op.k === 'roti' ? [6, 4] : null); g.text((op.k === 'roti' ? '−' : '') + op.n, b[0] + 6, b[1] - 4, C.acc, 13, 'left', FM); }
  if (op.k === 'mir') { const e1 = Math.abs(u[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], e2 = [u[1] * e1[2] - u[2] * e1[1], u[2] * e1[0] - u[0] * e1[2], u[0] * e1[1] - u[1] * e1[0]], pts = []; for (let i = 0; i <= 40; i++) { const th = i / 40 * TAU; pts.push(pr([0, 1, 2].map(q => 1.45 * (Math.cos(th) * e1[q] + Math.sin(th) * e2[q])))); }
    g.ctx.globalAlpha = 0.16; g.ctx.fillStyle = C.Tp; g.ctx.beginPath(); pts.forEach((p, i) => i ? g.ctx.lineTo(p[0], p[1]) : g.ctx.moveTo(p[0], p[1])); g.ctx.fill(); g.ctx.globalAlpha = 1; g.path(pts.map(p => [p[0], p[1]]), C.Tp, 1.2); }
  if (op.k === 'inv' || op.k === 'roti') { const o = pr([0, 0, 0]); g.ctx.strokeStyle = C.L; g.ctx.lineWidth = 2; g.ctx.beginPath(); g.ctx.arc(o[0], o[1], 5, 0, TAU); g.ctx.stroke(); }
}
function crystalAxes(g, pr) { [['X', [1.9, 0, 0]], ['Y', [0, 1.9, 0]], ['Z', [0, 0, 1.9]]].forEach(([n, v]) => { const o = pr([0, 0, 0]), p = pr(v); g.line(o[0], o[1], p[0], p[1], C.line, 1); g.text(n, p[0] + 4, p[1] + 4, C.mute, 12, 'left', FM); }); }
const ID3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
scene('symop', {
  ar: 0.5, arN: 0.95,
  state: () => ({ op: 'C3z', yaw: -0.55, pitch: 0.6 }),
  init: dragView,
  draw(g, S, t, inst) {
    const { w, h } = g, op = P.OPS[S.op], c = inst.cache;
    if (c.op !== S.op) { c.op = S.op; c.imgs = [ID3]; for (let i = 0; i < 12; i++) { const nx = c.imgs[c.imgs.length - 1], m = op.a.map((r, ii) => [0, 1, 2].map(j => r[0] * nx[0][j] + r[1] * nx[1][j] + r[2] * nx[2][j])); if (Math.abs(m[0][0] - 1) + Math.abs(m[1][1] - 1) + Math.abs(m[2][2] - 1) + Math.abs(m[0][1]) + Math.abs(m[0][2]) + Math.abs(m[1][2]) < 1e-6) break; c.imgs.push(m); } }
    const pr = mkProj(S.yaw, S.pitch, g.narrow ? w / 2 : w * 0.38, h * 0.54, Math.min(w, h * 1.5) * 0.15), n = c.imgs.length;
    crystalAxes(g, pr); drawElement(g, pr, op);
    c.imgs.forEach((A, i) => { drawMotif(g, pr, A, i ? C.mute : C.ink, i ? 0.55 : 1); const q = pr(applyM(A, [1.25, 0.48, 0.75])); g.text(String(i + 1), q[0], q[1], C.mute, 11, 'center', FM); });
    /* moving copy: from image i to image i+1 */
    const cyc = 2.4, ph = (t % (cyc * n)) / cyc, i = Math.floor(ph), u0 = clamp((ph - i) / 0.75, 0, 1), u = u0 * u0 * (3 - 2 * u0); let Mv;
    const ax = op.ax || [0, 0, 1], I3 = ID3, sc = (A, f, dir) => { if (!dir) return A.map(r => r.map(v => v * f)); const nn = Math.hypot(...dir), d = dir.map(v => v / nn); return [0, 1, 2].map(r => [0, 1, 2].map(cc => (r === cc ? 1 : 0) + (f - 1) * d[r] * d[cc])); };
    if (op.k === 'rot') Mv = P.rotAx(ax, 360 / op.n * u); else if (op.k === 'mir') Mv = sc(I3, 1 - 2 * u, ax); else if (op.k === 'inv') Mv = sc(I3, 1 - 2 * u);
    else { const u1 = clamp(u * 2, 0, 1), u2 = clamp(u * 2 - 1, 0, 1), R = P.rotAx(ax, 360 / op.n * u1), Sx = sc(I3, 1 - 2 * u2); Mv = Sx.map(r => [0, 1, 2].map(j => r[0] * R[0][j] + r[1] * R[1][j] + r[2] * R[2][j])); }
    const base = c.imgs[i % n], Mt = Mv.map(r => [0, 1, 2].map(j => r[0] * base[0][j] + r[1] * base[1][j] + r[2] * base[2][j])); drawMotif(g, pr, Mt, C.L, 0.95, 2.6);
    g.text('red flag: one copy being carried by the operation · grey: where copies land · drag to turn', 16, h - 10, C.mute, 11.5);
    const f = x => (Math.abs(x) < 5e-4 ? 0 : x).toFixed(3), det = op.a[0][0] * (op.a[1][1] * op.a[2][2] - op.a[1][2] * op.a[2][1]) - op.a[0][1] * (op.a[1][0] * op.a[2][2] - op.a[1][2] * op.a[2][0]) + op.a[0][2] * (op.a[1][0] * op.a[2][1] - op.a[1][1] * op.a[2][0]);
    inst.out('a', '<table style="width:auto">' + op.a.map(r => '<tr>' + r.map(x => `<td class="num" style="border:0;padding:1px 8px">${f(x)}</td>`).join('') + '</tr>').join('') + '</table>');
    inst.out('n', n + (n === 1 ? ' position' : ' positions')); inst.out('det', det > 0 ? '+1: a pure rotation, handedness kept' : '−1: turns a right hand into a left hand');
  }
});
function letterMap(M, symOnly) { const vals = []; const R = M.length, Cc = M[0].length, lab = M.map(r => r.map(() => ''));
  for (let i = 0; i < R; i++) for (let j = (symOnly ? i : 0); j < Cc; j++) { const v = M[i][j]; if (Math.abs(v) < 1e-9) continue; let k = vals.findIndex(x => Math.abs(Math.abs(v) - x.a) < 1e-7); if (k < 0) { vals.push({ a: Math.abs(v), s: Math.sign(v) }); k = vals.length - 1; }
    lab[i][j] = (Math.sign(v) === vals[k].s ? '' : '−') + 'abcdefghijklmnopqrstuvwxyz'[k % 26] + (k >= 26 ? "'" : ''); if (symOnly && i !== j) lab[j][i] = lab[i][j]; }
  return { lab, n: vals.length }; }
function heatL(g, M, lab, r, title, note) { const rows = M.length, cols = M[0].length, cw = r.w / cols, ch = r.h / rows; g.text(title, r.x, r.y - 7, C.ink, 12.5); if (note) g.text(note, r.x + r.w, r.y - 7, C.mute, 11, 'right', FM);
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const z = !lab[i][j]; g.rect(r.x + j * cw, r.y + i * ch, cw, ch, C.panel); if (!z) { g.ctx.globalAlpha = lab[i][j][0] === '−' ? 0.45 : 0.4; g.rect(r.x + j * cw, r.y + i * ch, cw, ch, lab[i][j][0] === '−' ? C.L : C.acc); g.ctx.globalAlpha = 1; }
    g.ctx.strokeStyle = C.line; g.ctx.strokeRect(r.x + j * cw + .5, r.y + i * ch + .5, cw, ch); g.text(z ? '·' : lab[i][j], r.x + j * cw + cw / 2, r.y + i * ch + ch / 2 + 4, z ? C.mute : C.ink, Math.min(13, cw * 0.36), 'center', FM); } }
scene('sieve', {
  ar: 0.56, arN: 2.85,
  state: () => ({ cls: 17, step: 9, yaw: -0.55, pitch: 0.62 }),
  init(S, inst) { dragView(S, inst); },
  onInput(S, k, inst) { if (k === 'cls') { inst.set('step', 9); } },
  draw(g, S, t, inst, dt) {
    if (!S.held && playing) S.yaw += dt * 0.22;
    const cl = P.CLASSES[S.cls], gens = cl[2], k = clamp(S.step, 0, gens.length), c = inst.cache, key = S.cls + '|' + k;
    const sl = inst.el_step; if (sl && +sl.max !== gens.length) { sl.max = gens.length; sl.disabled = gens.length === 0; if (S.step > gens.length) inst.set('step', gens.length); else { sl.value = k; sl._show(); } }
    if (c.key !== key) { c.key = key; c.r = P.invariant(gens.slice(0, k)); c.lc = letterMap(c.r.c, true); c.le = letterMap(c.r.e, false); c.lp = letterMap(c.r.eps, true);
      const cc = c.r.c; c.star = false; if (Math.abs(cc[5][5] - (cc[0][0] - cc[0][1]) / 2) < 1e-7 && c.lc.lab[5][5]) { c.lc.lab[5][5] = '*'; c.star = true; } }
    const { w, h } = g, r = c.r;
    const V = g.narrow ? { cx: w / 2, cy: w * 0.36, sc: w * 0.17 } : { cx: w * 0.24, cy: h * 0.5, sc: Math.min(w * 0.105, h * 0.2) }, pr = mkProj(S.yaw, S.pitch, V.cx, V.cy, V.sc);
    crystalAxes(g, pr); gens.slice(0, k).forEach(n => drawElement(g, pr, P.OPS[n]));
    r.G.map(A => ({ A, z: pr(applyM(A, MOTIF[1]))[2] })).sort((a, b) => b.z - a.z).forEach((o, i) => { const det = o.A[0][0] * (o.A[1][1] * o.A[2][2] - o.A[1][2] * o.A[2][1]) - o.A[0][1] * (o.A[1][0] * o.A[2][2] - o.A[1][2] * o.A[2][0]) + o.A[0][2] * (o.A[1][0] * o.A[2][1] - o.A[1][1] * o.A[2][0]); drawMotif(g, pr, o.A, det > 0 ? C.ink : C.Ts, 0.85); });
    g.text('black: copies reached by rotations · blue: mirror-image copies', g.narrow ? 16 : 16, g.narrow ? w * 0.72 : h - 10, C.mute, 11);
    if (g.narrow) { const s = w - 40, y1 = w * 0.72 + 40; heatL(g, r.c, c.lc.lab, { x: 20, y: y1, w: s, h: s }, '[c] stiffness'); heatL(g, r.e, c.le.lab, { x: 20, y: y1 + s + 40, w: s, h: s / 2 }, '[e] piezoelectric'); heatL(g, r.eps, c.lp.lab, { x: 20, y: y1 + s * 1.5 + 80, w: s / 2, h: s / 2 }, '[ϵ] permittivity'); }
    else { const x1 = w * 0.47, s = Math.min(h - 60, w * 0.27); heatL(g, r.c, c.lc.lab, { x: x1, y: 36, w: s, h: s }, '[c] stiffness'); const x2 = x1 + s + 22, w2 = w - x2 - 16, h2 = w2 / 2; heatL(g, r.e, c.le.lab, { x: x2, y: 36, w: w2, h: h2 }, '[e] piezoelectric'); const s3 = Math.min(h - h2 - 110, w2 * 0.5); heatL(g, r.eps, c.lp.lab, { x: x2, y: h2 + 78, w: s3, h: s3 }, '[ϵ] permittivity'); }
    inst.out('sys', ov(`${cl[1]}, class ${cl[0]}`)); inst.out('ord', String(r.order)); inst.out('nc', String(r.nc)); inst.out('ne', String(r.ne)); inst.out('np', String(r.np));
    inst.out('pz', r.ne > 0 ? '<b style="color:var(--ok)">yes</b>' : (r.centro ? 'no: it has a centre of symmetry' : 'no: the rotations alone cancel every entry'));
    inst.out('ops', (k === 0 ? 'No symmetry imposed yet: every entry is free (21 + 18 + 6 constants).' : 'Imposed so far: ' + ov(gens.slice(0, k).map(n => P.OPS[n].t).join('; ')) + '.') + (k < gens.length ? ` <b style="color:var(--ink)">${gens.length - k} more to add.</b>` : '') + (c.star ? ' The entry marked * is not free: it equals (c₁₁ − c₁₂)/2.' : ''));
  }
});
const SNAME = ['stretch along X', 'stretch along Y', 'stretch along Z', 'shear in the YZ plane', 'shear in the XZ plane', 'shear in the XY plane'];
scene('dstrain', {
  ar: 0.5, arN: 0.95,
  state: () => ({ mat: 'SiO2', axis: 0, yaw: -0.6, pitch: 0.4 }),
  init: dragView,
  draw(g, S, t, inst) {
    const c = inst.cache; if (c.mat !== S.mat) { c.mat = S.mat; c.d = P.dMatrix(P.M[S.mat]); }
    const { w, h } = g, d = c.d[S.axis], mx = Math.max(...d.map(Math.abs)), on = mx > 1e-15, s = Math.sin(t * 2.2), kf = on ? 0.24 * s / mx : 0;
    const e = [[d[0], d[5] / 2, d[4] / 2], [d[5] / 2, d[1], d[3] / 2], [d[4] / 2, d[3] / 2, d[2]]], F = e.map((r, i) => r.map((v, j) => (i === j ? 1 : 0) + kf * v));
    const pr = mkProj(S.yaw, S.pitch, g.narrow ? w / 2 : w * 0.36, h * 0.52, Math.min(w, h * 1.5) * 0.16);
    const V = []; for (let i = 0; i < 8; i++) V.push([(i & 1) * 2 - 1, ((i >> 1) & 1) * 2 - 1, ((i >> 2) & 1) * 2 - 1]);
    const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    E.forEach(q => { const a = pr(V[q[0]]), b = pr(V[q[1]]); g.line(a[0], a[1], b[0], b[1], C.mute, 1, [3, 3]); });
    [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]].forEach(f => { g.ctx.globalAlpha = 0.1; g.ctx.fillStyle = C.acc; g.ctx.beginPath(); f.forEach((vi, i) => { const p = pr(applyM(F, V[vi])); i ? g.ctx.lineTo(p[0], p[1]) : g.ctx.moveTo(p[0], p[1]); }); g.ctx.closePath(); g.ctx.fill(); g.ctx.globalAlpha = 1; });
    E.forEach(q => { const a = pr(applyM(F, V[q[0]])), b = pr(applyM(F, V[q[1]])); g.line(a[0], a[1], b[0], b[1], C.acc, 2); });
    [['X', [2.1, 0, 0]], ['Y', [0, 2.1, 0]], ['Z', [0, 0, 2.1]]].forEach(([n, v], i) => { const v0 = v.map(x => x / 2.1 * 1.0), a = pr(v0), b = pr(v); g.line(a[0], a[1], b[0], b[1], C.line, 1); g.text(n, b[0] + 5, b[1] + 4, C.mute, 12.5, 'left', FM); });
    const ev = [0, 0, 0]; ev[S.axis] = 1; const a0 = pr(ev.map(x => x * 1.25)), a1 = pr(ev.map(x => x * (1.25 + 0.7 * s))); g.arrow(a0[0], a0[1], a1[0], a1[1], C.L, 2.8, 10); g.text('E', a0[0] + 10, a0[1] - 10, C.L, 14, 'left', FM);
    if (!on) g.text('Nothing happens: a field along this axis is not piezoelectrically active.', 16, 24, C.L, 13);
    g.text('dashed: unstrained cube · teal: strained cube, enormously exaggerated · drag to turn', 16, h - 10, C.mute, 11.5);
    inst.out('row', d.map((v, i) => `<td class="num">${fmt(v * 1e12, 2)}</td>`).join(''));
    const big = d.map((v, i) => [Math.abs(v), i, v]).filter(x => x[0] > mx * 0.05 && on).sort((x, y) => y[0] - x[0]).slice(0, 3).map(x => `${SNAME[x[1]]} (${x[2] > 0 ? '+' : '−'})`);
    inst.out('words', on ? 'Main responses to a field along ' + 'XYZ'[S.axis] + ': ' + big.join(', ') + '. Opposite signs mean one grows while the other shrinks.' : 'All six entries of this row of [d] are zero for this crystal class.');
  }
});
/* ================= extra depth for chapters 5 to 9 ================= */
scene('pol3d', {
  ar: 0.5, arN: 1.15,
  state: () => ({ mat: 'LiNbO3', sec: 'XZ', ang: 30, piezo: true, yaw: -0.6, pitch: 0.42 }),
  init: dragView,
  draw(g, S, t, inst) {
    const { w, h } = g, mat = P.M[S.mat], n = P.dirIn(S.sec, S.ang), m = P.SECT[S.sec].m, r = bawModes(mat, n, m), set = S.piezo && mat.piezo ? 's' : 'u';
    const pr = mkProj(S.yaw, S.pitch, g.narrow ? w / 2 : w * 0.34, g.narrow ? w * 0.42 : h * 0.54, Math.min(w, h * 1.5) * 0.15);
    crystalAxes(g, pr); const O = pr([0, 0, 0]);
    const e1 = P.SECT[S.sec].u, e2 = P.SECT[S.sec].w, ring = []; for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU; ring.push(pr([0, 1, 2].map(q => 1.5 * (Math.cos(a) * e1[q] + Math.sin(a) * e2[q])))); }
    g.ctx.globalAlpha = 0.1; g.ctx.fillStyle = C.acc; g.ctx.beginPath(); ring.forEach((p, i) => i ? g.ctx.lineTo(p[0], p[1]) : g.ctx.moveTo(p[0], p[1])); g.ctx.fill(); g.ctx.globalAlpha = 1;
    const tip = pr(n.map(v => v * 1.9)); g.arrow(O[0], O[1], tip[0], tip[1], C.ink, 2.4, 9); g.text('travel', tip[0] + 6, tip[1] - 6, C.ink, 12);
    const cols = { L: C.L, Tperp: C.Ts, Tpar: C.Tp }, s = Math.sin(t * 3);
    ['L', 'Tperp', 'Tpar'].forEach(k => { let p = r[set][k].pol; if (k === 'L' && p[0] * n[0] + p[1] * n[1] + p[2] * n[2] < 0) p = p.map(v => -v); const a = pr(p.map(v => v * 1.15)), b = pr(p.map(v => -v * 1.15)); g.line(a[0], a[1], b[0], b[1], cols[k], 2.6); g.arrow(O[0], O[1], a[0], a[1], cols[k], 2.6, 8); const d = pr(p.map(v => v * 0.9 * s)); g.dot(d[0], d[1], 5, cols[k]); });
    const G = P.gamma(mat, n, S.piezo && mat.piezo), R = g.narrow ? { x: 20, y: w * 0.86, w: w * 0.5, h: w * 0.5 } : { x: w * 0.68, y: 44, w: Math.min(w * 0.28, h - 100), h: Math.min(w * 0.28, h - 100) };
    heat(g, G, R, '[Γ] for this direction', '×10¹⁰ N/m²', 1e-10, 2);
    g.text('shaded disc: the section plane · dots: particles vibrating along each polarization · drag to turn', 16, h - 10, C.mute, 11);
    const Lp = r[set].L.pol, dev = Math.acos(Math.min(1, Math.abs(Lp[0] * n[0] + Lp[1] * n[1] + Lp[2] * n[2]))) * 180 / Math.PI;
    inst.out('vl', fmt(r[set].L.v, 1) + ' m/s'); inst.out('vs', fmt(r[set].Tperp.v, 1) + ' m/s'); inst.out('vp', fmt(r[set].Tpar.v, 1) + ' m/s'); inst.out('dev', fmt(dev, 1) + '°');
    inst.out('kind', dev < 0.5 ? 'pure modes: one polarization lies exactly along the direction of travel' : 'quasi modes: the “longitudinal” polarization is tilted away from the direction of travel');
  }
});
scene('partial', {
  ar: 0.46, arN: 1.15,
  state: () => ({ xi: 0.8 }),
  actions: { root(S, inst) { inst.set('xi', Math.round(inst.cache.xr * 1000) / 1000); } },
  draw(g, S, t, inst) {
    const c = inst.cache, M = EX_ISO, k2 = M.c44 / M.c11, vT = Math.sqrt(M.c44 / M.rho);
    if (!c.xr) c.xr = P.rayleigh(M.c11, M.c44, M.rho).v / vT;
    const { w, h } = g, xi = S.xi, q = Math.sqrt(1 - k2 * xi * xi), bound = xi < 1, s = Math.sqrt(Math.abs(1 - xi * xi));
    const F = x => { const qq = Math.sqrt(1 - k2 * x * x), ss = Math.sqrt(Math.max(0, 1 - x * x)); return (2 - x * x) ** 2 - 4 * qq * ss; };
    const A = g.narrow ? { x: 60, y: 36, w: w - 90, h: h * 0.36 } : { x: 62, y: 40, w: w * 0.36, h: h - 92 }, B = g.narrow ? { x: 60, y: h * 0.58, w: w - 90, h: h * 0.3 } : { x: w * 0.58, y: 40, w: w * 0.38, h: h - 92 };
    const FA = g.frame(A, { x0: -1.1, x1: 1.1, y0: 2, y1: 0, xt: [-1, 0, 1], yt: [0, 0.5, 1, 1.5, 2], yf: v => v ? v + 'λ' : 'surface', xl: 'amplitude of each partial wave', title: 'The two partial waves against depth', ylo: 48 });
    g.line(FA.X(0), A.y, FA.X(0), A.y + A.h, C.mute, 1); const osc = Math.cos(t * 2.6), p1 = [], p2 = [], e1 = [], e2 = [];
    for (let z = 0; z <= 2.001; z += 0.02) { const kz = TAU * z, a1 = Math.exp(-q * kz), a2 = bound ? Math.exp(-s * kz) : Math.cos(s * kz - t * 2.6) / (osc || 1); p1.push([FA.X(a1 * osc), FA.Y(z)]); e1.push([FA.X(a1), FA.Y(z)]); if (bound) { p2.push([FA.X(a2 * osc), FA.Y(z)]); e2.push([FA.X(a2), FA.Y(z)]); } else p2.push([FA.X(Math.cos(s * kz - t * 2.6)), FA.Y(z)]); }
    g.path(e1, C.L, 1, [3, 3]); g.path(p1, C.L, 2.2); if (bound) g.path(e2, C.Tp, 1, [3, 3]); g.path(p2, C.Tp, 2.2);
    g.text('L-type', A.x + A.w - 6, A.y + A.h - 22, C.L, 11.5, 'right'); g.text(bound ? 'T-type' : 'T-type: no decay, radiates down', A.x + A.w - 6, A.y + A.h - 8, C.Tp, 11.5, 'right');
    const FB = g.frame(B, { x0: 0.5, x1: 1.0, y0: -1.2, y1: 1.6, xt: [0.5, 0.6, 0.7, 0.8, 0.9, 1], yt: [-1, 0, 1], xl: 'trial speed v / v_T', title: 'Stress left over at the surface (boundary determinant)', ylo: 30 });
    g.line(B.x, FB.Y(0), B.x + B.w, FB.Y(0), C.mute, 1); const pf = []; for (let x = 0.5; x <= 1.0001; x += 0.005) pf.push([FB.X(x), FB.Y(F(x))]); g.path(pf, C.acc, 2);
    g.line(FB.X(c.xr), B.y, FB.X(c.xr), B.y + B.h, C.ok, 1, [3, 3]); g.text('Rayleigh speed', FB.X(c.xr) - 5, B.y + 14, C.ok, 11.5, 'right');
    if (xi <= 1) g.dot(FB.X(xi), FB.Y(F(xi)), 5.5, C.L); else g.text('beyond v_T: not a surface wave', B.x + B.w - 6, B.y + B.h - 10, C.L, 11.5, 'right');
    const ok = Math.abs(xi - c.xr) < 0.004;
    inst.out('v', fmt(xi * vT, 1) + ' m/s'); inst.out('dq', fmt(1 / (TAU * q), 2) + ' λ'); inst.out('ds', bound ? fmt(1 / (TAU * s), 2) + ' λ' : 'none'); inst.out('F', bound ? F(xi).toFixed(3) : '—');
    inst.out('st', ok ? '<b style="color:var(--ok)">Stress-free surface: this is the Rayleigh wave.</b>' : bound ? 'Both partial waves decay, but no mix of them clears the surface of stress at this speed.' : 'Faster than the bulk shear wave: the T-type partial wave no longer decays, so energy leaks into the bulk.');
  }
});
function k2Table() { const el = document.getElementById('k2Table'); if (!el) return; let hs = '<table><tr><th>Material</th><th>Class</th><th class="num">XY section</th><th class="num">XZ section</th><th class="num">YZ section</th></tr>';
  ['LiNbO3', 'LiTaO3', 'ZnO', 'CdS', 'BGO', 'LGS', 'SiO2', 'GaAs'].forEach(k => { const m = P.M[k]; hs += `<tr><td>${m.name}</td><td>${ov(m.cls)}</td>`; ['XY', 'XZ', 'YZ'].forEach(sec => { let mx = 0; for (let d = 0; d < 180; d += 1) { const n = P.dirIn(sec, d), u = P.christoffel(m, n, false).map(x => x.v).sort((a, b) => a - b), s = P.christoffel(m, n, true).map(x => x.v).sort((a, b) => a - b); for (let i = 0; i < 3; i++) mx = Math.max(mx, 1 - (u[i] / s[i]) ** 2); } hs += `<td class="num">${fmt(mx * 100, 1)} %</td>`; }); hs += '</tr>'; });
  el.innerHTML = hs + '</table>'; }
/* table of all 32 classes, generated from the same symmetry code */
function classTable() { const el = document.getElementById('classTable'); if (!el) return; const ex = { '2mm': 'Ba₂NaNb₅O₁₅', '422': 'TeO₂', '4mm': 'BaTiO₃', '4/m': 'PbMoO₄, CaMoO₄', '4/mmm': 'TiO₂', '32': 'quartz, langasite', '3m': 'LiNbO₃, LiTaO₃', '3̄m': 'Al₂O₃', '6mm': 'ZnO, CdS', '23': 'Bi₁₂GeO₂₀', '4̄3m': 'GaAs', 'm3m': 'Si' };
  let hs = '<table><tr><th class="num">No.</th><th>System</th><th>Class</th><th>Defining operations</th><th class="num">Equivalent positions</th><th class="num">[c]</th><th class="num">[e]</th><th class="num">[ϵ]</th><th>Piezoelectric</th><th>Example</th></tr>';
  P.CLASSES.forEach((c, i) => { const r = P.invariant(c[2]); hs += `<tr><td class="num">${i + 1}</td><td>${c[1]}</td><td><b>${ov(c[0])}</b></td><td>${c[2].length ? ov(c[2].map(n => P.OPS[n].t).join('; ')) : 'none'}</td><td class="num">${r.order}</td><td class="num">${r.nc}</td><td class="num">${r.ne}</td><td class="num">${r.np}</td><td>${r.ne ? 'yes' : 'no'}</td><td>${ex[c[0]] || ''}</td></tr>`; });
  el.innerHTML = hs + '</table>'; }

/* ================= Chapter 0: foundations ================= */
scene('phasor', {
  ar: 0.36, arN: 0.8,
  state: () => ({ A: 1, ph: 0 }),
  draw(g, S, t, inst) {
    const { w, h } = g, R = Math.min(h * 0.34, w * 0.14), cx = g.narrow ? w / 2 : R + 50, cy = g.narrow ? R + 34 : h / 2, th = t * 1.6 + P.rad(S.ph), A = S.A;
    g.ctx.strokeStyle = C.line; g.ctx.lineWidth = 1; g.ctx.beginPath(); g.ctx.arc(cx, cy, R, 0, TAU); g.ctx.stroke();
    g.line(cx - R - 12, cy, cx + R + 12, cy, C.mute); g.line(cx, cy - R - 12, cx, cy + R + 12, C.mute); g.text('real', cx + R + 14, cy + 4, C.mute, 11); g.text('imaginary', cx + 4, cy - R - 14, C.mute, 11);
    const px = cx + A * R * Math.cos(th), py = cy - A * R * Math.sin(th);
    g.arrow(cx, cy, px, py, C.acc, 2.6, 9); g.line(px, py, px, cy, C.L, 1.2, [3, 3]); g.line(cx, cy, px, cy, C.L, 4);
    const B = g.narrow ? { x: 30, y: cy + R + 40, w: w - 60, h: h - (cy + R + 40) - 30 } : { x: cx + R + 80, y: 30, w: w - (cx + R + 80) - 30, h: h - 70 }, ym = B.y + B.h / 2, sc = Math.min(B.h / 2 - 6, R);
    g.line(B.x, ym, B.x + B.w, ym, C.line); const pts = []; for (let x = 0; x <= B.w; x += 2) pts.push([B.x + x, ym - A * sc * Math.cos(th - x / B.w * TAU * 2)]);
    g.path(pts, C.L, 2); g.dot(B.x, ym - A * sc * Math.cos(th), 5, C.L); g.text('the real part, drawn against time', B.x, B.y + B.h + 18, C.mute, 11.5); g.text('red bar = real part = what you measure', g.narrow ? 30 : cx - R - 20, g.narrow ? cy + R + 26 : h - 12, C.L, 11.5);
    inst.out('re', (A * Math.cos(th)).toFixed(2)); inst.out('im', (A * Math.sin(th)).toFixed(2)); inst.out('ang', fmt(((th * 180 / Math.PI) % 360 + 360) % 360, 0) + '°');
  }
});
scene('superpose', {
  ar: 0.4, arN: 0.85,
  state: () => ({ mode: 'same', dph: 60 }),
  draw(g, S, t, inst) {
    const { w, h } = g, x0 = 24, W = w - 48, k = TAU / (W / 4), om = 2.4, d = P.rad(S.dph), A = h * 0.085, rows = [h * 0.2, h * 0.44, h * 0.76], opp = S.mode === 'opp';
    const y1 = x => Math.sin(k * x - om * t), y2 = x => opp ? Math.sin(-k * x - om * t + d) : Math.sin(k * x - om * t + d);
    [[y1, C.L, 'wave 1 →'], [y2, C.Ts, opp ? '← wave 2' : 'wave 2 →, shifted by ' + S.dph + '°']].forEach(([f, col, lab], i) => { g.line(x0, rows[i], x0 + W, rows[i], C.line); const p = []; for (let x = 0; x <= W; x += 2) p.push([x0 + x, rows[i] - A * f(x)]); g.path(p, col, 1.8); g.text(lab, x0, rows[i] - A - 8, col, 12); });
    g.line(x0, rows[2], x0 + W, rows[2], C.line); const p = []; for (let x = 0; x <= W; x += 2) p.push([x0 + x, rows[2] - A * (y1(x) + y2(x))]); g.path(p, C.ink, 2.4); g.text('sum: what the material actually does', x0, rows[2] - 2 * A - 10, C.ink, 12);
    if (opp) { const e1 = [], e2 = []; for (let x = 0; x <= W; x += 2) { const e = 2 * Math.abs(Math.cos(k * x - d / 2)); e1.push([x0 + x, rows[2] - A * e]); e2.push([x0 + x, rows[2] + A * e]); } g.path(e1, C.mute, 1, [3, 3]); g.path(e2, C.mute, 1, [3, 3]); }
    const amp = 2 * Math.abs(Math.cos(d / 2));
    inst.out('amp', opp ? 'between 0 and 2, fixed in place' : amp.toFixed(2) + ' × one wave'); inst.out('kind', opp ? 'Standing wave. Nodes never move, antinodes swing the most; no energy is carried either way. This is what sits between the reflectors of a resonator.' : amp > 1.9 ? 'In step: fully constructive. This is the condition an IDT meets at its centre frequency.' : amp < 0.1 ? 'Half a cycle apart: the two cancel. This is a null of the frequency response.' : 'Partly in step: a travelling wave of intermediate size.');
  }
});
scene('decay', {
  ar: 0.42, arN: 0.9,
  state: () => ({ br: 0, bi: -0.3 }),
  draw(g, S, t, inst) {
    const { w, h } = g, x0 = 54, y0 = 40, W = (g.narrow ? w - 74 : w * 0.56), H = h - 86, lam = W / 3.2, k = TAU / lam, cell = 6, depth = 3 * lam * (H / (3 * lam));
    for (let y = 0; y < H; y += cell) for (let x = 0; x < W; x += cell) { const z = y / H * 3 * lam * (H / H), v = Math.exp(k * S.bi * (y / H * 2.2 * lam)) * Math.cos(k * (x + S.br * (y / H * 2.2 * lam)) - t * 3); g.ctx.globalAlpha = Math.min(1, Math.abs(v)) * 0.85; g.rect(x0 + x, y0 + y, cell, cell, v > 0 ? C.L : C.Ts); }
    g.ctx.globalAlpha = 1; g.line(x0, y0, x0 + W, y0, C.ink, 2); g.text('surface', x0, y0 - 8, C.ink, 12); g.arrow(x0 + W - 100, y0 - 14, x0 + W - 20, y0 - 14, C.ink, 1.4); g.text('x', x0 + W - 12, y0 - 10, C.ink, 12, 'left', FM);
    [0, 1, 2].forEach(n => g.text(n ? n + 'λ' : '0', x0 - 8, y0 + n / 2.2 * H + 4, C.mute, 11, 'right', FM)); g.text('depth z', x0 - 8, y0 + H + 16, C.mute, 11, 'right');
    if (!g.narrow) { const B = { x: w * 0.72, y: y0, w: w * 0.22, h: H }, F = g.frame(B, { x0: -1.1, x1: 1.1, y0: 2.2, y1: 0, xt: [-1, 0, 1], yt: [0, 1, 2], yf: v => v ? v + 'λ' : '0', xl: 'amplitude', title: 'Profile down one column' }), p = [], e = []; for (let z = 0; z <= 2.2; z += 0.02) { const a = Math.exp(TAU * S.bi * z); p.push([F.X(a * Math.cos(TAU * S.br * z - t * 3)), F.Y(z)]); e.push([F.X(a), F.Y(z)]); } g.path(e, C.mute, 1, [3, 3]); g.path(p, C.acc, 2); }
    const bound = S.bi < -0.02;
    inst.out('d', bound ? fmt(1 / (TAU * Math.abs(S.bi)), 2) + ' λ' : 'never'); inst.out('kind', bound ? (Math.abs(S.br) < 0.02 ? 'Pure decay: the field simply fades with depth.' : 'Decays while its wavefronts are tilted: typical of partial waves in crystals.') : (Math.abs(S.br) < 0.02 ? 'No change with depth: a plane wave running parallel to the surface.' : 'No decay: a bulk wave travelling obliquely into the solid. Energy leaves the surface.'));
  }
});
scene('eigen', {
  ar: 0.42, arN: 0.9,
  state: () => ({ a: 3, d: 1.5, c: 0.8 }),
  draw(g, S, t, inst) {
    const { w, h } = g, cx = g.narrow ? w / 2 : w * 0.34, cy = h * 0.52, sc = Math.min(w * 0.075, h * 0.105), M = [[S.a, S.c], [S.c, S.d]];
    const P2 = (x, y) => [cx + x * sc, cy - y * sc], th = t * 0.7, u = [Math.cos(th), Math.sin(th)], v = [M[0][0] * u[0] + M[0][1] * u[1], M[1][0] * u[0] + M[1][1] * u[1]];
    g.line(cx - sc * 5.5, cy, cx + sc * 5.5, cy, C.line); g.line(cx, cy - sc * 5, cx, cy + sc * 5, C.line);
    const c1 = [], c2 = []; for (let i = 0; i <= 80; i++) { const a = i / 80 * TAU, x = Math.cos(a), y = Math.sin(a); c1.push(P2(x, y)); c2.push(P2(M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y)); }
    g.path(c1, C.mute, 1, [3, 3]); g.path(c2, C.acc, 1.4);
    const tr = S.a + S.d, det = S.a * S.d - S.c * S.c, disc = Math.sqrt(Math.max(0, tr * tr / 4 - det)), l1 = tr / 2 + disc, l2 = tr / 2 - disc, ang = 0.5 * Math.atan2(2 * S.c, S.a - S.d), e1 = [Math.cos(ang), Math.sin(ang)], e2 = [-Math.sin(ang), Math.cos(ang)];
    [[e1, l1], [e2, l2]].forEach(([e, l]) => { g.line(...P2(-e[0] * l, -e[1] * l), ...P2(e[0] * l, e[1] * l), C.Tp, 1.4, [6, 4]); });
    g.arrow(...P2(0, 0), ...P2(u[0], u[1]), C.ink, 2.2, 8); g.arrow(...P2(0, 0), ...P2(v[0], v[1]), C.L, 2.6, 9);
    const cross = Math.abs(u[0] * v[1] - u[1] * v[0]) / Math.hypot(v[0], v[1]), al = cross < 0.06;
    const tx = g.narrow ? 20 : w * 0.64, ty = g.narrow ? 22 : h * 0.26;
    g.text('black: input direction u', tx, ty, C.ink, 12.5); g.text('red: output [M]u', tx, ty + 18, C.L, 12.5); g.text('dashed: the two special directions', tx, ty + 36, C.Tp, 12.5);
    if (al) g.text('aligned: output is just a stretched copy', tx, ty + 62, C.ok, 13);
    inst.out('l1', l1.toFixed(3)); inst.out('l2', l2.toFixed(3)); inst.out('ang', fmt(ang * 180 / Math.PI, 1) + '° and ' + fmt(ang * 180 / Math.PI + 90, 1) + '°');
  }
});
scene('dbscale', {
  ar: 0.2, arN: 0.5,
  state: () => ({ db: -12 }),
  draw(g, S, t, inst) {
    const { w, h } = g, x0 = 130, W = w - x0 - 30, pa = Math.pow(10, S.db / 20), pp = Math.pow(10, S.db / 10);
    [['amplitude ratio', pa, C.acc, h * 0.3], ['power ratio', pp, C.L, h * 0.66]].forEach(([n, v, col, y]) => { g.text(n, x0 - 10, y + 4, C.mute, 12, 'right'); g.rect(x0, y - 9, W, 18, C.panel, C.line); g.rect(x0, y - 9, Math.max(1, W * v), 18, col); });
    inst.out('a', pa >= 0.01 ? pa.toFixed(3) : pa.toExponential(1)); inst.out('p', pp >= 0.01 ? pp.toFixed(3) : pp.toExponential(1)); inst.out('pc', pp >= 0.001 ? fmt(pp * 100, 1) + ' %' : (pp * 100).toExponential(1) + ' %');
  }
});
/* ================= Chapter 10: design and measurement ================= */
scene('bvd', {
  ar: 0.46, arN: 1.0,
  state: () => ({ fs: 433, k2: 0.3, Q: 3000 }),
  draw(g, S, t, inst) {
    const { w, h } = g, k2 = S.k2 / 100, fs = S.fs * 1e6, C0 = 1e-12, C1 = C0 * k2 / (1 - k2), L1 = 1 / ((TAU * fs) ** 2 * C1), R1 = TAU * fs * L1 / S.Q, fa = fs / Math.sqrt(1 - k2);
    const span = Math.max(2.2 * (fa - fs) / fs, 12 / S.Q), f0 = fs * (1 - span * 0.6), f1 = fs * (1 + span * 1.2);
    const Y = f => { const om = TAU * f, xr = om * L1 - 1 / (om * C1), den = R1 * R1 + xr * xr; return [R1 / den, om * C0 - xr / den]; };
    const A = g.narrow ? { x: 58, y: 34, w: w - 80, h: h * 0.5 } : { x: 62, y: 36, w: w * 0.56, h: h - 86 };
    const pts = []; let mn = 1e9, mx = -1e9; const raw = []; for (let i = 0; i <= 500; i++) { const f = f0 + (f1 - f0) * i / 500, y = Y(f), d = 20 * Math.log10(Math.hypot(y[0], y[1])); raw.push([f, d]); mn = Math.min(mn, d); mx = Math.max(mx, d); }
    const lo = Math.floor(mn / 10) * 10 - 5, hi = Math.ceil(mx / 10) * 10 + 5, F = g.frame(A, { x0: f0 / 1e6, x1: f1 / 1e6, y0: lo, y1: hi, xt: [fs / 1e6, fa / 1e6], xf: v => fmt(v, v > 300 ? 2 : 3), yt: [lo + 5, (lo + hi) / 2, hi - 5], yf: v => fmt(v, 0), xl: 'frequency (MHz)', title: 'Admittance magnitude |Y| (dB)', ylo: 40 });
    raw.forEach(r => pts.push([F.X(r[0] / 1e6), F.Y(r[1])])); g.path(pts, C.acc, 2);
    g.text('resonance fs', F.X(fs / 1e6) + 5, A.y + 14, C.L, 11.5); g.text('anti-resonance fa', F.X(fa / 1e6) + 5, A.y + A.h - 8, C.Ts, 11.5);
    /* circuit sketch */
    const bx = g.narrow ? 30 : w * 0.7, by = g.narrow ? h * 0.7 : h * 0.3, bw = g.narrow ? w - 60 : w * 0.25, lw = 1.6, yT = by, yB = by + 70;
    g.line(bx, yT + 35, bx + 20, yT + 35, C.ink, lw); g.line(bx + 20, yT, bx + 20, yB, C.ink, lw); g.line(bx + bw - 20, yT, bx + bw - 20, yB, C.ink, lw); g.line(bx + bw - 20, yT + 35, bx + bw, yT + 35, C.ink, lw);
    g.line(bx + 20, yB, bx + bw / 2 - 4, yB, C.ink, lw); g.line(bx + bw / 2 + 4, yB, bx + bw - 20, yB, C.ink, lw); g.line(bx + bw / 2 - 4, yB - 10, bx + bw / 2 - 4, yB + 10, C.ink, 2); g.line(bx + bw / 2 + 4, yB - 10, bx + bw / 2 + 4, yB + 10, C.ink, 2); g.text('C₀: electrode capacitance', bx + bw / 2, yB + 26, C.mute, 11.5, 'center');
    g.line(bx + 20, yT, bx + bw - 20, yT, C.ink, lw); const seg = (bw - 40) / 3; ['R₁', 'L₁', 'C₁'].forEach((n, i) => { const xx = bx + 20 + seg * i + seg / 2; g.rect(xx - 13, yT - 8, 26, 16, C.panel, C.ink); g.text(n, xx, yT + 4, C.ink, 11, 'center', FM); });
    g.text('motional branch', bx + bw / 2, yT - 16, C.mute, 11.5, 'center');
    inst.out('fa', fmt(fa / 1e6, 3) + ' MHz'); inst.out('df', fmt((fa - fs) / 1e3, 1) + ' kHz'); inst.out('r', fmt(C0 / C1, 0)); inst.out('bw', fmt(fs / S.Q / 1e3, 1) + ' kHz'); inst.out('R', fmt(R1, 1) + ' Ω');
  }
});
const SUBS = { st: ['ST-X quartz', 3158, 0.11, 0], ln128: ['128° YX LiNbO₃', 3992, 5.3, 75], lnyz: ['YZ LiNbO₃', 3488, 4.8, 94], lt112: ['X-112°Y LiTaO₃', 3290, 0.75, 18], lt36: ['36° YX LiTaO₃ (leaky SH wave)', 4160, 5.0, 32] };
scene('designer', {
  ar: 0.3, arN: 0.6,
  state: () => ({ f: 433.92, sub: 'st', N: 30, Lg: 100, W: 60, dT: 60 }),
  draw(g, S, t, inst) {
    const { w, h } = g, sb = SUBS[S.sub], v = sb[1], K2 = sb[2] / 100, lam = v / (S.f * 1e6), we = lam / 4, Li = S.N * lam, Lg = S.Lg * lam, ap = S.W * lam, tot = 2 * Li + Lg;
    const x0 = 30, Wp = w - 60, sc = Wp / (tot * 1.06), y0 = h * 0.28, hh = clamp(ap * sc, 26, h * 0.5), xa = x0 + tot * 0.03 * sc;
    g.rect(x0, y0 - 12, Wp, hh + 24, C.panel, C.line);
    const idt = xs => { const n = Math.min(S.N * 2, Math.floor(Li * sc / 3)), pw = Li * sc / n; g.rect(xs, y0 - 4, Li * sc, 4, C.acc); g.rect(xs, y0 + hh, Li * sc, 4, C.mute); for (let i = 0; i < n; i++) g.rect(xs + i * pw, i % 2 ? y0 + 6 : y0, Math.max(1, pw * 0.5), hh - 6, i % 2 ? C.mute : C.acc); };
    idt(xa); idt(xa + (Li + Lg) * sc);
    const ph = (t * 0.25) % 1, xw = xa + Li * sc + ph * Lg * sc; for (let j = 0; j < 4; j++) g.alpha(0.7 - j * 0.15, () => g.line(xw - j * 7, y0 + 4, xw - j * 7, y0 + hh - 2, C.L, 2));
    const yb = y0 + hh + 34; g.line(xa, yb, xa + tot * sc, yb, C.ink, 1.2); g.line(xa, yb - 4, xa, yb + 4, C.ink, 1.2); g.line(xa + tot * sc, yb - 4, xa + tot * sc, yb + 4, C.ink, 1.2);
    g.text(`active length ${fmt(tot * 1e3, 2)} mm · aperture ${fmt(ap * 1e6, 0)} µm`, xa + tot * sc / 2, yb + 16, C.ink, 12, 'center', FM);
    const nopt = Math.sqrt(Math.PI / (4 * K2)), drift = sb[3] * S.dT * S.f * 1e6 * 1e-6;
    inst.out('lam', fmt(lam * 1e6, 2) + ' µm'); inst.out('we', fmt(we * 1e6, 2) + ' µm' + (we < 1e-6 ? ' (below 1 µm: needs high-resolution lithography)' : '')); inst.out('li', fmt(Li * 1e6, 0) + ' µm'); inst.out('tau', fmt((Li + Lg) / v * 1e6, 3) + ' µs');
    inst.out('bw', fmt(0.64 / S.N * S.f, 2) + ' MHz'); inst.out('nopt', fmt(nopt, 0)); inst.out('k2', fmt(sb[2], 2) + ' %'); inst.out('drift', sb[3] ? '−' + fmt(drift / 1e3, 0) + ' kHz' : 'second order only');
    inst.out('note', S.N > nopt * 1.5 ? `More finger pairs than the ${fmt(nopt, 0)} that best match this coupling: narrower band, and the IDT starts to reflect.` : S.N < nopt * 0.6 ? `Fewer finger pairs than the ${fmt(nopt, 0)} that best match this coupling: wide band but weak transduction, so higher loss.` : 'Finger count is close to the value that balances bandwidth against coupling for this substrate.');
  }
});

/* ================= further concepts: solver curves, impedance, transducers, sensing ================= */
const FAM = { rtp: ['Rt.-YX(∥): tilt the surface about X, wave along X', a => [0, -90 + a, 0]], rtn: ['Rt.-YX(⊥): tilt about X, wave across X', a => [0, -90 + a, -90]], z: ['Z cut: turn the propagation direction', a => [a, 0, 0]], y: ['Y cut: turn the propagation direction', a => [0, -90, a]], x: ['X cut: turn the propagation direction', a => [90, 90, a]] };
function sawPair(matKey, eul, N) { const m = P.rotate(P.M[matKey], P.euler(...eul)), f = SAW.solve(m, false, { N }).waves, s = SAW.solve(m, true, { N }).waves; const vf = f.length ? f[f.length - 1].v : NaN; let vm = NaN; if (s.length) vm = s.reduce((b, w) => Math.abs(w.v - vf) < Math.abs(b - vf) || isNaN(b) ? w.v : b, NaN); return [vf, vm]; }
scene('sawcut', {
  ar: 0.56, arN: 1.2,
  state: () => ({ mat: 'LiNbO3', fam: 'rtp', ang: 128 }),
  draw(g, S, t, inst) {
    const c = inst.cache, key = S.mat + S.fam, step = 2, n = 91;
    if (c.key !== key) { c.key = key; c.d = new Array(n).fill(null); c.next = 0; c.order = Array.from({ length: n }, (_, i) => i).sort((a, b) => ((a * 7) % n) - ((b * 7) % n)); }
    const idx = clamp(Math.round(S.ang / step), 0, n - 1);
    if (!c.d[idx]) c.d[idx] = sawPair(S.mat, FAM[S.fam][1](idx * step), 200);
    else if (c.next < n) { const i = c.order[c.next++]; if (!c.d[i]) c.d[i] = sawPair(S.mat, FAM[S.fam][1](i * step), 150); }
    const { w, h } = g, done = c.d.filter(Boolean), vs = [].concat(...done.map(d => d)).filter(v => isFinite(v));
    const A = { x: 64, y: 34, w: w - 90, h: h * 0.46 }, B = { x: 64, y: A.y + A.h + 52, w: w - 90, h: h - (A.y + A.h + 52) - 44 };
    if (vs.length) { let lo = Math.min(...vs), hi = Math.max(...vs); const pad = Math.max(8, (hi - lo) * 0.08); lo -= pad; hi += pad;
      const F = g.frame(A, { x0: 0, x1: 180, y0: lo, y1: hi, xt: [0, 30, 60, 90, 120, 150, 180], yt: [lo, (lo + hi) / 2, hi], yf: v => fmt(v, 0), title: 'Surface-wave speed (m/s): free surface and metallised surface', ylo: 46 });
      const line = (j, col, dash) => { let seg = []; for (let i = 0; i < n; i++) { const d = c.d[i]; if (d && isFinite(d[j])) seg.push([F.X(i * step), F.Y(d[j])]); else { g.path(seg, col, 2, dash); seg = []; } } g.path(seg, col, 2, dash); };
      line(0, C.Ts); line(1, C.Tp, [6, 4]); g.text('free', A.x + A.w - 6, A.y + 14, C.Ts, 11.5, 'right'); g.text('metallised', A.x + A.w - 6, A.y + 28, C.Tp, 11.5, 'right');
      const cur = c.d[idx]; if (cur && isFinite(cur[0])) g.dot(F.X(idx * step), F.Y(cur[0]), 5, C.L); g.line(F.X(idx * step), A.y, F.X(idx * step), A.y + A.h, C.L, 1, [3, 3]);
      const ks = done.map(d => 200 * (1 - d[1] / d[0])).filter(isFinite), kmax = Math.max(0.05, ...ks) * 1.15, F2 = g.frame(B, { x0: 0, x1: 180, y0: 0, y1: kmax, xt: [0, 30, 60, 90, 120, 150, 180], yt: [0, kmax / 2, kmax], yf: v => v.toFixed(v < 1 ? 2 : 1), xl: 'cut or propagation angle (degrees)', title: 'Coupling K² = 2(1 − v metallised / v free), in percent', ylo: 46 });
      let seg = []; for (let i = 0; i < n; i++) { const d = c.d[i], k2 = d ? 200 * (1 - d[1] / d[0]) : NaN; if (isFinite(k2)) seg.push([F2.X(i * step), F2.Y(Math.max(0, k2))]); else { g.path(seg, C.acc, 2); seg = []; } } g.path(seg, C.acc, 2);
      g.line(F2.X(idx * step), B.y, F2.X(idx * step), B.y + B.h, C.L, 1, [3, 3]);
      if (c.next < n) g.text(`solving… ${Math.round(done.length / n * 100)} %`, A.x + 8, A.y + 16, C.mute, 11.5);
      const e = FAM[S.fam][1](idx * step); inst.out('eul', `(${e.join('°, ')}°)`);
      if (cur && isFinite(cur[0])) { inst.out('vf', fmt(cur[0], 1) + ' m/s'); inst.out('vm', isFinite(cur[1]) ? fmt(cur[1], 1) + ' m/s' : '—'); inst.out('k2', isFinite(cur[1]) ? fmt(Math.max(0, 200 * (1 - cur[1] / cur[0])), 2) + ' %' : '—'); }
      else if (cur) { inst.out('vf', 'no bound wave found'); inst.out('vm', '—'); inst.out('k2', '—'); }
    }
  }
});
scene('groupvel', {
  ar: 0.3, arN: 0.62,
  state: () => ({ vp: 1.5, vg: 0.8 }),
  draw(g, S, t, inst) {
    const { w, h } = g, x0 = 24, W = (g.narrow ? w - 48 : w * 0.68), y0 = h * 0.52, A = h * 0.26, lam = W / 14, k = TAU / lam, sp = 60, T = t % ((W + 240) / (sp * Math.max(S.vg, 0.15))), xe = -80 + sp * S.vg * T, pts = [], e1 = [], e2 = [];
    g.line(x0, y0, x0 + W, y0, C.line);
    for (let x = 0; x <= W; x += 1.5) { const e = Math.exp(-(((x - xe) / 70) ** 2)); pts.push([x0 + x, y0 - A * e * Math.cos(k * (x - sp * S.vp * T))]); e1.push([x0 + x, y0 - A * e]); e2.push([x0 + x, y0 + A * e]); }
    g.path(e1, C.Ts, 1.2, [4, 3]); g.path(e2, C.Ts, 1.2, [4, 3]); g.path(pts, C.L, 1.8);
    if (xe > 0 && xe < W) { g.line(x0 + xe, y0 - A - 10, x0 + xe, y0 + A + 10, C.Ts, 1, [2, 3]); g.text('envelope: group velocity', x0 + xe, y0 - A - 14, C.Ts, 11.5, 'center'); }
    g.text('ripples inside: phase velocity', x0, h - 10, C.L, 11.5);
    if (!g.narrow) { const B = { x: w * 0.78, y: 34, w: w * 0.18, h: h - 78 }, F = g.frame(B, { x0: 0, x1: 2, y0: 0, y1: 3.2, xt: [], yt: [], xl: 'wavenumber k', title: 'ω against k' }); const k0 = 1, w0 = S.vp * k0, f = kk => w0 + S.vg * (kk - k0) + 0.0 * (kk - k0) ** 2, p = []; for (let kk = 0.2; kk <= 1.9; kk += 0.05) p.push([F.X(kk), F.Y(clamp(f(kk), 0, 3.2))]); g.path(p, C.acc, 2); g.line(F.X(0), F.Y(0), F.X(k0), F.Y(w0), C.L, 1.4, [4, 3]); g.dot(F.X(k0), F.Y(w0), 4, C.ink); g.text('chord: vp', F.X(0.2), F.Y(w0 * 0.2) - 8, C.L, 10.5); g.text('slope: vg', F.X(1.25), F.Y(clamp(f(1.6), 0, 3)) - 6, C.acc, 10.5); }
    inst.out('r', (S.vg / S.vp).toFixed(2)); inst.out('kind', Math.abs(S.vg - S.vp) < 0.03 ? 'No dispersion: ripples and envelope move together. Rayleigh waves on a plain substrate and bulk waves behave like this.' : S.vg < S.vp ? 'Normal dispersion: ripples run forward through the packet. A signal arrives later than the phase velocity suggests.' : 'Envelope faster than the ripples: ripples appear to run backwards through the packet.');
  }
});
const ZMAT = { air: ['air', 0.0004], water: ['water', 1.48], sio2: ['SiO₂', 13.1], al: ['aluminium', 17.3], si: ['silicon', 19.6], aln: ['AlN', 36], mo: ['molybdenum', 63], w: ['tungsten', 101] };
scene('interface', {
  ar: 0.34, arN: 0.72,
  state: () => ({ m1: 'aln', m2: 'air' }),
  draw(g, S, t, inst) {
    const { w, h } = g, Z1 = ZMAT[S.m1][1], Z2 = ZMAT[S.m2][1], r = (Z2 - Z1) / (Z2 + Z1), tt = 2 * Z2 / (Z1 + Z2), R = r * r, x0 = 24, W = w - 48, xm = x0 + W / 2, y0 = h * 0.56, A = h * 0.26, T = (t * 0.45) % 2.2;
    g.rect(x0, y0 - A - 16, W / 2, 2 * A + 32, C.panel, C.line); g.alpha(0.5, () => g.rect(xm, y0 - A - 16, W / 2, 2 * A + 32, C.soft)); g.line(xm, y0 - A - 16, xm, y0 + A + 16, C.ink, 1.5); g.line(x0, y0, x0 + W, y0, C.line);
    g.text(`${ZMAT[S.m1][0]}, Z = ${Z1} MRayl`, x0 + 8, y0 - A - 22, C.ink, 12); g.text(`${ZMAT[S.m2][0]}, Z = ${Z2} MRayl`, x0 + W - 8, y0 - A - 22, C.ink, 12, 'right');
    const pulse = (xc, amp, col) => { const p = []; for (let u = -34; u <= 34; u += 2) { const x = xc + u; if (x < x0 || x > x0 + W) continue; p.push([x, y0 - A * amp * Math.exp(-u * u / 260)]); } g.path(p, col, 2.4); };
    if (T < 1) pulse(x0 + T * W / 2, 1, C.L); else { const u = T - 1; pulse(xm - u * W / 2, r, C.Tp); pulse(xm + u * W / 2, clamp(tt, -1.6, 1.6), C.Ts); }
    g.text('incident', x0 + 8, y0 + A + 12, C.L, 11.5); g.text('reflected', x0 + 70, y0 + A + 12, C.Tp, 11.5); g.text('transmitted', x0 + W - 8, y0 + A + 12, C.Ts, 11.5, 'right');
    inst.out('r', r.toFixed(3)); inst.out('R', fmt(R * 100, 1) + ' %'); inst.out('T', fmt((1 - R) * 100, 1) + ' %'); inst.out('kind', R > 0.99 ? 'Almost a perfect mirror. A free surface (solid against air) reflects everything and flips the sign of the stress.' : R < 0.02 ? 'Nearly matched: the wave passes through with almost no echo.' : r > 0 ? 'Going into a “harder” medium: part reflects with the same sign of stress.' : 'Going into a “softer” medium: part reflects with the stress inverted.');
  }
});
function stackR(layers, Z0, Zsub, x) { let zr = Zsub, zi = 0; for (let i = layers.length - 1; i >= 0; i--) { const Z = layers[i], tn = Math.tan(Math.PI / 2 * x), nr = zr, ni = zi + Z * tn, dr = Z - zi * tn, di = zr * tn, d = dr * dr + di * di; const r2 = Z * (nr * dr + ni * di) / d, i2 = Z * (ni * dr - nr * di) / d; zr = r2; zi = i2; } const nr = zr - Z0, dr = zr + Z0, d = dr * dr + zi * zi; return ((nr * dr + zi * zi) ** 2 + (zi * dr - nr * zi) ** 2) / (d * d); }
scene('bragg', {
  ar: 0.42, arN: 0.9,
  state: () => ({ kind: 'mirror', n: 3, n2: 150 }),
  draw(g, S, t, inst) {
    const { w, h } = g, mir = S.kind === 'mirror', N = mir ? S.n : S.n2, Zh = mir ? 101 : 1.02, Zl = mir ? 13.1 : 1, Z0 = mir ? 36 : 1, Zs = mir ? 19.6 : 1, layers = [];
    for (let i = 0; i < N; i++) { if (mir) { layers.push(Zl, Zh); } else { layers.push(Zh, Zl); } }
    const span = mir ? 0.9 : 0.06, A = g.narrow ? { x: 54, y: 36, w: w - 76, h: h * 0.52 } : { x: 60, y: 36, w: w * 0.6, h: h - 88 }, F = g.frame(A, { x0: 1 - span, x1: 1 + span, y0: 0, y1: 1.05, xt: [1 - span, 1, 1 + span], xf: v => v.toFixed(mir ? 1 : 2), yt: [0, 0.5, 1], xl: 'frequency / design frequency', title: 'Fraction of power reflected', ylo: 30 });
    const pts = []; let peak = 0, lo = null, hi = null; for (let i = 0; i <= 600; i++) { const x = 1 - span + 2 * span * i / 600, R = stackR(layers, Z0, Zs, x); pts.push([F.X(x), F.Y(R)]); peak = Math.max(peak, R); }
    const R0 = stackR(layers, Z0, Zs, 1); for (let i = 0; i <= 2000; i++) { const x = 1 - span + 2 * span * i / 2000; if (stackR(layers, Z0, Zs, x) > R0 / 2) { if (lo === null) lo = x; hi = x; } }
    g.path(pts, C.acc, 2);
    const bx = g.narrow ? 30 : w * 0.72, by = g.narrow ? h * 0.72 : 60, bw = g.narrow ? w - 60 : w * 0.22, nd = Math.min(N, 10), lh = Math.min(16, (g.narrow ? h * 0.2 : h - 150) / (2 * nd + 2));
    if (mir) { g.rect(bx, by, bw, lh * 1.4, C.acc); g.text('resonator film', bx + bw / 2, by - 6, C.acc, 11.5, 'center'); for (let i = 0; i < nd * 2; i++) g.rect(bx, by + lh * 1.4 + i * lh, bw, lh, i % 2 ? C.ink : C.line); g.rect(bx, by + lh * 1.4 + nd * 2 * lh, bw, lh * 1.6, C.mute); g.text('substrate', bx + bw / 2, by + lh * 1.4 + nd * 2 * lh + lh * 1.6 + 14, C.mute, 11.5, 'center'); g.text('light: SiO₂ · dark: tungsten, each λ/4 thick', bx + bw / 2, by + lh * 1.4 + nd * 2 * lh + lh * 1.6 + 30, C.mute, 11, 'center'); }
    else { const y = by + 40; g.line(bx, y, bx + bw, y, C.ink, 2); const ns = 14; for (let i = 0; i < ns; i++) g.rect(bx + i * bw / ns, y - 7, bw / ns / 2, 7, C.Ts); const ph = (t * 0.6) % 1; g.arrow(bx + bw * 0.1, y - 26, bx + bw * (0.1 + 0.5 * ph), y - 26, C.L, 2); g.text('strips λ/4 wide, λ/4 apart', bx + bw / 2, y + 20, C.mute, 11.5, 'center'); g.text(`${N} strips, each edge reflects 1 %`, bx + bw / 2, y + 36, C.mute, 11.5, 'center'); }
    inst.out('R', fmt(R0 * 100, R0 > 0.999 ? 3 : 1) + ' %'); inst.out('bw', lo !== null ? fmt((hi - lo) * 100, mir ? 0 : 2) + ' % of the design frequency' : '—'); inst.out('leak', R0 < 1 ? fmt(-10 * Math.log10(Math.max(1e-9, 1 - R0)), 1) + ' dB' : '> 90 dB');
  }
});
scene('idtimp', {
  ar: 0.6, arN: 1.3,
  state: () => ({ N: 20, win: 'none' }),
  draw(g, S, t, inst) {
    const c = inst.cache, key = S.N + S.win;
    if (c.key !== key) { c.key = key; const M = 2 * S.N, wt = []; for (let n = 0; n < M; n++) { const u = (n + 0.5) / M, a = S.win === 'none' ? 1 : S.win === 'cos' ? Math.sin(Math.PI * u) ** 2 : 0.54 - 0.46 * Math.cos(TAU * u); wt.push(a); }
      const H = [], x0 = 0.6, x1 = 1.4; let pk = 0; for (let i = 0; i <= 480; i++) { const x = x0 + (x1 - x0) * i / 480; let re = 0, im = 0; for (let n = 0; n < M; n++) { const ph = Math.PI * n * (x - 1); re += wt[n] * Math.cos(ph); im += wt[n] * Math.sin(ph); } const m = Math.hypot(re, im); H.push([x, m]); pk = Math.max(pk, m); }
      c.H = H.map(q => [q[0], 20 * Math.log10(Math.max(1e-6, q[1] / pk))]); c.wt = wt;
      let i0 = 240, a = i0, b = i0; while (a > 0 && c.H[a][1] > -3) a--; while (b < 480 && c.H[b][1] > -3) b++; c.bw = c.H[b][0] - c.H[a][0];
      let j = b; while (j < 479 && c.H[j + 1][1] < c.H[j][1]) j++; let sl = -200; for (let q = j; q <= 480; q++) sl = Math.max(sl, c.H[q][1]); c.sl = sl; }
    const { w, h } = g, x0 = 30, W = w - 60, M = 2 * S.N, y1 = 44, hh = h * 0.2, show = Math.min(M, g.narrow ? 40 : 80), fw = W / show;
    g.text('Finger overlap (top view): the overlap of each pair sets how strongly it radiates', x0, 24, C.ink, 12.5);
    for (let n = 0; n < show; n++) { const a = c.wt[Math.floor(n * M / show)], len = hh * a; g.rect(x0 + n * fw + fw * 0.2, y1 + (hh - len) / 2, Math.max(1, fw * 0.5), len, n % 2 ? C.mute : C.acc); }
    const y2 = y1 + hh + 46, pts = []; g.text('Impulse response: one cycle per finger pair, shaped by the overlap', x0, y2 - 28, C.ink, 12.5); g.line(x0, y2, x0 + W, y2, C.line);
    for (let x = 0; x <= W; x += 1.5) { const u = x / W, a = S.win === 'none' ? 1 : S.win === 'cos' ? Math.sin(Math.PI * u) ** 2 : 0.54 - 0.46 * Math.cos(TAU * u); pts.push([x0 + x, y2 - 18 * a * Math.sin(TAU * u * Math.min(S.N, 40) - t * 4)]); } g.path(pts, C.L, 1.5);
    const B = { x: 62, y: y2 + 58, w: w - 92, h: h - (y2 + 58) - 44 }, F = g.frame(B, { x0: 0.6, x1: 1.4, y0: -70, y1: 3, xt: [0.6, 0.8, 1, 1.2, 1.4], yt: [-60, -40, -20, 0], xl: 'frequency / centre frequency', title: 'Frequency response of this one transducer (dB)', ylo: 36 });
    g.path(c.H.map(q => [F.X(q[0]), F.Y(Math.max(-70, q[1]))]), C.acc, 1.8);
    inst.out('bw', fmt(c.bw * 100, 2) + ' % of f₀'); inst.out('sl', fmt(c.sl, 1) + ' dB'); inst.out('len', S.N + ' wavelengths');
  }
});
const ELS = { ln128: ['LiNbO3', [0, 38, 0]], lnyz: ['LiNbO3', [0, -90, -90]], st: ['SiO2', [0, -47.25, 0]], lt112: ['LiTaO3', [90, 90, 112]] };
scene('eload', {
  ar: 0.4, arN: 0.9,
  state: () => ({ sub: 'ln128', eta: 0.5, hl: 1, F: 0.3 }),
  draw(g, S, t, inst) {
    const c = inst.cache; if (c.sub !== S.sub) { c.sub = S.sub; c.v = sawPair(ELS[S.sub][0], ELS[S.sub][1], 220); }
    const [vf, vm] = c.v, { w, h } = g, de = -(1 - vm / vf) * S.eta, dm = -S.F * S.hl / 100, tot = de + dm;
    const A = g.narrow ? { x: 60, y: 36, w: w - 84, h: h * 0.5 } : { x: 64, y: 36, w: w * 0.5, h: h - 88 }, F = g.frame(A, { x0: 0, x1: 4, y0: -6, y1: 0.4, xt: [0, 1, 2, 3, 4], yt: [-6, -4, -2, 0], xl: 'metal thickness h / λ (%)', title: 'Speed change under the electrodes (%)', ylo: 30 });
    const p1 = [], p2 = []; for (let x = 0; x <= 4; x += 0.1) { p1.push([F.X(x), F.Y(clamp(de * 100, -6, 0.4))]); p2.push([F.X(x), F.Y(clamp((de - S.F * x / 100) * 100, -6, 0.4))]); }
    g.path(p1, C.Ts, 1.6, [5, 4]); g.path(p2, C.acc, 2.2); g.dot(F.X(S.hl), F.Y(clamp(tot * 100, -6, 0.4)), 5, C.L);
    g.text('electrical shorting only', A.x + A.w - 6, F.Y(clamp(de * 100, -6, 0.4)) - 6, C.Ts, 11.5, 'right'); g.text('shorting plus mass', A.x + A.w - 6, A.y + A.h - 8, C.acc, 11.5, 'right');
    const bx = g.narrow ? 30 : w * 0.66, by = g.narrow ? h * 0.74 : h * 0.4, bw = g.narrow ? w - 60 : w * 0.28, nf = 6, pw = bw / nf;
    g.line(bx, by, bx + bw, by, C.ink, 2); for (let i = 0; i < nf; i++) g.rect(bx + i * pw + pw * (1 - S.eta) / 2, by - 4 - S.hl * 5, pw * S.eta, 4 + S.hl * 5, C.Tp);
    g.text('metallisation ratio = metal width / period', bx + bw / 2, by + 20, C.mute, 11.5, 'center');
    inst.out('vf', fmt(vf, 1) + ' m/s'); inst.out('de', fmt(de * 100, 2) + ' %'); inst.out('dm', fmt(dm * 100, 2) + ' %'); inst.out('v', fmt(vf * (1 + tot), 0) + ' m/s'); inst.out('df', fmt(tot * 433.92e6 / 1e6, 2) + ' MHz');
  }
});
scene('diffr', {
  ar: 0.34, arN: 0.75,
  state: () => ({ W: 30, zl: 2.5 }),
  draw(g, S, t, inst) {
    const { w, h } = g, z = Math.pow(10, S.zl), zF = S.W * S.W, x0 = 40, Wp = w - 70, cy = h * 0.5, zmax = Math.max(z * 1.15, zF * 0.3), sx = Wp / zmax, hw = z2 => S.W / 2 * Math.sqrt(1 + (z2 / zF) ** 2), ymax = Math.max(hw(zmax), S.W) * 1.15, sy = (h * 0.38) / ymax;
    const up = [], dn = []; for (let i = 0; i <= 100; i++) { const zz = zmax * i / 100; up.push([x0 + zz * sx, cy - hw(zz) * sy]); dn.push([x0 + zz * sx, cy + hw(zz) * sy]); }
    g.ctx.globalAlpha = 0.18; g.ctx.fillStyle = C.L; g.ctx.beginPath(); up.forEach((p, i) => i ? g.ctx.lineTo(p[0], p[1]) : g.ctx.moveTo(p[0], p[1])); dn.reverse().forEach(p => g.ctx.lineTo(p[0], p[1])); g.ctx.closePath(); g.ctx.fill(); g.ctx.globalAlpha = 1; g.path(up, C.L, 1.4); g.path(dn.reverse(), C.L, 1.4);
    const ph = (t * 0.3) % 1; for (let j = 0; j < 14; j++) { const zz = zmax * ((j + ph) / 14), xx = x0 + zz * sx; g.alpha(0.5, () => g.line(xx, cy - hw(zz) * sy, xx, cy + hw(zz) * sy, C.L, 1.2)); }
    g.rect(x0 - 6, cy - S.W / 2 * sy, 6, S.W * sy, C.acc); g.text('launching IDT', x0 - 4, cy - S.W / 2 * sy - 8, C.acc, 11.5);
    const xr = x0 + z * sx; g.rect(xr, cy - S.W / 2 * sy, 6, S.W * sy, C.Ts); g.text('receiving IDT', xr + 3, cy + S.W / 2 * sy + 16, C.Ts, 11.5, 'center');
    if (zF < zmax) { g.line(x0 + zF * sx, 24, x0 + zF * sx, h - 20, C.mute, 1, [3, 3]); g.text('beam starts to spread here', x0 + zF * sx + 5, 30, C.mute, 11); }
    const cap = Math.min(1, S.W / (2 * hw(z)));
    inst.out('zf', fmt(zF, 0) + ' λ'); inst.out('z', fmt(z, 0) + ' λ'); inst.out('bw', fmt(2 * hw(z), 0) + ' λ'); inst.out('cap', fmt(cap * 100, 0) + ' %'); inst.out('db', fmt(-10 * Math.log10(cap), 1) + ' dB');
  }
});
scene('strainsens', {
  ar: 0.3, arN: 0.65,
  state: () => ({ eps: 300, G: 1.2, tcd: 30, dT: 5 }),
  draw(g, S, t, inst) {
    const { w, h } = g, x0 = 60, L = w - 140, y0 = h * 0.42, bend = S.eps / 1000 * 26 * (0.85 + 0.15 * Math.sin(t * 2)), p = [], q = [];
    g.rect(x0 - 30, y0 - 26, 30, 70, C.mute);
    for (let i = 0; i <= 40; i++) { const u = i / 40, y = y0 + bend * u * u; p.push([x0 + u * L, y]); q.push([x0 + u * L, y + 12]); }
    g.ctx.fillStyle = C.soft; g.ctx.beginPath(); p.forEach((a, i) => i ? g.ctx.lineTo(a[0], a[1]) : g.ctx.moveTo(a[0], a[1])); q.slice().reverse().forEach(a => g.ctx.lineTo(a[0], a[1])); g.ctx.closePath(); g.ctx.fill(); g.path(p, C.acc, 1.6); g.path(q, C.acc, 1.6);
    const a = p[6], b = p[16]; g.line(a[0], a[1] - 3, b[0], b[1] - 3, C.L, 5); g.text('SAW device on the stretched face', a[0], a[1] - 12, C.L, 11.5);
    g.arrow(p[40][0], p[40][1] - 34, p[40][0], p[40][1] - 4, C.ink, 2); g.text('load', p[40][0] + 8, p[40][1] - 20, C.ink, 12);
    const f0 = 433.92e6, dfs = -S.G * S.eps * 1e-6 * f0, dft = -S.tcd * S.dT * 1e-6 * f0;
    inst.out('dfs', fmt(dfs / 1e3, 1) + ' kHz'); inst.out('dft', fmt(dft / 1e3, 1) + ' kHz'); inst.out('eq', S.tcd > 0 ? fmt(S.tcd * S.dT / S.G, 0) + ' µε' : '0'); inst.out('ratio', Math.abs(dft) > 1 ? fmt(Math.abs(dfs / dft), 2) : 'temperature term negligible');
  }
});
function fbarF(tp, te) { const Zp = 3260 * 11000, vp = 11000, Ze = 10200 * 6250, ve = 6250; const X = f => { let x = 0; const lay = [[Ze, te / ve], [Zp, tp / vp], [Ze, te / ve]]; for (const [Z, tt] of lay) { if (tt <= 0) continue; const tn = Math.tan(TAU * f * tt); x = Z * (x + Z * tn) / (Z - x * tn); } return x; };
  const f0 = vp / (2 * tp); let pf = f0 * 0.02, pv = X(pf); for (let i = 1; i <= 4000; i++) { const f = f0 * (0.02 + 1.1 * i / 4000), v = X(f); if (pv * v < 0 && Math.abs(v) < Zp * 5 && Math.abs(pv) < Zp * 5) { let a = pf, b = f; for (let k = 0; k < 50; k++) { const m = (a + b) / 2; if (X(a) * X(m) <= 0) b = m; else a = m; } return (a + b) / 2; } pf = f; pv = v; } return f0; }
scene('fbar', {
  ar: 0.4, arN: 0.9,
  state: () => ({ tp: 1000, te: 100, kind: 'mem' }),
  draw(g, S, t, inst) {
    const { w, h } = g, tp = S.tp * 1e-9, te = S.te * 1e-9, fb = 11000 / (2 * tp), fp = fbarF(tp, te), kt2 = 0.065, fs = fp * (1 - 4 * kt2 / (Math.PI * Math.PI));
    const x0 = g.narrow ? 30 : 50, W = g.narrow ? w - 60 : w * 0.5, sc = Math.min(0.09, (h * 0.42) / (S.tp + 2 * S.te)), y0 = 56, he = Math.max(2, S.te * sc), hp = S.tp * sc;
    g.rect(x0 + W * 0.15, y0, W * 0.7, he, C.Tp); g.rect(x0 + W * 0.15, y0 + he, W * 0.7, hp, C.soft, C.acc); g.rect(x0 + W * 0.15, y0 + he + hp, W * 0.7, he, C.Tp);
    g.text('electrode (Mo)', x0 + W * 0.87, y0 + he / 2 + 4, C.Tp, 11.5); g.text('AlN', x0 + W * 0.87, y0 + he + hp / 2 + 4, C.acc, 11.5);
    const yb = y0 + 2 * he + hp;
    if (S.kind === 'mem') { g.rect(x0, yb, W * 0.15, 46, C.mute); g.rect(x0 + W * 0.85, yb, W * 0.15, 46, C.mute); g.text('air gap: a free surface reflects everything', x0 + W / 2, yb + 28, C.mute, 11.5, 'center'); }
    else { for (let i = 0; i < 6; i++) g.rect(x0 + W * 0.1, yb + i * 7, W * 0.8, 7, i % 2 ? C.ink : C.line); g.rect(x0, yb + 42, W, 14, C.mute); g.text('acoustic mirror on a solid substrate', x0 + W / 2, yb + 72, C.mute, 11.5, 'center'); }
    const s = Math.sin(t * 4), pts = []; for (let i = 0; i <= 30; i++) { const u = i / 30, y = y0 + u * (2 * he + hp); pts.push([x0 + W * 0.5 + 34 * Math.cos(Math.PI * u) * s, y]); } g.path(pts, C.L, 2); g.line(x0 + W * 0.5, y0, x0 + W * 0.5, yb, C.line); g.text('displacement through the thickness: half a wavelength', x0, 30, C.ink, 12.5);
    inst.out('fb', fmt(fb / 1e9, 3) + ' GHz'); inst.out('fp', fmt(fp / 1e9, 3) + ' GHz'); inst.out('fs', fmt(fs / 1e9, 3) + ' GHz'); inst.out('drop', fmt((1 - fp / fb) * 100, 1) + ' %'); inst.out('sp', fmt((fp - fs) / 1e6, 1) + ' MHz');
  }
});
scene('smith', {
  ar: 0.56, arN: 1.15,
  state: () => ({ x0: 80, k2: 0.3, Q: 3000 }),
  draw(g, S, t, inst) {
    const { w, h } = g, R = Math.min(h * 0.42, (g.narrow ? w * 0.42 : w * 0.26)), cx = g.narrow ? w / 2 : R + 50, cy = g.narrow ? R + 30 : h / 2, fs = 433e6, k2 = S.k2 / 100, C0 = 1 / (TAU * fs * S.x0), C1 = C0 * k2 / (1 - k2), L1 = 1 / ((TAU * fs) ** 2 * C1), R1 = TAU * fs * L1 / S.Q, fa = fs / Math.sqrt(1 - k2);
    const G2 = (zr, zi) => { const nr = zr - 50, dr = zr + 50, d = dr * dr + zi * zi; return [(nr * dr + zi * zi) / d, (zi * dr - nr * zi) / d]; }, XY = gm => [cx + gm[0] * R, cy - gm[1] * R];
    g.ctx.save(); g.ctx.beginPath(); g.ctx.arc(cx, cy, R, 0, TAU); g.ctx.clip(); g.ctx.strokeStyle = C.line; g.ctx.lineWidth = 1;
    [0.2, 0.5, 1, 2, 5].forEach(r => { g.ctx.beginPath(); g.ctx.arc(cx + R * r / (1 + r), cy, R / (1 + r), 0, TAU); g.ctx.stroke(); });
    [0.2, 0.5, 1, 2, 5].forEach(x => { [1, -1].forEach(sg => { g.ctx.beginPath(); g.ctx.arc(cx + R, cy - sg * R / x, R / x, 0, TAU); g.ctx.stroke(); }); });
    g.ctx.restore(); g.ctx.strokeStyle = C.mute; g.ctx.lineWidth = 1.4; g.ctx.beginPath(); g.ctx.arc(cx, cy, R, 0, TAU); g.ctx.stroke(); g.line(cx - R, cy, cx + R, cy, C.line);
    g.text('short', cx - R - 4, cy + 4, C.mute, 10.5, 'right'); g.text('open', cx + R + 4, cy + 4, C.mute, 10.5); g.text('50 Ω', cx + 3, cy - 5, C.mute, 10.5); g.text('inductive', cx, cy - R - 6, C.mute, 10.5, 'center'); g.text('capacitive', cx, cy + R + 14, C.mute, 10.5, 'center');
    const Zf = f => { const om = TAU * f, xm = om * L1 - 1 / (om * C1), yr = R1 / (R1 * R1 + xm * xm), yi = om * C0 - xm / (R1 * R1 + xm * xm), d = yr * yr + yi * yi; return [yr / d, -yi / d]; };
    const span = Math.max(2.5 * (fa - fs) / fs, 14 / S.Q), f0 = fs * (1 - span), f1 = fs * (1 + span * 1.3), pts = []; for (let i = 0; i <= 600; i++) { const z = Zf(f0 + (f1 - f0) * i / 600); pts.push(XY(G2(z[0], z[1]))); }
    g.path(pts, C.acc, 2); const u = (t * 0.12) % 1, fm = f0 + (f1 - f0) * u, zm = Zf(fm), gm = G2(zm[0], zm[1]), pm = XY(gm); g.dot(pm[0], pm[1], 5.5, C.L);
    const ps = XY(G2(...Zf(fs))), pa = XY(G2(...Zf(fa))); g.dot(ps[0], ps[1], 4, C.Ts); g.text('fs', ps[0] - 8, ps[1] - 6, C.Ts, 11.5, 'right', FM); g.dot(pa[0], pa[1], 4, C.Tp); g.text('fa', pa[0] + 8, pa[1] - 6, C.Tp, 11.5, 'left', FM);
    if (!g.narrow) { const tx = cx + R + 70; g.text('Each point is one frequency.', tx, cy - 50, C.ink, 13); g.text('Far from resonance the device is just', tx, cy - 26, C.mute, 12.5); g.text('a capacitor: the trace hugs the rim.', tx, cy - 8, C.mute, 12.5); g.text('Near resonance it swings in a circle;', tx, cy + 16, C.mute, 12.5); g.text('a bigger circle means lower loss.', tx, cy + 34, C.mute, 12.5); g.text('Through the centre = perfectly matched.', tx, cy + 58, C.mute, 12.5); }
    inst.out('f', fmt(fm / 1e6, 3) + ' MHz'); inst.out('z', `${fmt(zm[0], 1)} ${zm[1] < 0 ? '−' : '+'} j${fmt(Math.abs(zm[1]), 1)} Ω`); inst.out('s', fmt(20 * Math.log10(Math.hypot(gm[0], gm[1])), 2) + ' dB'); inst.out('r1', fmt(R1, 1) + ' Ω');
  }
});
scene('wtag', {
  ar: 0.5, arN: 1.05,
  state: () => ({ d1: 2, d2: 3.5, R: 1.5 }),
  draw(g, S, t, inst) {
    const { w, h } = g, v = 3158, c0 = 3e8, tem = 2 * S.R / c0 * 1e6, t1 = tem + 2 * S.d1 * 1e-3 / v * 1e6, t2 = tem + 2 * S.d2 * 1e-3 / v * 1e6, tmax = 5, x0 = 40, W = w - 70, yT = 40, hT = h * 0.3, cyc = 5, tn = (t % cyc) / cyc * tmax * 1.05;
    g.rect(x0, yT, W, hT, C.panel, C.line); const ax = x0 + 26, ix = x0 + 70, mm = (W - 110) / 6.5;
    g.line(ax, yT + hT - 10, ax, yT + 14, C.ink, 2); g.line(ax - 10, yT + 14, ax, yT + 26, C.ink, 2); g.line(ax + 10, yT + 14, ax, yT + 26, C.ink, 2); g.text('antenna', ax, yT - 6, C.ink, 11.5, 'center');
    for (let i = 0; i < 5; i++) g.rect(ix + i * 5, yT + 14, 2.5, hT - 28, C.acc); g.text('IDT', ix + 10, yT - 6, C.acc, 11.5, 'center');
    [[S.d1, 'reflector 1'], [S.d2, 'reflector 2']].forEach(([d, n]) => { const x = ix + 22 + d * mm; for (let i = 0; i < 3; i++) g.rect(x + i * 5, yT + 14, 2.5, hT - 28, C.Ts); g.text(n, x + 6, yT - 6, C.Ts, 11.5, 'center'); });
    const ta = tn - tem; if (ta > 0) [S.d1, S.d2].forEach(d => { const tr = 2 * d * 1e-3 / v * 1e6, dd = ta < tr / 2 ? ta / (tr / 2) * d : ta < tr ? (1 - (ta - tr / 2) / (tr / 2)) * d : -1; if (dd >= 0) { const x = ix + 22 + dd * mm; g.line(x, yT + 18, x, yT + hT - 18, C.L, 2.5); } });
    const B = { x: x0 + 14, y: yT + hT + 56, w: W - 14, h: h - (yT + hT + 56) - 44 }, F = g.frame(B, { x0: 0, x1: tmax, y0: 0, y1: 1.15, xt: [0, 1, 2, 3, 4, 5], yt: [], xl: 'time after the reader’s pulse (µs)', title: 'What the reader receives' });
    const sig = x => Math.exp(-(((x - 0.05) / 0.05) ** 2)) + 0.55 * Math.exp(-x / 0.12) * (x > 0.05 ? 1 : 0) + 0.45 * Math.exp(-(((x - t1) / 0.06) ** 2)) + 0.3 * Math.exp(-(((x - t2) / 0.06) ** 2)), p = [];
    for (let x = 0; x <= Math.min(tn, tmax); x += 0.01) p.push([F.X(x), F.Y(sig(x))]); g.path(p, C.acc, 1.8);
    g.text('pulse and room echoes', F.X(0.25), B.y + 14, C.mute, 11); if (t1 < tmax) g.text('echo 1', F.X(t1), F.Y(0.45) - 8, C.Ts, 11, 'center'); if (t2 < tmax) g.text('echo 2', F.X(t2), F.Y(0.3) - 8, C.Ts, 11, 'center');
    inst.out('tem', fmt(tem * 1000, 1) + ' ns'); inst.out('t1', fmt(t1, 2) + ' µs'); inst.out('t2', fmt(t2, 2) + ' µs'); inst.out('dt', fmt((t2 - t1) * 1000, 0) + ' ns'); inst.out('pl', fmt(-40 * Math.log10(S.R), 1) + ' dB');
  }
});
scene('liquid', {
  ar: 0.34, arN: 0.75,
  state: () => ({ lf: 0.7, le: 0 }),
  draw(g, S, t, inst) {
    const { w, h } = g, f = Math.pow(10, S.lf) * 1e6, eta = Math.pow(10, S.le) * 1e-3, rho = 1000, del = Math.sqrt(eta / (Math.PI * f * rho)), x0 = 40, W = g.narrow ? w - 70 : w * 0.56, ys = h * 0.74, top = 30, nL = 14, zmax = 4 * del;
    g.rect(x0, ys, W, h - ys - 10, C.mute); g.text('solid surface, moving sideways', x0 + 6, ys + 16, C.panel, 11.5);
    g.alpha(0.35, () => g.rect(x0, top, W, ys - top, C.soft));
    for (let i = 0; i <= nL; i++) { const z = zmax * i / nL, y = ys - (ys - top) * i / nL, u = Math.exp(-z / del) * Math.cos(t * 4 - z / del), xc = x0 + W / 2 + u * W * 0.3; g.line(x0 + W / 2, y, xc, y, C.Ts, 2); g.dot(xc, y, 3.2, C.Ts); }
    g.line(x0 + W / 2, top, x0 + W / 2, ys, C.line); const yd = ys - (ys - top) / 4; g.line(x0, yd, x0 + W, yd, C.L, 1, [4, 3]); g.text('one penetration depth δ', x0 + W - 4, yd - 5, C.L, 11.5, 'right');
    g.text('liquid: each layer is dragged along by the one below, later and weaker', x0, top - 8, C.ink, 12);
    const kan = Math.pow(5e6, 1.5) * Math.sqrt(rho * eta / Math.PI) / 8.84e6;
    inst.out('f', f >= 1e9 ? fmt(f / 1e9, 2) + ' GHz' : fmt(f / 1e6, 1) + ' MHz'); inst.out('eta', fmt(eta * 1e3, 2) + ' mPa·s'); inst.out('d', del >= 1e-6 ? fmt(del * 1e6, 2) + ' µm' : fmt(del * 1e9, 0) + ' nm'); inst.out('kan', '−' + fmt(kan, 0) + ' Hz');
  }
});
scene('ferro', {
  ar: 0.42, arN: 0.95,
  state: () => ({ E0: 1.6 }),
  draw(g, S, t, inst) {
    const { w, h } = g, c = inst.cache; if (!c.gr) { c.gr = []; let s = 11; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) c.gr.push({ i, j, a: rnd() * TAU, th: 0.55 + rnd() * 0.9, p: -1 + 2 * (rnd() > 0.5) }); c.virgin = true; c.E0 = S.E0; }
    if (c.E0 !== S.E0) { c.E0 = S.E0; }
    const ph = t * 0.9, E = S.E0 * Math.sin(ph), up = Math.cos(ph) > 0, wd = 0.35, Pm = up ? Math.tanh((E - 1) / wd) : Math.tanh((E + 1) / wd);
    const A = g.narrow ? { x: 24, y: 30, w: w - 48, h: h * 0.42 } : { x: 24, y: 34, w: w * 0.46, h: h - 70 }, cw = A.w / 7, chh = A.h / 5;
    let net = 0; c.gr.forEach(q => { if (E > q.th) q.s = 1; else if (E < -q.th) q.s = -1; else if (q.s === undefined) q.s = 0; const tgt = q.s === 0 ? q.a : (q.s > 0 ? -Math.PI / 2 : Math.PI / 2) + (q.a % 1 - 0.5) * 0.7; q.c = q.c === undefined ? tgt : q.c + (tgt - q.c) * 0.12; const x = A.x + (q.i + 0.5) * cw, y = A.y + (q.j + 0.5) * chh, L = Math.min(cw, chh) * 0.36; g.ctx.strokeStyle = C.line; g.ctx.strokeRect(A.x + q.i * cw + .5, A.y + q.j * chh + .5, cw, chh); g.arrow(x - L * Math.cos(q.c), y - L * Math.sin(q.c), x + L * Math.cos(q.c), y + L * Math.sin(q.c), q.s === 0 ? C.mute : C.acc, 2, 6); net += -Math.sin(q.c); });
    net /= c.gr.length; g.arrow(A.x + A.w + 14, A.y + A.h / 2 + 30 * E, A.x + A.w + 14, A.y + A.h / 2 - 30 * E, C.L, 2.6, 8); g.text('E', A.x + A.w + 22, A.y + A.h / 2 + 4, C.L, 13, 'left', FM);
    g.text('grains of a ceramic: each arrow is the polarization of one grain', A.x, A.y - 10, C.ink, 12);
    const B = g.narrow ? { x: 54, y: h * 0.6, w: w - 80, h: h * 0.3 } : { x: w * 0.64, y: 44, w: w * 0.3, h: h - 100 }, F = g.frame(B, { x0: -2.1, x1: 2.1, y0: -1.2, y1: 1.2, xt: [-1, 0, 1], xf: v => v ? (v > 0 ? '+' : '−') + 'Ec' : '0', yt: [0], yf: () => '0', xl: 'electric field', title: 'Net polarization against field' });
    g.line(F.X(0), B.y, F.X(0), B.y + B.h, C.line); const l1 = [], l2 = []; for (let e = -S.E0; e <= S.E0 + 1e-9; e += 0.04) { l1.push([F.X(e), F.Y(Math.tanh((e - 1) / wd))]); l2.push([F.X(e), F.Y(Math.tanh((e + 1) / wd))]); } g.path(l1, C.acc, 1.6); g.path(l2, C.acc, 1.6); g.dot(F.X(E), F.Y(Pm), 5.5, C.L);
    inst.out('P', fmt(net * 100, 0) + ' %'); inst.out('st', Math.abs(E) < 0.15 ? (Math.abs(net) > 0.3 ? 'Field is zero, yet the grains stay aligned: remanent polarization. The ceramic is now poled and piezoelectric.' : 'Field is zero and the grains point every way: no net piezoelectric effect.') : Math.abs(E) > 1 ? 'Field above the coercive field Ec: domains switch towards the field.' : 'Field below the coercive field: nothing switches; the previous state is remembered.');
  }
});
scene('acel', {
  ar: 0.4, arN: 0.85,
  state: () => ({ sub: 'ln', ls: -6 }),
  draw(g, S, t, inst) {
    const { w, h } = g, K2 = S.sub === 'ln' ? 0.053 : 0.0011, sm = S.sub === 'ln' ? 3992 * 8.854e-12 * 51 : 3158 * 8.854e-12 * 5.5, s = Math.pow(10, S.ls);
    const dv = x => -(K2 / 2) * x * x / (x * x + sm * sm), at = x => (K2 / 2) * x * sm / (x * x + sm * sm);
    const A = { x: 66, y: 36, w: w - 96, h: h - 90 }, F = g.frame(A, { x0: -9, x1: -3, y0: -K2 / 2 * 1.1, y1: K2 / 2 * 0.62, xt: [-9, -8, -7, -6, -5, -4, -3], xf: v => '10' + String(v).replace('-', '⁻').replace(/\d/, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]), yt: [-K2 / 2, 0, K2 / 4], yf: v => (v * 100).toFixed(K2 > 0.01 ? 2 : 3) + ' %', xl: 'sheet conductance of the film (siemens per square)', title: 'Speed change (solid) and attenuation per radian (dashed)', ylo: 52 });
    const p1 = [], p2 = []; for (let e = -9; e <= -3.001; e += 0.03) { const x = Math.pow(10, e); p1.push([F.X(e), F.Y(dv(x))]); p2.push([F.X(e), F.Y(at(x))]); }
    g.line(A.x, F.Y(0), A.x + A.w, F.Y(0), C.mute, 1); g.path(p1, C.acc, 2.2); g.path(p2, C.L, 1.8, [6, 4]); g.dot(F.X(S.ls), F.Y(dv(s)), 5, C.acc); g.dot(F.X(S.ls), F.Y(at(s)), 5, C.L);
    g.line(F.X(Math.log10(sm)), A.y, F.X(Math.log10(sm)), A.y + A.h, C.mute, 1, [3, 3]); g.text('most sensitive here', F.X(Math.log10(sm)) + 5, A.y + 14, C.mute, 11);
    inst.out('dv', fmt(dv(s) * 1e6, 0) + ' ppm'); inst.out('at', fmt(at(s) * 8.686 * TAU, 3) + ' dB per wavelength'); inst.out('sm', sm.toExponential(1) + ' S');
  }
});

/* ================= course journey: quizzes, progress, final test ================= */
/* In every question the first option is the correct one; options are shuffled when shown. */
const QUIZ = {
ch0: [
 ['A wave has frequency 200 MHz and speed 4000 m/s. What is its wavelength?', ['20 µm', '2 µm', '200 µm', '50 µm'], 'λ = v / f = 4000 / 200×10⁶ = 20 µm.'],
 ['Two equal waves travel the same way, half a cycle (180°) apart. What is their sum?', ['Zero: they cancel', 'A wave twice as large', 'A standing wave', 'A wave of the same size as one of them'], 'Half a cycle apart, every crest meets a trough. This is the origin of the nulls in a filter response.'],
 ['Two equal waves travel in opposite directions. What do they form?', ['A standing wave with fixed nodes', 'A wave travelling twice as fast', 'Nothing: they always cancel', 'A wave with half the wavelength'], 'The pattern stops travelling. Nodes stay still and antinodes swing most. Resonators store energy this way.'],
 ['What does −3 dB mean?', ['Half the power', 'Half the amplitude', '3 percent less power', 'One third of the power'], '10·log₁₀(0.5) = −3 dB. Half the amplitude would be −6 dB.'],
 ['What is special about an eigenvector of a matrix?', ['The matrix stretches it without turning it', 'The matrix turns it by 90°', 'The matrix sends it to zero', 'It is always along a coordinate axis'], 'Eigenvectors keep their direction; the eigenvalue is the stretch factor. Wave polarizations are eigenvectors.'],
 ['A partial wave is written e^(−ikbz), with z the depth. When does it fade with depth?', ['When the imaginary part of b is negative', 'When b is real', 'When the real part of b is negative', 'Always'], 'The imaginary part controls decay; the real part only tilts the wavefronts.'],
 ['Which speed tells you when a short burst arrives?', ['The group velocity', 'The phase velocity', 'The particle velocity', 'The speed of light'], 'Energy and information travel with the envelope, at dω/dk.'],
 ['A device has 20 dB insertion loss. How much of the input power reaches the output?', ['1 percent', '10 percent', '20 percent', '80 percent'], '10^(−20/10) = 0.01.'] ],
ch1: [
 ['What does the polarization of an acoustic wave describe?', ['The direction in which particles move', 'The direction the wave travels', 'The electric charge of the crystal', 'The colour of the crystal'], 'Propagation is where the pattern goes; polarization is how the particles move.'],
 ['How many bulk waves can travel along a given direction in a solid?', ['Three: one longitudinal and two transverse', 'One', 'Two', 'It depends on the frequency'], 'One L and two T waves, with mutually perpendicular polarizations.'],
 ['Which wave has elliptical particle motion under a single free surface?', ['Rayleigh wave', 'Love wave', 'Longitudinal bulk wave', 'Bleustein–Gulyaev wave'], 'A Rayleigh wave combines motion along the path and perpendicular to the surface, a quarter cycle apart.'],
 ['What does a Love wave need in order to exist?', ['A slow layer on a faster substrate', 'A piezoelectric crystal', 'A plate with two free surfaces', 'A liquid on the surface'], 'The slow layer traps the sideways-polarized wave, as a fibre core traps light.'],
 ['An IDT has fingers 2 µm wide with 2 µm gaps. What wavelength does it launch?', ['8 µm', '2 µm', '4 µm', '16 µm'], 'One wavelength spans two fingers and two gaps: λ = 4 × 2 µm.'],
 ['Why are acoustic devices so much smaller than electromagnetic ones at the same frequency?', ['Sound in solids is about 100 000 times slower than light, so the wavelength is that much shorter', 'Crystals are denser than air', 'Acoustic waves have higher frequency', 'Electrodes can be made very thin'], 'λ = v / f. A slower wave has a shorter wavelength at the same frequency.'],
 ['A substrate has a surface-wave speed of 3995 m/s. With λ = 20 µm, what is the centre frequency?', ['About 200 MHz', 'About 20 MHz', 'About 2 GHz', 'About 80 MHz'], 'f = v / λ = 3995 / 20×10⁻⁶ ≈ 199.75 MHz.'],
 ['Which surface wave exists only in piezoelectric crystals?', ['Bleustein–Gulyaev wave', 'Rayleigh wave', 'Love wave', 'Lamb wave'], 'It is a shear-horizontal wave bound to the surface by the electrical boundary condition.'] ],
ch2: [
 ['How many independent stress components are there at a point?', ['Six', 'Three', 'Nine', 'Twelve'], 'Nine components, but shear stresses come in equal pairs, leaving six.'],
 ['A block is rotated as a rigid body. What strain does that produce?', ['None', 'Shear strain', 'Normal strain', 'Both normal and shear strain'], 'Strain measures deformation. Rigid shifts and rotations deform nothing.'],
 ['In the standard six-entry ordering, which component is number 5?', ['xz shear', 'yz shear', 'xy shear', 'zz stretch'], 'The order is xx, yy, zz, yz, xz, xy.'],
 ['How many independent stiffness constants does an isotropic solid have?', ['Two', 'One', 'Three', 'Twenty-one'], 'For example c₁₁ and c₄₄, with c₁₂ = c₁₁ − 2c₄₄.'],
 ['What sets the speed of an acoustic wave?', ['The square root of stiffness divided by density', 'Stiffness times density', 'Density divided by stiffness', 'Only the frequency'], 'v = √(c/ρ): stiffer is faster, heavier is slower.'],
 ['What is the direct piezoelectric effect?', ['Strain produces electric polarization and charge', 'An electric field produces strain', 'Heat produces charge', 'A magnetic field produces strain'], 'The reverse effect is field producing strain. An IDT uses both.'],
 ['What are the units of the piezoelectric stress matrix [e]?', ['C/m²', 'N/m²', 'F/m', 'm/V'], '[e] links strain (no unit) to electric displacement (C/m²).'],
 ['What does piezoelectric coupling do to the speed of a wave that it affects?', ['Raises it', 'Lowers it', 'Leaves it unchanged', 'Makes it zero'], 'The field generated by the wave adds a restoring force: piezoelectric stiffening.'],
 ['A shear entry in the 3×3 strain matrix is 0.001. What goes into the six-entry strain column?', ['0.002', '0.001', '0.0005', '0.004'], 'The matrix stores ½γ, the column stores γ.'] ],
ch3: [
 ['What changes when you rotate the coordinate axes?', ['Only the numbers used to describe a quantity', 'The physical quantity itself', 'The crystal structure', 'The wave speed'], 'Rotation is a change of viewpoint. The physics is untouched.'],
 ['How does a 3×3 stress matrix transform under a rotation [a]?', ['[T′] = [a][T][a]ᵀ', '[T′] = [a][T]', '[T′] = [T][a]', '[T′] = [a]ᵀ[T]'], 'Stress has two directions attached (face and force), so [a] is applied twice.'],
 ['In the Euler convention used here, the second rotation θ is about which axis?', ['The new x axis', 'The fixed Z axis', 'The fixed Y axis', 'The new z axis'], 'First φ about Z, then θ about the new x, then ψ about the new z.'],
 ['After the three Euler rotations, what do the device axes z and x represent?', ['z is the wafer surface normal, x the propagation direction', 'z is the propagation direction, x the surface normal', 'Both lie in the surface', 'They are the crystal axes'], 'The cut is defined by where the surface normal and the wave direction point.'],
 ['What is θ for a plain Y cut?', ['−90°', '0°', '+90°', '180°'], 'A −90° tilt about X turns the surface normal from Z to Y.'],
 ['Which Euler angles describe the 128° rotated Y-cut, X-propagating orientation?', ['(0°, 38°, 0°)', '(0°, 128°, 0°)', '(128°, 0°, 0°)', '(0°, −90°, 128°)'], 'θ = −90° + 128° = 38°.'],
 ['A bar is pulled along X. What does an element turned by 45° experience?', ['Equal normal stress on its faces plus the largest shear', 'Only normal stress', 'Only shear stress', 'No stress'], 'A pure pull seen from turned axes contains shear; at 45° the shear is largest.'],
 ['What is the matrix [M]?', ['A 6×6 matrix that rotates the six-entry stress column', 'The 3×3 rotation matrix', 'The stiffness matrix', 'The mass matrix'], '[M] is built from products of entries of [a]; [c′] = [M][c][M]ᵀ.'] ],
ch4: [
 ['What is a unit cell?', ['The smallest box that builds the crystal when repeated', 'A single atom', 'The whole wafer', 'One grain of a ceramic'], 'Its edge lengths and angles define the crystal system.'],
 ['Which rotational symmetries can a crystal have?', ['2-, 3-, 4- and 6-fold', '2-, 3-, 4-, 5- and 6-fold', 'Any', 'Only 2- and 4-fold'], 'A repeating pattern cannot have 5-fold or 7-fold symmetry.'],
 ['How many crystal classes (point groups) are there?', ['32', '7', '14', '230'], '32 classes spread over 7 crystal systems.'],
 ['A crystal has a centre of symmetry. What follows?', ['It cannot be piezoelectric', 'It must be cubic', 'It has no stiffness', 'It must be piezoelectric'], 'Inversion flips the sign of every entry of [e], so [e] must be zero.'],
 ['How many of the 32 classes allow piezoelectricity?', ['20', '11', '21', '32'], '21 classes lack a centre of symmetry; one of them, 432, is still not piezoelectric.'],
 ['To which class does quartz belong?', ['32', '3m', '6mm', 'm3m'], 'A 3-fold axis with perpendicular 2-fold axes, no mirror.'],
 ['To which class does lithium niobate belong?', ['3m', '32', '6mm', '4mm'], 'A 3-fold axis with mirror planes containing it.'],
 ['How many independent stiffness constants does a cubic crystal have?', ['Three', 'Two', 'Five', 'Six'], 'c₁₁, c₁₂ and c₄₄. Cubic is not isotropic.'],
 ['What happens when an electric field is applied along Z in quartz?', ['Nothing piezoelectric: the Z row of [e] is empty', 'A large stretch along Z', 'A shear in the XY plane', 'The crystal depolarizes'], 'The symmetry of class 32 forbids any response to a field along Z.'],
 ['A poled ceramic has the same matrix pattern as which class?', ['6mm', '32', 'm3m', '1'], 'One special axis and no preferred direction around it.'] ],
ch5: [
 ['What does the Christoffel equation give you?', ['Three wave speeds and polarizations for a chosen direction', 'The surface-wave speed', 'The temperature coefficient', 'The crystal class'], 'It is a 3×3 eigenvalue problem built from the stiffness and the direction of travel.'],
 ['What is slowness?', ['The inverse of the phase velocity', 'The group velocity', 'The loss per wavelength', 'The inverse of the frequency'], 'A slowness curve plots 1/v against direction.'],
 ['In which direction does the energy of a bulk wave travel?', ['Along the normal to the slowness curve', 'Always along the wave vector', 'Along the polarization', 'Along the crystal Z axis'], 'The angle between that normal and the wave vector is the Poynting angle.'],
 ['On a slowness plot, which wave is the outermost curve?', ['The slowest one', 'The fastest one', 'The longitudinal one', 'The one with the most energy'], 'Radius is 1/v, so a larger radius means a slower wave.'],
 ['How is the bulk coupling coefficient K² defined here?', ['1 − (v without coupling / v with coupling)²', '2(1 − v metallised / v free)', 'v with coupling / v without coupling', '(fa − fs) / fa'], 'It compares the stiffened and unstiffened speeds of the same wave.'],
 ['What is acoustic impedance?', ['Density times wave speed', 'Stiffness divided by density', 'Wave speed divided by frequency', 'Stress divided by strain'], 'Z = ρv. Its mismatch decides reflection at a boundary.'],
 ['How much of a wave reflects at a boundary between a solid and air?', ['Essentially all of it', 'About half', 'About 10 percent', 'None'], 'The impedance of air is tens of thousands of times smaller, so a free surface is a mirror.'],
 ['Why does a stack of quarter-wave layers reflect so well?', ['The reflections from all interfaces return in step', 'Each layer absorbs the wave', 'The layers are piezoelectric', 'The wave slows to zero'], 'Weak reflections add coherently within a band around the design frequency.'],
 ['What is a pure mode?', ['One whose polarization is exactly along or across the direction of travel', 'One with no loss', 'One in an isotropic solid only', 'One with zero frequency'], 'In crystals this happens only along special directions; elsewhere modes are quasi-longitudinal or quasi-transverse.'] ],
ch6: [
 ['How deep does a Rayleigh wave reach?', ['About two wavelengths', 'The whole wafer', 'About one hundredth of a wavelength', 'Fifty wavelengths'], 'Displacements are negligible by a depth of two wavelengths.'],
 ['How does a particle at the surface move in a Rayleigh wave?', ['On an ellipse, backwards at the top of its loop', 'In a straight line along the path', 'Sideways only', 'In a circle, forwards at the top'], 'The motion is retrograde at the surface and reverses below about 0.2 λ.'],
 ['How is the surface-wave speed found?', ['By the speed at which the boundary-condition determinant vanishes', 'By √(c₁₁/ρ)', 'By measuring the wafer thickness', 'It equals the bulk shear speed'], 'Only at one speed can the decaying partial waves leave the surface stress-free.'],
 ['How is the surface-wave coupling coefficient defined?', ['K² = 2(1 − v metallised / v free)', 'K² = 1 − (v free / v metallised)²', 'K² = v free − v metallised', 'K² = fa / fs'], 'It is twice the fractional slowing caused by shorting the surface.'],
 ['What does a thin metal film do to a surface wave on a piezoelectric crystal?', ['Slows it down', 'Speeds it up', 'Nothing', 'Turns it into a bulk wave'], 'Shorting the surface removes part of the piezoelectric stiffening.'],
 ['v free = 3487.76 m/s and v metallised = 3403.75 m/s. What is K²?', ['About 4.8 percent', 'About 2.4 percent', 'About 0.5 percent', 'About 24 percent'], '2 × (1 − 3403.75/3487.76) = 0.0482.'],
 ['How does the Rayleigh speed compare with the bulk shear speed?', ['Slightly lower', 'Much higher', 'Exactly equal', 'About half'], 'Typically 87 to 96 percent of the slowest bulk shear speed.'],
 ['What is the sagittal plane?', ['The plane containing the surface normal and the direction of travel', 'The surface itself', 'The plane of the electrodes', 'A mirror plane of the crystal'], 'Its orientation relative to the crystal symmetry decides which waves decouple.'],
 ['Roughly how far does a beam of aperture W stay parallel?', ['About W²/λ', 'About W', 'About λ', 'For ever'], 'Beyond that distance it spreads at an angle of about λ/W.'],
 ['Why do electrodes on YX-cut ZnO not excite the Rayleigh wave?', ['On that cut the Rayleigh wave carries no electric potential', 'ZnO is not piezoelectric', 'The wave is too fast', 'The electrodes are too heavy'], 'The fields decouple: the piezoelectrically active wave there is the Bleustein–Gulyaev wave.'] ],
ch7: [
 ['How are TCD, TCV and the expansion coefficient α related?', ['TCD = α − TCV', 'TCD = α + TCV', 'TCD = TCV − α', 'TCD = α × TCV'], 'Delay is path over speed: the path grows with α, the speed changes with TCV.'],
 ['If the delay increases with temperature, what does the frequency do?', ['Decreases', 'Increases', 'Stays the same', 'Doubles'], 'Δf/f = −Δτ/τ.'],
 ['TCD = 75 ppm/°C, frequency 200 MHz, temperature rise 20 °C. What is the shift?', ['−300 kHz', '+300 kHz', '−15 kHz', '−3 MHz'], '75 × 20 = 1500 ppm; 0.0015 × 200 MHz = 300 kHz, downward.'],
 ['Which substrate is known for near-zero TCD at room temperature?', ['ST-cut quartz', '128° YX lithium niobate', 'YZ lithium niobate', 'Zinc oxide film'], 'In ST quartz the expansion and the velocity change cancel near 25 °C.'],
 ['What is the usual trade-off between lithium niobate and quartz?', ['Lithium niobate couples strongly but drifts; quartz is stable but couples weakly', 'Quartz couples strongly and drifts', 'Both are identical', 'Lithium niobate is stable and couples weakly'], 'Strong coupling and temperature stability pull in opposite directions.'],
 ['What remains on a zero-TCD cut?', ['A second-order, parabolic dependence around a turnover temperature', 'No temperature dependence at all', 'A linear drift', 'A random drift'], 'TCD is a slope at one temperature; the curve still bends either side.'],
 ['Why must speeds be computed very precisely to obtain TCD?', ['The effect is only a few parts per million per degree', 'The speeds are very small', 'The temperature is unknown', 'The wafers are thin'], 'A change of 10 ppm in 4000 m/s is 0.04 m/s.'] ],
ch8: [
 ['How do particles move in a Love wave?', ['Parallel to the surface, across the direction of travel', 'Perpendicular to the surface', 'Along the direction of travel', 'On ellipses in the vertical plane'], 'It is a shear-horizontal wave.'],
 ['Where does the Love-wave speed lie?', ['Between the shear speeds of the layer and of the substrate', 'Below both', 'Above both', 'Exactly at the layer speed'], 'Faster than the layer, slower than the substrate.'],
 ['What does dispersion mean?', ['The speed depends on frequency, or on thickness over wavelength', 'The wave loses energy', 'The wave changes polarization', 'The beam spreads sideways'], 'Layered and plate waves are dispersive; a Rayleigh wave on a plain substrate is not.'],
 ['What kind of motion is the A0 Lamb mode?', ['Flexure: the plate bends', 'Dilation: the plate breathes', 'Pure shear', 'Rigid translation'], 'A stands for asymmetric; S modes are the symmetric, dilation type.'],
 ['What happens to the A0 and S0 speeds as a plate becomes thick?', ['Both approach the Rayleigh speed', 'Both go to zero', 'Both go to the longitudinal speed', 'They diverge'], 'Each face then carries its own surface wave.'],
 ['Which wave type suits sensing in a liquid?', ['Shear-horizontal waves such as Love waves', 'Rayleigh waves', 'Longitudinal bulk waves', 'None'], 'Sideways motion does not launch sound into the liquid.'],
 ['How does the viscous penetration depth change with frequency?', ['It shrinks as frequency rises', 'It grows as frequency rises', 'It does not depend on frequency', 'It is always one wavelength'], 'δ = √(η / (π f ρ)): about 250 nm in water at 5 MHz, 25 nm at 500 MHz.'],
 ['What happens when the guiding layer of a Love-wave device is made thinner?', ['The wave gets faster and fewer modes fit', 'The wave gets slower', 'More modes appear', 'Nothing changes'], 'More of the energy rides in the substrate.'] ],
ch9: [
 ['What sets the frequency of a bulk plate resonator?', ['f ≈ v / (2t), with t the thickness', 'f = v / (4W), with W the finger width', 'The diameter of the plate', 'The applied voltage'], 'Half a wavelength fits in the thickness.'],
 ['What happens to a quartz microbalance when mass is added?', ['Its frequency falls', 'Its frequency rises', 'Its Q rises', 'Nothing'], 'More inertia for the same stiffness.'],
 ['What happens to the bandwidth of an IDT as finger pairs are added?', ['It narrows', 'It widens', 'It stays the same', 'It becomes zero'], 'Bandwidth is proportional to 1/N.'],
 ['What characterises a leaky surface wave?', ['It radiates part of its energy into the bulk and is faster than the true SAW', 'It is slower than every bulk wave', 'It has no particle motion', 'It exists only in liquids'], 'One partial wave no longer decays with depth.'],
 ['What is apodisation used for?', ['Lowering the sidelobes of the frequency response', 'Raising the centre frequency', 'Increasing the wave speed', 'Cooling the device'], 'Tapering the finger overlap softens the ends of the impulse response.'],
 ['How high is the first sidelobe of a uniform IDT?', ['About 13 dB below the peak', 'About 3 dB below', 'About 40 dB below', 'About 60 dB below'], 'The sin(x)/x response has a first sidelobe at −13 dB.'],
 ['What is a one-port SAW resonator made of?', ['One IDT between two reflector gratings', 'Two IDTs far apart', 'A plate with electrodes on both faces', 'A single finger'], 'The gratings act as mirrors and a standing wave builds between them.'],
 ['What do the electrodes of a thin-film bulk resonator do to its frequency?', ['Lower it, by adding mass', 'Raise it', 'Nothing', 'Double it'], 'They are a sizeable fraction of the total thickness.'],
 ['How does a unidirectional transducer avoid the 6 dB loss?', ['Built-in reflectors make the waves add in one direction and cancel in the other', 'It uses thicker metal', 'It uses a faster substrate', 'It has only one finger'], 'Reflection centres sit an eighth of a wavelength from the excitation centres.'] ],
ch10: [
 ['What sets the frequency in the two device families?', ['Thickness for BAW, finger period for SAW', 'Finger period for BAW, thickness for SAW', 'Voltage for both', 'Wafer diameter for both'], 'A BAW device is tuned by thinning, a SAW device by lithography.'],
 ['What does the spacing between resonance and anti-resonance measure?', ['The electromechanical coupling', 'The quality factor', 'The temperature', 'The wafer thickness'], 'k²eff = (fa² − fs²)/fa².'],
 ['How is Q read from a measured resonance?', ['Centre frequency divided by the 3 dB width', '3 dB width divided by centre frequency', 'Peak height in dB', 'fa minus fs'], 'A narrow resonance means low loss.'],
 ['What is the minimum loss of a delay line made of two plain bidirectional IDTs?', ['6 dB', '0 dB', '3 dB', '20 dB'], 'Each IDT sends half its power the wrong way.'],
 ['When does the triple-transit echo arrive?', ['At three times the acoustic delay', 'At zero delay', 'At twice the delay', 'At half the delay'], 'It crosses the path three times.'],
 ['What does the centre of the Smith chart represent?', ['A perfect match to the reference impedance', 'A short circuit', 'An open circuit', 'Infinite frequency'], 'There the reflection coefficient is zero.'],
 ['Why can a passive SAW tag be read by radar?', ['Its echoes arrive microseconds later, after reflections from the surroundings have died away', 'It has a battery', 'It transmits continuously', 'It reflects light'], 'Slow acoustic waves store the signal long enough to separate it in time.'],
 ['What limits the effect of a conductive film on a surface wave?', ['Half the coupling coefficient, K²/2', 'The wafer thickness', 'The speed of light', 'The Q of the IDT'], 'The film can at most short the wave’s electric field completely.'],
 ['Why is temperature the main enemy of a SAW strain sensor?', ['A few degrees on a substrate with non-zero TCD look like a large strain', 'Heat melts the electrodes', 'Strain cannot be measured when warm', 'Temperature has no effect'], 'Both shift the frequency; they must be separated by a reference or a compensated cut.'],
 ['What does a 0.1 percent error in finger period do?', ['Shifts the centre frequency by 0.1 percent', 'Nothing', 'Doubles the loss', 'Changes the crystal class'], 'f = v / λ.'] ] };
const STAGES = [
 ['Stage 1: Getting your bearings', [['ch0', 'Foundations you need', 'Read a wave formula, add waves, understand decibels', 25], ['ch1', 'What acoustic waves are', 'Name the wave types and size an electrode pattern', 20]]],
 ['Stage 2: The material', [['ch2', 'Elasticity and piezoelectricity', 'Go from stress and strain to a wave speed', 35], ['ch3', 'Rotations and Euler angles', 'Describe any crystal cut with three angles', 30], ['ch4', 'Crystal symmetry', 'Predict which material constants exist', 45]]],
 ['Stage 3: The waves', [['ch5', 'Bulk acoustic waves', 'Read slowness curves and impedance', 35], ['ch6', 'Surface acoustic waves', 'Explain and compute a SAW speed and its coupling', 45], ['ch7', 'Temperature effects', 'Estimate drift and choose a stable cut', 20], ['ch8', 'Love and Lamb waves', 'Work with layers, plates and liquids', 30]]],
 ['Stage 4: The devices', [['ch9', 'BAW and SAW devices', 'Explain resonators, filters and transducers', 40], ['ch10', 'Design and measurement', 'Size a device and read its measurement', 45]]] ];
const PASS = 70, STORE = 'sawcourse.v1';
let PROG = { seen: {}, best: {}, last: null, exam: null };
try { const s = JSON.parse(localStorage.getItem(STORE) || 'null'); if (s && typeof s === 'object') PROG = Object.assign(PROG, s); } catch (e) { /* storage unavailable: progress lasts for this visit only */ }
const saveProg = () => { try { localStorage.setItem(STORE, JSON.stringify(PROG)); } catch (e) { } };
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
function renderQuiz(host, id, items, title) {
  let right = 0, done = 0; const total = items.length;
  host.innerHTML = `<h2>${title}</h2><p class="qz-intro">${total} questions. Choose one answer each; you see the explanation straight away. ${PASS} percent passes${id === 'exam' ? ' the course' : ' this station'}.</p><div class="qz-list"></div><div class="qz-result" hidden></div>`;
  const list = host.querySelector('.qz-list'), res = host.querySelector('.qz-result');
  items.forEach((it, qi) => { const card = document.createElement('div'); card.className = 'qz-q'; const opts = shuffle(it[1].map((t, i) => ({ t, ok: i === 0 })));
    card.innerHTML = `<p class="qz-t"><span class="qz-n">${qi + 1}</span>${esc(it[0])}</p><div class="qz-o"></div><p class="qz-e" hidden></p>`;
    const box = card.querySelector('.qz-o'), ex = card.querySelector('.qz-e');
    opts.forEach(o => { const b = document.createElement('button'); b.type = 'button'; b.className = 'qz-b'; b.textContent = o.t; b.addEventListener('click', () => { if (card.dataset.done) return; card.dataset.done = '1'; done++; if (o.ok) right++;
        box.querySelectorAll('button').forEach((x, k) => { x.disabled = true; if (opts[k].ok) x.classList.add('ok'); }); if (!o.ok) b.classList.add('no');
        ex.hidden = false; ex.innerHTML = `<b>${o.ok ? 'Correct.' : 'Not quite.'}</b> ${esc(it[2])}`;
        if (done === total) finish(); }); box.appendChild(b); });
    list.appendChild(card); });
  function finish() { const pct = Math.round(100 * right / total), ok = pct >= PASS;
    if (id === 'exam') { if (!PROG.exam || pct > PROG.exam.pct) PROG.exam = { pct, date: new Date().toISOString().slice(0, 10) }; } else PROG.best[id] = Math.max(PROG.best[id] || 0, pct);
    saveProg(); paintProgress();
    res.hidden = false; res.className = 'qz-result ' + (ok ? 'pass' : 'fail');
    res.innerHTML = `<p class="qz-score">${right} of ${total} correct, ${pct} percent.</p><p>${ok ? (id === 'exam' ? 'You passed the final test. The fundamentals are yours.' : 'Station passed. On to the next one.') : 'Below the pass mark. Reread the sections behind the questions you missed, then try again.'}</p><button type="button" class="btn">Try again with reshuffled answers</button>`;
    res.querySelector('button').addEventListener('click', () => { renderQuiz(host, id, id === 'exam' ? examSet() : items, title); host.scrollIntoView({ block: 'start' }); });
    res.scrollIntoView({ block: 'nearest' }); }
}
function examSet() { const all = []; Object.keys(QUIZ).forEach(k => QUIZ[k].forEach(q => all.push(q))); const per = []; Object.keys(QUIZ).forEach(k => per.push(shuffle(QUIZ[k])[0])); const rest = shuffle(all.filter(q => !per.includes(q))).slice(0, 25 - per.length); return shuffle(per.concat(rest)); }
function stationState(id) { const b = PROG.best[id]; return b >= PASS ? 'passed' : PROG.seen[id] ? 'open' : 'new'; }
function paintProgress() {
  const ids = Object.keys(QUIZ), passed = ids.filter(i => stationState(i) === 'passed').length;
  document.querySelectorAll('[data-prog-bar]').forEach(el => el.style.width = (100 * passed / ids.length) + '%');
  document.querySelectorAll('[data-prog-text]').forEach(el => el.textContent = `${passed} of ${ids.length} stations passed` + (PROG.exam ? ` · final test ${PROG.exam.pct} %` : ''));
  document.querySelectorAll('#toc a').forEach(a => { const id = a.getAttribute('href').slice(1); a.dataset.st = QUIZ[id] ? stationState(id) : ''; });
  const map = document.getElementById('journeyMap'); if (map) { let hs = '';
    STAGES.forEach(([name, st]) => { hs += `<div class="jr-stage"><h3>${name}</h3><div class="jr-row">`; st.forEach(([id, t, goal, min]) => { const s = stationState(id), b = PROG.best[id];
        hs += `<a class="jr-card" data-st="${s}" href="${HREF(id)}"><span class="jr-n">${id.slice(2)}</span><span class="jr-t">${t}</span><span class="jr-g">${goal}</span><span class="jr-m">about ${min} min, ${QUIZ[id].length} questions</span><span class="jr-s">${s === 'passed' ? 'Passed, ' + b + ' %' : s === 'open' ? (b !== undefined ? 'Best so far ' + b + ' %' : 'In progress') : 'Not started'}</span></a>`; }); hs += '</div></div>'; });
    const allPassed = passed === ids.length, ex = PROG.exam;
    hs += `<div class="jr-stage"><h3>Finish</h3><div class="jr-row"><a class="jr-card" data-st="${ex && ex.pct >= PASS ? 'passed' : 'new'}" href="exam.html"><span class="jr-n">★</span><span class="jr-t">Final test</span><span class="jr-g">25 questions drawn from every station</span><span class="jr-m">about 20 min</span><span class="jr-s">${ex ? (ex.pct >= PASS ? 'Passed' : 'Best so far') + ', ' + ex.pct + ' % on ' + ex.date : allPassed ? 'Ready when you are' : 'Open at any time; best after all stations'}</span></a><a class="jr-card" data-st="" href="ch11.html"><span class="jr-n">A–Z</span><span class="jr-t">Glossary and symbols</span><span class="jr-g">Look up any term or symbol</span><span class="jr-m">reference</span><span class="jr-s"></span></a></div></div>`;
    map.innerHTML = hs; }
  const go = document.getElementById('resumeBtn'); if (go) { const order = ids, next = order.find(i => stationState(i) !== 'passed') || 'exam', started = Object.keys(PROG.seen).length > 0; go.href = HREF(started ? (PROG.last && stationState(PROG.last) !== 'passed' ? PROG.last : next) : 'ch0'); go.textContent = started ? 'Continue the journey' : 'Start the journey'; }
}
/* ---------- flashcards ---------- */
const FC = { deck: 'ch0', order: [], i: 0 };
function fcDecks() { const d = {}; STAGES.forEach(([, st]) => st.forEach(([id, t]) => { d[id] = { name: `Station ${id.slice(2)}: ${t}`, cards: QUIZ[id].map((q, k) => ({ key: id + '.' + k, tag: `Station ${id.slice(2)}`, front: q[0], ans: q[1][0], why: q[2] })) }; }));
  const gl = GLOSS.map(([t, dd]) => ({ key: 'g.' + t, tag: 'Glossary', front: 'What is meant by: ' + t + '?', ans: t, why: dd }));
  d.gloss = { name: 'Glossary: ' + gl.length + ' terms', cards: gl }; const all = []; Object.keys(d).forEach(k => { if (k !== 'gloss') all.push(...d[k].cards); }); d.all = { name: 'All stations: ' + all.length + ' cards', cards: all }; return d; }
function fcInit() {
  document.querySelectorAll('[data-cards]').forEach(b => b.addEventListener('click', () => { PROG.deck = b.dataset.cards; saveProg(); location.href = HREF('cards'); }));
  const sel = document.getElementById('fcDeck'); if (!sel) return; const D = fcDecks(), card = document.getElementById('fcCard'); PROG.known = PROG.known || {};
  sel.innerHTML = Object.keys(D).map(k => `<option value="${k}">${esc(D[k].name)}</option>`).join('');
  const known = c => !!PROG.known[c.key];
  const build = shuf => { const cs = D[FC.deck].cards, idx = cs.map((_, i) => i), pend = idx.filter(i => !known(cs[i])), done = idx.filter(i => known(cs[i])); FC.order = (shuf ? shuffle(pend) : pend).concat(done); FC.i = 0; show(); };
  const show = () => { const cs = D[FC.deck].cards, c = cs[FC.order[FC.i]]; card.classList.remove('flip'); if (!c) return;
    document.getElementById('fcTag').textContent = c.tag + (known(c) ? ', marked “got it”' : ''); document.getElementById('fcFront').textContent = c.front; document.getElementById('fcAns').textContent = c.ans; document.getElementById('fcWhy').textContent = c.why;
    const k = cs.filter(known).length; document.getElementById('fcCount').textContent = `card ${FC.i + 1} of ${cs.length}, ${k} known` + (k === cs.length ? ', deck complete' : ''); };
  const step = d => { const n = D[FC.deck].cards.length; FC.i = (FC.i + d + n) % n; show(); };
  const mark = v => { const c = D[FC.deck].cards[FC.order[FC.i]]; if (!c) return; if (v) PROG.known[c.key] = 1; else { delete PROG.known[c.key]; FC.order.push(FC.order.splice(FC.i, 1)[0]); FC.i--; } saveProg(); step(1); };
  sel.addEventListener('change', () => { FC.deck = sel.value; PROG.deck = FC.deck; saveProg(); build(false); });
  card.addEventListener('click', () => card.classList.toggle('flip'));
  document.getElementById('fcNext').addEventListener('click', () => step(1)); document.getElementById('fcPrev').addEventListener('click', () => step(-1));
  document.getElementById('fcGot').addEventListener('click', () => mark(true)); document.getElementById('fcAgain').addEventListener('click', () => mark(false));
  document.getElementById('fcShuffle').addEventListener('click', () => build(true));
  document.getElementById('fcReset').addEventListener('click', () => { D[FC.deck].cards.forEach(c => delete PROG.known[c.key]); saveProg(); build(false); });
  document.addEventListener('keydown', e => { const sec = document.getElementById('cards'); if (!sec.classList.contains('on') || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (e.key === ' ') { e.preventDefault(); if (e.target !== card) card.classList.toggle('flip'); } else if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === '1') mark(false); else if (e.key === '2') mark(true); });
  FC.open = id => { FC.deck = D[id] ? id : 'ch0'; sel.value = FC.deck; build(false); };
  FC.open(PROG.deck && D[PROG.deck] ? PROG.deck : 'ch0');
}
function journeyInit() {
  document.querySelectorAll('[data-quiz]').forEach(h => { const id = h.dataset.quiz; if (id === 'exam') renderQuiz(h, 'exam', examSet(), 'Final test'); else if (QUIZ[id]) renderQuiz(h, id, QUIZ[id], 'Station test'); });
  const rb = document.getElementById('resetBtn'); if (rb) rb.addEventListener('click', () => { if (rb.dataset.arm) { PROG = { seen: {}, best: {}, last: null, exam: null }; saveProg(); paintProgress(); rb.textContent = 'Progress cleared'; delete rb.dataset.arm; } else { rb.dataset.arm = '1'; rb.textContent = 'Click again to clear all progress'; } });
  fcInit(); paintProgress();
}
function journeyVisit(id) { if (QUIZ[id]) { PROG.seen[id] = 1; PROG.last = id; saveProg(); } paintProgress(); }
scene('hero', {
  ar: 0.2, arN: 0.42,
  draw(g, S, t) {
    const { w, h } = g, y0 = h * 0.42, lam = Math.max(90, w / 9), k = TAU / lam, n = Math.floor(w / 14), rows = 7;
    for (let j = 0; j < rows; j++) { const z = j * 0.22, a = Math.exp(-2.2 * z), pts = []; for (let x = -10; x <= w + 10; x += 6) { const th = k * x - t * 2.2; pts.push([x + 7 * a * Math.sin(th) * (j < 1 ? 1 : 0.8), y0 + j * (h * 0.085) - 12 * a * Math.cos(th)]); } g.path(pts, j === 0 ? C.acc : C.line, j === 0 ? 2.4 : 1.1); }
    for (let i = 0; i < 7; i++) { const x = w * 0.08 + i * lam / 4, th = k * x - t * 2.2; g.rect(x + 7 * Math.sin(th) - 5, y0 - 12 * Math.cos(th) - 9, 10, 7, i % 2 ? C.mute : C.Tp); }
    const th0 = k * (w * 0.62) - t * 2.2, px = w * 0.62 + 7 * Math.sin(th0), py = y0 - 12 * Math.cos(th0); g.dot(px, py, 5, C.L);
  }
});

/* ---------- narration: a spoken tour per station and a listen button per section (browser speech) ---------- */
const NARR = {
ch0: ["Welcome to station zero. Nothing here is about crystals yet. This is the small toolbox that every later station uses, so take it slowly.",
"First, sizes. The waves in this course vibrate millions to billions of times per second, and they are only a few thousandths of a millimetre long. One rule links everything: speed equals frequency times wavelength. If a wave travels at four thousand metres per second and vibrates two hundred million times per second, each wave is twenty micrometres long.",
"Second, a handy picture. Think of a wave as an arrow that spins like the hand of a clock. The length of the arrow is how strong the wave is. The angle of the arrow is where the wave is in its cycle. That angle is called the phase.",
"Third, waves add. Two waves in step make a bigger wave. Two waves exactly out of step cancel. Two equal waves running in opposite directions make a standing wave that wobbles in place. Every filter and resonator in this course is built from that one idea.",
"Fourth, some waves fade as you go deeper into a material. The fading follows a simple rule: every extra bit of depth removes the same fraction of what is left.",
"Fifth, there are two speeds. Phase velocity is how fast the ripples move. Group velocity is how fast the energy and the signal move. Often they are equal, but not always.",
"Finally, decibels. A decibel scale turns multiplying into adding. Three decibels down means half the power. Ten decibels down means one tenth. Twenty decibels down means one hundredth.",
"Now try the live figures below, and move every slider."],
ch1: ["Station one. What is an acoustic wave in a solid?",
"Tap one end of a steel rail and the far end feels it a moment later. Nothing travelled along the rail except a disturbance: each small piece of steel pushed its neighbour and then sprang back. That travelling push is an acoustic wave. When it vibrates faster than we can hear, we call it ultrasound, but the physics is the same.",
"Every wave has four numbers. Amplitude is how far the material moves. Wavelength is the length of one ripple. Frequency is how many ripples pass per second. Speed is how fast the ripples travel.",
"There are two families. Bulk waves travel through the inside of the solid. In a longitudinal bulk wave the material moves back and forth along the direction of travel. In a shear bulk wave it moves sideways. Surface waves are different: they hug the surface, and almost all their energy stays within about one wavelength of it. That is why we can reach them with electrodes printed on top.",
"Why are acoustic devices so small? A radio wave travels at the speed of light. An acoustic wave in a crystal travels about one hundred thousand times slower. So at the same frequency, the acoustic wavelength is one hundred thousand times shorter, and a whole filter fits on a chip a few millimetres long.",
"The reference device of this course is the delay line. One comb of metal fingers turns an electrical signal into a surface wave. The wave crosses the chip. A second comb turns it back into a signal. The spacing of the fingers sets the wavelength, and the wavelength sets the frequency."],
ch2: ["Station two. The rules the material obeys.",
"Picture a block of firm jelly. Push on it and it deforms. Let go and it returns. Two words describe this. Stress is how hard the material is being pushed or pulled, per unit of area. Strain is how much it has deformed, as a fraction of its size.",
"At any point inside a solid there are six independent stresses: three that pull or push straight on, and three that slide one layer over another. There are six matching strains.",
"Hooke's law says stress is proportional to strain. In a simple spring that is one number. In a crystal, each of the six stresses can depend on each of the six strains, so the single number becomes a table with six rows and six columns. That table is the stiffness matrix. It is the identity card of the material.",
"Add Newton's law, force equals mass times acceleration, and you get the wave equation. Its message is short: wave speed is the square root of stiffness divided by density. Stiffer means faster. Heavier means slower.",
"Some crystals have one extra trick, called piezoelectricity. Squeeze them and electric charge appears on their faces. Apply a voltage and they change shape. It works in both directions, and that is how electrodes can launch and detect acoustic waves.",
"In a piezoelectric crystal the wave carries an electric field along with it. That field pushes back a little, so the crystal behaves as if it were slightly stiffer, and the wave runs slightly faster. Remember that small speed-up. Later it becomes the measure of how strongly electricity and sound are coupled."],
ch3: ["Station three. Rotations and Euler angles.",
"Here is the problem this station solves. The tables of constants for a crystal are written along the crystal's own natural axes. But a device is cut from the crystal at some angle, and the wave travels along the device, not along the crystal axes. So we need to rewrite the same material as seen from a turned set of axes.",
"Start in two dimensions. Turn your head, and an arrow that pointed straight ahead now points partly sideways. The arrow did not change. Only its description changed. For an arrow, one rotation table does the job.",
"Stress, strain and stiffness are richer objects than arrows. Stress involves a force direction and a surface direction, so the rotation has to be applied twice. Stiffness links stress to strain, so it is applied four times. That sounds heavy, but it packs neatly into one six by six table that does the whole job in a single multiplication.",
"The result is important. A crystal that has a simple table of constants in its own axes gets a different table, with different zeros, when seen from the device axes. The material is the same. Its behaviour along the device is what changed. This is why the cut matters so much.",
"Finally, how do we name a cut? With three Euler angles. Turn about the vertical axis. Then tilt about the new sideways axis. Then turn again about the new vertical axis. Any orientation of a wafer and any direction of travel on it can be reached this way. A name such as one hundred and twenty eight degree Y X lithium niobate is shorthand for three such angles."],
ch4: ["Station four. Crystal symmetry. Many people find this the hardest station, so here is the idea without any mathematics.",
"A crystal is one small group of atoms, repeated over and over in all directions, like a wallpaper pattern in three dimensions.",
"A symmetry operation is something you can do to the crystal that leaves it looking exactly the same. Turn it by a third of a circle. Reflect it in a mirror. Flip every point through the centre. If the atoms land on top of identical atoms, that is a symmetry of the crystal.",
"Only thirty two different combinations of such operations are possible in a crystal. These are the thirty two crystal classes.",
"Now the key step. If the crystal looks the same after an operation, then its properties must also be the same after that operation. So take the table of constants, apply the operation, and demand that nothing changes. Some entries can only satisfy that demand by being zero. Others are forced to be equal to each other. Symmetry is a sieve that removes numbers.",
"That is why the tables look the way they do. The most general crystal needs twenty one elastic constants. Quartz needs six. A cubic crystal such as silicon needs three. A material with no preferred direction at all, like glass, needs only two.",
"One rule is worth memorising. If a crystal has a centre of symmetry, it cannot be piezoelectric. Squeezing it gives no reason for charge to prefer one side over the other. Quartz and lithium niobate have no centre, so they are piezoelectric. Silicon has one, so it is not.",
"Ceramics such as P Z T are made of many tiny crystals pointing in random directions. They only become piezoelectric after poling: a strong electric field lines up their internal polarisation."],
ch5: ["Station five. Bulk acoustic waves.",
"The question is simple. Pick any direction inside a crystal. What waves can travel that way, and how fast?",
"The answer comes from the Christoffel equation. You feed in the direction and the stiffness table. It hands back a small three by three table. The special directions of that table tell you how the material moves, and the matching numbers give density times speed squared.",
"There are always three answers. One wave moves the material mostly along the direction of travel. It is the fastest, and we call it quasi-longitudinal. The other two move the material mostly sideways. They are slower, and we call them quasi-shear. The word quasi is there because in a crystal the motion is usually not perfectly along or perfectly across.",
"Repeat this for every direction and you can draw a slowness curve: one over the speed, plotted against direction. For glass it is a circle. For a crystal it has bumps and dents. The energy of the wave travels perpendicular to this curve, which means it can drift sideways from the direction the ripples point.",
"In a piezoelectric crystal, the electric field carried by the wave makes the material act stiffer. The wave speeds up. Compare the speed with and without that effect, and you get the coupling coefficient. A large value means the material converts well between electrical and mechanical energy.",
"Last idea: acoustic impedance, which is density times speed. When a wave meets a boundary between two materials, the mismatch in impedance decides how much bounces back. A solid next to air reflects almost everything. That is exactly how a resonator traps its wave."],
ch6: ["Station six. Surface acoustic waves. This is the heart of the course.",
"At a free surface there is nothing above the material to push back. So the surface must be free of stress. No single bulk wave can satisfy that. But a careful mixture of waves that all fade with depth can. That mixture is the Rayleigh wave.",
"Three facts about it are worth remembering. It is a little slower than the slowest bulk shear wave, typically by about one tenth. Its motion fades away within roughly one wavelength below the surface. And a point on the surface moves in a small ellipse, like a cork on water, but turning the opposite way.",
"The recipe is the same for any crystal. Guess a speed. Find the waves that fade with depth at that speed. Combine them so the surface conditions are met. Only one speed works, and that is the surface wave speed.",
"In a piezoelectric crystal the surface can be in two states. Bare, or covered by a thin metal film that shorts out the electric field. The wave is a little slower under metal. That small drop in speed, doubled and divided by the speed, is the coupling coefficient K squared. It tells you how strongly electrodes grip the wave.",
"Different cuts give very different results. Lithium niobate cuts are fast and have strong coupling, a few percent, but they drift with temperature. S T cut quartz has weak coupling, about one tenth of a percent, but its frequency barely moves with temperature. Choosing a cut is always this kind of trade.",
"The live solver below finds the speed and the coupling for real crystals as you turn the cut angle. Finally, real electrodes are not ideal. Their weight slows the wave, each finger reflects a little of it, and a narrow beam slowly spreads out as it travels."],
ch7: ["Station seven. Temperature effects.",
"Warm a crystal and two things happen. It expands, so the fingers of the electrode comb move slightly apart and the path gets longer. And its stiffness changes, usually dropping, so the wave slows down. Both change the time the wave needs to cross the device, and both shift the frequency.",
"Two numbers describe this. The temperature coefficient of velocity says how much the speed changes per degree. The temperature coefficient of delay says how much the travel time changes per degree. The delay coefficient is the expansion minus the velocity coefficient. All are counted in parts per million per degree.",
"To compute them, you take the stiffness, density and expansion at two temperatures, solve for the wave speed twice, and compare. It is the same solver as before, run twice.",
"The results differ enormously between materials. Lithium niobate drifts by many tens of parts per million per degree. That is a problem for a filter and a gift for a temperature sensor. In S T cut quartz, expansion and slowing almost cancel at room temperature, so the frequency stays put. That is why quartz is the choice for stable resonators.",
"For a strain sensor this matters a lot. Temperature and strain both shift the frequency, and the device cannot tell them apart on its own. You need a stable cut, a second reference device, or a second wave mode to separate the two."],
ch8: ["Station eight. Love waves and Lamb waves. Two more guided waves, each with its own use.",
"A Love wave needs a slow layer on top of a faster substrate. The motion is sideways, in the plane of the surface, and the slow layer traps it the way a glass fibre traps light. A thicker layer or a higher frequency pulls the wave more into the layer and slows it down. So the speed depends on frequency. That is called dispersion. Thick layers can also carry several modes at once.",
"Why care? Because the surface slides sideways instead of moving up and down. A liquid resting on it is hardly disturbed, so the wave does not leak its energy into the liquid. That makes Love waves the natural choice for sensors that work in water or blood.",
"A Lamb wave lives in a thin plate with two free surfaces. There are two families. In symmetric modes the plate gets thicker and thinner like a sausage being squeezed. In antisymmetric modes it bends like a flag. Their speeds depend strongly on the plate thickness compared with the wavelength. For a very thin plate the bending mode becomes very slow.",
"When the plate becomes many wavelengths thick, the two lowest modes merge into Rayleigh waves, one on each face. So the Rayleigh wave is simply the thick plate limit.",
"The last part looks at a surface next to a liquid. A Rayleigh wave moves the surface up and down, so it pumps sound into the liquid and dies out quickly. A sideways wave does not. That one difference decides which wave you choose for a liquid sensor."],
ch9: ["Station nine. Real devices, bulk and surface.",
"Start with the quartz disc resonator. A thin disc with an electrode on each face vibrates in shear through its thickness. It resonates when the thickness equals half a wavelength, so a thinner disc gives a higher frequency. Add a tiny mass to the surface and the frequency drops by a measurable amount. That is the quartz crystal microbalance, which can weigh layers a single molecule thick.",
"The tuning fork in every quartz watch is a second bulk device. It is cut to vibrate thirty two thousand seven hundred and sixty eight times per second. Halve that number fifteen times and you get exactly one tick per second.",
"Now the surface wave delay line, used as a filter. Each pair of fingers launches a small wave. At the right frequency, all those small waves add up in step. Away from it, they cancel. More finger pairs means a narrower band of frequencies gets through. So the pattern of fingers is literally a drawing of the filter's response.",
"A plain comb sends half of its power the wrong way, so a simple delay line always loses a good part of the signal. Much of the art of design is about getting that back.",
"The one port resonator puts a comb between two long rows of metal strips. Each strip reflects only a little, but hundreds of them, spaced half a wavelength apart, act as a mirror. The wave is trapped between the two mirrors, and the response becomes a very sharp peak. Sharpness is measured by the quality factor Q.",
"Finally, leaky waves are faster surface waves that slowly lose energy into the crystal. On the right cut the leak is tiny, and their higher speed and coupling make them useful for filters."],
ch10: ["Station ten. Design and measurement. This is where everything becomes a device on your bench.",
"Seen from its two terminals, a resonator behaves like a simple circuit. One branch is the plain capacitance of the electrodes. The other branch has a coil, a capacitor and a resistor in a row, and it stands for the moving mass, the springiness and the losses of the vibration. This circuit has two special frequencies, resonance and anti-resonance. The gap between them tells you the coupling. The sharpness tells you the quality factor.",
"A network analyser measures two things. S one one is how much of your signal bounces back from the device. S two one is how much comes out of the other side. Both are given in decibels. Insertion loss is simply how far S two one sits below zero.",
"To size a delay line, work in this order. Choose the frequency. Divide the wave speed by it to get the wavelength. Each finger and each gap is a quarter of that wavelength. Choose the number of finger pairs for the bandwidth you want. Choose the overlap of the fingers for the impedance you want. The gap between the two combs sets the delay.",
"How does a wave become a sensor? Anything that changes the speed of the wave or the length of its path shifts the frequency or the phase. Mass, temperature, strain, a liquid, or a conducting layer on the surface all do that. The design task is to make the device respond to the one you want and ignore the others.",
"The Smith chart is a map of impedance. The centre is a perfect match. A resonance shows up as a circle on it.",
"Last, wireless reading. Connect the device to an antenna. A reader sends a short radio pulse. The device stores it as a slow acoustic wave and answers a moment later, after the echoes from the surroundings have died away. No battery is needed."]
};
const SP = { q: [], i: 0, tok: 0, on: false, spans: null, title: '' };
function spClean(t) { const R = [[/μm|µm/g, ' micrometres'], [/m\/s/g, ' metres per second'], [/kg\/m³/g, ' kilograms per cubic metre'], [/ppm\/°C/g, ' parts per million per degree'], [/°C/g, ' degrees Celsius'], [/°/g, ' degrees '], [/K²/g, 'K squared'], [/²/g, ' squared'], [/³/g, ' cubed'], [/√/g, ' square root of '], [/λ/g, ' lambda '], [/ρ/g, ' rho '], [/σ/g, ' sigma '], [/τ/g, ' tau '], [/ε/g, ' epsilon '], [/ω/g, ' omega '], [/θ/g, ' theta '], [/φ|ϕ/g, ' phi '], [/ψ/g, ' psi '], [/γ/g, ' gamma '], [/α/g, ' alpha '], [/β/g, ' beta '], [/π/g, ' pi '], [/Δ/g, ' delta '], [/Ω/g, ' ohms '], [/≈/g, ' is about '], [/×/g, ' times '], [/−/g, ' minus '], [/≥/g, ' at least '], [/≤/g, ' at most '], [/∥/g, ' parallel '], [/⊥/g, ' perpendicular '], [/→/g, ' to '], [/[·∂]/g, ' '], [/\s+/g, ' ']]; R.forEach(([a, b]) => t = t.replace(a, b)); return t.trim(); }
function spSplit(t) { let a; try { a = t.split(new RegExp('(?<=[.!?:])\\s+(?=[A-Z“"(0-9])')); } catch (e) { a = t.split(/\. /).map((s, i, r) => i < r.length - 1 ? s + '.' : s); } return a.map(s => s.trim()).filter(s => s.length > 1); }
function spSectionText(h2) { const out = []; let el = h2.nextElementSibling; const take = n => { if (n.matches('figure,.eq,.tbl,details,.quiz,.pager,.map,.nar,.note,table,.calc,dl')) return; if (n.matches('p,li,h3')) { const c = n.cloneNode(true); c.querySelectorAll('.calc,button,sub,sup').forEach(x => { if (x.matches('sub,sup')) x.textContent = ' ' + x.textContent + ' '; else x.remove(); }); let t = c.textContent.trim(); if (t) out.push(/[.!?:]$/.test(t) ? t : t + '.'); } else [...n.children].forEach(take); };
  while (el && !el.matches('h2,.quiz,.pager')) { take(el); el = el.nextElementSibling; } return out; }
function spInit() {
  const synth = window.speechSynthesis, ok = !!(synth && window.SpeechSynthesisUtterance);
  const bar = document.createElement('div'); bar.className = 'spbar'; bar.hidden = true; bar.innerHTML = `<div class="sp-top"><b id="spTitle"></b><span id="spPos"></span><button class="sp-x" type="button" id="spClose" aria-label="Stop and close narration">×</button></div><p id="spCap" aria-live="off"></p><div class="sp-ctl"><button class="btn" type="button" id="spPrev" aria-label="Previous sentence">Back</button><button class="btn primary" type="button" id="spPlay">Pause</button><button class="btn" type="button" id="spNext" aria-label="Next sentence">Skip</button><label>Speed <select id="spRate"><option value="0.8">Slow</option><option value="0.95">Normal</option><option value="1.15">Fast</option><option value="1.35">Faster</option></select></label><label>Voice <select id="spVoice"></select></label></div>`;
  document.body.appendChild(bar); const $ = id => document.getElementById(id); let voices = [];
  const loadVoices = () => { if (!ok) return; const all = synth.getVoices().filter(v => /^en/i.test(v.lang)); if (!all.length) return; const score = v => (/natural|neural|premium|enhanced/i.test(v.name) ? 4 : 0) + (/google|samantha|daniel|karen|aria|jenny|libby|sonia/i.test(v.name) ? 2 : 0) + (/en-GB/i.test(v.lang) ? 1 : 0); voices = all.sort((a, b) => score(b) - score(a));
    $('spVoice').innerHTML = voices.map((v, i) => `<option value="${i}">${esc(v.name.replace(/Microsoft |Google /, ''))}</option>`).join(''); const k = voices.findIndex(v => v.name === PROG.voice); if (k >= 0) $('spVoice').value = k; };
  if (ok) { loadVoices(); synth.addEventListener && synth.addEventListener('voiceschanged', loadVoices); }
  $('spRate').value = PROG.rate || '0.95';
  const mark = () => { $('spCap').textContent = SP.q[SP.i] || ''; $('spPos').textContent = SP.q.length ? `${Math.min(SP.i + 1, SP.q.length)} of ${SP.q.length}` : ''; $('spPlay').textContent = SP.on ? 'Pause' : 'Play'; if (SP.spans) SP.spans.forEach((s, k) => s.classList.toggle('now', k === SP.i && !bar.hidden)); };
  const say = () => { const tok = ++SP.tok; synth.cancel(); if (SP.i >= SP.q.length) { SP.on = false; SP.i = 0; mark(); $('spCap').textContent = 'End of the narration.'; return; } SP.on = true; mark();
    const u = new SpeechSynthesisUtterance(spClean(SP.q[SP.i])); const v = voices[+$('spVoice').value]; if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB'; u.rate = +$('spRate').value;
    u.onend = () => { if (tok === SP.tok && SP.on) { SP.i++; say(); } }; u.onerror = e => { if (tok === SP.tok && e.error !== 'interrupted' && e.error !== 'canceled') { SP.on = false; mark(); } }; SP.u = u; setTimeout(() => { if (tok === SP.tok) synth.speak(u); }, 60); };
  const stop = () => { SP.tok++; SP.on = false; if (ok) synth.cancel(); };
  const start = (title, sentences, spans) => { if (SP.spans) SP.spans.forEach(s => s.classList.remove('now')); SP.q = sentences; SP.i = 0; SP.spans = spans || null; $('spTitle').textContent = title; bar.hidden = false; document.body.classList.add('sp-open');
    if (!ok) { SP.on = false; mark(); $('spCap').textContent = 'This browser cannot speak text. Open the written narration at the top of the station instead.'; return; } say(); };
  $('spPlay').addEventListener('click', () => { if (!ok) return; if (SP.on) { stop(); mark(); } else say(); });
  $('spNext').addEventListener('click', () => { if (!ok) return; SP.i = Math.min(SP.i + 1, SP.q.length); say(); });
  $('spPrev').addEventListener('click', () => { if (!ok) return; SP.i = Math.max(SP.i - 1, 0); say(); });
  $('spClose').addEventListener('click', () => { stop(); bar.hidden = true; document.body.classList.remove('sp-open'); mark(); });
  $('spRate').addEventListener('change', () => { PROG.rate = $('spRate').value; saveProg(); if (SP.on) say(); });
  $('spVoice').addEventListener('change', () => { const v = voices[+$('spVoice').value]; if (v) { PROG.voice = v.name; saveProg(); } if (SP.on) say(); });
  addEventListener('hashchange', () => { if (!bar.hidden) $('spClose').click(); }); addEventListener('pagehide', stop);
  Object.keys(NARR).forEach(id => { const sec = document.getElementById(id); if (!sec) return; const lead = sec.querySelector(':scope > .lead') || sec.querySelector(':scope > h1'); if (!lead) return;
    const paras = NARR[id].map(p => spSplit(p)), flat = [].concat(...paras), mins = Math.max(1, Math.round(flat.join(' ').split(/\s+/).length / 140)); let k = 0;
    const box = document.createElement('div'); box.className = 'nar'; box.innerHTML = `<div class="nar-hd"><button class="btn primary nar-play" type="button"><span class="eqz" aria-hidden="true"><i></i><i></i><i></i><i></i></span>Listen to the tour of this station</button><span class="nar-min">about ${mins} min, plain language</span></div><details><summary>Read the narration</summary><div class="nar-tx">${paras.map(ps => '<p>' + ps.map(s => `<span data-k="${k++}">${esc(s)}</span>`).join(' ') + '</p>').join('')}</div></details>`;
    lead.after(box); const spans = [...box.querySelectorAll('span[data-k]')]; const title = 'Station ' + id.slice(2) + ' tour';
    box.querySelector('.nar-play').addEventListener('click', () => start(title, flat, spans));
    spans.forEach((s, n) => s.addEventListener('click', () => { start(title, flat, spans); if (ok) { SP.i = n; say(); } }));
    sec.querySelectorAll(':scope > h2').forEach(h2 => { if (h2.closest('.quiz')) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'sp-sec'; b.innerHTML = '<span class="eqz" aria-hidden="true"><i></i><i></i><i></i><i></i></span>Listen'; b.setAttribute('aria-label', 'Listen to this section: ' + h2.textContent); const name = h2.textContent.trim();
      b.addEventListener('click', () => { const t = spSectionText(h2); start(name, [].concat(...[name + '.'].concat(t).map(spSplit)), null); }); h2.appendChild(b); }); });
}

/* ---------- Supabase: one shared client for the live viewer count and for sign-in ---------- */
const LIVE = { url: 'https://zvuabfnqpikbyoydnohh.supabase.co', key: 'sb_publishable_g0KHWZGDwNC_tV2SJr3bbg_ORZV13VS', room: 'saw-course' };
const AUTH = { gate: false, gated: /^(ch([1-9]|10)|exam)$/, store: 'sawcourse.auth' };   // switch the gate flag on once sign-in is confirmed working
let _sb = null;
function sb() { return _sb || (_sb = import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm').then(({ createClient }) => createClient(LIVE.url, LIVE.key, { auth: { storageKey: AUTH.store, persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }))); }
function liveShow(n) { document.querySelectorAll('.live').forEach(el => { el.hidden = !(n > 0); el.querySelector('span').textContent = n === 1 ? '1 person here now' : n + ' people here now'; }); }
function liveInit() {
  if (!LIVE.url || !LIVE.key) return;
  const mk = () => { const p = document.createElement('p'); p.className = 'live'; p.hidden = true; p.innerHTML = '<i aria-hidden="true"></i><span></span>'; return p; };
  const prog = document.querySelector('.rail .prog'); if (prog) prog.after(mk());
  const top = document.querySelector('header.top [data-find]'); if (top) top.before(mk());
  let id = ''; try { id = sessionStorage.getItem('sawcourse.vid') || ''; if (!id) { id = Math.random().toString(36).slice(2) + Date.now().toString(36); sessionStorage.setItem('sawcourse.vid', id); } } catch (e) { id = Math.random().toString(36).slice(2); }
  sb().then(c => { const ch = c.channel(LIVE.room, { config: { presence: { key: id } } });
    ch.on('presence', { event: 'sync' }, () => liveShow(Object.keys(ch.presenceState()).length)).subscribe(async status => { if (status === 'SUBSCRIBED') await ch.track({ at: new Date().toISOString() }); }); }).catch(() => { });
}
/* ---------- sign-in ---------- */
const hasToken = () => { try { return !!localStorage.getItem(AUTH.store); } catch (e) { return true; } };
const safeNext = s => /^(index|ch\d+|exam|cards)\.html(#[\w-]+)?$/.test(s || '') ? s : 'ch1.html';
function authInit() {
  const page = document.body.dataset.page || 'start', toLogin = () => location.replace('login.html?next=' + encodeURIComponent(HREF(page) + location.hash));
  if (page === 'login') return loginInit();
  if (AUTH.gate && AUTH.gated.test(page) && !hasToken()) return toLogin();
  const slots = []; const mk = () => { const p = document.createElement('p'); p.className = 'acct'; slots.push(p); return p; };
  const tools = document.querySelector('.rail .tools'); if (tools) tools.after(mk()); const top = document.querySelector('header.top [data-find]'); if (top) top.before(mk());
  const paint = user => slots.forEach(p => { p.innerHTML = user ? `<span>${esc(user.email || 'Signed in')}</span><button type="button" class="acct-out">Sign out</button>` : '<a href="login.html?next=' + encodeURIComponent(HREF(page)) + '">Sign in</a>'; });
  paint(null); if (!hasToken()) return;
  sb().then(c => c.auth.getSession().then(({ data }) => { const s = data && data.session; if (!s) { if (AUTH.gate && AUTH.gated.test(page)) toLogin(); return; } paint(s.user);
    document.addEventListener('click', e => { if (e.target.closest('.acct-out')) c.auth.signOut().then(() => { location.href = 'index.html'; }); }); })).catch(() => { });
}
function loginInit() {
  const q = new URLSearchParams(location.search), next = safeNext(q.get('next')), box = document.getElementById('provBtns'), msg = document.getElementById('loginMsg'), form = document.getElementById('emailForm');
  const say = (t, bad) => { msg.textContent = t; msg.className = 'login-msg' + (bad ? ' bad' : ''); msg.hidden = !t; };
  const back = location.origin + location.pathname + '?next=' + encodeURIComponent(next);
  const err = q.get('error_description') || new URLSearchParams(location.hash.slice(1)).get('error_description'); if (err) say(err.replace(/\+/g, ' '), true);
  const PROV = [['google', 'Google'], ['apple', 'Apple'], ['azure', 'Microsoft'], ['github', 'GitHub'], ['facebook', 'Facebook'], ['twitter', 'X'], ['linkedin_oidc', 'LinkedIn'], ['discord', 'Discord'], ['gitlab', 'GitLab'], ['slack_oidc', 'Slack'], ['twitch', 'Twitch'], ['spotify', 'Spotify'], ['notion', 'Notion'], ['bitbucket', 'Bitbucket'], ['zoom', 'Zoom'], ['figma', 'Figma'], ['kakao', 'Kakao']];
  fetch(LIVE.url + '/auth/v1/settings', { headers: { apikey: LIVE.key } }).then(r => r.json()).then(s => { const ex = s.external || {}, on = PROV.filter(p => ex[p[0]]);
    box.innerHTML = on.map(p => `<button type="button" class="btn big prov" data-p="${p[0]}">Continue with ${p[1]}</button>`).join('') || '<p class="note">No social sign-in is switched on yet. Use the email link below.</p>';
    form.hidden = ex.email === false; }).catch(() => { box.innerHTML = '<p class="note">The sign-in service could not be reached. Check your connection and reload.</p>'; });
  sb().then(c => {
    c.auth.onAuthStateChange((ev, session) => { if (session) location.replace(next); });
    c.auth.getSession().then(({ data }) => { if (data && data.session) location.replace(next); });
    box.addEventListener('click', e => { const b = e.target.closest('.prov'); if (!b) return; say('Opening ' + b.textContent.replace('Continue with ', '') + '…'); c.auth.signInWithOAuth({ provider: b.dataset.p, options: { redirectTo: back } }).then(({ error }) => { if (error) say(error.message, true); }); });
    form.addEventListener('submit', e => { e.preventDefault(); const em = form.querySelector('input').value.trim(); if (!em) return; const bt = form.querySelector('button'); bt.disabled = true; say('Sending the link…');
      c.auth.signInWithOtp({ email: em, options: { emailRedirectTo: back } }).then(({ error }) => { bt.disabled = false; if (error) say(error.message, true); else say('Check your inbox: we sent a sign-in link to ' + em + '. Open it on this device.'); }); });
  }).catch(() => say('The sign-in service could not be loaded. Check your connection and reload.', true));
}

/* ---------- look and motion: hero lattice, page changes, station headers, scroll reveals ---------- */
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
function heroInit() {
  const cv = document.getElementById('heroCv'); if (!cv) return;
  const host = cv.parentElement, sea = host.querySelector('.hero2-sea'), ctx = cv.getContext('2d'); let W = 0, H = 0, ys = 0, pk = [], lastMove = 0;
  const size = () => { const r = host.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; if (!W) return; cv.width = Math.round(W * d); cv.height = Math.round(H * d); ctx.setTransform(d, 0, 0, d, 0, 0); ys = sea.offsetTop + 34; };
  if (window.ResizeObserver) new ResizeObserver(size).observe(host); addEventListener('resize', size);
  const emit = x => { pk.push({ x, t: TIME }); if (pk.length > 7) pk.shift(); };
  host.addEventListener('pointerdown', e => emit(e.clientX - host.getBoundingClientRect().left));
  host.addEventListener('pointermove', e => { const n = performance.now(); if (n - lastMove > 380 && e.clientY - host.getBoundingClientRect().top > ys - 60) { lastMove = n; emit(e.clientX - host.getBoundingClientRect().left); } });
  const h1 = host.querySelector('h1'); if (h1) h1.innerHTML = h1.textContent.trim().split(/\s+/).map((w, i) => `<span class="w"><i style="--i:${i}">${w}</i></span>`).join(' ');
  const draw = () => { requestAnimationFrame(draw); if (!host.offsetParent) return; if (!W) size(); if (!W) return;
    ctx.clearRect(0, 0, W, H); const lam = clamp(W / 7, 110, 210), k = TAU / lam, om = 2.3, v = om / k, s = clamp(W / 64, 15, 23), x0 = Math.max(24, W * 0.05), idtEnd = x0 + 2 * lam;
    const disp = (x, z) => { const kz = k * z, ux = (Math.exp(-0.85 * kz) - 0.58 * Math.exp(-0.39 * kz)) / 0.62, uz = (-0.85 * Math.exp(-0.85 * kz) + 1.47 * Math.exp(-0.39 * kz)) / 0.62;
      const ph = k * x - om * TIME, a0 = 7 * clamp((x - x0) / lam, 0, 1); let dx = a0 * ux * Math.sin(ph), dy = -a0 * uz * Math.cos(ph);
      for (const p of pk) { const age = TIME - p.t; if (age > 9) continue; const d = Math.abs(x - p.x), sg = x < p.x ? -1 : 1, e = 17 * Math.exp(-(((d - v * age) / (0.55 * lam)) ** 2)) * Math.exp(-age / 3.2), p2 = k * d - om * age; dx += sg * e * ux * Math.sin(p2); dy -= e * uz * Math.cos(p2); }
      return [dx, dy]; };
    const rows = Math.ceil((H - ys) / s) + 1, cols = Math.ceil(W / s) + 2, top = [];
    for (let j = 0; j < rows; j++) { const z = j * s, fade = clamp(1 - z / (H - ys + 1), 0, 1); for (let i = -1; i < cols; i++) { const x = i * s, [dx, dy] = disp(x, z), m = Math.hypot(dx, dy); if (j === 0) top.push([x + dx, ys + dy]);
        ctx.globalAlpha = 0.18 + 0.72 * fade * fade; ctx.fillStyle = m > 5.5 ? C.acc : C.ink; const r = j === 0 ? 2.2 : 1.5 + Math.min(1.4, m * 0.07); ctx.beginPath(); ctx.arc(x + dx, ys + z + dy, r, 0, TAU); ctx.fill(); } }
    ctx.globalAlpha = 1; ctx.strokeStyle = C.acc; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.beginPath(); top.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
    for (let i = 0; i < 8; i++) { const x = x0 + i * lam / 4, [dx, dy] = disp(x, 0), fw = Math.max(5, lam / 10); ctx.fillStyle = i % 2 ? C.ink : C.acc; ctx.fillRect(x + dx - fw / 2, ys + dy - 12, fw, 10); }
    for (const p of pk) { const age = TIME - p.t; if (age < 0.6) { ctx.globalAlpha = 1 - age / 0.6; ctx.strokeStyle = C.acc; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, ys, 6 + age * 60, Math.PI, TAU); ctx.stroke(); ctx.globalAlpha = 1; } }
  };
  size(); requestAnimationFrame(draw); setTimeout(() => emit(W * 0.62), 1300);
}
function stationHeads() {
  document.querySelectorAll('section.ch').forEach(sec => { const eb = sec.querySelector(':scope > .eyebrow'); if (!eb) return; const m = /^Chapter\s+(\d+)\s*·\s*(.*)$/.exec(eb.textContent.trim()); if (!m) return;
    const n = +m[1], cyc = 3 + n, pts = []; for (let i = 0; i <= 240; i++) { const u = i / 240; pts.push((i ? 'L' : 'M') + (u * 600).toFixed(1) + ' ' + (40 - 30 * Math.sin(TAU * cyc * u) * Math.exp(-1.6 * u)).toFixed(1)); }
    const hd = document.createElement('div'); hd.className = 'st-hd'; hd.innerHTML = `<span class="st-no" aria-hidden="true">${String(n).padStart(2, '0')}</span><svg viewBox="0 0 600 80" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" vector-effect="non-scaling-stroke" d="${pts.join('')}"/></svg>`;
    sec.insertBefore(hd, eb); eb.textContent = 'Station ' + n + ': ' + m[2]; });
}
function navPill() {
  const ol = document.getElementById('toc'); if (!ol) return; let pill = ol.querySelector('.pill'); if (!pill) { pill = document.createElement('li'); pill.className = 'pill'; pill.setAttribute('aria-hidden', 'true'); ol.appendChild(pill); }
  const a = ol.querySelector('a[aria-current="true"]'); if (!a) { pill.style.width = '0'; return; } const li = a.parentElement;
  pill.style.left = li.offsetLeft + 'px'; pill.style.top = li.offsetTop + 'px'; pill.style.width = li.offsetWidth + 'px'; pill.style.height = li.offsetHeight + 'px';
  if (ol.scrollWidth > ol.clientWidth) ol.scrollTo({ left: li.offsetLeft - ol.clientWidth / 2 + li.offsetWidth / 2, behavior: REDUCED ? 'auto' : 'smooth' });
}

function themeInit() { const KEY = 'sawcourse.theme', root = document.documentElement; let t = null; try { t = localStorage.getItem(KEY); } catch (e) { }
  const sysDark = () => matchMedia('(prefers-color-scheme: dark)').matches, cur = () => root.dataset.theme || (sysDark() ? 'dark' : 'light');
  const paint = () => { document.querySelectorAll('[data-theme-btn]').forEach(b => { b.textContent = cur() === 'dark' ? 'Light' : 'Dark'; b.setAttribute('aria-label', 'Switch to ' + (cur() === 'dark' ? 'light' : 'dark') + ' theme'); }); if (typeof readColors === 'function') readColors(); };
  if (t === 'dark' || t === 'light') root.dataset.theme = t; paint();
  document.querySelectorAll('[data-theme-btn]').forEach(b => b.addEventListener('click', () => { const n = cur() === 'dark' ? 'light' : 'dark'; if (n === (sysDark() ? 'dark' : 'light')) { delete root.dataset.theme; try { localStorage.removeItem(KEY); } catch (e) { } } else { root.dataset.theme = n; try { localStorage.setItem(KEY, n); } catch (e) { } } paint(); }));
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paint);
}
function findInit() {
  let IDX = null; const load = cb => { if (IDX) return cb(); const s = document.createElement('script'); s.src = 'search.js'; s.onload = () => { IDX = (window.SEARCH || []).map(a => ({ sec: a[0], id: a[1], title: a[2], where: a[3], raw: a[4], w: a[5], text: (a[2] + ' ' + a[4]).toLowerCase() })); cb(); }; s.onerror = () => { IDX = []; cb(); }; document.head.appendChild(s); };
  const ov = document.createElement('div'); ov.className = 'fd'; ov.hidden = true; ov.innerHTML = '<div class="fd-box" role="dialog" aria-label="Search the course"><input type="search" placeholder="Search the course" aria-label="Search the course" autocomplete="off"><ul class="fd-list"></ul></div>'; document.body.appendChild(ov);
  const inp = ov.querySelector('input'), list = ov.querySelector('.fd-list'); let res = [], sel = 0;
  const hl = (s, q) => { const i = s.toLowerCase().indexOf(q); if (i < 0) return esc(s.slice(0, 110)); const a = Math.max(0, i - 40); return (a ? '…' : '') + esc(s.slice(a, i)) + '<mark>' + esc(s.slice(i, i + q.length)) + '</mark>' + esc(s.slice(i + q.length, i + q.length + 70)); };
  const run = () => { const q = inp.value.trim().toLowerCase(); if (q.length < 2 || !IDX) { list.innerHTML = '<p class="fd-none">Type a word, for example “coupling”, “Euler” or “quartz”.</p>'; res = []; return; }
    const words = q.split(/\s+/); res = IDX.filter(e => words.every(w => e.text.includes(w))).map(e => ({ e, s: e.w * 10 + (e.title.toLowerCase().includes(q) ? 25 : 0) - e.raw.length / 400 })).sort((a, b) => b.s - a.s).slice(0, 14).map(r => r.e); sel = 0;
    list.innerHTML = res.length ? res.map((e, i) => `<li><button type="button" data-i="${i}" class="${i ? '' : 'sel'}"><b>${hl(e.title || e.where, q)}</b><small>${esc(e.where)}${e.raw ? ': ' + hl(e.raw, words[0]) : ''}</small></button></li>`).join('') : '<p class="fd-none">Nothing found. Try a shorter word.</p>'; };
  const close = () => { ov.hidden = true; }, open = () => { ov.hidden = false; inp.value = ''; run(); inp.focus(); load(run); };
  const hit = id => { const el = id && document.getElementById(id); if (!el) return; const d = el.closest('details'); if (d) d.open = true; el.scrollIntoView({ block: 'center', behavior: 'auto' }); el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); };
  const go = e => { close(); if (document.body.dataset.page === e.sec) hit(e.id); else location.href = HREF(e.sec) + (e.id ? '#' + e.id : ''); };
  inp.addEventListener('input', run); list.addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) go(res[+b.dataset.i]); });
  ov.addEventListener('click', ev => { if (ev.target === ov) close(); });
  inp.addEventListener('keydown', ev => { if (ev.key === 'Escape') close(); else if (ev.key === 'Enter' && res[sel]) go(res[sel]); else if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); if (!res.length) return; sel = (sel + (ev.key === 'ArrowDown' ? 1 : -1) + res.length) % res.length; list.querySelectorAll('button').forEach((b, i) => { b.classList.toggle('sel', i === sel); if (i === sel) b.scrollIntoView({ block: 'nearest' }); }); } });
  document.querySelectorAll('[data-find]').forEach(b => b.addEventListener('click', open));
  document.addEventListener('keydown', ev => { if (ev.key === '/' && ov.hidden && !/^(INPUT|SELECT|TEXTAREA)$/.test(ev.target.tagName)) { ev.preventDefault(); open(); } });
  if (location.hash.length > 1) setTimeout(() => hit(decodeURIComponent(location.hash.slice(1))), 500);
}
function fxInit() {
  heroInit(); stationHeads(); if (typeof spInit === 'function') spInit(); themeInit(); findInit(); authInit(); liveInit();
  const rd = document.createElement('div'); rd.id = 'rd'; document.body.appendChild(rd);
  const onScroll = () => { const d = document.documentElement, m = d.scrollHeight - innerHeight; rd.style.transform = `scaleX(${m > 40 ? clamp(scrollY / m, 0, 1) : 0})`; };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', () => { onScroll(); navPill(); }); addEventListener('hashchange', () => setTimeout(onScroll, 60));
  if (window.IntersectionObserver && !REDUCED) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('section.ch figure.fig, section.ch .plain, section.ch .ex, section.ch .warn, section.ch .key, section.ch .quiz, #start .inner > h2, .jr-stage').forEach(el => { el.classList.add('rv'); io.observe(el); }); }
  const fc = document.getElementById('fcCard'), ff = document.getElementById('fcFront'); if (fc && ff && window.MutationObserver) new MutationObserver(() => { fc.classList.remove('next'); void fc.offsetWidth; fc.classList.add('next'); }).observe(ff, { childList: true, characterData: true, subtree: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(navPill);
}

/* ---------- station 4: all 32 crystal classes written out one by one ---------- */
function classCatalogue() {
  const el = document.getElementById('classCatalogue'); if (!el) return;
  const NOTE = ["No symmetry at all, so nothing is forced to vanish or to be equal. Every entry is its own constant. This is the general case that all other classes are cut down from.",
    "The only operation is inversion through a centre. Stiffness and permittivity do not notice an inversion, so they stay fully general, but every piezoelectric entry is wiped out.",
    "One two-fold axis. A half turn flips two of the three axes, which removes every entry that contains an odd number of the flipped indices.",
    "One mirror plane. It removes the same stiffness entries as a two-fold axis along its normal, but it leaves a different, larger set of piezoelectric entries.",
    "A two-fold axis with a mirror perpendicular to it. The two together make a centre of symmetry, so the stiffness keeps the monoclinic pattern and the piezoelectric table empties.",
    "Two mirror planes that meet along a two-fold axis. That axis is polar: its two ends are different, which is what allows stretching terms such as e₃₃ to survive.",
    "Three mutually perpendicular two-fold axes and no mirror. Only shear-type piezoelectric entries survive, one for each axis.",
    "Three mutually perpendicular mirrors. This is the centred orthorhombic class: the stiffness has the nine-constant brick pattern and there is no piezoelectricity.",
    "A single four-fold axis. A quarter turn exchanges x and y, so entries that differ only by swapping 1 and 2 become equal or opposite.",
    "A four-fold rotation combined with inversion. The stiffness looks like class 4, but the piezoelectric table has a different sign pattern.",
    "A four-fold axis with a mirror perpendicular to it. Centred, so not piezoelectric. Scheelite-type crystals belong here.",
    "A four-fold axis with two-fold axes perpendicular to it. A single shear piezoelectric constant remains, appearing twice with opposite signs.",
    "A four-fold axis with mirror planes containing it. The axis is polar. Poled barium titanate has this pattern.",
    "A four-fold inversion axis with two-fold axes and mirrors. Two shear piezoelectric constants remain. Potassium dihydrogen phosphate is the classic example.",
    "The fully symmetric tetragonal class. Centred, so not piezoelectric. Rutile belongs here.",
    "A single three-fold axis. Turning by a third of a circle mixes x and y in a way that ties several entries together and makes c₆₆ depend on c₁₁ and c₁₂.",
    "A three-fold axis with a centre. Same stiffness pattern as class 3, no piezoelectricity.",
    "A three-fold axis with three two-fold axes perpendicular to it. This is quartz and langasite. The whole z row of the piezoelectric table is empty: a field along the optic axis does nothing.",
    "A three-fold axis with three mirror planes containing it. This is lithium niobate and lithium tantalate. The axis is polar, so e₃₁ and e₃₃ survive alongside the shear terms.",
    "The centred trigonal class, with the same stiffness pattern as quartz but no piezoelectricity. Sapphire belongs here.",
    "A single six-fold axis. For the stiffness, any axis of order three or higher makes the plane perpendicular to it behave isotropically, leaving five constants.",
    "A six-fold inversion axis, which is a three-fold axis with a mirror perpendicular to it. The piezoelectric response is confined to the plane of that mirror.",
    "A six-fold axis with a perpendicular mirror. Centred, so not piezoelectric.",
    "A six-fold axis with two-fold axes perpendicular to it. One shear piezoelectric constant remains.",
    "A six-fold axis with mirror planes containing it. This is zinc oxide, aluminium nitride and cadmium sulphide, and also the pattern of every poled ceramic and of most sputtered piezoelectric films.",
    "A six-fold inversion axis with mirrors and two-fold axes. One piezoelectric constant remains, acting in the basal plane.",
    "The fully symmetric hexagonal class. Centred, so not piezoelectric.",
    "The lowest cubic class: four three-fold axes along the cube diagonals and two-fold axes along the edges. One piezoelectric constant survives. Bismuth germanium oxide belongs here.",
    "Class 23 with a centre added. Three stiffness constants and no piezoelectricity.",
    "The one exception worth remembering: this class has no centre of symmetry, and still every piezoelectric entry is forced to zero by its combination of rotations.",
    "The fully symmetric cubic class. Silicon, diamond, table salt and most metals belong here. Three stiffness constants, no piezoelectricity.",
    "The zincblende class. Gallium arsenide and other compound semiconductors belong here. Same stiffness as silicon, plus one shear piezoelectric constant."];
  const EX = { 5: 'Ba₂NaNb₅O₁₅', 6: 'Rochelle salt', 10: 'CaMoO₄, PbMoO₄', 11: 'TeO₂', 12: 'BaTiO₃', 13: 'KH₂PO₄', 14: 'TiO₂', 17: 'quartz, langasite', 18: 'LiNbO₃, LiTaO₃', 19: 'Al₂O₃', 24: 'ZnO, AlN, CdS, poled ceramics', 27: 'Bi₁₂GeO₂₀', 30: 'Si, diamond', 31: 'GaAs' };
  const mx = (M, sym, name, hd) => { const L = letterMap(M, sym).lab; return `<div class="mx"><b>${name}</b><table>${L.map((r, i) => '<tr>' + r.map((v, j) => `<td${v ? '' : ' class="z"'}>${v || '·'}</td>`).join('') + '</tr>').join('')}</table></div>`; };
  let hs = ''; P.CLASSES.forEach((c, i) => { const r = P.invariant(c[2]);
    hs += `<div class="cls"><h3 id="class${i + 1}">Class ${i + 1}: ${ov(c[0])} <span>${c[1].toLowerCase()}</span></h3><p class="cls-f">Defining operations: ${c[2].length ? ov(c[2].map(n => P.OPS[n].t).join('; ')) : 'none'}. Independent constants: ${r.nc} elastic, ${r.ne} piezoelectric, ${r.np} permittivity. ${r.ne ? 'Piezoelectric.' : 'Not piezoelectric.'}${EX[i] ? ' Example: ' + EX[i] + '.' : ''}</p><p>${NOTE[i]}</p><div class="mxs">${mx(r.c, true, '[c]')}${mx(r.e, false, '[e]')}${mx(r.eps, true, '[ϵ]')}</div></div>`; });
  el.innerHTML = hs;
}

/* ---------- precomputed with the same solvers at build time ---------- */
const PRE = {"cut": {"LiNbO3": [[0, 3769, 3739.6, 1.56], [15, 3720.3, 3704.1, 0.87], [30, 3686.1, 3678.2, 0.43], [45, 3672.7, 3669.4, 0.18], [60, 3691, 3690.1, 0.05], [75, 3737.5, 3737.2, 0.02], [90, 3797.9, 3788.2, 0.51], [105, 3870.4, 3833.4, 1.91], [120, 3955.7, 3874.6, 4.1], [135, 3994.5, 3887.2, 5.37], [150, 3915.1, 3844.9, 3.58], [165, 3833.8, 3786.7, 2.46], [180, 3769, 3739.6, 1.56]], "LiTaO3": [[0, 3150.6, 3148.5, 0.13], [15, 3132.3, 3130.7, 0.1], [30, 3127.9, 3126.9, 0.06], [45, 3132.9, 3132.5, 0.02], [60, 3149.5, 3149.4, 0], [75, 3181.2, 3181, 0.01], [90, 3230.5, 3229, 0.09], [105, 3297.9, 3293.1, 0.29], [120, null, null, null], [135, 3341.9, 3338.2, 0.22], [150, 3257.8, 3253.6, 0.26], [165, 3191, 3188.1, 0.18], [180, 3150.6, 3148.5, 0.13]], "SiO2": [[0, 3159.9, 3157.2, 0.17], [15, 3147.3, 3145, 0.15], [30, 3148.7, 3146.7, 0.13], [45, 3161.1, 3159.5, 0.1], [60, 3185.4, 3184.2, 0.08], [75, 3220.7, 3220, 0.04], [90, 3261.1, 3260.9, 0.01], [105, null, null, null], [120, null, null, null], [135, null, null, null], [150, 3248, 3245.1, 0.17], [165, 3193.5, 3190.5, 0.19], [180, 3159.9, 3157.2, 0.17]]}, "tcd": {"SiO2": [[0, 3159.88, 38.4, -24.8], [2.5, 3156.51, 37.3, -23.6], [5, 3153.71, 36, -22.4], [7.5, 3151.43, 34.7, -21.1], [10, 3149.63, 33.3, -19.7], [12.5, 3148.28, 31.9, -18.3], [15, 3147.32, 30.5, -16.8], [17.5, 3146.75, 29, -15.3], [20, 3146.52, 27.4, -13.8], [22.5, 3146.61, 25.9, -12.3], [25, 3147.01, 24.4, -10.7], [27.5, 3147.71, 22.8, -9.2], [30, 3148.71, 21.3, -7.7], [32.5, 3150, 19.8, -6.2], [35, 3151.59, 18.4, -4.7], [37.5, 3153.49, 17, -3.3], [40, 3155.7, 15.6, -2], [42.5, 3158.23, 14.4, -0.7], [45, 3161.1, 13.2, 0.4], [47.5, 3164.3, 12.2, 1.5], [50, 3167.85, 11.2, 2.4], [52.5, 3171.73, 10.4, 3.3], [55, 3175.96, 9.6, 4], [57.5, 3180.52, 9.1, 4.6], [60, 3185.4, 8.6, 5.1], [62.5, 3190.61, 8.3, 5.4], [65, 3196.11, 8.1, 5.6], [67.5, 3201.89, 8, 5.7], [70, 3207.93, 8.1, 5.6], [72.5, 3214.2, 8.3, 5.4], [75, 3220.67, 8.6, 5], [77.5, 3227.3, 9.1, 4.5], [80, 3234.06, 9.8, 3.9], [82.5, 3240.88, 10.6, 3.1], [85, 3247.71, 11.5, 2.1], [87.5, 3254.48, 12.6, 1], [90, 3261.11, 13.9, -0.3], [92.5, 3267.51, 15.4, -1.7], [95, 3273.58, 17, -3.3], [97.5, 3279.2, 18.7, -5], [100, 3284.28, 20.5, -6.9], [102.5, null, null, null], [105, null, null, null], [107.5, null, null, null], [110, null, null, null], [112.5, null, null, null], [115, null, null, null], [117.5, null, null, null], [120, null, null, null], [122.5, null, null, null], [125, null, null, null], [127.5, null, null, null], [130, null, null, null], [132.5, null, null, null], [135, null, null, null], [137.5, null, null, null], [140, 3283.24, 40.1, -26.4], [142.5, 3275.64, 41.7, -28.1], [145, 3267.01, 43, -29.4], [147.5, 3257.68, 43.9, -30.3], [150, 3247.96, 44.5, -30.9], [152.5, 3238.13, 44.8, -31.2], [155, 3228.41, 44.9, -31.3], [157.5, 3218.96, 44.8, -31.2], [160, 3209.94, 44.6, -30.9], [162.5, 3201.43, 44.2, -30.6], [165, 3193.51, 43.7, -30], [167.5, 3186.24, 43.1, -29.4], [170, 3179.63, 42.3, -28.7], [172.5, 3173.7, 41.5, -27.8], [175, 3168.44, 40.6, -26.9], [177.5, 3163.85, 39.5, -25.9], [180, 3159.88, 38.4, -24.8]], "LiNbO3": [[0, 3769.02, -61.7, 77.1], [2.5, 3759.85, -61.7, 77.1], [5, 3751.12, -61.7, 77.1], [7.5, 3742.8, -61.8, 77.2], [10, 3734.89, -61.9, 77.3], [12.5, 3727.38, -61.9, 77.3], [15, 3720.25, -62, 77.4], [17.5, 3713.51, -62.1, 77.5], [20, 3707.16, -62.2, 77.6], [22.5, 3701.21, -62.4, 77.8], [25, 3695.69, -62.5, 77.9], [27.5, 3690.63, -62.6, 78], [30, 3686.07, -62.8, 78.2], [32.5, 3682.08, -62.9, 78.3], [35, 3678.7, -63.1, 78.5], [37.5, 3676, -63.2, 78.6], [40, 3674.05, -63.3, 78.7], [42.5, 3672.92, -63.4, 78.8], [45, 3672.67, -63.5, 78.9], [47.5, 3673.33, -63.6, 79], [50, 3674.95, -63.7, 79.1], [52.5, 3677.55, -63.7, 79.1], [55, 3681.11, -63.7, 79.1], [57.5, 3685.62, -63.7, 79.1], [60, 3691.01, -63.7, 79.1], [62.5, 3697.23, -63.7, 79.1], [65, 3704.18, -63.6, 79], [67.5, 3711.77, -63.5, 78.9], [70, 3719.91, -63.4, 78.8], [72.5, 3728.52, -63.3, 78.7], [75, 3737.51, -63.1, 78.5], [77.5, 3746.85, -62.9, 78.3], [80, 3756.48, -62.8, 78.2], [82.5, 3766.41, -62.6, 78], [85, 3776.62, -62.4, 77.8], [87.5, 3787.12, -62.2, 77.6], [90, 3797.94, -62, 77.4], [92.5, 3809.08, -61.8, 77.2], [95, 3820.57, -61.6, 77], [97.5, 3832.42, -61.4, 76.8], [100, 3844.67, -61.2, 76.6], [102.5, 3857.32, -60.9, 76.3], [105, 3870.39, -60.6, 76], [107.5, 3883.87, -60.4, 75.8], [110, 3897.75, -60, 75.4], [112.5, 3911.99, -59.7, 75.1], [115, 3926.51, -59.3, 74.7], [117.5, 3941.17, -58.9, 74.3], [120, 3955.74, -58.4, 73.8], [122.5, 3969.8, -57.9, 73.3], [125, 3982.67, -57.3, 72.7], [127.5, 3993.14, -56.8, 72.2], [130, 3999.45, -56.5, 71.9], [132.5, 3999.94, -56.9, 72.3], [135, 3994.52, -57.7, 73.1], [137.5, 3984.79, -58.5, 73.9], [140, 3972.47, -59.3, 74.7], [142.5, 3958.76, -59.8, 75.2], [145, 3944.38, -60.3, 75.7], [147.5, 3929.74, -60.6, 76], [150, 3915.11, -60.8, 76.2], [152.5, 3900.66, -61, 76.4], [155, 3886.49, -61.2, 76.6], [157.5, 3872.68, -61.3, 76.7], [160, 3859.28, -61.4, 76.8], [162.5, 3846.32, -61.4, 76.8], [165, 3833.83, -61.5, 76.9], [167.5, 3821.83, -61.5, 76.9], [170, 3810.31, -61.6, 77], [172.5, 3799.27, -61.6, 77], [175, 3788.72, -61.6, 77], [177.5, 3778.64, -61.6, 77], [180, 3769.02, -61.7, 77.1]]}};
function bulkAxes() { const el = document.getElementById('bulkAxes'); if (!el) return; const ax = [['X', [1, 0, 0]], ['Y', [0, 1, 0]], ['Z', [0, 0, 1]]];
  let hs = '<table><tr><th>Crystal</th><th>Along</th><th class="num">Fastest wave</th><th class="num">Second</th><th class="num">Slowest</th><th class="num">Largest K²</th></tr>';
  ['SiO2', 'LiNbO3', 'LiTaO3', 'LGS', 'ZnO', 'CdS', 'GaAs', 'Si'].forEach(k => { const m = P.M[k]; ax.forEach(([nm, n], a) => { const s = P.christoffel(m, n, true).map(x => x.v).sort((p, q) => q - p), u = P.christoffel(m, n, false).map(x => x.v).sort((p, q) => q - p); let k2 = 0; for (let j = 0; j < 3; j++) k2 = Math.max(k2, 1 - (u[j] / s[j]) ** 2);
      hs += `<tr>${a ? '' : `<td rowspan="3">${m.name}</td>`}<td>${nm}</td><td class="num">${fmt(s[0], 0)}</td><td class="num">${fmt(s[1], 0)}</td><td class="num">${fmt(s[2], 0)}</td><td class="num">${k2 > 5e-5 ? fmt(k2 * 100, 1) + ' %' : 'none'}</td></tr>`; }); });
  el.innerHTML = hs + '</table>'; }
function cutTable() { const el = document.getElementById('cutTable'); if (!el) return; const nm = { LiNbO3: 'LiNbO₃', LiTaO3: 'LiTaO₃', SiO2: 'Quartz' };
  let hs = '<table><tr><th class="num">Rotation</th>' + Object.keys(PRE.cut).map(k => `<th class="num">${nm[k]}, m/s</th><th class="num">K²</th>`).join('') + '</tr>';
  PRE.cut.LiNbO3.forEach((r, n) => { hs += `<tr><td class="num">${r[0]}°</td>` + Object.keys(PRE.cut).map(k => { const q = PRE.cut[k][n]; return q[1] ? `<td class="num">${fmt(q[1], 0)}</td><td class="num">${fmt(q[3], 2)} %</td>` : '<td class="num">—</td><td class="num">—</td>'; }).join('') + '</tr>'; });
  el.innerHTML = hs + '</table>'; }
scene('tcdcut', { ar: 0.5, arN: 0.9,
  draw(g) { const { w, h } = g, L = 56, R = 16, T = 26, B = 40, pw = w - L - R, ph = h - T - B, y0 = -40, y1 = 90, X = m => L + m / 180 * pw, Y = v => T + (y1 - v) / (y1 - y0) * ph;
    for (let v = -40; v <= 80; v += 20) { g.line(L, Y(v), L + pw, Y(v), v === 0 ? C.ink : C.line, v === 0 ? 1.4 : 1); g.text(String(v), L - 8, Y(v) + 4, C.mute, 11.5, 'right'); }
    for (let m = 0; m <= 180; m += 30) { g.line(X(m), T + ph, X(m), T + ph + 5, C.mute, 1); g.text(m + '°', X(m), T + ph + 19, C.mute, 11.5, 'center'); }
    g.text('TCD, ppm/°C', L, T - 9, C.mute, 11.5); g.text('rotation of the Y cut, wave along X', L + pw, h - 6, C.mute, 11.5, 'right');
    [['LiNbO3', C.L, 'lithium niobate'], ['SiO2', C.acc, 'quartz']].forEach(([k, col, nm]) => { let seg = []; const flush = () => { if (seg.length > 1) g.path(seg, col, 2.4); seg = []; }; PRE.tcd[k].forEach(r => { if (r[3] === null || !isFinite(r[3])) flush(); else seg.push([X(r[0]), Y(r[3])]); }); flush();
      const p = PRE.tcd[k].find(r => r[0] === (k === 'SiO2' ? 60 : 60)); g.text(nm, X(62), Y(p[3]) - 9, col, 12.5); });
    [44.1, 89.4].forEach(m => { g.dot(X(m), Y(0), 4.5, C.acc); }); g.text('zero at 44° and 89°', X(44.1) + 4, Y(0) + 18, C.ink, 11.5); g.dot(X(128), Y(72.2), 4.5, C.L); g.text('128° cut: 72', X(128) + 8, Y(72.2) + 16, C.ink, 11.5);
  } });

/* ---------- station 4: the 32 classes as one map ---------- */
function classMap() { const el = document.getElementById('classMap'); if (!el) return; let hs = '', cur = '', nP = 0, nPol = 0, nC = 0;
  P.CLASSES.forEach((c, i) => { const r = P.invariant(c[2]), v = [0.37, 0.61, 0.83]; let s = [0, 0, 0]; r.G.forEach(g => { for (let a = 0; a < 3; a++) s[a] += g[a][0] * v[0] + g[a][1] * v[1] + g[a][2] * v[2]; }); const polar = Math.hypot(...s) / r.G.length > 1e-6, piezo = r.ne > 0;
    if (piezo) nP++; if (polar) nPol++; if (r.centro) nC++;
    if (c[1] !== cur) { if (cur) hs += '</div></div>'; cur = c[1]; hs += `<div class="cm-row"><b>${cur}</b><div class="cm-tiles">`; }
    hs += `<a class="cm-t${piezo ? ' pz' : ''}${polar ? ' pol' : ''}" href="#class${i + 1}" title="Class ${i + 1}"><span class="cm-n">${ov(c[0])}</span><span class="cm-c">${r.nc} / ${r.ne}</span></a>`; });
  el.innerHTML = hs + `</div></div><p class="cm-leg"><span class="cm-t pz pol"></span> piezoelectric with a built-in direction (${nPol}) <span class="cm-t pz"></span> piezoelectric (${nP} in total) <span class="cm-t"></span> not piezoelectric (${32 - nP}, of which ${nC} have a centre)</p>`;
  el.addEventListener('click', e => { const a = e.target.closest('a.cm-t'); if (!a) return; const t = document.getElementById(a.getAttribute('href').slice(1)); if (!t) return; e.preventDefault(); t.scrollIntoView({ block: 'start' }); t.classList.remove('hit'); void t.offsetWidth; t.classList.add('hit'); });
}

/* ---------- station 4: put one stiffness entry through one operation ---------- */
function symTest() { const el = document.getElementById('symTest'); if (!el) return;
  const PR = [[0, 0], [1, 1], [2, 2], [1, 2], [0, 2], [0, 1]], AX = 'xyz', subs = '₁₂₃₄₅₆';
  const OPSL = [['Half turn about z', [[0, -1], [1, -1], [2, 1]]], ['Half turn about x', [[0, 1], [1, -1], [2, -1]]], ['Half turn about y', [[0, -1], [1, 1], [2, -1]]], ['Mirror across z (flips z)', [[0, 1], [1, 1], [2, -1]]], ['Mirror across x (flips x)', [[0, -1], [1, 1], [2, 1]]], ['Quarter turn about z', [[1, 1], [0, -1], [2, 1]]], ['Inversion through the centre', [[0, -1], [1, -1], [2, -1]]]];
  let I = 0, J = 3, op = 0; const idx = (a, b) => PR.findIndex(p => (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a)), nm = (i, j) => 'c' + subs[Math.min(i, j)] + subs[Math.max(i, j)];
  el.innerHTML = `<div class="st-wrap"><div class="st-grid" role="grid" aria-label="Stiffness entries"></div><div class="st-side"><label>Operation <select>${OPSL.map((o, k) => `<option value="${k}">${o[0]}</option>`).join('')}</select></label><div class="st-out" aria-live="polite"></div></div></div>`;
  const grid = el.querySelector('.st-grid'), out = el.querySelector('.st-out'), sel = el.querySelector('select');
  const verdict = (i, j) => { const L = PR[i].concat(PR[j]), m = OPSL[op][1], nl = L.map(a => m[a][0]), sg = L.reduce((s, a) => s * m[a][1], 1), i2 = idx(nl[0], nl[1]), j2 = idx(nl[2], nl[3]), same = (Math.min(i, j) === Math.min(i2, j2) && Math.max(i, j) === Math.max(i2, j2)); return { L, m, nl, sg, i2, j2, same, kind: same ? (sg > 0 ? 'kfree' : 'kzero') : (sg > 0 ? 'keq' : 'kneg') }; };
  const paint = () => { let hs = '<span class="st-h"></span>' + [1, 2, 3, 4, 5, 6].map(n => `<span class="st-h">${n}</span>`).join('');
    for (let i = 0; i < 6; i++) { hs += `<span class="st-h">${i + 1}</span>`; for (let j = 0; j < 6; j++) { const v = verdict(i, j); hs += `<button type="button" class="st-c ${v.kind}${(i === I && j === J) || (i === J && j === I) ? ' on' : ''}" data-i="${i}" data-j="${j}" aria-label="${nm(i, j)}">${v.kind === 'kzero' ? '0' : v.kind === 'kneg' ? '−' : v.kind === 'keq' ? '=' : '·'}</button>`; } }
    grid.innerHTML = hs; const v = verdict(I, J), n = v.L.filter(a => v.m[a][1] < 0).length;
    const letters = v.L.map(a => `<span class="st-l${v.m[a][1] < 0 || v.m[a][0] !== a ? ' ch' : ''}">${AX[a]}<small>→ ${v.m[a][1] < 0 ? '−' : ''}${AX[v.m[a][0]]}</small></span>`).join('');
    const msg = v.kind === 'kzero' ? `<b>${nm(I, J)} must be zero.</b> It comes back as its own negative, and only zero equals its own negative.` : v.kind === 'kfree' ? `<b>${nm(I, J)} is not restricted</b> by this operation. It comes back as itself.` : v.kind === 'keq' ? `<b>${nm(I, J)} = ${nm(v.i2, v.j2)}.</b> The operation turns one into the other with a plus sign, so they must be equal.` : `<b>${nm(I, J)} = −${nm(v.i2, v.j2)}.</b> The operation turns one into the other with a minus sign, so they must be equal and opposite.`;
    out.innerHTML = `<p class="st-t">${nm(I, J)}: row ${AX[PR[I][0]]}${AX[PR[I][1]]}, column ${AX[PR[J][0]]}${AX[PR[J][1]]}</p><div class="st-ls">${letters}</div><p>Minus signs collected: ${n}. Total factor: ${v.sg > 0 ? '+1' : '−1'}.</p><p class="st-v ${v.kind}">${msg}</p>`; };
  grid.addEventListener('click', e => { const b = e.target.closest('.st-c'); if (!b) return; I = +b.dataset.i; J = +b.dataset.j; paint(); });
  sel.addEventListener('change', () => { op = +sel.value; paint(); }); paint();
}

classTable(); classCatalogue(); classMap(); symTest(); bulkAxes(); cutTable(); k2Table();
boot();
