/* =========================================================
   THINGS THAT REMIND ME OF YOU — main.js
   JavaScript puro, sem dependências.
 
   ONDE MEXER (tudo que é "seu" está na seção CONFIG abaixo):
   - TRACKS ........ músicas (arquivos em assets/music/)
   - CHAPTER_TRACK . qual música toca em cada capítulo
   - FLOWERS ....... flores (imagens em assets/flowers/)
   - OBJECTS ....... objetos do capítulo III
   - PHOTOS ........ fotografias e legendas (assets/photos/)
   - LETTERS ....... cartas do capítulo VI
   - FINAL_LETTER .. carta final
   - SECRETS / SURPRISES ... segredinhos e mensagens do modo surpresa
   ========================================================= */
(() => {
'use strict';
 
/* =========================================================
   CONFIG
   ========================================================= */
 
/* ---------- MÚSICAS ----------
   Para ADICIONAR uma música: copie o mp3 para assets/music/ e
   acrescente um bloco novo nesta lista.
   - file:  caminho do mp3
   - cover: (opcional) imagem da capa, ex.: 'assets/music/capa-bloom.jpg'. Vazio = capa gerada.
   - message: mensagem pessoal que aparece quando a música está no toca-discos.
   Confira os artistas e ajuste se precisar. */
const TRACKS = [
  { id:'bloom', title:'Bloom', artist:'The Paper Kites', file:'assets/music/bloom.mp3', cover:'', c1:'#8B354B', c2:'#4B1425',
    message:`essa foi a q abriu tudo. tem uma delicadeza nela q me lembra o jeito q vc chega: devagarinho, e de repente o lugar inteiro tá florescendo.` },
  { id:'until', title:'Until I Found You', artist:'Stephen Sanchez', file:'assets/music/until-i-found-you.mp3', cover:'', c1:'#C58F96', c2:'#6a2a3a',
    message:`essa eh pra quando eu penso em tudo q veio antes de vc. n era ruim, mas tinha um cantinho vazio q eu nem sabia q existia.` },
  { id:'apocalypse', title:'Apocalypse', artist:'Cigarettes After Sex', file:'assets/music/apocalypse.mp3', cover:'', c1:'#3b2a4a', c2:'#16060B',
    message:`se o mundo resolvesse acabar amanhã, eu queria estar olhando pra vc. calma, n eh dramático, eh só um jeito apaixonado de dizer q eu fico bem em qualquer cenário se vc estiver nele.` }
];
 
/* Qual música toca em cada capítulo (número do capítulo -> id da música).
   Capítulos que não estão na lista (3, 4 e 6) mantêm a música que já está tocando.
   No capítulo 4 ela escolhe o disco. */
const CHAPTER_TRACK = { 1:'bloom', 2:'until', 5:'apocalypse', 7:'until' };
 
/* ---------- INTRODUÇÃO (capítulo I) ---------- */
const INTRO_LINES = [
  `oi, minha gata.`,
  `preparei uma coisinha pra vc.`,
  `talvez eu nunca consiga colocar em palavras tudo aquilo que sinto, mas queria tentar mostrar um pouquinho do quanto vc significa pra mim.`,
  `por alguns minutinhos, quero q vc conheça o mundo através dos meus olhos. ou melhor, através de todas as pequenas coisas que me fazem lembrar você.`,
  `espero q goste.`
];
 
/* ---------- FLORES ----------
   Para trocar as imagens: substitua os arquivos em assets/flowers/ (mesmos nomes)
   ou mude o caminho em "img". */
const FLOWERS = [
  { id:'laranjeira', name:'Flor de laranjeira', en:'Orange Blossom', img:'assets/flowers/flor-de-laranjeira.jpg',
    meaning:`delicadeza, pureza, encanto e beleza nos pequenos detalhes`,
    text:`tem algo nas flores de laranjeira que me lembra você. talvez seja essa delicadeza que não precisa fazer esforço algum pra ser bonita. talvez sejam os pequenos detalhes que fazem dela algo tão especial. de qualquer forma, sempre que vejo uma, penso em você.` },
  { id:'peonia', name:'Peônia', en:'Peony', img:'assets/flowers/peonia.jpg',
    meaning:`encanto, carinho, admiração e beleza em cada detalhe`,
    text:`uma peônia parece carregar centenas de pequenos detalhes em uma única flor. acho que é por isso que me lembra você. quanto mais observo, mais coisas bonitas encontro. e, sinceramente, sinto que poderia passar a vida inteira descobrindo novos detalhes seus.` },
  { id:'girassol', name:'Girassol', en:'Sunflower', img:'assets/flowers/girassol.jpg', special:true,
    meaning:`admiração, direção, luz e amor`,
    text:`assim como o girassol segue o sol com seu olhar, eu sigo você. não porque precise de uma direção, mas porque existe algo em você que sempre chama minha atenção. seu sorriso é tão belo quanto a lua, e consegue iluminar até aqueles momentos em que tudo parece mais quietinho. talvez seja isso que mais me encanta: você consegue ser luz sem sequer perceber.`,
    phraseEn:`I don't follow the sun. I follow you.`, phrasePt:`eu não sigo o sol. eu sigo você.` }
];
 
/* ---------- OBJETOS (capítulo III) ----------
   icon: nome de um desenho em ICONS (mais abaixo). */
const OBJECTS = [
  { id:'lua', name:'A lua', desc:`distante e linda`, icon:'moon',
    msg:`às vezes olho pra lua e penso em como gostaria de dividir aquele instante com você. acho bonito como até algo tão distante consegue me lembrar alguém tão importante pra mim.` },
  { id:'estrelas', name:'Estrelas', desc:`bilhões delas`, icon:'stars',
    msg:`talvez existam bilhões de estrelas no céu, mas é engraçado como meus pensamentos sempre encontram um jeito de voltar até você.` },
  { id:'borboletas', name:'Borboletas', desc:`leves, de mansinho`, icon:'butterfly',
    msg:`borboletas me lembram você porque existem coisas que chegam de mansinho e deixam tudo mais bonito. e porque, de vez em quando, só de pensar em você, sinto aquele friozinho bom.` },
  { id:'perfume', name:'Perfume', desc:`dá pra reconhecer de olhos fechados`, icon:'perfume',
    msg:`existem cheiros que a gente reconhece de olhos fechados. e existem pessoas que a gente reconheceria em qualquer lugar. você é uma dessas pessoas pra mim.` },
  { id:'chocolate', name:'Chocolate', desc:`doce do jeito certo`, icon:'chocolate',
    msg:`chocolate me lembra vc pq tem coisas q melhoram o dia sem fazer barulho nenhum. e pq, sendo sincero, vc tem esse talento de deixar tudo um pouquinho mais doce só de chegar.` },
  { id:'livros', name:'Livros', desc:`pra reler sempre`, icon:'book',
    msg:`livros me lembram vc pq vc eh daquelas histórias q eu nunca me canso de ler de novo. toda vez eu acho uma página q tinha passado batido, um detalhe novo, um jeitinho seu q eu ainda n tinha reparado.` },
  { id:'joias', name:'Joias', desc:`brilho quietinho`, icon:'gem',
    msg:`joia de verdade n precisa gritar. brilha quietinha, num canto, e quem sabe olhar percebe. foi assim q eu te percebi. (e sim, aquele colarzinho dourado fica lindo em vc, mas o brilho q eu to falando n eh dele.)` },
  { id:'chuva', name:'Chuva', desc:`o mundo desacelera`, icon:'rain',
    msg:`chuva me lembra vc pq tem dia q o mundo desacelera e a única coisa q eu quero eh um cantinho quentinho do seu lado. se vc fosse um tempo, acho q seria esse: o q faz a gente ficar mais perto.` },
  { id:'ceu', name:'Céu estrelado', desc:`pequenos e com sorte`, icon:'sky',
    msg:`um céu bem estrelado faz a gente se sentir pequeno e, ao mesmo tempo, sortudo por estar vivo pra ver. eh parecido com o q sinto quando penso q, entre tanta gente nesse mundo, fui te encontrar.` },
  { id:'cartas', name:'Cartas', desc:`parei tudo pra pensar em vc`, icon:'letter',
    msg:`escrever carta eh dizer "parei tudo pra pensar em vc". e olha, eu parei, e foi fácil. foi a coisa mais fácil q eu fiz hoje.` },
  { id:'musica', name:'Música', desc:`trilha do pensamento`, icon:'music',
    msg:`tem música q toca e eu automaticamente penso em vc, mesmo q a letra n tenha nada a ver. acho q com o tempo vc virou a trilha sonora dos meus pensamentos.` },
  { id:'flores', name:'Flores', desc:`o lugar fica mais vivo`, icon:'flower',
    msg:`flores me lembram vc o tempo todo. mas a verdade eh q n precisa ter flor por perto: basta vc entrar num lugar q ele já parece mais vivo.` }
];
/* Objetos secretos: aparecem depois de certas interações (ver revealSecretObjects) */
const SECRET_OBJECTS = [
  { id:'cachos', name:'Seus cachos', desc:`achou!`, icon:'curl', after:6,
    msg:`seus cachos. eu podia passar a tarde inteira olhando cada um, cada molinha, cada reflexo roxinho no meio do castanho. eh um dos meus lugares favoritos do mundo pra me perder.` },
  { id:'sorriso', name:'Seu sorriso', desc:`o último segredo`, icon:'smile', after:'all',
    msg:`se eu pudesse guardar uma coisa só num potinho, seria seu sorriso. n pra olhar de vez em quando, mas pra abrir nos dias ruins.` }
];
 
/* ---------- FOTOGRAFIAS (capítulo V) ----------
   Para ADICIONAR uma foto: coloque o arquivo em assets/photos/ e copie um bloco abaixo.
   - file: caminho · caption: legenda manuscrita · text: declaração ao ampliar
   - size: 'lg' | 'md' | 'sm' · rot: inclinação em graus · ar: proporção (ex.: '4/5') · pos: enquadramento (ex.: 'center 20%')
   - heart: true coloca um coraçãozinho escondido na moldura (segredo) */
const PHOTOS = [
  { file:'assets/photos/foto-01.jpg', caption:'a gente ♡', size:'lg', rot:-3, ar:'4/3.4', pos:'center 40%', tape:'gold',
    text:`tem fotos q eu olho e lembro exatamente da sensação: do ombro encostado, da risada sem motivo, de pensar "eu to tão bem aqui". essa eh uma delas.` },
  { file:'assets/photos/foto-02.jpg', caption:'fone roxo e carinha de sapeca', size:'md', rot:3, ar:'4/3.6', pos:'center 35%', tape:'rose', heart:true,
    text:`vc podia me avisar antes de fazer essa cara. eu n tenho defesa nenhuma. fone no ouvido, mundo desligado, e eu aqui ganhando de graça um motivo pra sorrir.` },
  { file:'assets/photos/foto-03.jpg', caption:'meus cachos favoritos', size:'sm', rot:-2, ar:'4/5', pos:'center 40%', tape:'gold',
    text:`olha esses cachinhos. cada molinha com seu jeito, cada reflexo roxinho no meio. eh o tipo de detalhe q só quem olha com carinho percebe. e eu olho.` },
  { file:'assets/photos/foto-04.jpg', caption:'pose de quem sabe o q faz', size:'md', rot:2.5, ar:'4/4.2', pos:'55% 25%', tape:'rose',
    text:`essa língua de fora, esse colarzinho dourado, esse jeito de quem n leva a vida tão a sério. eh disso q eu mais gosto: vc leve, vc sendo vc.` }
  /* ADICIONE MAIS FOTOS AQUI, por exemplo:
  ,{ file:'assets/photos/foto-05.jpg', caption:'legenda', size:'md', rot:-2, ar:'4/5', text:`sua declaração` } */
];
 
/* ---------- CARTAS (capítulo VI) ---------- */
const LETTERS = [
  { id:'miss', label:'Open when you miss me', paras:[
    `oi, minha gata.`,
    `se vc abriu essa carta, eh pq a saudade apertou. e eu queria muito poder aparecer do nada na sua frente agora, só pra ver sua cara de surpresa e ganhar um abraço daqueles apertados.`,
    `mas já q n dá, deixa eu te contar um segredo: eu tbm to com saudade. sempre q a gente fica longe eu me pego olhando pro celular, relembrando uma besteira q vc falou, imaginando o q vc deve estar fazendo. n eh drama, eh só o jeito q meu coração achou de te manter por perto.`,
    `saudade, pra mim, eh a prova de q o q a gente tem eh bom de verdade. ninguém sente falta do q n faz diferença.`,
    `então fecha os olhos um segundinho, lembra do último abraço, e saiba q eu to aqui do outro lado, pensando em vc do mesmo jeito. logo logo a gente se vê. e aí eu compenso tudo.`,
    `com carinho (e um pouquinho de saudade),\nseu bem ♡` ]},
  { id:'sad', label:'Open when you\'re sad', paras:[
    `minha gata,`,
    `primeiro: vem cá. um abraço bem demorado, daqueles sem pressa.`,
    `n sei exatamente o q ta pesando hoje, mas queria q vc soubesse q n precisa explicar nada pra mim. vc n precisa estar bem o tempo todo, n precisa ser forte o tempo todo. tem dia q eh só pra respirar fundo, e tá tudo bem.`,
    `eu sei q vc eh mais forte do q imagina. mas sei tbm q ser forte n significa carregar tudo sozinha. eu to aqui. pra ouvir, pra ficar em silêncio do seu lado, pra fazer vc rir quando vc deixar, ou pra n fazer nada além de ficar.`,
    `essa tristeza vai passar, como toda nuvem passa. e quando passar, o sol vai estar do mesmo jeito: com vc brilhando mais do q qualquer um.`,
    `enquanto isso, eu fico por aqui. sempre.\n\nte amo,\nseu bem ♡` ]},
  { id:'reminder', label:'Open when you need a reminder', paras:[
    `um lembretezinho, só pra caso vc esqueça (vc esquece, eu sei):`,
    `vc eh inteligente, mesmo quando duvida de si. vc eh bonita, e eu nem to falando só de aparência. vc eh gentil de um jeito q n precisa de plateia. vc eh divertida, e tem um humor q me pega desprevenido. vc eh importante, pra mim e pra mais gente do q imagina.`,
    `vc n precisa provar nada pra ninguém pra merecer o q eh bom. já merece. do jeitinho q eh, com os dias bons, os dias estranhos, as manias e tudo.`,
    `e se algum dia a voz na sua cabeça disser o contrário, lembra q eu tenho muito mais motivos pra discordar dela do q ela tem pra te convencer.`,
    `guarda esse papel. relê quantas vezes precisar.\n\nseu bem ♡` ]},
  { id:'sleep', label:'Open when you can\'t sleep', paras:[
    `ei, corujinha.`,
    `se a cabeça n desliga e o sono n vem, senta aqui comigo um pouquinho. imagina q eu to do seu lado, no escuro, falando baixinho. sem pressa.`,
    `o mundo lá fora ta quieto, e todo problema q parece gigante às três da manhã vai ficar bem menor com a luz do dia. pode deixar, eu aposto nisso.`,
    `respira fundo. solta devagar. mais uma vez.`,
    `agora pensa em alguma coisa boa, qualquer uma. um cheirinho de café, uma música q vc gosta, um cobertor quentinho. se n conseguir pensar em nada, pode pensar em mim, q eu sempre penso em vc.`,
    `amanhã a gente resolve o q precisar. hoje, só descansa.`,
    `boa noite, minha gata. sonha bonito.\n\nseu bem ♡` ]},
  { id:'insecure', label:'Open when you feel insecure', paras:[
    `minha gata, escuta com atenção, pq eu vou falar sério.`,
    `eu n sei o q fez vc se sentir assim hoje. pode ter sido um comentário, uma comparação, um espelho num dia ruim. mas eu sei o q eu vejo.`,
    `eu vejo alguém q ilumina o lugar quando chega. alguém com um sorriso q eu gostaria de proteger de tudo. alguém q cuida das pessoas q ama e às vezes esquece de cuidar de si. alguém cheia de detalhes, e cada detalhe eh um motivo a mais pra eu gostar de vc.`,
    `insegurança eh mentirosa. ela mostra seus defeitos em letras gigantes e esconde todo o resto. eu leio o texto inteiro, e acredita: eh lindo.`,
    `vc n precisa ser perfeita pra ser amada. vc já eh amada. inteira, com tudo.`,
    `eu te escolho hoje, e nos dias em q vc n se escolher.\n\nseu bem ♡` ]},
  { id:'smile', label:'Open when you want to smile', paras:[
    `ok, missão: fazer vc sorrir. bora.`,
    `lembra q vc eh a única pessoa q eu conheço q fica bonita até botando a língua pra fora? (eu tenho provas. tenho até arquivo.)`,
    `fiz uma listinha rápida do q me faz sorrir quando penso em vc: seu sorriso (óbvio), seus cachos q n obedecem a ninguém, aquele roxinho escondido no meio deles, seu fone roxo no último volume, e o jeito q vc me faz rir até das minhas próprias piadas ruins.`,
    `se vc ainda n sorriu, relê a parte da língua de fora.`,
    `se sorriu: missão cumprida.\n\nseu bem ♡` ]},
  { id:'because', label:'One letter just because', paras:[
    `sem motivo nenhum.`,
    `n eh aniversário, n eh data especial, ninguém brigou, ninguém viajou. só quis escrever.`,
    `pq às vezes o amor n precisa de ocasião. ele só precisa de um cantinho pra caber, e eu achei esse papel.`,
    `queria só dizer q eu reparo em vc. nas coisas grandes e nas bem pequenininhas. q vc deixa meus dias mais leves sem nem perceber. q eu fico feliz só de saber q vc existe e q, de todos os lugares do mundo, a gente se encontrou nesse.`,
    `obrigado por ser vc.\nponto final.`,
    `(n, eh mentira, tem mais: eu te amo.)\n\nseu bem ♡` ]}
];
/* Carta extra: só aparece depois que ela visita todos os capítulos */
const EXTRA_LETTER = { id:'extra', label:'Só pra quem foi até o fim', paras:[
  `vc visitou cada cantinho desse site. cada capítulo, cada flor, cada coisinha escondida. eu n esperava menos: vc eh do tipo q repara.`,
  `eh exatamente por isso q eu gosto tanto de vc. pq vc olha com atenção, com carinho, sem pressa. e quando alguém olha assim pra gente, a gente se sente enxergado de verdade.`,
  `obrigado por dedicar esse tempinho. n eh só um site: eh o meu jeito de dizer q eu penso em vc o tempo todo, e q n existe tempo mais bem gasto do q esse.`,
  `agora vai lá me dar um abraço. (ou me manda uma mensagem, se eu n estiver por perto.) eu to esperando.\n\nseu bem ♡` ]};
 
/* ---------- CARTA FINAL (capítulo VII) ---------- */
const FINAL_LETTER = [
  `minha gata,`,
  `eu comecei a escrever essa carta umas mil vezes na cabeça, e em nenhuma versão consegui dizer tudo. então desisti de dizer tudo e decidi dizer só o q eh verdade.`,
  `a verdade eh q vc mudou o jeito como eu enxergo as coisas. antes, uma flor era só uma flor, a lua era só a lua. hoje, tudo parece ter um recadinho com o seu nome.`,
  `eu admiro tanta coisa em vc q ia precisar de outro site inteiro. admiro sua personalidade, esse jeitinho de ser q eh só seu. admiro como vc sente as coisas de verdade, como se importa, como leva a vida com uma mistura de força e delicadeza q eu acho raríssima.`,
  `e tem o seu sorriso. n sei se vc faz ideia do tamanho do estrago q ele faz nos meus dias. tem dia q começa torto, e aí vc sorri, e o dia se ajeita sozinho. eh quase injusto.`,
  `mas o q mais me pega eh o simples. eh o silêncio confortável do seu lado. eh uma bobagem qualquer virando a melhor parte da tarde. eh perceber q eu n preciso de um lugar especial, nem de um plano, pq do seu lado qualquer lugar já eh.`,
  `eu quero continuar criando memória com vc. as grandes e, principalmente, as pequenas, q eu já descobri q são as q ficam.`,
  `e quero q vc saiba q merece ser amada do jeito mais bonito possível: com respeito, com paciência, com verdade. merece ser valorizada nos dias de brilho e nos dias de cansaço. se eu puder fazer parte disso, vou dar o meu melhor, todo dia.`,
  `sou muito grato por ter te conhecido. de coração. n sei como seria meu mundo sem esse encontro, e prefiro n descobrir.`,
  `de todas as coisas bonitas que existem nesse mundo, ainda é você que eu escolheria encontrar em cada uma delas.`,
  `eu te amo, minha gata.`,
  `hoje, amanhã e em todos os pequenos momentos que ainda vamos viver.`,
  { sign:true, t:`com todo meu amor,\nseu bem ♡` }
];
 
/* ---------- SEGREDOS (os 5 que ela pode achar explorando) ---------- */
const SECRETS = {
  star:{ title:'uma estrelinha escondida', icon:'stars',
    text:`achou! de todas as estrelas desse site, essa era a mais escondida. mas eu tinha certeza q vc ia encontrar.` },
  brand:{ title:'cinco cliques', icon:'flower',
    text:`cinco cliques no coraçãozinho... vc eh persistente, hein? eh uma das coisas q eu mais gosto em vc. (e pq eu te amo, claro.)` },
  'env-flowers':{ title:'um envelopinho', icon:'letter',
    text:`pssiu. n conta pra ninguém: sempre q vejo flor na rua eu paro um segundinho pra olhar. depois vc aparece nos meus pensamentos e eu sorrio sozinho, no meio da calçada, feito bobo.` },
  'env-objects':{ title:'um envelopinho', icon:'letter',
    text:`lista de coisas q n couberam aqui: café quentinho, domingo sem pressa, janela com chuva, e qualquer lugar com vc.` },
  'heart-frame':{ title:'um coração na moldura', icon:'gem',
    text:`um coração escondido numa moldura, pq vc merece ser guardada assim: com cuidado, num lugar bonito, e bem pertinho do coração.` }
};
const SECRET_TOTAL = Object.keys(SECRETS).length;
 
/* ---------- MODO SURPRESA (botão ✦ lá em cima) ---------- */
const SURPRISES = [
  `vc eh a primeira pessoa em quem eu penso quando acontece alguma coisa boa. e a segunda também. e a terceira.`,
  `se um dia vc duvidar do seu brilho, lembra: eu enxergo ele daqui, de longe, sem esforço nenhum.`,
  `hoje eu só queria q vc soubesse q eu to orgulhoso de vc. de como vc eh, e de tudo q vc ainda vai ser.`,
  `n existe versão boa do meu dia sem uma mensagem sua no meio.`,
  `eu te escolheria de novo. e de novo. e de novo. n eh frase pronta, eh só o q eu sinto.`,
  `uma coisa pequenininha q eu amo em vc: tudo.`,
  `se vc leu isso sorrindo, missão cumprida.`,
  `prometo n ser perfeito. prometo estar aqui. e se esquecer de alguma coisa, prometo rir de mim mesmo com vc.`
];
 
/* ---------- ÍCONES (traços dourados) ---------- */
const ICONS = {
  moon:`<path d="M30 8a16 16 0 1 0 10 26A14 14 0 0 1 30 8z"/>`,
  stars:`<path d="M24 8l3.5 9 9.500.8-7.300 6.200 2.300 9.400-8-5.200-8 5.200 2.300-9.400L11 17.800l9.500-.8z"/><path d="M40 8v6M37 11h6M8 36v6M5 39h6"/>`,
  butterfly:`<path d="M24 24c-4-10-14-12-16-6s6 10 16 6zM24 24c4-10 14-12 16-6s-6 10-16 6zM24 24c-6 2-12 8-8 14s8-4 8-14zM24 24c6 2 12 8 8 14s-8-4-8-14z"/><path d="M24 16v20M22 11l2 5 2-5"/>`,
  perfume:`<rect x="14" y="20" width="20" height="20" rx="4"/><rect x="20" y="13" width="8" height="7"/><rect x="21" y="8" width="6" height="5" rx="1"/><path d="M19 29h10"/>`,
  chocolate:`<rect x="10" y="12" width="28" height="24" rx="3"/><path d="M10 20h28M10 28h28M19 12v24M29 12v24"/>`,
  book:`<path d="M10 12c5-2 10-1 14 2 4-3 9-4 14-2v24c-5-2-10-1-14 2-4-3-9-4-14-2z"/><path d="M24 14v24"/>`,
  gem:`<circle cx="24" cy="31" r="10"/><path d="M18 15l6-7 6 7-6 6z"/>`,
  rain:`<path d="M14 28a7 7 0 0 1 1-14 9 9 0 0 1 17 3 6 6 0 0 1 0 11z"/><path d="M16 34l-2 6M24 34l-2 6M32 34l-2 6"/>`,
  sky:`<path d="M6 40l10-12 8 8 6-6 12 10z"/><path d="M10 8l1 3 3 1-3 1-1 3-1-3-3-1 3-1zM32 8l1 3 3 1-3 1-1 3-1-3-3-1 3-1zM22 19l.8 2.400 2.400.8-2.400.8-.8 2.400-.8-2.400-2.400-.8 2.400-.8z"/>`,
  letter:`<rect x="8" y="12" width="32" height="24" rx="2"/><path d="M8 14l16 12 16-12"/>`,
  music:`<path d="M18 34V12l18-4v22"/><circle cx="14" cy="34" r="4"/><circle cx="32" cy="30" r="4"/>`,
  flower:`<circle cx="24" cy="24" r="4"/><ellipse cx="24" cy="13" rx="4.500" ry="8"/><ellipse cx="24" cy="13" rx="4.500" ry="8" transform="rotate(72 24 24)"/><ellipse cx="24" cy="13" rx="4.500" ry="8" transform="rotate(144 24 24)"/><ellipse cx="24" cy="13" rx="4.500" ry="8" transform="rotate(216 24 24)"/><ellipse cx="24" cy="13" rx="4.500" ry="8" transform="rotate(288 24 24)"/>`,
  curl:`<path d="M12 10c10 0 14 6 10 10s-10 0-8-4 8-2 8 2M26 24c8 0 12 6 8 10s-10 0-8-4 8-2 8 2"/>`,
  smile:`<circle cx="24" cy="24" r="16"/><path d="M15 27c4 7 14 7 18 0M17 19v2M31 19v2"/>`
};
const icon = name => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]||''}</svg>`;
 
/* =========================================================
   UTILIDADES
   ========================================================= */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep = ms => new Promise(res => setTimeout(res, reduce ? 0 : ms));
const roman = ['I','II','III','IV','V','VI','VII'];
 
function h(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === false || v == null) continue;
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  kids.flat().forEach(c => { if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c)); });
  return e;
}
 
/* imagem com fallback bonito (nunca mostra ícone quebrado) */
function safeImg(src, alt, label) {
  const holder = h('div', { class: 'ph-missing' }, h('span', {}, '✿'), h('small', {}, label || 'foto'));
  const img = new Image();
  img.alt = alt || '';
  img.decoding = 'async';
  let failed = false;
  const wrap = h('div', { style: 'width:100%;height:100%;display:contents' });
  img.addEventListener('error', () => { failed = true; img.replaceWith(holder); });
  img.src = src;
  wrap.append(img);
  return { node: wrap, img, holder, failed: () => failed };
}
 
/* revela os filhos .rv um a um */
function revealIn(container, step = 850, start = 300) {
  $$(':scope > .rv', container).forEach((el, i) => el.style.setProperty('--d', ((start + i * step) / 1000) + 's'));
  requestAnimationFrame(() => container.classList.add('on'));
}
const paragraphs = (arr, cls = 'rv') => arr.map(t => {
  const obj = typeof t === 'string' ? { t } : t;
  return h('p', { class: cls + (obj.sign ? ' sign' : '') }, obj.t);
});
 
let toastTimer;
function toast(msg, ms = 3800) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}
 
/* =========================================================
   PARTÍCULAS (pétalas e poeira dourada) — requestAnimationFrame
   ========================================================= */
const fx = $('#fx'), ctx = fx.getContext('2d');
let W = 0, H = 0, DPR = 1;
const PETAL_COLORS = ['rgba(197,143,150,', 'rgba(139,53,75,', 'rgba(241,230,208,'];
const petals = [], dust = [], sparks = [];
let current = 0;
 
function resizeFx() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth; H = window.innerHeight;
  fx.width = W * DPR; fx.height = H * DPR;
  fx.style.width = W + 'px'; fx.style.height = H + 'px';
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
const mkPetal = top => ({ x: Math.random() * W, y: top ? -24 - Math.random() * 80 : Math.random() * H,
  s: 6 + Math.random() * 8, vy: .28 + Math.random() * .5, sway: 18 + Math.random() * 30, ph: Math.random() * 6.28,
  rot: Math.random() * 6.28, vr: (Math.random() - .5) * .025, c: PETAL_COLORS[(Math.random() * 3) | 0], a: .35 + Math.random() * .35 });
const mkDust = () => ({ x: Math.random() * W, y: Math.random() * H, r: .6 + Math.random() * 1.6, vy: -.06 - Math.random() * .16, ph: Math.random() * 6.28, tw: .012 + Math.random() * .02 });
const targets = () => ({ p: (W < 640 ? 8 : 14) + (current === 6 ? 8 : 0), d: W < 640 ? 16 : 32 });
 
function burst(x, y, n = 26, kind = 'gold') {
  if (reduce) return;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28, v = 1 + Math.random() * 3.2;
    sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, life: 0, max: 60 + Math.random() * 50, r: 1 + Math.random() * 2,
      petal: kind === 'petal', c: kind === 'petal' ? PETAL_COLORS[(Math.random() * 3) | 0] : 'rgba(240,217,160,', rot: Math.random() * 6.28 });
  }
}
function drawPetal(p) {
  ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
  ctx.fillStyle = p.c + p.a + ')';
  ctx.beginPath(); ctx.moveTo(0, -p.s);
  ctx.quadraticCurveTo(p.s * .9, -p.s * .2, 0, p.s);
  ctx.quadraticCurveTo(-p.s * .9, -p.s * .2, 0, -p.s);
  ctx.fill(); ctx.restore();
}
let lastT = 0;
function loop(t) {
  requestAnimationFrame(loop);
  if (document.hidden) { lastT = t; return; }
  const k = Math.min(40, t - lastT || 16) / 16.7; lastT = t;
  ctx.clearRect(0, 0, W, H);
  const tg = targets();
  if (petals.length < tg.p && Math.random() < .03) petals.push(mkPetal(true));
  for (let i = petals.length - 1; i >= 0; i--) {
    const p = petals[i];
    p.y += p.vy * k; p.ph += .012 * k; p.x += Math.sin(p.ph) * p.sway * .01 * k; p.rot += p.vr * k;
    if (p.y > H + 30) { if (petals.length > tg.p) petals.splice(i, 1); else Object.assign(p, mkPetal(true)); continue; }
    drawPetal(p);
  }
  while (dust.length < tg.d) dust.push(mkDust());
  if (dust.length > tg.d) dust.length = tg.d;
  for (const d of dust) {
    d.y += d.vy * k; d.ph += d.tw * k; if (d.y < -4) { d.y = H + 4; d.x = Math.random() * W; }
    ctx.fillStyle = 'rgba(217,184,124,' + (.15 + .5 * Math.abs(Math.sin(d.ph))) + ')';
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.28); ctx.fill();
  }
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i]; s.life += k; s.x += s.vx * k; s.y += s.vy * k; s.vy += .035 * k; s.vx *= .99; s.rot += .05 * k;
    const a = Math.max(0, 1 - s.life / s.max);
    if (a <= 0) { sparks.splice(i, 1); continue; }
    if (s.petal) { drawPetal({ x: s.x, y: s.y, s: 5 + s.r * 2, rot: s.rot, c: s.c, a: a * .8 }); }
    else { ctx.fillStyle = s.c + a + ')'; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.28); ctx.fill(); }
  }
}
function initFx() {
  resizeFx(); window.addEventListener('resize', resizeFx);
  if (reduce) return; // sem animação contínua para quem prefere menos movimento
  for (let i = 0; i < 6; i++) petals.push(mkPetal(false));
  requestAnimationFrame(loop);
}
const burstAtEl = (el, n, kind) => { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, n, kind); };
 
/* =========================================================
   MODAL
   ========================================================= */
const modal = $('#modal'), modalBody = $('#modalBody'), modalClose = $('#modalClose');
let lastFocus = null, modalToken = 0, modalOnClose = null;
function openModal(node, cls = '', onClose = null) {
  modalToken++;
  lastFocus = document.activeElement;
  modalBody.replaceChildren(node);
  modal.className = 'modal ' + cls; modal.hidden = false;
  modalOnClose = onClose;
  document.body.classList.add('no-scroll');
  requestAnimationFrame(() => { modal.classList.add('open'); modalClose.focus(); });
}
function closeModal() {
  if (modal.hidden) return;
  const tk = ++modalToken;
  modal.classList.remove('open');
  document.body.classList.remove('no-scroll');
  if (modalOnClose) { modalOnClose(); modalOnClose = null; }
  setTimeout(() => { if (tk === modalToken) { modal.hidden = true; modalBody.replaceChildren(); } }, reduce ? 0 : 350);
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}
modalClose.addEventListener('click', closeModal);
$('#modalBackdrop').addEventListener('click', closeModal);
 
function openNote({ iconName, title, sub, text, hand = false }) {
  const node = h('div', { class: 'note' },
    iconName ? h('div', { html: icon(iconName) }) : null,
    h('h3', {}, title), sub ? h('p', { class: 'sub' }, sub) : null,
    h('p', { class: 'msg' + (hand ? ' hand' : '') }, text));
  openModal(node);
}
 
/* =========================================================
   SEGREDOS
   ========================================================= */
const foundSecrets = new Set();
function discover(id) {
  const s = SECRETS[id]; if (!s) return;
  const isNew = !foundSecrets.has(id);
  foundSecrets.add(id);
  openNote({ iconName: s.icon, title: s.title, sub: isNew ? `segredinho ${foundSecrets.size} de ${SECRET_TOTAL}` : 'você já tinha achado esse', text: s.text, hand: true });
  if (isNew) burstAtEl(modalBody, 18);
  updateFoundCount();
}
function updateFoundCount() {
  const el = $('#foundCount'); if (!el) return;
  el.textContent = foundSecrets.size === SECRET_TOTAL ? `vc achou todos os ${SECRET_TOTAL} segredinhos ♡`
    : `vc achou ${foundSecrets.size} de ${SECRET_TOTAL} segredinhos escondidos`;
}
$('#secretStar').addEventListener('click', () => discover('star'));
$$('[data-secret]').forEach(b => b.addEventListener('click', () => discover(b.dataset.secret)));
let brandClicks = 0, brandTimer;
$('#brand').addEventListener('click', () => {
  brandClicks++; clearTimeout(brandTimer); brandTimer = setTimeout(() => brandClicks = 0, 2500);
  if (brandClicks >= 5) { brandClicks = 0; discover('brand'); }
});
$('#surpriseBtn').addEventListener('click', () => {
  const msg = SURPRISES[(Math.random() * SURPRISES.length) | 0];
  openNote({ iconName: 'stars', title: 'uma surpresa', text: msg, hand: true });
  burstAtEl(modalBody, 22, 'petal');
});
 
/* =========================================================
   MÚSICA
   ========================================================= */
const bgm = $('#bgm');
const music = { on: false, track: null, vol: .7, fade: 1, missing: new Set(), warned: false, token: 0 };
const trackById = id => TRACKS.find(t => t.id === id);
const applyVolume = () => { bgm.volume = Math.max(0, Math.min(1, music.vol * music.fade)); };
 
function fadeTo(target, ms) {
  return new Promise(res => {
    if (reduce || ms <= 0) { music.fade = target; applyVolume(); return res(); }
    const from = music.fade, t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / ms);
      music.fade = from + (target - from) * p; applyVolume();
      p < 1 ? requestAnimationFrame(step) : res();
    };
    requestAnimationFrame(step);
  });
}
async function playTrack(track) {
  if (!track) return;
  const tk = ++music.token;
  music.on = true;
  if (!music.track || music.track.id !== track.id) {
    if (!bgm.paused) await fadeTo(0, 450);
    if (tk !== music.token) return;
    music.track = track; music.missing.delete(track.id);
    bgm.src = track.file;
    showTrack(track);
  }
  try { await bgm.play(); } catch (e) { /* arquivo ausente ou bloqueado: o site continua normal */ }
  if (tk !== music.token) return;
  fadeTo(1, 900);
  syncMusicUI();
}
async function pauseMusic() {
  const tk = ++music.token;
  music.on = false;
  await fadeTo(0, 350);
  if (tk === music.token) bgm.pause();
  syncMusicUI();
}
function toggleMusic() {
  if (music.on && !bgm.paused) return pauseMusic();
  const t = music.track || trackById(CHAPTER_TRACK[current + 1]) || TRACKS[0];
  return playTrack(t);
}
function musicForChapter(i) {
  if (!music.on) return;
  const t = trackById(CHAPTER_TRACK[i + 1]);
  if (t && (!music.track || music.track.id !== t.id)) playTrack(t);
}
bgm.addEventListener('error', () => {
  if (!music.track) return;
  music.missing.add(music.track.id); syncMusicUI();
  if (!music.warned) { music.warned = true; toast('ainda n tem música em assets/music (o site funciona normal, só fica sem som)', 5200); }
});
bgm.addEventListener('play', syncMusicUI);
bgm.addEventListener('pause', syncMusicUI);
bgm.addEventListener('loadedmetadata', () => { $('#tDur').textContent = fmt(bgm.duration); });
bgm.addEventListener('timeupdate', () => {
  if (!seeking && bgm.duration) $('#seek').value = (bgm.currentTime / bgm.duration) * 100;
  $('#tCur').textContent = fmt(bgm.currentTime);
});
const fmt = s => (!isFinite(s) ? '0:00' : Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'));
$('#musicBtn').addEventListener('click', toggleMusic);
 
/* ---------- toca-discos (capítulo IV) ---------- */
let seeking = false;
function showTrack(t) {
  if (!t) return;
  $('#trackTitle').textContent = t.title;
  $('#trackArtist').textContent = t.artist;
  $('#trackMsg').textContent = t.message;
  const tt = $('#turntable');
  tt.style.setProperty('--c1', t.c1); tt.style.setProperty('--c2', t.c2);
  const vl = $('#vinylLabel'); vl.textContent = t.title;
  const cv = $('#cover'); cv.replaceChildren();
  cv.style.setProperty('--c1', t.c1); cv.style.setProperty('--c2', t.c2);
  if (t.cover) {
    const img = new Image(); img.alt = ''; img.addEventListener('error', () => { cv.replaceChildren(t.title); }); img.src = t.cover; cv.append(img);
  } else cv.textContent = t.title;
  $$('#tracklist button').forEach(b => b.setAttribute('aria-current', String(b.dataset.id === t.id)));
  $('#tCur').textContent = '0:00'; $('#tDur').textContent = '0:00'; $('#seek').value = 0;
  syncMusicUI();
}
function syncMusicUI() {
  const playing = music.on && !bgm.paused && !(music.track && music.missing.has(music.track.id));
  $('#turntable').classList.toggle('playing', playing);
  $('#musicBtn').setAttribute('aria-pressed', String(music.on && !bgm.paused));
  const pb = $('#playBtn'); pb.textContent = playing ? '❚❚' : '▶'; pb.setAttribute('aria-label', playing ? 'pausar' : 'tocar');
  const st = $('#trackStatus');
  st.textContent = music.track && music.missing.has(music.track.id) ? `arquivo não encontrado: ${music.track.file}` : '';
}
function renderTracks() {
  const list = $('#tracklist');
  TRACKS.forEach((t, i) => list.append(h('li', {}, h('button', { type: 'button', 'data-id': t.id, onclick: () => playTrack(t) },
    h('span', {}, `${i + 1}. ${t.title}`), h('small', {}, t.artist)))));
  const step = d => { const i = TRACKS.findIndex(t => music.track && t.id === music.track.id); playTrack(TRACKS[(i + d + TRACKS.length) % TRACKS.length]); };
  $('#prevTrack').addEventListener('click', () => step(-1));
  $('#nextTrack').addEventListener('click', () => step(1));
  $('#playBtn').addEventListener('click', () => { if (!music.track) showTrack(TRACKS[0]); toggleMusic(); });
  const seek = $('#seek');
  seek.addEventListener('input', () => { seeking = true; if (bgm.duration) $('#tCur').textContent = fmt(bgm.duration * seek.value / 100); });
  seek.addEventListener('change', () => { if (bgm.duration) bgm.currentTime = bgm.duration * seek.value / 100; seeking = false; });
  $('#vol').addEventListener('input', e => { music.vol = e.target.value / 100; applyVolume(); });
  showTrack(TRACKS[0]);
}
 
/* =========================================================
   CAPÍTULO I — convite
   ========================================================= */
let opened = false;
async function openInvitation() {
  if (opened) return; opened = true;
  $('#openBtn').hidden = true;
  $('#seal').classList.add('pop');
  playTrack(trackById('bloom'));               // só começa depois do clique dela
  await sleep(650);
  const env = $('#envelope'); env.classList.add('open');
  burstAtEl($('#seal'), 22);
  await sleep(1900);
  env.classList.add('away');
  document.body.classList.add('unlocked');
  await sleep(700);
  env.hidden = true;
  const card = $('#letterCard'); card.hidden = false;
  const box = $('#introText'); box.append(...paragraphs(INTRO_LINES));
  revealIn(box, 1250, 200);
  await sleep(INTRO_LINES.length * 1250 + 900);
  $('#enterBtn').hidden = false;
}
$('#openBtn').addEventListener('click', openInvitation);
$('#seal').addEventListener('click', openInvitation);
$('#enterBtn').addEventListener('click', () => goTo(1));
 
/* =========================================================
   NAVEGAÇÃO ENTRE CAPÍTULOS
   ========================================================= */
const chapters = $$('.chapter');
const visited = new Set([0]);
const onEnter = {};
let extraAdded = false;
 
function updateNav() {
  $('#progressBar').style.width = ((current + 1) / chapters.length * 100) + '%';
  $$('#dots .dot').forEach((d, i) => {
    d.classList.toggle('current', i === current);
    d.classList.toggle('visited', visited.has(i) && i !== current);
    if (i === current) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
  });
  $('#chapterLabel').textContent = `${roman[current]}. ${chapters[current].dataset.title}`;
  $('#prevBtn').disabled = current === 0;
  $('#nextBtn').disabled = current === chapters.length - 1;
}
function goTo(i) {
  i = Math.max(0, Math.min(chapters.length - 1, i));
  if (i === current) return;
  if (!document.body.classList.contains('unlocked')) return;
  chapters[current].classList.remove('active');
  chapters[current].setAttribute('aria-hidden', 'true');
  current = i;
  const c = chapters[i];
  c.classList.add('active'); c.removeAttribute('aria-hidden'); c.scrollTop = 0;
  visited.add(i);
  document.body.dataset.ch = String(i + 1);
  updateNav();
  if (onEnter[i]) onEnter[i]();
  musicForChapter(i);
  burst(window.innerWidth / 2, window.innerHeight * .45, 14, 'petal');
  checkAllVisited();
}
function checkAllVisited() {
  if (extraAdded || visited.size < chapters.length) return;
  extraAdded = true;
  $('#desk').append(mailEl(EXTRA_LETTER, 7, true));
  toast('uma carta nova apareceu na mesa, no capítulo VI...', 5200);
}
function buildDots() {
  const nav = $('#dots');
  chapters.forEach((c, i) => nav.append(h('button', { class: 'dot', type: 'button', title: c.dataset.title,
    'aria-label': `Capítulo ${i + 1}: ${c.dataset.title}`, onclick: () => goTo(i) })));
}
$('#prevBtn').addEventListener('click', () => goTo(current - 1));
$('#nextBtn').addEventListener('click', () => goTo(current + 1));
 
/* =========================================================
   CAPÍTULO II — flores
   ========================================================= */
let flowerTimers = [], flowerIdx = 0;
const later = (fn, ms) => flowerTimers.push(setTimeout(fn, reduce ? 0 : ms));
 
function renderFlowerTabs() {
  const tabs = $('#flowerTabs');
  FLOWERS.forEach((f, i) => tabs.append(h('button', { class: 'ftab', role: 'tab', type: 'button', id: 'ftab-' + i, 'aria-selected': 'false',
    onclick: () => selectFlower(i) }, f.name, h('small', {}, f.en))));
  tabs.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const n = (flowerIdx + (e.key === 'ArrowRight' ? 1 : -1) + FLOWERS.length) % FLOWERS.length;
    selectFlower(n); $('#ftab-' + n).focus();
  });
  $('#replaySun').addEventListener('click', () => selectFlower(flowerIdx));
}
function selectFlower(i) {
  flowerTimers.forEach(clearTimeout); flowerTimers = [];
  flowerIdx = i; const f = FLOWERS[i];
  $$('#flowerTabs .ftab').forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
  const frame = $('#flowerFrame'), img = $('#flowerImg'), fb = $('#flowerFallback');
  const decl = $('#flowerDecl'), en = $('#flowerEn'), pt = $('#flowerPt'), replay = $('#replaySun');
  frame.className = 'flower-frame enter';
  [decl, en, pt].forEach(e => e.classList.remove('show'));
  replay.hidden = true;
  $('#flowerMeaning').textContent = f.meaning;
  $('#flowerName').textContent = f.name;
  decl.textContent = f.text;
  en.textContent = f.phraseEn || ''; pt.textContent = f.phrasePt || '';
  img.hidden = false; fb.hidden = true;
  img.alt = `Ilustração botânica: ${f.name}`;
  $('#flowerFallbackName').textContent = f.name;
  img.onerror = () => { img.hidden = true; fb.hidden = false; };
  img.src = f.img;
  if (!f.special) {
    later(() => frame.classList.remove('enter'), 80);
    later(() => decl.classList.add('show'), 900);
    return;
  }
  /* interação especial do girassol: inclinado -> luz -> vira pra luz -> partículas -> declaração -> frase */
  later(() => { frame.classList.remove('enter'); frame.classList.add('tilt'); }, 80);
  later(() => frame.classList.add('glow'), 1000);
  later(() => { frame.classList.remove('tilt'); frame.classList.add('turn'); }, 2400);
  later(() => burstAtEl(frame, 34), 3800);
  later(() => decl.classList.add('show'), 4000);
  later(() => en.classList.add('show'), 8600);
  later(() => { pt.classList.add('show'); replay.hidden = false; }, 9800);
}
onEnter[1] = () => selectFlower(flowerIdx);
 
/* =========================================================
   CAPÍTULO III — objetos
   ========================================================= */
const foundObjs = new Set(), shownSecretObjs = new Set();
function objTile(o, fresh) {
  return h('button', { class: 'obj' + (fresh ? ' fresh' : ''), type: 'button', 'data-id': o.id, onclick: ev => openObject(o, ev.currentTarget) },
    h('div', { html: icon(o.icon) }), h('b', {}, o.name), h('small', {}, o.desc));
}
function renderObjects() {
  const grid = $('#objects');
  OBJECTS.forEach(o => grid.append(objTile(o)));
  updateObjCounter();
}
function regularFound() { return OBJECTS.filter(o => foundObjs.has(o.id)).length; }
function updateObjCounter() { $('#objCounter').textContent = `descobertas: ${regularFound()} de ${OBJECTS.length}`; }
function openObject(o, tile) {
  foundObjs.add(o.id); tile.classList.add('found');
  openNote({ iconName: o.icon, title: o.name, sub: o.desc, text: o.msg });
  updateObjCounter(); revealSecretObjects();
}
function revealSecretObjects() {
  const n = regularFound();
  SECRET_OBJECTS.forEach(s => {
    const need = s.after === 'all' ? OBJECTS.length : s.after;
    if (n >= need && !shownSecretObjs.has(s.id)) {
      shownSecretObjs.add(s.id);
      $('#objects').append(objTile(s, true));
      toast('apareceu um objeto novo no meio dos outros...', 4200);
    }
  });
}
 
/* =========================================================
   CAPÍTULO V — fotografias
   ========================================================= */
let lightbox = null;
function renderGallery() {
  const g = $('#gallery');
  PHOTOS.forEach((p, i) => {
    const s = safeImg(p.file, p.caption, p.file.split('/').pop());
    const ph = h('div', { class: 'ph', style: `--ar:${p.ar || '4/5'};--op:${p.pos || 'center'}` }, s.node);
    const open = h('button', { class: 'pol-open', type: 'button', 'aria-label': 'Ver foto: ' + p.caption, onclick: () => openPhoto(i) },
      ph, h('div', { class: 'cap' }, p.caption));
    const fig = h('figure', { class: `polaroid ${p.size || 'md'}${p.tape === 'rose' ? ' rose' : ''}`, style: `--r:${p.rot || 0}deg;--d:${(i * .18).toFixed(2)}s` }, open);
    if (p.heart) fig.append(h('button', { class: 'hidden-heart', type: 'button', 'aria-label': 'um coraçãozinho escondido', onclick: () => discover('heart-frame') }, '♥'));
    g.append(fig);
  });
}
function openPhoto(i) {
  const n = PHOTOS.length; let idx = i;
  const box = h('div', { class: 'lb' });
  const render = () => {
    const p = PHOTOS[idx];
    const s = safeImg(p.file, p.caption, p.file.split('/').pop());
    box.replaceChildren(
      h('div', { class: 'lb-img' }, s.node), h('p', { class: 'cap' }, p.caption), h('p', { class: 'msg' }, p.text),
      n > 1 ? h('div', { class: 'lb-nav' },
        h('button', { type: 'button', onclick: () => { idx = (idx - 1 + n) % n; render(); } }, '‹ anterior'),
        h('button', { type: 'button', onclick: () => { idx = (idx + 1) % n; render(); } }, 'próxima ›')) : null);
  };
  render();
  lightbox = { step: d => { idx = (idx + d + n) % n; render(); } };
  openModal(box, 'photo', () => { lightbox = null; });
}
 
/* =========================================================
   CAPÍTULO VI — cartas
   ========================================================= */
const ROT = [-3, 2, -1.5, 3, -2.5, 1.5, -1, 2.5];
function mailEl(l, i, fresh) {
  return h('button', { class: 'mail' + (fresh ? ' fresh' : ''), type: 'button', style: `--r:${ROT[i % ROT.length]}deg`,
    'aria-label': 'Abrir carta: ' + l.label, onclick: ev => openLetter(l, ev.currentTarget) },
    h('span', { class: 'm-body' }), h('span', { class: 'm-flap' }), h('span', { class: 'm-ribbon' }), h('span', { class: 'm-seal' }, '♥'),
    h('span', { class: 'm-label' }, l.label));
}
function renderDesk() { LETTERS.forEach((l, i) => $('#desk').append(mailEl(l, i))); }
function openLetter(l, el) {
  el.classList.add('opened');
  const paras = paragraphs(l.paras); paras[paras.length - 1].classList.add('last');
  const paper = h('div', { class: 'paper' }, h('h3', {}, l.label), ...paras);
  openModal(paper, 'paper');
  revealIn(paper, 1000, 450);
}
 
/* =========================================================
   CAPÍTULO VII — carta final
   ========================================================= */
let finalReady = false;
function showFinalEnd() { $('#finalEnd').hidden = false; updateFoundCount(); }
onEnter[6] = () => {
  if (finalReady) return; finalReady = true;
  const body = $('#finalBody');
  body.append(...paragraphs(FINAL_LETTER));
  const items = $$('.rv', body);
  if (reduce || !('IntersectionObserver' in window)) { items.forEach(e => e.classList.add('in')); showFinalEnd(); return; }
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in'); io.unobserve(en.target);
    if (en.target === items[items.length - 1]) setTimeout(showFinalEnd, 1800);
  }), { root: $('#ch7'), threshold: .5 });
  items.forEach(e => io.observe(e));
};
$('#finaleBtn').addEventListener('click', () => {
  const node = h('div', { class: 'finale' }, h('div', { html: icon('flower') }),
    h('p', { class: 't' }, 'chegou ao fim. mas n eh o fim: eh só o começo da lista de coisas q ainda vão me lembrar vc.'),
    h('p', { class: 'big' }, `I don't follow the sun. I follow you.`),
    h('p', { class: 'small' }, 'eu não sigo o sol. eu sigo você.'));
  openModal(node);
  for (let k = 0; k < 6; k++) setTimeout(() => burst(Math.random() * W, H * (.2 + Math.random() * .4), 22, k % 2 ? 'gold' : 'petal'), reduce ? 0 : k * 450);
});
 
/* =========================================================
   TECLADO + INICIALIZAÇÃO
   ========================================================= */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); return; }
  if (!modal.hidden) {
    if (lightbox && e.key === 'ArrowRight') lightbox.step(1);
    if (lightbox && e.key === 'ArrowLeft') lightbox.step(-1);
    return;
  }
  if (!document.body.classList.contains('unlocked')) return;
  const tag = document.activeElement && document.activeElement.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || (document.activeElement && document.activeElement.getAttribute('role') === 'tab')) return;
  if (e.key === 'ArrowRight') goTo(current + 1);
  if (e.key === 'ArrowLeft') goTo(current - 1);
});
 
function init() {
  initFx();
  buildDots();
  renderFlowerTabs();
  renderObjects();
  renderTracks();
  renderGallery();
  renderDesk();
  applyVolume();
  updateNav();
  onEnter[3] = () => showTrack(music.track || TRACKS[0]);
}
init();
})();
 
