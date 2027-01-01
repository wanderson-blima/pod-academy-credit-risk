/* Os números vêm de dados.js, gerado dos arquivos de resultado do repositório. */
(() => {
  const D = window.CREDITO, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const br = (n, c = 0) => n.toLocaleString("pt-BR", { minimumFractionDigits: c, maximumFractionDigits: c }), vezes = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const bloco = (estado, i = 3) => `<svg viewBox="0 0 100 100" aria-hidden="true">${Blocos.um(estado, 0, 0, 100, i)}</svg>`;
  $("#marca").innerHTML = Blocos.marca();

  // a decisão
  { const nota = $("#nota"), volta = $("#volta"), grade = $(".clientes"), colunas = $(".colunas"), C = D.cortes, TETO = Math.max(...C.map((c) => c.evitada)), PISO = Math.min(...C.map((c) => c.evitada - c.perdida)), alto = TETO - PISO;
    // 100 clientes da maior nota para a menor; quem não paga fica espalhado dentro de cada faixa, na quantidade certa
    const ruins = new Set(); let ja = 0, de = 0; for (const c of [...C].reverse().concat({ aprova: 100, naoPagam: D.semCorte })) { const n = c.naoPagam - ja, l = c.aprova - de; for (let k = 0; k < n; k++) ruins.add(de + Math.min(l - 1, Math.floor((k + .25 + .5 * Blocos.sorteio(de + k, 3)) * l / n))); ja = c.naoPagam; de = c.aprova; }
    grade.innerHTML = vezes(100, () => "<div></div>"); const casas = [...grade.children], atual = [];
    colunas.style.setProperty("--zero", TETO / alto * 100 + "%");
    colunas.innerHTML = C.map((c, i) => `<button type="button" data-i="${i + 1}"><span class="area"><i></i><b></b></span><small>Nota ${c.corte}</small></button>`).join(""); const botoes = [...colunas.children];
    const dinheiro = (v) => (Math.abs(v) < .1 ? "zero a zero" : `${v > 0 ? "ganha" : "perde"} ${br(Math.abs(v), 1).replace(",0", "")} ${Math.abs(v) < 1.95 ? "milhão" : "milhões"} de reais`);
    const contar = () => { const c = C[nota.value - 1], v = +volta.value, saldo = (x) => x.evitada - x.perdida * (1 - v / 10), aprova = c?.aprova ?? 100, naoPagam = c?.naoPagam ?? D.semCorte, recusa = 100 - aprova, voltam = c ? Math.round(c.bonsRecusados * v / 10) : 0;
      let faltam = voltam; casas.forEach((e, i) => { const s = i < aprova ? (ruins.has(i) ? "errada" : "certa") : !ruins.has(i) && faltam-- > 0 ? "parcial" : "nao_soube"; if (atual[i] !== s) { atual[i] = s; e.innerHTML = bloco(s, i); } });
      const dita = c ? String(c.corte) : "Nenhuma"; $("#nota-dita").textContent = dita; nota.setAttribute("aria-valuetext", dita); nota.style.setProperty("--ate", nota.value / 5 * 100 + "%");
      $("#volta-dita").textContent = `${v} de 10`; volta.setAttribute("aria-valuetext", `${v} de 10`); volta.style.setProperty("--ate", v * 10 + "%");
      $(".chave").innerHTML = [["certa", aprova - naoPagam, "pagam"], ["errada", naoPagam, "não pagam"], ["nao_soube", recusa - voltam, "recusados"], ["parcial", voltam, "recusados que voltam"]].filter(([, n]) => n).map(([s, n, t]) => `<span>${bloco(s)}${n} ${t}</span>`).join("");
      grade.setAttribute("aria-label", `De cada 100 clientes, ${aprova - naoPagam} são aprovados e pagam, ${naoPagam} são aprovados e não pagam e ${recusa} são recusados${voltam ? `, e ${voltam} deles voltam com outra oferta` : ""}.`);
      $(".resultado:not(.melhor)").innerHTML = !c ? `Sem nota mínima, a operadora aprova todo mundo, e <b>${naoPagam} de cada 100 clientes não pagam</b> a primeira fatura.`
        : `A operadora aprova ${aprova} de cada 100 clientes, e ${naoPagam} deles não pagam. Entre os ${recusa} recusados, ${c.bonsRecusados} pagariam${voltam ? `, e ${voltam} ${voltam > 1 ? "voltam" : "volta"} com outra oferta` : ""}. Comparando com aprovar todo mundo, ela <b>${Math.abs(saldo(c)) < .1 ? "fica no zero a zero" : dinheiro(saldo(c))}</b>.`;
      const melhor = C.reduce((a, b) => (saldo(b) > saldo(a) ? b : a));
      $(".melhor").innerHTML = `Se ${v === 0 ? "ninguém" : v === 10 ? "todos eles" : `${v} de cada 10`} ${v > 1 ? "voltarem" : "voltar"}, a nota mínima que mais rende é <b>${melhor.corte}</b>, e a operadora ${dinheiro(saldo(melhor))}.`;
      botoes.forEach((b, i) => { const s = saldo(C[i]), zerou = Math.abs(s) < .1; b.className = (s < 0 ? "perde" : "") + (C[i] === melhor ? " vence" : ""); b.setAttribute("aria-pressed", C[i] === c); b.setAttribute("aria-label", `Nota mínima ${C[i].corte}: ${dinheiro(s)}`);
        b.style.setProperty("--topo", (s < 0 ? TETO : TETO - s) / alto * 100 + "%"); b.style.setProperty("--alto", Math.abs(s) / alto * 100 + "%"); $("b", b).textContent = zerou ? "0" : (s > 0 ? "+" : "−") + br(Math.abs(s), 1); }); };
    nota.addEventListener("input", contar); volta.addEventListener("input", contar); colunas.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { nota.value = b.dataset.i; contar(); } }); contar(); }

  // o caminho
  { const palco = $(".palco"), cenas = $$(".cena"), paradas = $$(".paradas li"), estreita = matchMedia("(max-width: 60rem)"), grupo = ([n, t, c = ""]) => `<div class="grupo ${c}"><p><b>${n} milhões</b> de ${t}</p><div class="grade">${vezes(n, () => "<i></i>")}</div></div>`;
    $(".registros").innerHTML = `<div>${grupo([100, "recargas", "recargas"])}</div><div>${[[32, "faturas"], [22, "pagamentos"], [9, "cadastro e crédito"]].map(grupo).join("")}</div>`;
    const TIPO = ["fraca", "saiu", "ficou"], qtd = TIPO.map((_, t) => [...D.variaveis].filter((x) => +x === t).length);
    $(".variaveis").innerHTML = `<div class="grade">${[...D.variaveis].map((t, i) => `<i class="${TIPO[t]}" style="--quando:${(t === "0" ? .1 + (D.variaveis.length - i) * .002 : t === "1" ? .8 + i * .002 : 1.3 + i * .002).toFixed(3)}s"></i>`).join("")}</div><p class="conta-dela"><span class="antes-dela">357 variáveis, da mais forte para a mais fraca</span><span class="fraca"><em></em>${qtd[0]} quase não ajudam</span><span class="saiu"><em></em>${qtd[1]} repetem outra, sobram ou mudam demais</span><span class="ficou"><em></em>${qtd[2]} ficaram</span></p>`;
    $(".modelos").innerHTML = D.modelos.map((m, i, l) => `<div class="linha ${i === l.length - 1 ? "final" : i > 1 ? "entra" : ""}" style="--i:${i}"><span>${m.nome}</span><b>${br(m.ks, 3)}</b><div class="trilha"><i style="width:${m.ks / .4 * 100}%"></i></div></div>`).join("");
    $(".faixas").innerHTML = D.faixas.map((f) => `<div><b>${f.naoPagam} de 100</b><span>${f.nome}</span><div class="grade">${vezes(100, (i) => `<i${i >= 100 - f.naoPagam ? ' class="x"' : ""}></i>`)}</div></div>`).join("");
    let atual = -1, pedido = 0;
    const parar = (n) => { if (n === atual) return; atual = n; const nome = paradas[n].dataset.cena; paradas.forEach((p, i) => p.classList.toggle("agora", i === n)); cenas.forEach((c) => c.classList.toggle("agora", c.dataset.cena.split(" ").includes(nome))); $(".variaveis").classList.toggle("filtrada", n >= 2); };
    const qual = () => { pedido = 0; const linha = estreita.matches ? palco.getBoundingClientRect().bottom + innerHeight * .2 : innerHeight / 2; let n = 0; paradas.forEach((p, i) => { if (p.getBoundingClientRect().top <= linha) n = i; }); parar(n); };
    addEventListener("scroll", () => { pedido ||= requestAnimationFrame(qual); }, { passive: true }); addEventListener("resize", qual); qual(); }

  // quanto cada fonte somou
  $(".fontes").innerHTML = D.fontes.map((f, i) => `<div${f.nome.includes("recarga") ? ' class="vence"' : ""}><span>${f.nome}</span><span class="trilha"><i style="--de:${f.de / .36 * 100}%;--tem:${(f.ate - f.de) / .36 * 100}%"></i></span><b>${i ? "+" : ""}${br(f.ate - f.de, 3)}</b></div>`).join("") + `<div><span>KS com todas as fontes</span><span class="trilha"><i style="--de:0%;--tem:${D.fontes.at(-1).ate / .36 * 100}%"></i></span><b>${br(D.fontes.at(-1).ate, 3)}</b></div>`;
})();
