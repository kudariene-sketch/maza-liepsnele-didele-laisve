(() => {
  "use strict";
  const get = id => document.getElementById(id);
  const el = {
    game:get("game"), candle:get("candleBtn"), book:get("bookBtn"),
    action:get("actionBtn"), instruction:get("instruction"),
    intro:get("introWorld"), page:get("pageWorld"), pageTwo:get("pageTwoWorld"), pageThree:get("pageThreeWorld"), pageFour:get("pageFourWorld"),pageFive:get("pageFiveWorld"),pageSix:get("pageSixWorld"),pageSeven:get("pageSevenWorld"),pageEight:get("pageEightWorld"),finalWorld:get("finalWorld"),finalTitle:get("finalTitle"),finalBookView:get("finalBookView"),finalAwardView:get("finalAwardView"),collectAward:get("collectAward"),viewFinalBook:get("viewFinalBook"),restartFinal:get("restartFinal"),awardDownload:get("awardDownload"),awardOpen:get("awardOpen"),gameGuidance:get("gameGuidance"),memorialCandle:get("memorialCandle"),memorialGlow:get("memorialGlow"),memorialFlower:get("memorialFlower"),memorialGuideBefore:get("memorialGuideBefore"),memorialGuideAfter:get("memorialGuideAfter"),flowerLandscape:get("flowerLandscape"),petalTray:get("petalTray"),flowerGlow:get("flowerGlow"),chainTray:get("chainTray"),chainGlow:get("chainGlow"),
    finalReaderView:get("finalReaderView"),readerBack:get("readerBack"),readerPdf:get("readerPdf"),readerPdfDownload:get("readerPdfDownload"),readerPdfOpen:get("readerPdfOpen"),readerPdfStatus:get("readerPdfStatus"),readerPrev:get("readerPrev"),readerNext:get("readerNext"),readerCount:get("readerCount"),readerZoom:get("readerZoom"),readerStatus:get("readerStatus"),readerPaper:get("readerPaper"),readerCanvas:get("readerCanvas"),
    historyAvatar:get("historyAvatar"),historyRecall:get("historyRecall"),historyTitle:get("historyTitle"),
    historyProgress:get("historyProgress"),historyIntro:get("historyIntro"),historyStory:get("historyStory"),
    historySceneName:get("historySceneName"),historyQuizIntro:get("historyQuizIntro"),historyQuiz:get("historyQuiz"),historyQuestion:get("historyQuestion"),
    bridgeOptions:get("bridgeOptions"),bridgeGirl:get("bridge-girl"),bridgeBoy:get("bridge-boy"),
    choiceOptions:get("choiceOptions"),treeCollection:get("treeCollection"),
    voiceOptions:get("voiceOptions"), voiceFocus:get("voiceFocus"), voiceGuide:get("voiceSummaryGuide"),
    puzzle:get("flagPuzzle"), life:get("landscapeLife"), tray:get("colorTray"),
    note:get("prototypeNote"), fullscreen:get("fullscreenToggle"), motion:get("motionToggle"),
    reset:get("resetBtn"), resetDialog:get("resetDialog")
  };
  const FLAG_ORDER=["yellow","green","red"];
  const COLOR_LABEL={yellow:"Geltona",green:"Žalia",red:"Raudona"};
  const POSITION_LABEL=["Viršutinė juosta","Vidurinė juosta","Apatinė juosta"];
  const colors=Object.fromEntries(FLAG_ORDER.map(color=>[color,get("color-"+color)]));
  const slots=FLAG_ORDER.map((_,i)=>get("slot"+i));
  const VOICE_METHODS=["kalbeti","gestai","rasyti","piesti","komunikacijos-lentele"];
  // All 120 permutations of five answers. Each new question will use a
  // permutation in which every answer has moved, not merely a different list.
  function permutations(values){
    if(values.length===0)return [[]];
    return values.flatMap((value,i)=>permutations(values.filter((_,j)=>j!==i)).map(rest=>[value,...rest]));
  }
  const VOICE_ORDERS=permutations(VOICE_METHODS);
  const VOICE_INITIAL_ORDER=Array.from(el.voiceOptions.children,button=>button.id.slice("voice-".length));
  const VOICE_FEEDBACK={
    kalbeti:"Vaikas kalba.",
    gestai:"Vaikas bendrauja gestų kalba.",
    rasyti:"Vaikas rašo.",
    piesti:"Vaikas piešia.",
    "komunikacijos-lentele":"Vaikas bendrauja paveikslėliais."
  };
  const voiceElements=Object.fromEntries(VOICE_METHODS.map(key=>[key,{
    vignette:get("vignette-"+key),bubble:get("bubble-"+key),token:get("token-"+key),option:get("voice-"+key)
  }]));
  const CHOICE_QUESTIONS=[
    {key:"book",question:"Kokią knygą norėtum skaityti?",options:[["pasaka","Pasaką"],["eziukas","Apie ežiuką"],["kosmosas","Apie kosmosą"]]},
    {key:"toy",question:"Su kokiu žaislu norėtum žaisti?",options:[["delione","Dėlionė"],["kamuolys","Kamuolys"],["kaladeles","Kaladėlės"]]},
    {key:"activity",question:"Ką mėgsti veikti?",options:[["sokti","Šokti"],["dainuoti","Dainuoti"],["sportuoti","Žaisti futbolą"]]},
    {key:"color",question:"Kokia spalva tau patinka?",options:[["geltona","Geltona"],["zalia","Žalia"],["raudona","Raudona"]]},
    {key:"friends",question:"Ką norėtum veikti su draugais?",options:[["stalo-zaidimas","Žaisti stalo žaidimą"],["aitvaras","Leisti aitvarą"],["smelio-pilis","Statyti smėlio pilį"]]}
  ];
  const choiceElements=Object.fromEntries(CHOICE_QUESTIONS.map(q=>[q.key,{
    group:get("choice-group-"+q.key),sprout:get("sprout-"+q.key),token:get("tree-choice-"+q.key),
    image:get("tree-image-"+q.key),label:get("tree-label-"+q.key),
    options:Object.fromEntries(q.options.map(([key,label])=>[key,{label,button:get("choice-"+q.key+"-"+key),image:get("choice-img-"+q.key+"-"+key)}]))
  }]));
  const BRIDGE_QUESTIONS=[
    {key:"pagalba",question:"Kaip padėsi pargriuvusiam draugui?",feedback:"Padėti atsikelti – geras poelgis.",retry:"Pagalvok, kaip gali padėti draugui. Pabandyk dar kartą."},
    {key:"dalijimasis",question:"Kur vaikas dalijasi žaislu?",feedback:"Draugai gali dalytis.",retry:"Pažiūrėk, kuris vaikas dalijasi žaislu. Pabandyk dar kartą."},
    {key:"draugyste",question:"Kur vaikai kviečia draugę žaisti?",feedback:"Kviečiame draugus žaisti kartu.",retry:"Pagalvok, kur vaikai kviečia draugę žaisti. Pabandyk dar kartą."},
    {key:"pagarba",question:"Kur mergaitė stengiasi suprasti draugą?",feedback:"Išklausome ir stengiamės suprasti vieni kitus.",retry:"Pažiūrėk, kuri mergaitė stengiasi suprasti draugą. Pabandyk dar kartą."},
    {key:"atsakomybe",question:"Kur vaikas rūpinasi aplinka?",feedback:"Šiukšles metame į šiukšliadėžę.",retry:"Pagalvok, kur vaikas rūpinasi aplinka. Pabandyk dar kartą."}
  ];
  const bridgeElements=Object.fromEntries(BRIDGE_QUESTIONS.map(q=>[q.key,{
    group:get("bridge-group-"+q.key),good:get("bridge-"+q.key+"-tinka"),bad:get("bridge-"+q.key+"-netinka")
  }]));
  const bridgeParts=BRIDGE_QUESTIONS.map((_,i)=>get("bridge-part-"+(i+1)));
  // Random, balanced left/right order: two or three right-side answers,
  // never more than two consecutive identical positions.
  const BRIDGE_PLANS=Array.from({length:32},(_,mask)=>BRIDGE_QUESTIONS.map((_,i)=>(mask>>i)&1))
    .filter(plan=>[2,3].includes(plan.reduce((a,b)=>a+b,0))&&
      !plan.some((side,i)=>i>=2&&side===plan[i-1]&&side===plan[i-2]));
  const CHAIN_KEYS=["mergaite","berniukas","jaunuolis","moteris","vyras","senele"];
  const CHAIN_ORDERS=permutations(CHAIN_KEYS).filter(order=>order.every((key,i)=>key!==CHAIN_KEYS[i]));
  const chainElements=Object.fromEntries(CHAIN_KEYS.map(key=>[key,{piece:get("chain-piece-"+key),slot:get("chain-slot-"+key)}]));
  let activeChainDrag=null;
  const HISTORY_SCENES=[
    {name:"Laisva Lietuva",text:"1990 metų kovo 11 dieną Lietuva atkūrė nepriklausomybę. Lietuva vėl tapo laisva. Žmonės džiaugėsi."},
    {name:"Pavojus laisvei",text:"Sovietų Sąjunga norėjo atimti Lietuvos laisvę. Lietuvos žmonėms kilo pavojus."},
    {name:"Žmonių vienybė",text:"Žmonės susivienijo. Jie taikiai gynė Lietuvos laisvę."},
    {name:"Skaudi netektis",text:"1991 metų sausio 13 dieną žuvo ir buvo sužeista žmonių. Juos prisimename su pagarba."},
    {name:"Išsaugota laisvė",text:"Lietuva išsaugojo nepriklausomybę. Mes gyvename laisvoje Lietuvoje."},
    {name:"Atminties šviesa",text:"Sausio 13-oji – Laisvės gynėjų diena. Uždegame atminimo žvakutes. Įsisegame neužmirštuoles. Prisimename laisvės gynėjus."}
  ];
  const HISTORY_QUESTIONS=[
    {question:"Ką gynė Lietuvos žmonės?",feedback:"Žmonės gynė Lietuvos laisvę.",scene:2},
    {question:"Kada minime Laisvės gynėjų dieną?",feedback:"Laisvės gynėjų diena – sausio 13-oji.",scene:5},
    {question:"Kaip pagerbiame laisvės gynėjus?",feedback:"Uždegame atminimo žvakutę.",scene:5},
    {question:"Kuri gėlė primena laisvės gynėjus?",feedback:"Neužmirštuolė primena laisvės gynėjus.",scene:5}
  ];
  const historyImages=HISTORY_SCENES.map((_,i)=>get("history-scene-"+i));
  const historyElements=HISTORY_QUESTIONS.map((_,i)=>({group:get("history-group-"+i),good:get("history-answer-"+i+"-good"),bad:get("history-answer-"+i+"-bad")}));
  const HISTORY_PLANS=Array.from({length:16},(_,mask)=>HISTORY_QUESTIONS.map((_,i)=>(mask>>i)&1)).filter(plan=>plan.reduce((a,b)=>a+b,0)===2);
  const PETAL_IDS=[0,1,2,3,4];
  const petalPieces=PETAL_IDS.map(i=>get("petal-piece-"+i));
  const petalSlots=PETAL_IDS.map(i=>get("petal-slot-"+i));
  let activePetalDrag=null;
  const PREF_KEY="laisves-kodas-1-maziau-judesio";
  const reducedQuery=window.matchMedia("(prefers-reduced-motion: reduce)");
  const state={phase:"start",reduced:reducedQuery.matches,transition:0,timer:null,placed:[null,null,null],selected:null,feedback:"",complete:false,voiceIndex:0,voiceMatched:new Set(),voiceAnswered:false,voiceComplete:false,voiceFeedback:"",voiceOrder:VOICE_INITIAL_ORDER,voiceLastCorrectPosition:-1,choiceIndex:0,choiceSelected:null,choiceValues:{},choiceComplete:false,bridgeIndex:0,bridgeEarned:0,bridgeAnswered:false,bridgeComplete:false,bridgeFeedback:"",bridgePlan:[],bridgeLastPlan:[],chainPlaced:new Set(),chainSelected:null,chainComplete:false,chainFeedback:"",chainOrder:CHAIN_KEYS,historyMode:"intro",historyIndex:0,historyQuestionIndex:0,historyAnswered:false,historyFeedback:"",historyPlan:[],historyLastPlan:[],flowerFilled:[null,null,null,null,null],flowerSelected:null,flowerComplete:false,flowerFeedback:"",flowerMistakes:0,memorialLit:false,finalMode:"book"};
  try {const saved=localStorage.getItem(PREF_KEY); if(saved==="true") state.reduced=true; else if(saved==="false"&&!reducedQuery.matches) state.reduced=false;} catch {}
  const reduced=()=>state.reduced||reducedQuery.matches;
  function setMotion(){
    el.game.dataset.reduced=String(reduced());
    el.motion.setAttribute("aria-pressed",String(reduced()));
    el.motion.disabled=reducedQuery.matches;
    el.motion.title=reducedQuery.matches?"Mažiau judesio įjungta įrenginio nustatymuose":"";
  }
  function focusControl(control){if(!control.hidden&&!control.disabled) control.focus({preventScroll:true});}
  function shuffleColors(){
    const order=[...FLAG_ORDER];
    for(let i=order.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];
    }
    // The tray must not present the solution already in order.
    if(order.every((c,i)=>c===FLAG_ORDER[i]))[order[0],order[2]]=[order[2],order[0]];
    order.forEach(c=>el.tray.appendChild(colors[c]));
  }
  function resetFlag(){
    state.placed=[null,null,null];state.selected=null;state.feedback="";state.complete=false;
    shuffleColors();
  }
  function showFlag(){
    el.game.dataset.page1Complete=String(state.complete);
    el.life.hidden=!state.complete;
    slots.forEach((slot,i)=>{
      const color=state.placed[i];
      slot.disabled=!!color;
      slot.dataset.filled=String(!!color);
      slot.dataset.color=color||"";
      slot.dataset.over="false";
      slot.textContent=color?COLOR_LABEL[color]:"";
      slot.setAttribute("aria-label",POSITION_LABEL[i]+(color?", "+COLOR_LABEL[color].toLowerCase()+", sudėta":""));
    });
    FLAG_ORDER.forEach(c=>{
      const button=colors[c];
      button.disabled=state.placed.includes(c);
      button.draggable=!button.disabled;
      button.setAttribute("aria-pressed",String(state.selected===c));
    });
  }
  function selectColor(color){
    if(state.phase!=="page1"||state.complete||!FLAG_ORDER.includes(color)||state.placed.includes(color))return;
    state.selected=color;state.feedback="Pasirink vietą.";render();
  }
  function placeColor(index,color=state.selected){
    if(state.phase!=="page1"||state.complete||index<0||index>=slots.length||state.placed[index])return;
    if(!FLAG_ORDER.includes(color)||state.placed.includes(color)){
      state.feedback="Pirmiausia pasirink spalvą.";render();return;
    }
    if(FLAG_ORDER[index]!==color){
      state.selected=color;state.feedback="Pabandyk kitą vietą.";render();return;
    }
    state.placed[index]=color;state.selected=null;
    state.complete=state.placed.every(Boolean);
    state.feedback=state.complete?"":"Sudėk likusias spalvas.";
    render();
    if(state.complete){
      focusControl(el.action);
      // A child using a small screen may have scrolled down to the puzzle.
      // Bring the newly animated landscape into view without changing the page.
      const scene=get("scene");
      if(scene?.getBoundingClientRect&&scene.getBoundingClientRect().top<0)
        scene.scrollIntoView({block:"start",behavior:reduced()?"instant":"smooth"});
    } else {
      const remaining=FLAG_ORDER.find(c=>!state.placed.includes(c));
      if(remaining)focusControl(colors[remaining]);
    }
  }
  function resetVoice(){
    state.voiceIndex=0;state.voiceMatched.clear();state.voiceAnswered=false;state.voiceComplete=false;state.voiceFeedback="";
  }
  function shuffleVoiceOptions(){
    const current=VOICE_METHODS[state.voiceIndex];
    // Choose only layouts where every card changes position. Also prevent
    // the correct answer for the new child occupying the previous correct slot.
    const available=VOICE_ORDERS.filter(order=>
      order.every((method,i)=>method!==state.voiceOrder[i])&&
      order.indexOf(current)!==state.voiceLastCorrectPosition
    );
    const order=available[Math.floor(Math.random()*available.length)];
    state.voiceOrder=order;
    state.voiceLastCorrectPosition=order.indexOf(current);
    const buttons=order.map((method,i)=>{
      const button=voiceElements[method].option;
      // Explicit grid order plus DOM order: visual and keyboard navigation agree.
      button.style.order=String(i);
      return button;
    });
    el.voiceOptions.replaceChildren(...buttons);
  }
  function showVoice(){
    const current=VOICE_METHODS[state.voiceIndex];
    const active=state.phase==="page2";
    el.game.dataset.voiceComplete=String(state.voiceComplete);
    el.voiceOptions.hidden=!active||state.voiceComplete;
    el.voiceFocus.hidden=state.voiceComplete;
    el.voiceGuide.hidden=!state.voiceComplete;
    VOICE_METHODS.forEach(key=>{
      const v=voiceElements[key];
      v.vignette.hidden=key!==current||state.voiceComplete;
      v.bubble.hidden=key!==current||!state.voiceAnswered||state.voiceComplete;
      v.token.hidden=!state.voiceMatched.has(key);
      v.option.disabled=!active||state.voiceAnswered||state.voiceComplete;
      v.option.dataset.picked=String(state.voiceAnswered&&key===current&&!state.voiceComplete);
    });
  }
  function revealSceneIfNeeded(){
    const scene=get("scene");
    if(scene?.getBoundingClientRect&&scene.getBoundingClientRect().top<0)
      scene.scrollIntoView({block:"start",behavior:reduced()?"instant":"smooth"});
  }
  function chooseVoice(key){
    if(state.phase!=="page2"||state.voiceAnswered||state.voiceComplete||!VOICE_METHODS.includes(key))return;
    if(key!==VOICE_METHODS[state.voiceIndex]){
      state.voiceFeedback="Pažiūrėk, ką daro vaikas. Pabandyk dar kartą.";render();
      // On a phone, the guidance may have scrolled above the answer cards.
      const copy=get("guideCopy");
      if(copy?.getBoundingClientRect&&copy.getBoundingClientRect().top<0)
        copy.scrollIntoView({block:"start",behavior:reduced()?"instant":"smooth"});
      return;
    }
    state.voiceMatched.add(key);state.voiceAnswered=true;
    state.voiceFeedback=VOICE_FEEDBACK[key];
    render();focusControl(el.action);
    // Keep the correct child's bubble visible before the child chooses to continue.
    revealSceneIfNeeded();
  }
  function nextVoice(){
    if(state.phase!=="page2")return;
    if(state.voiceComplete){
      state.phase="page3";render();focusPage(el.pageThree);return;
    }
    if(!state.voiceAnswered)return;
    if(state.voiceIndex===VOICE_METHODS.length-1){
      state.voiceComplete=true;state.voiceAnswered=false;state.voiceFeedback="";render();
      focusPage(el.pageTwo);return;
    }
    state.voiceIndex++;state.voiceAnswered=false;state.voiceFeedback="";shuffleVoiceOptions();render();focusPage(el.pageTwo);
  }
  function resetChoices(){
    state.choiceIndex=0;state.choiceSelected=null;state.choiceValues={};state.choiceComplete=false;
  }
  function showChoices(){
    const active=state.phase==="page3";
    const current=CHOICE_QUESTIONS[state.choiceIndex].key;
    el.game.dataset.choiceComplete=String(state.choiceComplete);
    el.choiceOptions.hidden=!active||state.choiceComplete;
    el.treeCollection.hidden=Object.keys(state.choiceValues).length===0;
    CHOICE_QUESTIONS.forEach(q=>{
      const v=choiceElements[q.key],committed=state.choiceValues[q.key];
      v.group.hidden=!active||state.choiceComplete||q.key!==current;
      v.sprout.hidden=!committed;
      v.token.hidden=!committed;
      if(committed){
        const selected=v.options[committed];
        if(v.image.src!==selected.image.src)v.image.src=selected.image.src;
        v.image.setAttribute("width",selected.image.getAttribute("width"));
        v.image.setAttribute("height",selected.image.getAttribute("height"));
        v.label.textContent=selected.label;
      } else {
        v.label.textContent="";
      }
      Object.entries(v.options).forEach(([key,option])=>{
        option.button.disabled=!active||state.choiceComplete||q.key!==current;
        option.button.setAttribute("aria-pressed",String(active&&!state.choiceComplete&&q.key===current&&state.choiceSelected===key));
      });
    });
  }
  function selectChoice(group,key){
    if(state.phase!=="page3"||state.choiceComplete||CHOICE_QUESTIONS[state.choiceIndex].key!==group||
      !Object.hasOwn(choiceElements[group].options,key))return;
    // The child may change their mind as often as they wish before continuing.
    state.choiceSelected=key;
    render();
  }
  function nextChoice(){
    if(state.phase!=="page3")return;
    if(state.choiceComplete){
      state.phase="page4";prepareBridge();render();focusPage(el.pageFour);return;
    }
    const current=CHOICE_QUESTIONS[state.choiceIndex].key;
    if(state.choiceSelected===null)return;
    state.choiceValues[current]=state.choiceSelected;
    state.choiceSelected=null;
    if(state.choiceIndex===CHOICE_QUESTIONS.length-1)state.choiceComplete=true;
    else state.choiceIndex++;
    render();focusPage(el.pageThree);
  }
  function resetBridge(){
    state.bridgeIndex=0;state.bridgeEarned=0;state.bridgeAnswered=false;state.bridgeComplete=false;state.bridgeFeedback="";state.bridgePlan=[];
  }
  function arrangeBridgePair(){
    const v=bridgeElements[BRIDGE_QUESTIONS[state.bridgeIndex].key];
    const buttons=state.bridgePlan[state.bridgeIndex]===0?[v.good,v.bad]:[v.bad,v.good];
    buttons.forEach((button,index)=>button.style.order=String(index));
    v.group.replaceChildren(...buttons);
  }
  function prepareBridge(){
    const available=BRIDGE_PLANS.filter(plan=>!plan.every((side,i)=>side===state.bridgeLastPlan[i]));
    state.bridgePlan=available[Math.floor(Math.random()*available.length)];
    state.bridgeLastPlan=state.bridgePlan;
    arrangeBridgePair();
  }
  function showBridge(){
    const active=state.phase==="page4";
    const current=BRIDGE_QUESTIONS[state.bridgeIndex].key;
    const built=state.bridgeEarned===BRIDGE_QUESTIONS.length;
    el.game.dataset.bridgeBuilt=String(built);
    el.game.dataset.bridgeComplete=String(state.bridgeComplete);
    el.bridgeOptions.hidden=!active||state.bridgeComplete;
    el.bridgeGirl.setAttribute("alt",built?"Mergaitė ant Vienybės tilto.":"Mergaitė kairiajame krante.");
    el.bridgeBoy.setAttribute("alt",built?"Berniukas ant Vienybės tilto.":"Berniukas dešiniajame krante.");
    bridgeParts.forEach((part,index)=>part.hidden=index>=state.bridgeEarned);
    BRIDGE_QUESTIONS.forEach(q=>{
      const v=bridgeElements[q.key];
      v.group.hidden=!active||state.bridgeComplete||q.key!==current;
      v.good.disabled=!active||state.bridgeAnswered||state.bridgeComplete||q.key!==current;
      v.bad.disabled=v.good.disabled;
      v.good.dataset.picked=String(state.bridgeAnswered&&q.key===current&&!state.bridgeComplete);
      v.bad.dataset.picked="false";
    });
  }
  function chooseBridge(key,good){
    if(state.phase!=="page4"||state.bridgeAnswered||state.bridgeComplete||key!==BRIDGE_QUESTIONS[state.bridgeIndex].key)return;
    const q=BRIDGE_QUESTIONS[state.bridgeIndex];
    if(!good){
      state.bridgeFeedback=q.retry;render();
      // Keep the response visible on a small screen; the two cards stay put.
      const copy=get("guideCopy");
      if(copy?.getBoundingClientRect&&copy.getBoundingClientRect().top<0)
        copy.scrollIntoView({block:"start",behavior:reduced()?"instant":"smooth"});
      return;
    }
    state.bridgeAnswered=true;state.bridgeEarned++;
    state.bridgeFeedback=q.feedback;
    render();focusControl(el.action);revealSceneIfNeeded();
  }
  function nextBridge(){
    if(state.phase!=="page4")return;
    if(state.bridgeComplete){
      state.phase="page5";prepareChain();render();focusPage(el.pageFive);return;
    }
    if(!state.bridgeAnswered)return;
    if(state.bridgeIndex===BRIDGE_QUESTIONS.length-1){
      state.bridgeComplete=true;state.bridgeAnswered=false;state.bridgeFeedback="";
      render();focusPage(el.pageFour);return;
    }
    state.bridgeIndex++;state.bridgeAnswered=false;state.bridgeFeedback="";arrangeBridgePair();render();focusPage(el.pageFour);
  }
  function resetChain(){
    state.chainPlaced.clear();state.chainSelected=null;state.chainComplete=false;state.chainFeedback="";activeChainDrag=null;
  }
  function prepareChain(){
    const available=CHAIN_ORDERS.filter(order=>order.every((key,i)=>key!==state.chainOrder[i]));
    state.chainOrder=available[Math.floor(Math.random()*available.length)]||CHAIN_ORDERS[0];
    const pieces=state.chainOrder.map(key=>chainElements[key].piece);
    el.chainTray.replaceChildren(...pieces);
    pieces.forEach((piece,i)=>piece.style.order=String(i));
  }
  function showChain(){
    const active=state.phase==="page5";
    el.game.dataset.chainComplete=String(state.chainComplete);
    el.chainTray.hidden=!active||state.chainComplete;
    el.chainGlow.hidden=!active||!state.chainComplete;
    CHAIN_KEYS.forEach(key=>{
      const v=chainElements[key],filled=state.chainPlaced.has(key);
      v.piece.disabled=!active||filled;
      v.piece.dataset.used=String(filled);
      v.piece.setAttribute("aria-pressed",String(active&&!filled&&state.chainSelected===key));
      v.slot.disabled=!active||filled;
      v.slot.dataset.filled=String(filled);
      v.slot.dataset.over="false";
    });
  }
  function selectChain(key){
    if(state.phase!=="page5"||state.chainComplete||!CHAIN_KEYS.includes(key)||state.chainPlaced.has(key))return;
    state.chainSelected=key;
    state.chainFeedback="Surask jo siluetą.";
    render();
  }
  function placeChain(key,selected=state.chainSelected){
    if(state.phase!=="page5"||state.chainComplete||!CHAIN_KEYS.includes(key)||state.chainPlaced.has(key))return;
    if(!selected){
      state.chainFeedback="Pirmiausia pasirink žmogų.";render();return;
    }
    if(!CHAIN_KEYS.includes(selected)||state.chainPlaced.has(selected))return;
    if(key!==selected){
      state.chainFeedback="Surask šiam žmogui tinkamą vietą.";render();return;
    }
    state.chainPlaced.add(key);state.chainSelected=null;
    state.chainComplete=state.chainPlaced.size===CHAIN_KEYS.length;
    state.chainFeedback="Sudėk likusias figūras.";
    render();
    if(state.chainComplete){focusControl(el.action);revealSceneIfNeeded();}
    else {const next=state.chainOrder.find(k=>!state.chainPlaced.has(k));focusControl(chainElements[next].piece);}
  }
  function resetHistory(){
    state.historyMode="intro";state.historyIndex=0;state.historyQuestionIndex=0;
    state.historyAnswered=false;state.historyFeedback="";state.historyPlan=[];
  }
  function prepareHistoryQuiz(){
    const choices=HISTORY_PLANS.filter(plan=>!plan.every((side,i)=>side===state.historyLastPlan[i]));
    state.historyPlan=choices[Math.floor(Math.random()*choices.length)];
    state.historyLastPlan=state.historyPlan;
    historyElements.forEach((v,i)=>{
      const ordered=state.historyPlan[i]===0?[v.good,v.bad]:[v.bad,v.good];
      v.group.replaceChildren(...ordered);
      ordered.forEach((button,j)=>button.style.order=String(j));
    });
  }
  function historySceneIndex(){
    if(state.historyMode==="review")return HISTORY_QUESTIONS[state.historyQuestionIndex].scene;
    if(state.historyMode==="summary")return HISTORY_SCENES.length-1;
    return state.historyIndex;
  }
  function showHistory(){
    const active=state.phase==="page6",mode=state.historyMode,qi=state.historyQuestionIndex;
    const story=active&&["story","review","summary"].includes(mode),quiz=active&&mode==="quiz",introQuiz=active&&mode==="quiz-intro";
    el.game.dataset.historyMode=mode;
    el.historyAvatar.hidden=!active||introQuiz;
    el.historyRecall.hidden=!quiz||state.historyAnswered;
    el.historyRecall.disabled=!quiz||state.historyAnswered;
    el.historyIntro.hidden=!active||mode!=="intro";
    el.historyStory.hidden=!story;
    el.historyQuizIntro.hidden=!introQuiz;
    el.historyQuiz.hidden=!quiz;
    el.historyTitle.textContent=quiz||introQuiz?"Ką sužinojai?":"Naktis, kurios nepamiršome";
    el.historyProgress.hidden=!active||!["story","quiz","review"].includes(mode);
    el.historyProgress.textContent=quiz
      ?(qi+1)+" iš "+HISTORY_QUESTIONS.length
      :(historySceneIndex()+1)+" iš "+HISTORY_SCENES.length;
    const scene=historySceneIndex();
    historyImages.forEach((image,i)=>image.hidden=!story||i!==scene);
    el.historySceneName.textContent=HISTORY_SCENES[scene].name;
    el.historyQuestion.textContent=HISTORY_QUESTIONS[qi].question;
    historyElements.forEach((v,i)=>{
      v.group.hidden=!quiz||i!==qi;
      const enabled=quiz&&i===qi&&!state.historyAnswered;
      v.good.disabled=!enabled;v.bad.disabled=!enabled;
      v.good.dataset.picked=String(quiz&&i===qi&&state.historyAnswered);
    });
  }
  function chooseHistory(index,good){
    if(state.phase!=="page6"||state.historyMode!=="quiz"||index!==state.historyQuestionIndex||state.historyAnswered)return;
    if(!good){
      state.historyFeedback="Prisimink pasakojimą. Pabandyk dar kartą.";render();
      const copy=get("guideCopy");
      if(copy?.getBoundingClientRect&&copy.getBoundingClientRect().bottom>window.innerHeight)copy.scrollIntoView({block:"nearest",behavior:reduced()?"instant":"smooth"});
      return;
    }
    state.historyAnswered=true;state.historyFeedback=HISTORY_QUESTIONS[index].feedback;
    render();focusControl(el.action);revealSceneIfNeeded();
  }
  function reviewHistory(){
    if(state.phase!=="page6"||state.historyMode!=="quiz"||state.historyAnswered)return;
    state.historyMode="review";render();focusPage(el.pageSix);
  }
  function nextHistory(){
    if(state.phase!=="page6")return;
    if(state.historyMode==="intro")state.historyMode="story";
    else if(state.historyMode==="story"){
      if(state.historyIndex===HISTORY_SCENES.length-1)state.historyMode="quiz-intro";
      else state.historyIndex++;
    } else if(state.historyMode==="quiz-intro"){
      state.historyMode="quiz";prepareHistoryQuiz();
    } else if(state.historyMode==="review"){
      state.historyMode="quiz";state.historyFeedback="";
    } else if(state.historyMode==="quiz"){
      if(!state.historyAnswered)return;
      if(state.historyQuestionIndex===HISTORY_QUESTIONS.length-1)state.historyMode="summary";
      else {state.historyQuestionIndex++;state.historyAnswered=false;state.historyFeedback="";}
    } else if(state.historyMode==="summary"){
      state.phase="page7";render();focusPage(el.pageSeven);return;
    }
    render();focusPage(el.pageSix);
  }
  function resetFlower(){
    state.flowerFilled=PETAL_IDS.map(()=>null);state.flowerSelected=null;
    state.flowerComplete=false;state.flowerFeedback="";state.flowerMistakes=0;activePetalDrag=null;
  }
  function showFlower(){
    const active=state.phase==="page7",complete=state.flowerComplete;
    el.game.dataset.flowerComplete=String(complete);
    el.petalTray.hidden=!active||complete;el.flowerGlow.hidden=!active||!complete;
    const hint=state.flowerMistakes>=2?state.flowerFilled.indexOf(null):-1;
    PETAL_IDS.forEach(i=>{
      const used=state.flowerFilled.includes(i),filled=state.flowerFilled[i]!==null;
      const piece=petalPieces[i],slot=petalSlots[i];
      piece.disabled=!active||used||complete;
      piece.dataset.used=String(used);
      piece.setAttribute("aria-pressed",String(active&&!used&&state.flowerSelected===i));
      slot.disabled=!active||filled||complete;
      slot.dataset.filled=String(filled);
      slot.dataset.over="false";
      slot.dataset.hint=String(active&&!complete&&!filled&&i===hint);
    });
  }
  function selectPetal(id,moveFocus=true){
    if(state.phase!=="page7"||state.flowerComplete||!PETAL_IDS.includes(id)||state.flowerFilled.includes(id))return;
    state.flowerSelected=id;state.flowerFeedback="Pasirink laisvą žiedlapio vietą.";render();
    if(moveFocus)focusControl(petalSlots[state.flowerFilled.indexOf(null)]);
  }
  function invalidPetalDrop(clearSelection=true){
    if(state.phase!=="page7"||state.flowerComplete)return;
    if(clearSelection)state.flowerSelected=null;
    state.flowerMistakes++;
    state.flowerFeedback="Pabandyk prie gėlės vidurėlio.";render();
  }
  function placePetal(slotIndex,selected=state.flowerSelected){
    if(state.phase!=="page7"||state.flowerComplete||!PETAL_IDS.includes(slotIndex))return;
    if(state.flowerFilled[slotIndex]!==null)return;
    if(selected===null){state.flowerFeedback="Pirmiausia pasirink žiedlapį.";render();return;}
    if(!PETAL_IDS.includes(selected)||state.flowerFilled.includes(selected))return;
    state.flowerFilled[slotIndex]=selected;state.flowerSelected=null;state.flowerMistakes=0;
    state.flowerComplete=state.flowerFilled.every(id=>id!==null);
    state.flowerFeedback="Sudėk likusius žiedlapius.";render();
    if(state.flowerComplete){focusControl(el.action);revealSceneIfNeeded();}
    else focusControl(petalPieces[PETAL_IDS.find(id=>!state.flowerFilled.includes(id))]);
  }
  function resetMemorial(){
    state.memorialLit=false;
  }
  function showMemorial(){
    const active=state.phase==="page8",lit=state.memorialLit;
    el.game.dataset.memorialLit=String(lit);
    el.memorialCandle.disabled=!active||lit;
    el.memorialCandle.setAttribute("aria-label",lit?"Uždegta atminimo žvakutė":"Uždek virtualią atminimo žvakutę");
    el.memorialGlow.hidden=!active||!lit;
    el.memorialFlower.hidden=!active||!lit;
    el.memorialGuideBefore.hidden=!active||lit;
    el.memorialGuideAfter.hidden=!active||!lit;
  }
  function lightMemorial(){
    if(state.phase!=="page8"||state.memorialLit)return;
    state.memorialLit=true;render();focusControl(el.action);revealSceneIfNeeded();
  }
  function allPagesComplete(){
    return state.complete&&state.voiceComplete&&state.choiceComplete&&state.bridgeComplete&&state.chainComplete&&
      state.historyMode==="summary"&&state.historyAnswered&&state.flowerComplete&&state.memorialLit;
  }
  let awardObjectUrl=null;
  // Capture the original embedded image URLs before choice artwork is changed by play.
  const embeddedBookAssets=new Map(Array.from(document.querySelectorAll?.("img[data-book-path]")||[],img=>[img.getAttribute("data-book-path"),img.getAttribute("src")]));
  let readerIndex=0,readerZoomed=false,readerJob=0,pdfJob=0,readerPdfUrl=null,readerPdfBusy=false;
  function readerAvailable(){return state.phase==="final"&&state.finalMode==="reader"&&allPagesComplete();}
  let localBookAssetsPromise=null;
  async function loadBookImage(path){
    let source=embeddedBookAssets.get(path);
    if(!source&&location.protocol==="file:"){
      // Local file origins may taint a canvas. Load embedded assets only on demand
      // for the modular file version; hosted and single-file builds skip this.
      if(!globalThis.LAISVES_BOOK_ASSETS){
        if(!localBookAssetsPromise)localBookAssetsPromise=new Promise((resolve,reject)=>{
          const script=document.createElement("script");script.src="book-assets.js";
          script.onload=resolve;script.onerror=()=>{localBookAssetsPromise=null;reject(Error("Nepavyko įkelti knygos iliustracijų"));};
          document.head.appendChild(script);
        });
        await localBookAssetsPromise;
      }
      source=globalThis.LAISVES_BOOK_ASSETS?.[path];
    }
    return new Promise((resolve,reject)=>{
      const img=new Image();
      img.onload=()=>resolve(img);
      img.onerror=()=>reject(Error("Nepavyko įkelti iliustracijos: "+path));
      img.src=source||path;
    });
  }
  function showReaderControls(){
    const active=readerAvailable(),ready=active&&!!readerPdfUrl;
    el.readerPrev.disabled=!active||readerIndex===0;
    el.readerNext.disabled=!active||readerIndex===LaisvesBook.TITLES.length-1;
    el.readerBack.disabled=!active;
    el.readerZoom.disabled=!active;
    el.readerZoom.setAttribute("aria-pressed",String(readerZoomed));
    el.readerZoom.textContent=readerZoomed?"Sumažinti":"Padidinti";
    el.readerPaper.dataset.zoom=String(readerZoomed);
    el.readerPdf.hidden=ready;
    el.readerPdf.disabled=!active||readerPdfBusy;
    el.readerPdfDownload.hidden=!ready;el.readerPdfOpen.hidden=!ready;
    if(ready){
      el.readerPdfDownload.setAttribute("href",readerPdfUrl);
      el.readerPdfOpen.setAttribute("href",readerPdfUrl);
    }else{
      el.readerPdfDownload.removeAttribute("href");
      el.readerPdfOpen.removeAttribute("href");
    }
    el.readerCount.textContent=(readerIndex+1)+" iš "+LaisvesBook.TITLES.length;
  }
  async function drawReaderPage(){
    if(!readerAvailable())return;
    const job=++readerJob,index=readerIndex,choices={...state.choiceValues};
    showReaderControls();
    el.readerStatus.textContent="Atverčiamas puslapis…";el.readerStatus.hidden=false;
    el.readerCanvas.hidden=true;
    try{
      const paper=document.createElement("canvas");
      await LaisvesBook.renderPage(paper,index,choices,HISTORY_SCENES,loadBookImage);
      if(job!==readerJob||!readerAvailable())return;
      const canvas=el.readerCanvas;canvas.width=LaisvesBook.W;canvas.height=LaisvesBook.H;
      canvas.getContext("2d").drawImage(paper,0,0);
      canvas.setAttribute("aria-label",LaisvesBook.TITLES[index]+". "+LaisvesBook.pageText(index,choices,HISTORY_SCENES));
      canvas.hidden=false;el.readerStatus.hidden=true;
    }catch(error){
      if(job!==readerJob||!readerAvailable())return;
      el.readerStatus.textContent="Nepavyko atverti puslapio. Pabandyk dar kartą.";
      console.error(error);
    }
  }
  function turnReaderPage(delta){
    if(!readerAvailable())return;
    const next=readerIndex+delta;
    if(next<0||next>=LaisvesBook.TITLES.length)return;
    readerIndex=next;drawReaderPage();saveProgress();
    if(delta>0&&readerIndex===LaisvesBook.TITLES.length-1)focusControl(el.readerPrev);
    if(delta<0&&readerIndex===0)focusControl(el.readerNext);
  }
  function closeReader(){
    if(!readerAvailable())return;
    ++readerJob;++pdfJob;readerPdfBusy=false;
    el.readerPdfStatus.hidden=true;
    state.finalMode="award";render();focusPage(el.finalWorld);
  }
  async function downloadBookPDF(){
    if(!readerAvailable()||readerPdfBusy||readerPdfUrl)return;
    const job=++pdfJob,choices={...state.choiceValues},pages=[];
    readerPdfBusy=true;showReaderControls();el.readerPdfStatus.hidden=false;
    try{
      const paper=document.createElement("canvas");
      for(let index=0;index<LaisvesBook.TITLES.length;index++){
        if(job!==pdfJob||!readerAvailable())return;
        el.readerPdfStatus.textContent="Ruošiama knyga: "+(index+1)+" iš "+LaisvesBook.TITLES.length+"…";
        await LaisvesBook.renderPage(paper,index,choices,HISTORY_SCENES,loadBookImage);
        const jpeg=await new Promise((resolve,reject)=>paper.toBlob(blob=>blob?resolve(blob):reject(Error("Nepavyko parengti puslapio")),"image/jpeg",.92));
        pages.push(new Uint8Array(await jpeg.arrayBuffer()));
      }
      if(job!==pdfJob||!readerAvailable())return;
      readerPdfUrl=URL.createObjectURL(new Blob([LaisvesBook.makePDF(pages)],{type:"application/pdf"}));
      readerPdfBusy=false;showReaderControls();
      el.readerPdfStatus.textContent="PDF paruoštas.";
      // A persistent download link is also available if automatic saving is blocked.
      el.readerPdfDownload.focus({preventScroll:true});el.readerPdfDownload.click();
    }catch(error){
      if(job!==pdfJob||!readerAvailable())return;
      readerPdfBusy=false;showReaderControls();
      el.readerPdfStatus.textContent="Nepavyko parengti PDF. Pabandyk dar kartą.";
      console.error(error);
    }
  }
  function resetFinal(){
    state.finalMode="book";
    ++readerJob;++pdfJob;readerIndex=0;readerZoomed=false;readerPdfBusy=false;
    el.readerStatus.hidden=true;el.readerPdfStatus.hidden=true;
    if(readerPdfUrl){try{URL.revokeObjectURL(readerPdfUrl);}catch{}readerPdfUrl=null;}
    if(awardObjectUrl){
      try{URL.revokeObjectURL(awardObjectUrl);}catch{}
      awardObjectUrl=null;
    }
  }
  // The modular source links the original PNG. The standalone HTML embeds
  // exactly the same bytes and provides a Blob URL with an open-image fallback.
  function getAwardHref(){
    const original=el.awardDownload.getAttribute("data-award-source")||"assets--finalas--apdovanojimas.png";
    if(!original.startsWith("data:image/png;base64,"))return original;
    if(awardObjectUrl)return awardObjectUrl;
    try{
      const data=atob(original.slice("data:image/png;base64,".length));
      const bytes=new Uint8Array(data.length);
      for(let i=0;i<data.length;i++)bytes[i]=data.charCodeAt(i);
      awardObjectUrl=URL.createObjectURL(new Blob([bytes],{type:"image/png"}));
      return awardObjectUrl;
    }catch{return original;}
  }
  function finalAwardAvailable(){
    return state.phase==="final"&&state.finalMode==="award"&&allPagesComplete();
  }
  function showFinal(){
    const active=state.phase==="final"&&allPagesComplete();
    const award=active&&state.finalMode==="award",book=active&&state.finalMode==="book",reader=active&&state.finalMode==="reader";
    el.game.dataset.finalMode=state.finalMode;
    el.finalWorld.hidden=!active;
    el.finalTitle.textContent=award?"Tavo apdovanojimas":"Mano laisvės knyga";
    el.finalBookView.hidden=!book;
    el.finalAwardView.hidden=!award;
    el.finalReaderView.hidden=!reader;showReaderControls();
    el.collectAward.disabled=!book;el.viewFinalBook.disabled=!award;el.restartFinal.disabled=!award;
    el.gameGuidance.hidden=active;
    // The top reset and the award-screen reset are the same action, not duplicates.
    el.reset.hidden=award;
    el.awardDownload.hidden=!award;el.awardOpen.hidden=!award;
    if(award){
      const href=getAwardHref();
      el.awardDownload.setAttribute("href",href);el.awardOpen.setAttribute("href",href);
    }else{
      el.awardDownload.removeAttribute("href");el.awardOpen.removeAttribute("href");
    }
  }
  function collectFinalAward(){
    if(state.phase!=="final"||!allPagesComplete()||state.finalMode!=="book")return;
    state.finalMode="award";render();focusPage(el.finalWorld);
  }
  function viewCompletedBook(){
    if(!finalAwardAvailable())return;
    state.finalMode="reader";render();focusPage(el.finalWorld);drawReaderPage();
  }
  function focusPage(page){
    const heading=page.querySelector("h2");heading.setAttribute("tabindex","-1");heading.focus({preventScroll:true});
    revealSceneIfNeeded();
  }
  function render(){
    const p=state.phase;
    el.game.dataset.phase=p;
    el.candle.disabled=p!=="start";
    el.book.disabled=p!=="ready";
    el.book.setAttribute("aria-label",p==="ready"?"Atversk Laisvės knygą":"Uždara Laisvės knyga");
    el.intro.hidden=p==="page1"||p==="page2"||p==="page3"||p==="page4"||p==="page5"||p==="page6"||p==="page7"||p==="page8"||p==="final";
    el.page.hidden=p!=="page1";
    el.pageTwo.hidden=p!=="page2";
    el.pageThree.hidden=p!=="page3";
    el.pageFour.hidden=p!=="page4";
    el.pageFive.hidden=p!=="page5";
    el.pageSix.hidden=p!=="page6";
    el.pageSeven.hidden=p!=="page7";
    el.pageEight.hidden=p!=="page8";
    el.puzzle.hidden=p!=="page1";
    el.note.hidden=true;
    const canContinue=p==="opened"||(p==="page1"&&state.complete)||(p==="page2"&&(state.voiceAnswered||state.voiceComplete))||(p==="page3"&&(state.choiceSelected!==null||state.choiceComplete))||(p==="page4"&&(state.bridgeAnswered||state.bridgeComplete))||(p==="page5"&&state.chainComplete)||(p==="page6"&&(state.historyMode!=="quiz"||state.historyAnswered))||(p==="page7"&&state.flowerComplete)||(p==="page8"&&allPagesComplete());
    el.action.hidden=!canContinue;
    el.action.disabled=!canContinue;
    el.action.textContent=p==="page6"&&state.historyMode==="review"?"Grįžti prie klausimo":"Toliau";
    showFlag();showVoice();showChoices();showBridge();showChain();showHistory();showFlower();showMemorial();showFinal();
    if(p==="start"){
      el.instruction.textContent="Paliesk žvakutę.";
    } else if(p==="igniting"){
      el.instruction.textContent="Žvakutė nušvito…";
    } else if(p==="ready"){
      el.instruction.textContent="Labas! Aš – Švieselė. Atversk Laisvės knygą!";
    } else if(p==="opening"){
      el.instruction.textContent="Knyga atsiveria…";
    } else if(p==="opened"){
      el.instruction.textContent="Knyga atsivėrė!";
      el.action.textContent="Toliau";
    } else if(p==="page1"){
      el.instruction.textContent=state.complete
        ?"Geltona, žalia, raudona. Tai Lietuvos vėliava. Lietuva – mūsų šalis."
        :state.feedback||"Tai – mūsų Lietuva. Sudėk Lietuvos vėliavą.";
    } else if(p==="page2"){
      el.instruction.textContent=state.voiceComplete
        ?"Mes bendraujame skirtingai. Kiekvienas turi teisę būti išgirstas ir suprastas."
        :state.voiceFeedback||(state.voiceIndex===0
          ?"Visi norime būti suprasti. Žmonės bendrauja įvairiai. Surask, kaip bendrauja vaikas."
          :"Kaip bendrauja vaikas?");
    } else if(p==="page3"){
      el.instruction.textContent=state.choiceComplete
        ?"Tai tavo pasirinkimų medis. Tu gali rinktis. Kiti taip pat gali rinktis."
        :(state.choiceIndex===0?"Kiekvienas mėgstame skirtingus dalykus. ":"")+CHOICE_QUESTIONS[state.choiceIndex].question;
    } else if(p==="page4"){
      el.instruction.textContent=state.bridgeComplete
        ?"Tu pastatei Vienybės tiltą. Geri poelgiai mus sujungia."
        :state.bridgeFeedback||((state.bridgeIndex===0?"Du vaikai laukia skirtinguose upelio krantuose. Padėk pastatyti Vienybės tiltą. ":"")+BRIDGE_QUESTIONS[state.bridgeIndex].question);
    } else if(p==="page5"){
      el.instruction.textContent=state.chainComplete
        ?"Mes esame skirtingi. Susivieniję esame stiprūs."
        :state.chainFeedback||"Sudėk šešis žmones į vieną grandinę.";
    } else if(p==="page6"){
      if(state.historyMode==="intro")el.instruction.textContent="Lietuvos laisvę reikėjo apginti. Papasakosiu, kas nutiko.";
      else if(state.historyMode==="story"||state.historyMode==="review")el.instruction.textContent=HISTORY_SCENES[historySceneIndex()].text;
      else if(state.historyMode==="quiz-intro")el.instruction.textContent="Prisiminkime, ką sužinojai. Pasirink paveikslėlį.";
      else if(state.historyMode==="quiz")el.instruction.textContent=state.historyFeedback||"Pasirink paveikslėlį.";
      else el.instruction.textContent="Dabar žinai, kodėl prisimename Sausio 13-ąją.";
    } else if(p==="page7"){
      el.instruction.textContent=state.flowerComplete
        ?"Ši gėlė vadinama neužmirštuole. Ji primena žmones, gynusius Lietuvos laisvę. Mes jų nepamirštame."
        :state.flowerFeedback||"Sudėk penkis žiedlapius. Pražydink neužmirštuolę!";
    } else if(p==="page8"){
      el.instruction.textContent=state.memorialLit
        ?"Prisimename. Dėkojame. Saugome laisvę."
        :"Sausio 13-ąją uždegame žvakutes. Prisimename žmones, gynusius Lietuvos laisvę. Paliesk žvakutę ekrane.";
    } else if(p==="final"){
      el.instruction.textContent="";
    }
    saveProgress();
  }
  function finishLater(next,ms){
    const token=++state.transition;
    clearTimeout(state.timer);
    const complete=()=>{
      if(token!==state.transition)return;
      state.phase=next;state.timer=null;render();
      if(next==="ready")focusControl(el.book);
      if(next==="opened")focusControl(el.action);
      if(next==="page1"){const heading=el.page.querySelector("h2");heading.setAttribute("tabindex","-1");heading.focus({preventScroll:true});}
    };
    if(reduced())complete();else state.timer=setTimeout(complete,ms);
  }
  function light(){
    if(state.phase!=="start")return;
    state.phase="igniting";render();finishLater("ready",1090);
  }
  function open(){
    if(state.phase!=="ready")return;
    state.phase="opening";render();finishLater("opened",1150);
  }
  function reset(){
    ++state.transition;clearTimeout(state.timer);state.timer=null;state.phase="start";resetFlag();resetVoice();resetChoices();resetBridge();resetChain();resetHistory();resetFlower();resetMemorial();resetFinal();render();focusControl(el.candle);
  }
  function askReset(){
    if(state.phase==="start"){reset();return;}
    if(typeof el.resetDialog.showModal==="function")el.resetDialog.showModal();
    else if(window.confirm("Pradėti iš naujo?"))reset();
  }
  el.candle.addEventListener("click",light);
  el.book.addEventListener("click",open);
  el.action.addEventListener("click",event=>{
    if(state.phase==="opened"){
      ++state.transition;clearTimeout(state.timer);state.timer=null;state.phase="page1";render();
      const heading=el.page.querySelector("h2");heading.setAttribute("tabindex","-1");heading.focus({preventScroll:true});
    } else if(state.phase==="page1"&&state.complete){
      state.phase="page2";shuffleVoiceOptions();render();
      focusPage(el.pageTwo);
    } else if(state.phase==="page2"){
      if(event?.detail>1)return;
      nextVoice();
    } else if(state.phase==="page3"){
      if(event?.detail>1)return;
      nextChoice();
    } else if(state.phase==="page4"){
      if(event?.detail>1)return;
      nextBridge();
    } else if(state.phase==="page5"&&state.chainComplete){
      if(event?.detail>1)return;
      state.phase="page6";resetHistory();render();focusPage(el.pageSix);
    } else if(state.phase==="page6"){
      if(event?.detail>1)return;
      nextHistory();
    } else if(state.phase==="page7"&&state.flowerComplete){
      if(event?.detail>1)return;
      state.phase="page8";render();focusPage(el.pageEight);
    } else if(state.phase==="page8"&&allPagesComplete()){
      if(event?.detail>1)return;
      state.phase="final";state.finalMode="book";render();focusPage(el.finalWorld);
    }
  });
  el.collectAward.addEventListener("click",collectFinalAward);
  el.viewFinalBook.addEventListener("click",viewCompletedBook);
  el.readerBack.addEventListener("click",closeReader);
  el.readerPrev.addEventListener("click",()=>turnReaderPage(-1));
  el.readerNext.addEventListener("click",()=>turnReaderPage(1));
  el.readerZoom.addEventListener("click",()=>{if(readerAvailable()){readerZoomed=!readerZoomed;showReaderControls();saveProgress();}});
  el.readerPdf.addEventListener("click",downloadBookPDF);
  [el.readerPdfDownload,el.readerPdfOpen].forEach(link=>link.addEventListener("click",event=>{
    if(!readerAvailable()||!readerPdfUrl)event?.preventDefault?.();
  }));
  el.restartFinal.addEventListener("click",()=>{if(finalAwardAvailable())askReset();});
  [el.awardDownload,el.awardOpen].forEach(link=>link.addEventListener("click",event=>{
    if(!finalAwardAvailable())event?.preventDefault?.();
  }));
  el.memorialCandle.addEventListener("click",lightMemorial);
  PETAL_IDS.forEach(i=>{
    const piece=petalPieces[i],slot=petalSlots[i];
    piece.addEventListener("click",()=>selectPetal(i));
    piece.addEventListener("dragstart",e=>{
      if(state.phase!=="page7"||state.flowerComplete||piece.disabled){e.preventDefault();return;}
      activePetalDrag=i;e.dataTransfer.effectAllowed="move";
      e.dataTransfer.setData("text/plain",String(i));
      const ghost=piece.querySelector(".petal-portrait");
      if(ghost?.offsetWidth&&e.dataTransfer.setDragImage)e.dataTransfer.setDragImage(ghost,ghost.offsetWidth/2,ghost.offsetHeight/2);
      selectPetal(i,false);
    });
    piece.addEventListener("dragend",()=>{
      if(activePetalDrag!==null){activePetalDrag=null;invalidPetalDrop();}
      petalSlots.forEach(v=>v.dataset.over="false");
    });
    slot.addEventListener("click",e=>{e?.stopPropagation?.();placePetal(i);});
    slot.addEventListener("dragover",e=>{
      if(state.phase!=="page7"||activePetalDrag===null||slot.disabled)return;
      e.preventDefault();e.stopPropagation?.();e.dataTransfer.dropEffect="move";slot.dataset.over="true";
    });
    slot.addEventListener("dragleave",()=>{slot.dataset.over="false";});
    slot.addEventListener("drop",e=>{
      e.preventDefault();e.stopPropagation?.();slot.dataset.over="false";
      if(activePetalDrag===null)return;
      const id=activePetalDrag;activePetalDrag=null;
      if(e.dataTransfer.getData("text/plain")===String(id)&&!slot.disabled)placePetal(i,id);
      else invalidPetalDrop();
    });
  });
  el.pageSeven.addEventListener("dragover",e=>{
    if(state.phase==="page7"&&activePetalDrag!==null){e.preventDefault();e.dataTransfer.dropEffect="move";}
  });
  el.pageSeven.addEventListener("drop",e=>{
    if(state.phase!=="page7"||activePetalDrag===null)return;
    e.preventDefault();activePetalDrag=null;invalidPetalDrop();
  });
  el.flowerLandscape.addEventListener("click",e=>{
    if(e?.target===el.flowerLandscape&&state.flowerSelected!==null)invalidPetalDrop(false);
  });
  el.historyRecall.addEventListener("click",reviewHistory);
  historyElements.forEach((v,i)=>{
    v.good.addEventListener("click",()=>chooseHistory(i,true));
    v.bad.addEventListener("click",()=>chooseHistory(i,false));
  });
  CHAIN_KEYS.forEach(key=>{
    const {piece,slot}=chainElements[key];
    piece.addEventListener("click",()=>selectChain(key));
    piece.addEventListener("dragstart",e=>{
      if(state.phase!=="page5"||state.chainComplete||piece.disabled){e.preventDefault();return;}
      activeChainDrag=key;
      e.dataTransfer.effectAllowed="move";
      e.dataTransfer.setData("text/plain",key);
      const ghost=piece.querySelector(".chain-portrait");
      if(ghost?.offsetWidth&&e.dataTransfer.setDragImage)e.dataTransfer.setDragImage(ghost,ghost.offsetWidth/2,ghost.offsetHeight/2);
      selectChain(key);
    });
    piece.addEventListener("dragend",()=>{activeChainDrag=null;CHAIN_KEYS.forEach(k=>chainElements[k].slot.dataset.over="false");});
    slot.addEventListener("click",()=>placeChain(key));
    slot.addEventListener("dragover",e=>{
      if(state.phase!=="page5"||!activeChainDrag||slot.disabled)return;
      e.preventDefault();e.dataTransfer.dropEffect="move";slot.dataset.over="true";
    });
    slot.addEventListener("dragleave",()=>{slot.dataset.over="false";});
    slot.addEventListener("drop",e=>{
      e.preventDefault();slot.dataset.over="false";
      if(activeChainDrag&&e.dataTransfer.getData("text/plain")===activeChainDrag)placeChain(key,activeChainDrag);
      activeChainDrag=null;
    });
  });
  BRIDGE_QUESTIONS.forEach(q=>{
    const v=bridgeElements[q.key];
    v.good.addEventListener("click",()=>chooseBridge(q.key,true));
    v.bad.addEventListener("click",()=>chooseBridge(q.key,false));
  });
  CHOICE_QUESTIONS.forEach(q=>q.options.forEach(([key])=>choiceElements[q.key].options[key].button.addEventListener("click",()=>selectChoice(q.key,key))));
  VOICE_METHODS.forEach(key=>voiceElements[key].option.addEventListener("click",()=>chooseVoice(key)));
  let activeDrag=null;
  FLAG_ORDER.forEach(c=>{
    const button=colors[c];
    button.addEventListener("click",()=>selectColor(c));
    button.addEventListener("dragstart",e=>{
      if(state.phase!=="page1"||state.complete||button.disabled){e.preventDefault();return;}
      activeDrag=c;
      e.dataTransfer.effectAllowed="move";
      e.dataTransfer.setData("text/plain",c);
      selectColor(c);
    });
    button.addEventListener("dragend",()=>{activeDrag=null;slots.forEach(slot=>slot.dataset.over="false");});
  });
  slots.forEach((slot,i)=>{
    slot.addEventListener("click",()=>placeColor(i));
    slot.addEventListener("dragover",e=>{
      if(state.phase!=="page1"||!activeDrag||slot.disabled)return;
      e.preventDefault();e.dataTransfer.dropEffect="move";slot.dataset.over="true";
    });
    slot.addEventListener("dragleave",()=>{slot.dataset.over="false";});
    slot.addEventListener("drop",e=>{
      e.preventDefault();slot.dataset.over="false";
      if(!activeDrag)return;
      const color=e.dataTransfer.getData("text/plain");
      if(color===activeDrag)placeColor(i,color);
      activeDrag=null;
    });
  });
  el.motion.addEventListener("click",()=>{
    state.reduced=!state.reduced;
    try{localStorage.setItem(PREF_KEY,String(state.reduced));}catch{}
    setMotion();
    if(reduced() && state.phase==="igniting")finishLater("ready",0);
    if(reduced() && state.phase==="opening")finishLater("opened",0);
  });
  reducedQuery.addEventListener?.("change",()=>{
    setMotion();
    if(reduced() && state.phase==="igniting")finishLater("ready",0);
    if(reduced() && state.phase==="opening")finishLater("opened",0);
  });
  el.reset.addEventListener("click",askReset);
  get("cancelReset").addEventListener("click",()=>el.resetDialog.close());
  get("confirmReset").addEventListener("click",()=>{el.resetDialog.close();reset();});
  const allowFullscreen=!!(document.fullscreenEnabled&&el.game.requestFullscreen);
  el.fullscreen.hidden=!allowFullscreen;
  el.fullscreen.addEventListener("click",async()=>{
    try{if(document.fullscreenElement)await document.exitFullscreen();else await el.game.requestFullscreen();}catch{el.fullscreen.hidden=true;}
  });
  document.addEventListener("fullscreenchange",()=>{el.fullscreen.textContent=document.fullscreenElement?"Išeiti iš viso ekrano":"Visas ekranas";});
  // Only game state is stored; no personal identifiers or downloaded files.
  const SAVE_KEY="laisves-kodas-i:progress:v1";
  let resumeData=null,saveEnabled=false,storageAvailable=true;
  const phaseNames={ready:"Laisvės knygos pradžia",opened:"Laisvės knygos pradžia",page1:"Mano Lietuva",page2:"Mano balsas",page3:"Aš galiu rinktis",page4:"Laisvę saugome kartu",page5:"Kartu esame stiprūs",page6:"Naktis, kurios nepamiršome",page7:"Neužmiršk",page8:"Atminimo žvakutė",final:"Mano laisvės knyga"};
  const snapshotKeys=Object.keys(state).filter(k=>!["reduced","transition","timer"].includes(k));
  function progressSnapshot(){
    const data=Object.fromEntries(snapshotKeys.map(k=>[k,state[k] instanceof Set?[...state[k]]:state[k]]));
    data.phase=state.phase==="igniting"?"ready":state.phase==="opening"?"opened":state.phase;
    data.flagOrder=Array.from(el.tray.children,b=>b.id.slice("color-".length));
    data.readerIndex=readerIndex;data.readerZoomed=readerZoomed;
    return {version:1,data};
  }
  const intRange=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
  const uniqueSubset=(a,allowed)=>Array.isArray(a)&&a.every(x=>allowed.includes(x))&&new Set(a).size===a.length;
  const permutation=(a,allowed)=>uniqueSubset(a,allowed)&&a.length===allowed.length;
  const planValid=(a,plans)=>Array.isArray(a)&&(a.length===0||plans.some(p=>p.join(",")===a.join(",")));
  function validateProgress(record){
    if(!record||record.version!==1||!record.data)throw Error("version");
    const s=record.data;
    const valid=Object.hasOwn(phaseNames,s.phase)&&snapshotKeys.every(k=>Object.hasOwn(s,k))&&
      ["complete","voiceAnswered","voiceComplete","choiceComplete","bridgeAnswered","bridgeComplete","chainComplete","historyAnswered","flowerComplete","memorialLit"].every(k=>typeof s[k]==="boolean")&&
      ["feedback","voiceFeedback","bridgeFeedback","chainFeedback","historyFeedback","flowerFeedback"].every(k=>typeof s[k]==="string"&&s[k].length<500)&&
      Array.isArray(s.placed)&&s.placed.length===3&&s.placed.every((v,i)=>v===null||v===FLAG_ORDER[i])&&s.complete===s.placed.every(Boolean)&&
      (s.selected===null||FLAG_ORDER.includes(s.selected)&&!s.placed.includes(s.selected))&&
      permutation(s.flagOrder,FLAG_ORDER)&&intRange(s.voiceIndex,4)&&uniqueSubset(s.voiceMatched,VOICE_METHODS)&&permutation(s.voiceOrder,VOICE_METHODS)&&Number.isInteger(s.voiceLastCorrectPosition)&&s.voiceLastCorrectPosition>=-1&&s.voiceLastCorrectPosition<=4&&
      intRange(s.choiceIndex,4)&&s.choiceValues&&typeof s.choiceValues==="object"&&!Array.isArray(s.choiceValues)&&Object.entries(s.choiceValues).every(([k,v])=>CHOICE_QUESTIONS.some(q=>q.key===k&&q.options.some(o=>o[0]===v)))&&
      (s.choiceSelected===null||CHOICE_QUESTIONS[s.choiceIndex].options.some(o=>o[0]===s.choiceSelected))&&
      intRange(s.bridgeIndex,4)&&intRange(s.bridgeEarned,5)&&planValid(s.bridgePlan,BRIDGE_PLANS)&&planValid(s.bridgeLastPlan,BRIDGE_PLANS)&&
      uniqueSubset(s.chainPlaced,CHAIN_KEYS)&&permutation(s.chainOrder,CHAIN_KEYS)&&(s.chainSelected===null||CHAIN_KEYS.includes(s.chainSelected))&&s.chainComplete===(s.chainPlaced.length===6)&&
      ["intro","story","quiz-intro","quiz","review","summary"].includes(s.historyMode)&&intRange(s.historyIndex,5)&&intRange(s.historyQuestionIndex,3)&&planValid(s.historyPlan,HISTORY_PLANS)&&planValid(s.historyLastPlan,HISTORY_PLANS)&&
      Array.isArray(s.flowerFilled)&&s.flowerFilled.length===5&&uniqueSubset(s.flowerFilled.filter(x=>x!==null),PETAL_IDS)&&s.flowerComplete===s.flowerFilled.every(x=>x!==null)&&(s.flowerSelected===null||PETAL_IDS.includes(s.flowerSelected))&&Number.isInteger(s.flowerMistakes)&&s.flowerMistakes>=0&&
      ["book","award","reader"].includes(s.finalMode)&&intRange(s.readerIndex,LaisvesBook.TITLES.length-1)&&typeof s.readerZoomed==="boolean";
    if(!valid)throw Error("invalid");
    const n=Number(s.phase.slice(4))||(s.phase==="final"?9:0);
    if((n>=2&&!s.complete)||(n>=3&&!s.voiceComplete)||(n>=4&&!s.choiceComplete)||(n>=5&&!s.bridgeComplete)||(n>=6&&!s.chainComplete)||(n>=7&&!(s.historyMode==="summary"&&s.historyAnswered))||(n>=8&&!s.flowerComplete)||(n>=9&&!s.memorialLit)||(n>=4&&s.bridgePlan.length!==5)||(["quiz","review","summary"].includes(s.historyMode)&&s.historyPlan.length!==4))throw Error("sequence");
    return s;
  }
  function saveProgress(){
    if(!saveEnabled||resumeData||!storageAvailable)return;
    try{
      if(state.phase==="start")localStorage.removeItem(SAVE_KEY);
      else localStorage.setItem(SAVE_KEY,JSON.stringify(progressSnapshot()));
    }catch{storageAvailable=false;const warning=get("progressStorageNotice");if(warning)warning.hidden=false;}
  }
  function restoreProgress(s){
    for(const k of snapshotKeys)state[k]=["voiceMatched","chainPlaced"].includes(k)?new Set(s[k]):s[k];
    s.flagOrder.forEach(c=>el.tray.appendChild(colors[c]));
    el.voiceOptions.replaceChildren(...s.voiceOrder.map((k,i)=>{const b=voiceElements[k].option;b.style.order=String(i);return b;}));
    if(s.bridgePlan.length)arrangeBridgePair();
    el.chainTray.replaceChildren(...s.chainOrder.map((k,i)=>{const b=chainElements[k].piece;b.style.order=String(i);return b;}));
    if(s.historyPlan.length)historyElements.forEach((v,i)=>{const o=s.historyPlan[i]===0?[v.good,v.bad]:[v.bad,v.good];o.forEach((b,j)=>b.style.order=String(j));v.group.replaceChildren(...o);});
    readerIndex=s.readerIndex;readerZoomed=s.readerZoomed;
    render();
    if(readerAvailable())drawReaderPage();
    const pages={page1:el.page,page2:el.pageTwo,page3:el.pageThree,page4:el.pageFour,page5:el.pageFive,page6:el.pageSix,page7:el.pageSeven,page8:el.pageEight,final:el.finalWorld};
    if(pages[s.phase])focusPage(pages[s.phase]);else focusControl(s.phase==="ready"?el.book:el.action);
  }
  function initProgress(){
    const dialog=get("resumeProgressDialog"),msg=get("resumeProgressText");
    if(!dialog||!msg)return;
    try{const raw=localStorage.getItem(SAVE_KEY);if(raw)resumeData=validateProgress(JSON.parse(raw));}
    catch{try{localStorage.removeItem(SAVE_KEY);}catch{storageAvailable=false;}const notice=get("progressStorageNotice");if(notice){notice.hidden=false;notice.textContent=storageAvailable?"Ankstesnės pažangos atkurti nepavyko. Galima pradėti naują žaidimą.":"Naršyklė neleidžia išsaugoti pažangos. Galima žaisti, bet pažanga neišliks.";}}
    get("resumeProgressContinue").addEventListener("click",()=>{const data=resumeData;resumeData=null;dialog.close();if(data)restoreProgress(data);});
    get("resumeProgressNew").addEventListener("click",()=>{if(!window.confirm("Pradėti iš naujo? Išsaugota pažanga bus ištrinta."))return;resumeData=null;dialog.close();reset();});
    dialog.addEventListener("cancel",e=>e.preventDefault());
    if(resumeData){msg.textContent="Tęsiamas puslapis: "+phaseNames[resumeData.phase]+".";dialog.showModal();}
    saveEnabled=true;
  }

  resetFlag();resetVoice();resetChoices();resetBridge();resetChain();resetHistory();resetFlower();resetMemorial();resetFinal();setMotion();render();initProgress();
})();
