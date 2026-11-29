/* START M.A ELÉTRICA — Calculadora de consumo + comparação de equipamentos
   Executada inteiramente no navegador, sem API ou banco de dados. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const form = $('calc-form');
  if (!form) return;
  const campos = {
    potencia: $('potencia'), horas: $('horas'), dias: $('dias'), tarifa: $('tarifa'),
  };
  const resultadoKwh = $('resultado-kwh');
  const resultadoValor = $('resultado-valor');
  const btnCalcular = $('btn-calcular');
  const btnAdicionar = $('btn-adicionar');
  const preset = $('preset');
  const nomeEquipamento = $('nome-equipamento');
  const tbody = $('itens-equipamentos');
  const tabela = $('tabela-equipamentos');
  const totalComparativo = $('total-comparativo');
  const listaVazia = $('lista-vazia');
  const btnLimparLista = $('btn-limpar-lista');
  const totalKwh = $('total-kwh');
  const totalReais = $('total-reais');
  if (![...Object.values(campos), resultadoKwh, resultadoValor, btnCalcular, btnAdicionar, preset, nomeEquipamento, tbody, tabela, totalComparativo, listaVazia, btnLimparLista, totalKwh, totalReais].every(Boolean)) {
    console.error('Calculadora: elementos obrigatórios ausentes.');
    return;
  }
  form.noValidate = true;
  const formatKwh = n => new Intl.NumberFormat('pt-BR', {minimumFractionDigits:2,maximumFractionDigits:3}).format(n) + ' kWh';
  const formatBrl = n => new Intl.NumberFormat('pt-BR', {style:'currency',currency:'BRL'}).format(n);
  const erro = document.createElement('p');
  erro.id = 'erro-calculadora'; erro.className = 'field-help'; erro.setAttribute('role', 'alert');
  erro.style.color = '#b51e30'; erro.style.fontWeight='700'; erro.hidden=true;
  btnCalcular.insertAdjacentElement('beforebegin',erro);
  const equipamentos = [];
  function avisar(mensagem, campo) {
    erro.textContent = mensagem; erro.hidden = false;
    if (campo) { campo.setAttribute('aria-invalid','true'); campo.focus(); }
  }
  function limparErro() {
    erro.hidden = true; erro.textContent = '';
    Object.values(campos).forEach(el=>el.removeAttribute('aria-invalid'));
  }
  function limparResultado() { resultadoKwh.textContent='— kWh'; resultadoValor.textContent='—'; }
  function valores(validacaoVisivel) {
    const dados = {};
    const regras = [
      ['potencia', n=>n>0 && n<=1000000, 'Potência deve ser maior que zero e até 1.000.000 W.'],
      ['horas', n=>n>=0 && n<=24, 'Horas por dia devem estar entre 0 e 24.'],
      ['dias', n=>Number.isInteger(n) && n>=1 && n<=31, 'Dias de uso devem ser um inteiro entre 1 e 31.'],
      ['tarifa', n=>n>=0 && n<=1000, 'A tarifa deve ser um valor entre R$ 0 e R$ 1.000 por kWh.'],
    ];
    for (const [id, verificar, mensagem] of regras) {
      const campo=campos[id], valor=campo.valueAsNumber;
      if (campo.value.trim()==='' || campo.validity.badInput || !Number.isFinite(valor) || !verificar(valor)) {
        if (validacaoVisivel) avisar(mensagem,campo);
        return null;
      }
      dados[id]=valor;
    }
    return dados;
  }
  function calcular(mostrarErros=false) {
    limparErro();
    const d = valores(mostrarErros);
    if (!d) { limparResultado(); return null; }
    const kwh = d.potencia / 1000 * d.horas * d.dias;
    const custo = kwh * d.tarifa;
    if (!Number.isFinite(kwh) || !Number.isFinite(custo)) {
      limparResultado(); if (mostrarErros) avisar('Valores grandes demais. Revise os campos.');
      return null;
    }
    resultadoKwh.textContent = formatKwh(kwh);
    resultadoValor.textContent = formatBrl(custo);
    return {kwh,custo};
  }
  function renderizarLista() {
    tbody.replaceChildren();
    const existe=equipamentos.length>0;
    tabela.hidden=!existe; totalComparativo.hidden=!existe; listaVazia.hidden=existe;
    let somaKwh=0, somaCusto=0;
    for (let i=0;i<equipamentos.length;i++) {
      const equip=equipamentos[i]; somaKwh+=equip.kwh; somaCusto+=equip.custo;
      const tr=document.createElement('tr');
      const tdNome=document.createElement('td'); tdNome.textContent=equip.nome;
      const tdKwh=document.createElement('td');tdKwh.textContent=formatKwh(equip.kwh);
      const tdValor=document.createElement('td');tdValor.textContent=formatBrl(equip.custo);
      const tdRemover=document.createElement('td');
      const btn=document.createElement('button');btn.type='button';btn.className='remove-equipment';btn.textContent='Remover';btn.setAttribute('aria-label',`Remover ${equip.nome}`);
      btn.addEventListener('click',()=>{equipamentos.splice(i,1);renderizarLista();});
      tdRemover.appendChild(btn);tr.append(tdNome,tdKwh,tdValor,tdRemover);tbody.appendChild(tr);
    }
    totalKwh.textContent=formatKwh(somaKwh); totalReais.textContent=formatBrl(somaCusto);
  }
  form.addEventListener('submit',ev=>{ev.preventDefault();calcular(true);});
  Object.values(campos).forEach(campo=>{
    campo.addEventListener('input',()=>calcular(false));
    campo.addEventListener('change',()=>calcular(false));
  });
  preset.addEventListener('change',()=>{
    if(preset.value) { campos.potencia.value=preset.value; calcular(false); }
  });
  btnAdicionar.addEventListener('click',()=>{
    const calc=calcular(true);if(!calc)return;
    if(equipamentos.length>=15){avisar('Limite de 15 equipamentos. Remova algum para adicionar outro.');return;}
    const nome=nomeEquipamento.value.trim().slice(0,60) || (preset.selectedIndex>0 ? preset.options[preset.selectedIndex].text.split(' (')[0] : `Equipamento ${equipamentos.length+1}`);
    equipamentos.push({nome,...calc});renderizarLista();
    nomeEquipamento.value='';
    btnAdicionar.textContent='Adicionado ✓';
    window.setTimeout(()=>{btnAdicionar.textContent='Adicionar à comparação +';},1200);
  });
  btnLimparLista.addEventListener('click',()=>{equipamentos.length=0;renderizarLista();});
  calcular(false);
})();
