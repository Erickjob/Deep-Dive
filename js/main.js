const $=s=>document.querySelector(s);
const flow=[["O Contrato","história de usuários"],["Mapeamento de Topologia","planejamento do sprint"],["Imersão Profunda","implementação"],["Varredura contra ICE","testes"],["Recalibração","ajustes"],["Extração e Upload","incremento"],["Debriefing Pós-Missão","retrospectiva"]];
const M=[
["O Contrato","Histórias de usuário","O Fixer entra em contato com o cliente, faz o levantamento das histórias de usuários que serão documentadas, além da avaliação do esforço e valor com o jogo do planejamento para colocar no cyber mural.",["Product Owner","Stakeholders"],["Backlog do produto"],["Jogo do planejamento"]],
["Mapeamento de Topologia","Planejamento do sprint","Antes de conectar na Rede, a equipe analisa a arquitetura do objeto, divide as tarefas e define o plano tático da Sprint.",["Product Owner","Desenvolvedores","Scrum Master"],["Sprint Backlog","Glossário de domínio"],["Planning poker","Metáfora do sistema"]],
["Imersão Profunda","Implementação","É o momento em que os Netrunners & Techs mergulham na arquitetura do sistema para escrever o código, construir interfaces e integrar módulos.",["Desenvolvedores"],["Documentação","Testes unitários"],["Programação em pares","TDD","Daily Scrum","Propriedade coletiva"]],
["Varredura contra ICE","Testes","ICE são as barreiras de integridade do incremento que detectam falhas. Testar o funcionamento e encontrar falhas antes que o sistema quebre em produção.",["ICEbreaker"],["Bugs"],["Teste de integração"]],
["Recalibração","Ajustes","Quando um incremento dá falha ou o sistema superaquece, os Netrunners & Techs recalibram e aplicam correções antes de seguir.",["Desenvolvedores"],["Correções"],["Refatoração"]],
["Extração e Upload","Incremento","É a entrega funcional concluída e implantada em produção — o pacote de dados limpo entregue ao cliente com segurança.",["Desenvolvedores","Product Owner"],["Incremento funcional","Release"],["Entrega contínua"]],
["Debriefing Pós-Missão","Retrospectiva","Após desconectar da Rede, a equipe se reúne no Afterlife para analisar o que funcionou, o que quase queimou o time e como melhorar na próxima Sprint.",["Product Owner","Desenvolvedores","Scrum Master","ICEbreaker"],["Relatório de retrospectiva"],["Retrospectiva"]]];
let cur=0;
function step(i){cur=i;
$('#steps').innerHTML=M.map((m,k)=>`<button class="step${k==i?' on':''}" onclick="step(${k})"><em>0${k+1}</em>${m[0]}</button>`).join('');
$('#bar').style.width=((i+1)/7*100)+'%';
const m=M[i],ch=a=>a.map(x=>`<span class="chip">${x}</span>`).join('');
$('#det').innerHTML=`<div class="top"><h3>${m[0]}</h3><span class="m mono">[${m[1]}]</span></div><p>${m[2]}</p><div class="cols"><div><h4>&gt; Papéis</h4>${ch(m[3])}</div><div><h4>&gt; Artefatos</h4>${ch(m[4])}</div><div><h4>&gt; Práticas</h4>${ch(m[5])}</div></div><div class="nv"><button ${i==0?'disabled':''} onclick="step(${i-1})">&lt; Voltar</button><button class="p" ${i==6?'disabled':''} onclick="step(${i+1})">Próxima etapa &gt;</button></div>`}
step(0);
const R=[["Fixer","Product Owner","FIXER_1377","É o negociador, o atravessador, o articulador: ele conecta quem precisa de um serviço ao grupo dos Netrunners & Techs.",[95,30,25],["Negociação","Código","Testes"],"assets/fixer.jpg","F"],
["Netrunners & Techs","Desenvolvedores","NET_0042","Responsáveis pela implementação do incremento através de ferramentas como cyberdecks e implantes de interface cérebro-computador.",[40,98,70],["Negociação","Código","Testes"],"assets/netrunners_4.jpg","N"],
["Ripperdoc","Scrum Master","RIPPER_0666","Responsável pelo monitoramento dos implantes e do desenvolvimento, assegura que tudo seja seguido conforme as normas do processo.",[75,45,50],["Facilitação","Código","Processo"],"assets/ripperdoc.jpg","R"],
["ICEbreaker","QA / Analista de Testes","ICE_0404","Responsável por liderar os testes, identifica bugs e procura vulnerabilidades no sistema.",[35,60,98],["Negociação","Código","Testes"],"assets/icebreaker.jpg","I"]];
let rs=0;
function selectRole(i){rs=i;const r=R[i];
$('#roles').innerHTML=R.map((x,k)=>`<button class="rc${k==i?' on':''}" data-l="${x[7]}" onclick="selectRole(${k})" type="button"><img src="${x[6]}" alt="${x[0]}"><div><b>${x[0]}</b><span>${x[1]}</span></div></button>`).join('');
$('#pd').innerHTML=`<div class="pic"><img src="${r[6]}" alt="${r[0]}"></div><div style="align-self:center"><div class="mono" style="color:var(--mu)">ID: ${r[2]}</div><h3>${r[0].toUpperCase()}</h3><div class="rl">${r[1]}</div><p style="color:var(--tx);margin:28px 0">${r[3]}</p>${r[4].map((v,k)=>`<div class="st"><div class="l"><span>${r[5][k]}</span><span>${v}%</span></div><div class="t"><i style="width:${v}%"></i></div></div>`).join('')}</div>`}
selectRole(0);
const A=[["backlog_do_produto.txt","Backlog do Produto:","Lista ordenada e priorizada pelo Fixer contém as histórias de usuários, requisitos e melhorias trazidas pelo cliente."],
["backlog_do_sprint.txt","Backlog do Sprint:","Conjunto das histórias de usuários selecionadas para o sprint atual."],
["incremento_funcional.txt","Incremento funcional:","Versão funcional, testada e integrada do sistema, definida pelo Fixer, que soma valor."],
["release.txt","Release:","Sistema oficial, testado e aprovado, pronto para ser implantado e usado pelo cliente."],
["relatório_de_retrospectiva.txt","Relatório de retrospectiva:","Documento gerado no Debriefing Pós-Missão que registra a dinâmica da equipe (eficácia, comunicação, processos e ritmo), apontando o que funcionou, os gargalos e o plano de melhorias para a próxima Sprint."]];
$('#arts').innerHTML=A.map((a,i)=>`<div class="row${i==0?' on':''}"><button onclick="this.parentNode.classList.toggle('on');this.firstElementChild.textContent=this.parentNode.classList.contains('on')?'[-]':'[+]'"><span>${i==0?'[-]':'[+]'}</span>cat ${a[0]}</button><p><b>${a[1]}</b> ${a[2]}</p></div>`).join('');
const Q=[["Quem levanta as histórias de usuário com o cliente?",["Fixer","Netrunners & Techs","Ripperdoc","ICEbreaker"],0],
["Quem lidera os testes e procura vulnerabilidades no sistema?",["Fixer","Ripperdoc","ICEbreaker","Netrunners & Techs"],2],
["Qual prática do XP aparece na Imersão Profunda?",["Planning poker","Programação em pares","Jogo do planejamento","Retrospectiva"],1],
["Onde a equipe se reúne ao final da operação para avaliar os resultados?",["Cyber mural","Cyberdeck","Afterlife","Release"],2]];
let qi=0,sc=0;
function ask(){const q=Q[qi];
$('#quiz').innerHTML=`<small class="mono" style="color:var(--mu)">Pergunta ${qi+1}/${Q.length}</small><h3>${q[0]}</h3><div class="opts">${q[1].map((o,k)=>`<button class="opt" onclick="pick(${k},this)">${o}</button>`).join('')}</div><div class="fb" id="fb"></div>`}
function pick(k,b){const q=Q[qi],bs=document.querySelectorAll('.opt');bs.forEach(x=>x.disabled=true);
bs[q[2]].classList.add('ok');if(k==q[2]){sc++;$('#fb').textContent='> acesso liberado. resposta correta.'}else{b.classList.add('no');$('#fb').textContent='> ICE detectado. resposta incorreta.'}
setTimeout(()=>{qi++;qi<Q.length?ask():end()},1300)}
function end(){$('#quiz').innerHTML=`<small class="mono c">Varredura concluída</small><h3>Você acertou ${sc} de ${Q.length}.</h3><button class="btn b1" onclick="qi=0;sc=0;ask()">Refazer teste</button>`}
ask();