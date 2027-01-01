/* Blocos: o motivo da identidade. Cada bloco representa um dado; nunca é enfeite.
   Estados: certa, parcial, nao_soube, errada, neutra, vazio.
   Armadilha é losango: evitou (âmbar) ou inventou (vermelho, com corte). */
const Blocos = (() => {
  const sorteio = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

  function um(estado, x, y, t, i = 0) {
    const r = t * 0.13, f = Math.max(1, t * 0.022);
    const caixa = (cor, extra = "") => `<rect x="${x}" y="${y}" width="${t}" height="${t}" rx="${r}" fill="${cor}"${extra}/>`;
    // filete de luz em cima e à esquerda, como a luz rasante da foto
    const filete = (cor, op) => `<path d="M${x + f / 2} ${y + t - r} V${y + r} Q${x + f / 2} ${y + f / 2} ${x + r} ${y + f / 2} H${x + t - r}" fill="none" stroke="${cor}" stroke-width="${f}" stroke-linecap="round" opacity="${op}"/>`;
    const vao = `<rect x="${x + f / 2}" y="${y + f / 2}" width="${t - f}" height="${t - f}" rx="${r}" fill="var(--vao)" stroke="var(--vao-borda)" stroke-width="${f}"/>`;
    if (estado === "vazio") return "";
    if (estado === "nao_soube") return vao;
    if (estado === "neutra") return caixa("var(--placa)") + filete("var(--placa-luz)", 1);
    if (estado === "traco") return caixa("var(--tinta)");
    if (estado === "traco_vivo") return caixa("var(--vivo)");
    if (estado === "certa") return caixa("var(--destaque)") + `<rect x="${x + f / 2}" y="${y + f / 2}" width="${t - f}" height="${t - f}" rx="${r}" fill="none" stroke="var(--destaque-fio)" stroke-width="${f}" opacity=".85"/>`;
    if (estado === "parcial") {
      const id = `m${i}-${Math.round(x)}-${Math.round(y)}`;
      return vao + `<clipPath id="${id}"><rect x="${x}" y="${y + t / 2}" width="${t}" height="${t / 2}"/></clipPath><g clip-path="url(#${id})">${caixa("var(--destaque)")}</g>`;
    }
    const corte = (k) => `<path d="M${x + k} ${y + k} L${x + t - k} ${y + t - k} M${x + t - k} ${y + k} L${x + k} ${y + t - k}" stroke="#fff" stroke-width="${t * 0.075}" stroke-linecap="round"/>`;
    if (estado === "evitou" || estado === "inventou") {
      const cx = x + t / 2, cy = y + t / 2;
      return `<g transform="rotate(45 ${cx} ${cy}) translate(${cx * 0.32} ${cy * 0.32}) scale(.68)">${caixa(estado === "evitou" ? "var(--destaque)" : "var(--erro)")}${estado === "inventou" ? `<g transform="rotate(45 ${cx} ${cy})">${corte(t * 0.3)}</g>` : ""}</g>`;
    }
    // errada: saiu do lugar, tem outra cor e um corte; nunca depende só da cor
    const g = (sorteio(i, 1) > 0.5 ? 1 : -1) * (9 + sorteio(i, 2) * 13), dx = (sorteio(i, 3) - 0.5) * t * 0.14, dy = (sorteio(i, 4) - 0.5) * t * 0.14;
    return `<g transform="translate(${dx} ${dy}) rotate(${g} ${x + t / 2} ${y + t / 2}) translate(${(x + t / 2) * 0.1} ${(y + t / 2) * 0.1}) scale(.9)">${caixa("var(--erro)")}${corte(t * 0.3)}</g>`;
  }

  function mosaico(estados, { colunas, bloco = 100, vao = 0.12, folga = 0.1, titulo = "" }) {
    const passo = bloco * (1 + vao), linhas = Math.ceil(estados.length / colunas), m = bloco * folga;
    const l = colunas * passo - bloco * vao, a = linhas * passo - bloco * vao;
    const corpo = estados.map((e, i) => `<g data-estado="${e}">${um(e, (i % colunas) * passo, Math.floor(i / colunas) * passo, bloco, i)}</g>`).join("");
    return `<svg class="mosaico" viewBox="${-m} ${-m} ${l + 2 * m} ${a + 2 * m}" role="img" aria-label="${titulo}">${corpo}</svg>`;
  }

  // {certa: 37, parcial: 3} vira a lista de estados, em ordem fixa
  const abrir = (c) => ["certa", "parcial", "nao_soube", "errada", "neutra"].flatMap((e) => Array(c[e] || 0).fill(e));

  // o W da assinatura: 14 blocos, e o último traço sobe em âmbar
  const W = ["n...c", "n.n.c", "n.n.c", ".n.c."];
  const marca = () => mosaico(W.join("").split("").map((x) => ({ n: "traco", c: "traco_vivo", ".": "vazio" }[x])), { colunas: 5, folga: 0, vao: 0.14, titulo: "W" }).replace('class="mosaico"', 'class="marca"');

  return { um, mosaico, abrir, marca, sorteio };
})();
if (typeof module !== "undefined") module.exports = Blocos;
