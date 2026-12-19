// Dados 100% inventados para a demonstração. Nenhum nome, NIF ou valor real.
(function(){
  let s=20261205; const rnd=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff;};
  const R=(a,b)=>Math.round((a+rnd()*(b-a))*100)/100;
  const p2=n=>String(n).padStart(2,'0');
  const iso=(y,m,d)=>`${y}-${p2(m)}-${p2(d)}`;
  const HOJE=new Date(); const hy=HOJE.getFullYear(), hm=HOJE.getMonth()+1, hd=HOJE.getDate();
  const hojeISO=iso(hy,hm,hd);
  const C1='11111111-1111-4111-8111-111111111111', C2='22222222-2222-4222-8222-222222222222';
  const db={};
  db.caixa_clinicas=[{id:C1,nome:'Clínica do Rio'},{id:C2,nome:'Clínica da Praça'}];
  db.caixa_medicos=[
    {id:'m1',nome:'Dra. Marta Fictícia',clinica_id:C1,pct_geral:0.4,pct_orto:0.5,tem_ortodontia:true,ativo:true},
    {id:'m2',nome:'Dr. Rui Exemplo',clinica_id:C1,pct_geral:0.4,ativo:true},
    {id:'m3',nome:'Dra. Sofia Modelo',clinica_id:C2,pct_geral:0.4,tem_protese:true,ativo:true},
    {id:'m4',nome:'Dr. Tiago Demo',clinica_id:C2,pct_geral:0.35,ativo:true}];
  // folhas de caixa: do início do ano até ontem, dias úteis
  db.caixa_folhas=[]; db.caixa_liquidacoes=[]; db.caixa_depositos=[]; let fid=1, lid=1;
  for(let m=1;m<=hm;m++){const nd=new Date(hy,m,0).getDate();
    for(let d=1;d<=nd;d++){const dt=new Date(hy,m-1,d);if(dt>=new Date(hy,hm-1,hd))break;const w=dt.getDay();if(w===0)continue;
      for(const c of [C1,C2]){const k=w===6?0.45:1;
        const num=Math.round(R(150,520)*k),mb=Math.round(R(600,1700)*k),ch=rnd()<0.12?45:0,tb=rnd()<0.3?Math.round(R(50,250)):0,out=tb+ch;
        const id=fid++;db.caixa_folhas.push({id,clinica_id:c,data:iso(hy,m,d),total_numerario:num,total_mb:mb,mb_real:mb,total_cheque:ch,total_outros:out,total_divida:0,total_geral:num+mb+ch+out});
        db.caixa_liquidacoes.push({id:lid++,clinica_id:c,data_liq:iso(hy,m,d),categoria:'clinico',meio:'mb',valor:mb,documento_ref:'FR A/'+(1000+id)});
        db.caixa_liquidacoes.push({id:lid++,clinica_id:c,data_liq:iso(hy,m,d),categoria:'clinico',meio:'numerario',valor:Math.round(num*0.97),documento_ref:'FR A/'+(5000+id)});
        if(tb)db.caixa_liquidacoes.push({id:lid++,clinica_id:c,data_liq:iso(hy,m,d),categoria:'clinico',meio:'tb',valor:tb,documento_ref:'FR A/'+(9000+id)});
        if(w===5)db.caixa_depositos.push({id:id,clinica_id:c,data:iso(hy,m,d),valor:Math.round(num*4),meio:'numerario',descricao:'Depósito semanal'});
      }}}
  db.caixa_recebimentos=[];db.caixa_extra=[];db.caixa_exames=[];db.caixa_exames_alias=[];db.caixa_medicos_lanc=[];
  // contas mensais dos médicos (valores inventados)
  let mlid=1;for(let m=1;m<hm;m++){const mes=iso(hy,m,1);
    db.caixa_medicos_lanc.push({id:mlid++,medico_id:'m1',mes,total_faturado:R(8500,11500),faturado_ortodontia:R(2600,3600),lab_protese:R(450,800),lab_ortodontia:R(300,520),branqueamentos:R(60,180),exames:R(120,260),c04:0,outros:0,salario:1200,
      custos:m===hm-1?{protese:[{pac:'Paciente A. S.',desc:'Coroa cerâmica',v:620,custo:185},{pac:'Paciente J. M.',desc:'Prótese parcial',v:890,custo:240},{pac:'Paciente L. F.',desc:'Coroa zircónia',v:680,custo:210}],
        branq:[{pac:'Paciente R. C.',desc:'Branqueamento',v:250,custo:65}],orto:[{pac:'Paciente T. N.',desc:'Aparelho fixo',v:1400,custo:260},{pac:'Paciente M. P.',desc:'Goteira',v:350,custo:95}]}:null});
    db.caixa_medicos_lanc.push({id:mlid++,medico_id:'m2',mes,total_faturado:R(6000,8500),exames:R(90,200),outros:R(0,120)});
    db.caixa_medicos_lanc.push({id:mlid++,medico_id:'m3',mes,total_faturado:R(7000,9500),lab_protese:R(500,900),branqueamentos:R(50,150),exames:R(100,220),salario:0});
    db.caixa_medicos_lanc.push({id:mlid++,medico_id:'m4',mes,total_faturado:R(5000,7500),exames:R(80,180),outros:R(0,90)});}
  db.caixa_docs=[];let did=1;const DU='00000000-0000-0000-0000-000000000demo';[[1,'Contrato de trabalho','2019-03-01'],[2,'Contrato de trabalho','2021-09-15'],[2,'Adenda / renovação','2024-09-15']].forEach(([fid,desc,dt],i)=>db.caixa_docs.push({id:'d0c00000-0000-4000-8000-00000000000'+(i+1),tipo:'func_doc',clinica_id:null,data:dt,descricao:desc,path:`${DU}/funcionarios/${fid}/contrato_${i+1}.pdf`,filename:`${desc.split(' ')[0]}_${fid}.pdf`,mime:'application/pdf'}));for(let m=1;m<hm;m++)['Santander','CGD'].forEach(b=>{if(b==='CGD'&&m===hm-1)return;db.caixa_docs.push({id:did++,tipo:'extrato',descricao:b,data:iso(hy,m,1),path:`demo/extratos/${b}-${m}.pdf`,filename:`Extrato ${b} ${p2(m)}-${hy}.pdf`});});
  // Arquivo (v19/12): pastas e documentos inventados
  (function(){const P=[
    {nome:'Urbaser',slug:'urbaser',por_clinica:true,palavras:['urbaser|ambimed','dosimetr'],cats:['Guia de envio de dosímetros','Relatório trimestral de dosimetria','Outro']},
    {nome:'Contratos',slug:'contratos',por_clinica:false,palavras:['contrato'],cats:['Contrato de prestação de serviços','Contrato de arrendamento','Outro']},
    {nome:'Certificados e licenças',slug:'certificados-e-licencas',por_clinica:true,palavras:['certificado|licenca|alvara'],cats:['Licença de funcionamento','Certificado de equipamento','Outro']},
    {nome:'Manutenção de equipamentos',slug:'manutencao-de-equipamentos',por_clinica:true,palavras:['manutencao|assistencia tecnica'],cats:['Relatório de manutenção','Orçamento','Outro']},
    {nome:'Seguros e sinistros',slug:'seguros-e-sinistros',por_clinica:false,palavras:['sinistro|participacao'],cats:['Participação','Correspondência','Outro']}];
  let n=0;const U=()=>'a7c00000-0000-4000-8000-'+String(++n).padStart(12,'0');
  P.forEach(p=>db.caixa_docs.push({id:U(),tipo:'arq_pasta',clinica_id:null,data:iso(hy,1,2),descricao:JSON.stringify(p),filename:p.nome,path:''}));
  const md=(k)=>{const d=new Date(hy,hm-1,hd-k);return iso(d.getFullYear(),d.getMonth()+1,d.getDate());};
  const A=(slug,cl,dt,desc,fn)=>{const id=U();db.caixa_docs.push({id,tipo:'arq_doc',clinica_id:cl,data:dt,descricao:desc,path:`${DU}/arquivo/${slug}/${id}_${fn}`,filename:fn,mime:'application/pdf'});};
  A('urbaser',C1,md(23),'Guia de envio de dosímetros','guia_dosimetros_rio.pdf');
  A('urbaser',C2,md(23),'Guia de envio de dosímetros','guia_dosimetros_praca.pdf');
  A('urbaser',C1,md(80),'Relatório trimestral de dosimetria (3.º trimestre)','relatorio_dosimetria_T3_rio.pdf');
  A('urbaser',C2,md(80),'Relatório trimestral de dosimetria (3.º trimestre)','relatorio_dosimetria_T3_praca.pdf');
  A('urbaser',C1,md(170),'Relatório trimestral de dosimetria (2.º trimestre)','relatorio_dosimetria_T2_rio.pdf');
  A('contratos',null,iso(hy-2,3,1),'Contrato de arrendamento · Clínica do Rio','contrato_arrendamento_rio.pdf');
  A('contratos',null,iso(hy-1,6,15),'Contrato de prestação de serviços · Software Clínico Fictício','contrato_software.pdf');
  A('contratos',null,md(40),'Contrato de manutenção · Equipamentos Demo, Lda','contrato_manutencao.pdf');
  A('certificados-e-licencas',C1,iso(hy-3,9,10),'Licença de funcionamento','licenca_rio.pdf');
  A('certificados-e-licencas',C2,iso(hy-1,4,22),'Licença de funcionamento','licenca_praca.pdf');
  A('certificados-e-licencas',C2,md(60),'Certificado de controlo de qualidade do raio-X','certificado_rx_praca.pdf');
  A('manutencao-de-equipamentos',C1,md(12),'Relatório de manutenção · autoclave','manutencao_autoclave_rio.pdf');
  A('manutencao-de-equipamentos',C2,md(95),'Relatório de manutenção · compressor','manutencao_compressor_praca.pdf');
  A('seguros-e-sinistros',null,iso(hy-1,11,3),'Participação de sinistro · infiltração (exemplo)','participacao_sinistro.pdf');
  const E=(dt,fn)=>{const id=U();db.caixa_docs.push({id,tipo:'arq_entrada',clinica_id:null,data:dt,descricao:fn.replace(/\.[a-z]+$/,''),path:`${DU}/arquivo/_entrada/${id}_${fn}`,filename:fn,mime:'application/pdf'});};
  E(md(1),'Digitalização 0412.pdf');E(md(2),'Carta da Câmara Municipal.pdf');E(md(4),'Orçamento cadeira nova.pdf');
  })();
  db.caixa_dias_fechados=[];db.caixa_lembretes_disp=[];db.caixa_bancos_regras=[];db.comprovativos=[];
  // funcionários (nomes inventados)
  const F=[['Ana Ribeiro Matos','Assistente dentária',C1,'2019-03-01',1180],['Bruno Carvalho Lopes','Higienista oral',C1,'2021-09-15',1350],
    ['Catarina Sousa Neves','Rececionista',C1,'2018-01-08',1050],['Diana Ferreira Pinto','Assistente dentária',C2,'2022-05-02',1120],
    ['Eduardo Martins Costa','Rececionista',C2,'2020-11-02',1050],['Filipa Gomes Rocha','Assistente dentária',C2,'2026-02-02',1100]];
  db.caixa_funcionarios=F.map(([nome,funcao,cl,adm],i)=>({id:i+1,nome,funcao,clinica_id:cl,data_admissao:adm,ativo:true,dias_ferias:22,tipo_contrato:'Sem termo',
    email:nome.split(' ')[0].toLowerCase()+'@exemplo.pt',telefone:'910 000 00'+i,morada:'Rua Fictícia, '+(10+i)+', 0000-000 Exemplo',nif:null,niss:null,iban:null,notas:null}));
  // férias
  db.caixa_ferias=[];let frid=1;const addF=(f,m,d1,d2,tipo)=>{for(let d=d1;d<=d2;d++){const w=new Date(hy,m-1,d).getDay();if(w===0||w===6)continue;db.caixa_ferias.push({id:frid++,funcionario_id:f,data:iso(hy,m,d),tipo,meio_dia:false});}};
  [[1,8,3,21],[2,7,13,31],[3,8,17,28],[4,7,1,14],[5,8,10,24],[6,9,1,5]].forEach(([f,m,a,b])=>addF(f,m,a,b,'gozado'));
  [[1,12,22,31],[2,12,15,19],[3,12,26,31],[4,12,28,31],[5,12,9,12],[6,12,22,24]].forEach(([f,m,a,b])=>{addF(f,m,a,b,'previsto');});
  addF(5,12,2,4,'gozado');addF(2,12,1,2,'gozado');
  db.caixa_ferias_anos=[];
  // recibos de vencimento (jan → mês anterior)
  db.caixa_recibos_venc=[];let rvid=1;
  for(let m=1;m<hm;m++)F.forEach(([nome,funcao,cl,adm,base],i)=>{if(adm>iso(hy,m,31))return;
    const sa=Math.round(10.2*22*100)/100, sf=m===7?base:0, sn=m===11?base:0, ab=base+sa+sf+sn;
    const tsu=Math.round((base+sf+sn)*0.11*100)/100, irs=Math.round((base+sf+sn)*0.085*100)/100, desc=tsu+irs, liq=Math.round((ab-desc)*100)/100;
    const te=Math.round((base+sf+sn)*0.2375*100)/100;
    db.caixa_recibos_venc.push({id:rvid++,funcionario_id:i+1,ano:hy,mes:m,tipo:'Mensal',categoria:funcao,retrib_mensal:base,horas_semana:40,vencimento:base,sub_alimentacao:sa,sub_ferias:sf,sub_natal:sn,
      diuturnidades:0,outros_abonos:0,total_abonos:ab,tsu_trab:tsu,irs,outros_descontos:0,total_descontos:desc,liquido:liq,vale_refeicao:sa,a_transferir:Math.round((liq-sa)*100)/100,tsu_empresa:te,custo_total:Math.round((ab+te)*100)/100,
      linhas:[{cod:'001',desc:'Vencimento base',abono:base},{cod:'010',desc:'Subsídio de alimentação',abono:sa},{cod:'900',desc:'Segurança Social',desconto:tsu},{cod:'910',desc:'IRS',desconto:irs}],
      doc_path:`demo/recibos/${hy}-${p2(m)}.pdf`,doc_pagina:i+1});});
  // financiamentos
  db.financiamentos=[];db.prestacoes=[];
  const FIN=[[1,'Cadeira dentária','Leasing Exemplo, SA','LX-48213',42000,'2024-03-10',60,0.055],[2,'Equipamento de raio-X','Banco Fictício','BF-77120',28000,'2025-01-15',48,0.06],
    [3,'Obras Clínica da Praça','Banco Modelo','BM-30981',60000,'2023-06-05',84,0.045],[4,'Viatura','Financeira Demo','FD-11007',18000,'2021-02-20',48,0.07]];
  FIN.forEach(([id,nome,ent,num,val,ini,n,tx])=>{const i=tx/12,pm=Math.round(val*i/(1-Math.pow(1+i,-n))*100)/100;let cap=val;const [y,m,d]=ini.split('-').map(Number);let fim='';
    for(let k=1;k<=n;k++){const ju=Math.round(cap*i*100)/100,ca=Math.round((pm-ju)*100)/100;cap=Math.max(0,Math.round((cap-ca)*100)/100);const dt=new Date(y,m-1+k,d);fim=iso(dt.getFullYear(),dt.getMonth()+1,dt.getDate());
      db.prestacoes.push({financiamento_id:id,num_prestacao:k,data_vencimento:fim,valor_total:pm,capital:ca,juros:ju,capital_final:cap});}
    db.financiamentos.push({id,nome,entidade:ent,num_contrato:num,valor_total:val,prestacao_mensal:pm,data_inicio:ini,data_fim:fim,ativo:id!==4});});
  // movimentos bancários do ano
  db.caixa_bancos_mov=[];let bid=1;const mv=(banco,dt,descricao,valor,categoria,entidade)=>db.caixa_bancos_mov.push({id:bid++,banco,data:dt,data_valor:dt,descricao,valor:Math.round(valor*100)/100,saldo:null,categoria,entidade:entidade||null,chave:'k'+bid});
  const ultMov=new Date(hy,hm-1,hd-2);
  for(let m=1;m<=hm;m++){const nd=new Date(hy,m,0).getDate();
    for(let d=1;d<=nd;d++){const dt=new Date(hy,m-1,d);if(dt>ultMov)break;const w=dt.getDay();if(w===0||w===6)continue;const D=iso(hy,m,d);
      mv('CGD',D,'TPA VENDAS CLINICA RIO',R(500,1500),'tpa','Multibanco');mv('Santander',D,'TPA VENDAS CLINICA PRACA',R(450,1400),'tpa','Multibanco');
      if(d%5===0)mv('CGD',D,'DEPOSITO NUMERARIO',R(600,1800),'dep_numerario');
      if(d%7===3)mv('Santander',D,'TRF PACIENTE '+(100+d),R(60,450),'tb_pacientes');}
    const D=d=>iso(hy,m,Math.min(d,nd)); if(new Date(hy,m-1,8)>ultMov)continue;
    mv('CGD',D(2),'RENDA LOJA RUA DO RIO',-1500,'rendas','Imobiliária Exemplo');mv('Santander',D(2),'RENDA LOJA PRACA',-1300,'rendas','Imobiliária Exemplo');
    mv('CGD',D(6),'LABORATORIO PROTESE DEMO',-R(1800,3200),'laboratorio','Laboratório Demo');mv('Santander',D(6),'MATERIAL CLINICO EXEMPLO',-R(900,1900),'material','Dental Exemplo, Lda');
    mv('CGD',D(7),'EDP COMERCIAL',-R(180,320),'energia','Eletricidade');mv('CGD',D(7),'TELECOM EXEMPLO',-89.9,'comunicacoes','Telecom Exemplo');
    mv('CGD',D(1),'MANUT CONTA',-7.8,'banco','CGD');mv('Santander',D(1),'COMISSAO TPA',-R(40,90),'banco','Santander');
    FIN.forEach(([id,nome,ent,num,val,ini])=>{if(id===4)return;const p=db.prestacoes.find(x=>x.financiamento_id===id&&x.data_vencimento.slice(0,7)===`${hy}-${p2(m)}`);if(p&&new Date(p.data_vencimento)<=ultMov)mv(id===3?'Santander':'CGD',p.data_vencimento,'DEB DIRECTO '+num.replace('-','')+' '+ent.toUpperCase(),-p.valor_total,'financiamento',nome);});
    if(m<hm){db.caixa_recibos_venc.filter(r=>r.mes===m).forEach(r=>{const f=db.caixa_funcionarios[r.funcionario_id-1];mv(f.clinica_id===C1?'CGD':'Santander',D(28),'TRF SALARIO '+f.nome.toUpperCase(),-r.a_transferir,'salarios',f.nome);});
      mv('CGD',D(20),'INSTITUTO GESTAO FINA SEG SOCIAL',-R(2600,2900),'seg_social','Segurança Social');mv('CGD',D(20),'AT IRS RETENCOES',-R(500,620),'impostos','AT');}
  }
  // no plano da importação, o recibo do mês passado ainda não entrou (é o que se está a juntar)
  if(/s=rv_(lidos|drop)\b/.test(location.hash))db.caixa_recibos_venc=db.caixa_recibos_venc.filter(r=>r.mes!==hm-1);
  // alguns movimentos recentes ainda por classificar
  const ult=iso(ultMov.getFullYear(),ultMov.getMonth()+1,ultMov.getDate());
  mv('CGD',ult,'COMPRA LOJA INFORMATICA EXEMPLO',-149.9,null);mv('Santander',ult,'TRF RECEBIDA SEGURADORA DEMO',320,null);mv('CGD',ult,'PAGAMENTO SERVICOS 21987',-64.5,null);
  // faturas a pagamento
  const addD=n=>{const d=new Date(hy,hm-1,hd+n);return iso(d.getFullYear(),d.getMonth()+1,d.getDate());};
  db.caixa_fornecedores=[{id:1,nif:'000000001',nome:'Dental Exemplo, Lda',prazo_dias:30},{id:2,nif:'000000002',nome:'Laboratório Demo',prazo_dias:15},{id:3,nif:'000000003',nome:'Telecom Exemplo',pagamento_auto:true},{id:4,nif:'000000004',nome:'Software Clínico Fictício',prazo_dias:30}];
  const PG=[['Dental Exemplo, Lda','FT',412.30,-12,-3,'por_pagar'],['Laboratório Demo','FT',1860.00,-9,4,'por_pagar'],['Software Clínico Fictício','FT',98.40,-6,2,'por_pagar'],
    ['Dental Exemplo, Lda','FT',265.75,-2,28,'por_pagar'],['Higiene & Limpeza Demo','FT',184.50,-1,29,'por_pagar'],['Telecom Exemplo','FT',89.90,-3,15,'por_pagar'],
    ['Laboratório Demo','FT',2140.00,-20,-5,'por_confirmar'],['Dental Exemplo, Lda','FT',530.10,-40,-10,'paga'],['Telecom Exemplo','FT',89.90,-33,-18,'paga']];
  db.caixa_pagamentos=PG.map(([forn,tp,tot,dd,dv,est],i)=>({id:i+1,fornecedor:forn,nif:'00000000'+(i%4+1),tipo_doc:tp,numero:`${tp} ${hy}/${120+i*7}`,data:addD(dd),total:tot,vencimento:addD(dv),venc_origem:'30 dias',
    debito_direto:forn==='Telecom Exemplo',estado:est,pago_em:est==='paga'?addD(dv):null,pago_como:est==='paga'?'transferência':null,clinica_id:i%2?C2:C1,ficheiro:`fatura_${i+1}.pdf`,doc_path:`demo/pag/${i+1}.pdf`,arquivado:false,bizdocs_em:est==='paga'?new Date().toISOString():null}));
  window.DEMO_DB=db;
})();
