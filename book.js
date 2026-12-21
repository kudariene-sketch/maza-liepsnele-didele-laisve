/* A4 book renderer and self-contained PDF writer. Same pages for preview and download. */
(function(root,factory){
  if(typeof module==="object"&&module.exports)module.exports=factory();
  else root.LaisvesBook=factory();
})(typeof globalThis!=="undefined"?globalThis:this,function(){
  "use strict";
  const W=1240,H=1754,M=80,CONTENT=W-2*M;
  const C={ink:"#172c45",muted:"#52647a",gold:"#bd913e",paper:"#ffffff",card:"#f5f7fa",line:"#d9e0e8",blue:"#243951"};
  const TITLES=["Mano laisvės knyga","Mano Lietuva","Mano balsas","Aš galiu rinktis","Laisvę saugome kartu","Kartu esame stiprūs","Naktis, kurios nepamiršome","Neužmiršk","Atminimo žvakutė","Mano laisvės knyga"];
  const VOICES=[
    ["kalbeti","kalbeti","Kalbu","LABAS!"],["gestai-lietuva","gestai","Bendrauju gestų kalba","LIETUVA"],
    ["rasyti","rasyti","Rašau","DRAUGAS"],["piesti","piesti","Piešiu","SAULĖ"],["komunikacijos-lentele","komunikacijos-lentele","Bendrauju paveikslėliais","SĄSIUVINIS"]
  ];
  const CHOICES=[
    {key:"book",name:"Knyga",dir:"knygos",options:{pasaka:"Pasaką",eziukas:"Apie ežiuką",kosmosas:"Apie kosmosą"}},
    {key:"toy",name:"Žaislas",dir:"zaislai",options:{delione:"Dėlionė",kamuolys:"Kamuolys",kaladeles:"Kaladėlės"}},
    {key:"activity",name:"Veikla",dir:"veiklos",options:{sokti:"Šokti",dainuoti:"Dainuoti",sportuoti:"Žaisti futbolą"}},
    {key:"color",name:"Spalva",dir:"spalvos",options:{geltona:"Geltona",zalia:"Žalia",raudona:"Raudona"}},
    {key:"friends",name:"Su draugais",dir:"draugai",options:{"stalo-zaidimas":"Žaisti stalo žaidimą",aitvaras:"Leisti aitvarą","smelio-pilis":"Statyti smėlio pilį"}}
  ];
  const BRIDGE=[["pagalba","Padėti"],["dalijimasis","Dalytis"],["draugyste","Draugauti"],["pagarba","Gerbti"],["atsakomybe","Rūpintis aplinka"]];
  const CHAIN=[
    ["01-mergaite",.150971,.113365,.80227472,1.36750273,.18320611,.04549431],
    ["02-berniukas",.260336,.110788,.74653979,1.45307068,.22595597,.03979239],
    ["03-jaunuolis",.367124,.131773,.70224719,1.086,.043,.01264045],
    ["04-moteris",.494896,.106742,.63322368,1.62857143,.31428571,.01480263],
    ["05-vyras",.597638,.128183,.74464580,1.38716814,.18915929,.01894563],
    ["06-senele",.721821,.127208,.75698561,1.40268456,.20134228,.03386960]
  ];
  const HISTORY_FILES=["01-laisva-lietuva","02-pavojus-laisvei","03-zmoniu-vienybe","04-skaudi-netektis","05-issaugota-laisve","06-atminties-sviesa"];
  const FLOWER="06-istorija/atsakymai/neuzmirstuole.webp";
  const FINAL="finalas/knyga-finalas.webp",LOGO="bendra/pradzia/logotipas.webp",COVER="bendra/knyga/uzdara.webp";
  const MOTTO="Laisvę pažįstame. Laisvę suprantame. Laisvę saugome.";
  const THANKS=["Tu perskaitei Laisvės knygą!","Sužinojai, kas yra laisvė.","Supratai, kodėl ją branginame.","Išmokai ją saugoti.","Ačiū, kad neši laisvės švieselę!"];
  function path(p){return "asset--"+p.replaceAll("/","--");}
  function selected(choices){
    return CHOICES.map(c=>{
      const key=choices[c.key];
      if(!Object.hasOwn(c.options,key))throw Error("Trūksta vaiko pasirinkimo: "+c.key);
      return {name:c.name,label:c.options[key],file:"03-pasirinkimu-medis/"+c.dir+"/"+key+".webp"};
    });
  }
  function requiredAssets(){
    return [...new Set([LOGO,COVER,FINAL,"finalas/apdovanojimas.webp",
      ...["knyga-peizazas","trispalve","gandras","burlaivis"].map(k=>"01-mano-lietuva/"+k+".webp"),
      ...VOICES.flatMap(v=>["02-mano-balsas/vaikai/"+v[0]+".webp","02-mano-balsas/simboliai/"+v[1]+".webp"]),
      "03-pasirinkimu-medis/knyga-medis.webp",...CHOICES.flatMap(c=>Object.keys(c.options).map(k=>"03-pasirinkimu-medis/"+c.dir+"/"+k+".webp")),
      "04-vienybes-tiltas/sluoksniai/knyga-be-tilto.webp",...Array.from({length:5},(_,i)=>"04-vienybes-tiltas/sluoksniai/tiltas-0"+(i+1)+".webp"),
      "04-vienybes-tiltas/mergaite-kaire.webp","04-vienybes-tiltas/berniukas-desine.webp",...BRIDGE.map(b=>"04-vienybes-tiltas/korteles/"+b[0]+"-tinka.webp"),
      "05-vienybes-grandine/knyga-takas.webp",...CHAIN.map(c=>"05-vienybes-grandine/"+c[0]+".webp"),
      ...HISTORY_FILES.map(f=>"06-istorija/scenos/"+f+".webp"),FLOWER,"07-neuzmirsk/knyga-pieva.webp",
      "08-atminimo-zvakute/knyga-ziema.webp","bendra/zvake/deganti.webp"])].map(path);
  }
  function metric(img){return [img.naturalWidth||img.width,img.naturalHeight||img.height];}
  function fit(ctx,img,x,y,w,h){
    const [iw,ih]=metric(img),s=Math.min(w/iw,h/ih),dw=iw*s,dh=ih*s;
    ctx.drawImage(img,x+(w-dw)/2,y+(h-dh)/2,dw,dh);
  }
  function relative(ctx,img,x,y,w,h,left,top,width,flip=false){
    const [iw,ih]=metric(img),dw=w*width,dh=dw*ih/iw,dx=x+w*left,dy=y+h*top;
    if(flip){ctx.save();ctx.translate(dx+dw,dy);ctx.scale(-1,1);ctx.drawImage(img,0,0,dw,dh);ctx.restore();}
    else ctx.drawImage(img,dx,dy,dw,dh);
  }
  function box(ctx,x,y,w,h,fill=C.card,stroke=C.line,r=24){
    ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}
  }
  function words(ctx,text,x,y,width,size=40,weight=500,align="left",color=C.ink,lineHeight=1.28,measureOnly=false){
    ctx.font=(weight>=650?"bold":"normal")+" "+size+"px Arial, sans-serif";ctx.textAlign=align;ctx.textBaseline="top";ctx.fillStyle=color;
    let out=[];
    for(const para of String(text).split("\n")){
      let line="";
      for(const token of para.split(/\s+/).filter(Boolean)){
        const next=line?line+" "+token:token;
        if(line&&ctx.measureText(next).width>width){out.push(line);line=token;}else line=next;
      }out.push(line);
    }
    if(!measureOnly)out.forEach((v,i)=>ctx.fillText(v,x,y+i*size*lineHeight));
    return y+out.length*size*lineHeight;
  }
  function centered(ctx,text,y,size=40,weight=500,color=C.ink,width=CONTENT){
    return words(ctx,text,W/2,y,width,size,weight,"center",color);
  }
  function header(ctx,index){
    ctx.fillStyle=C.paper;ctx.fillRect(0,0,W,H);
    ctx.fillStyle=C.gold;ctx.fillRect(M,54,104,10);
    ctx.fillStyle=C.ink;ctx.fillRect(M+104,54,60,10);
    words(ctx,TITLES[index],M,94,CONTENT,52,750);
    ctx.fillStyle=C.line;ctx.fillRect(M,180,CONTENT,3);
  }
  function footer(ctx,index,extra=""){
    ctx.fillStyle=C.line;ctx.fillRect(M,H-92,CONTENT,2);
    words(ctx,extra||"LAISVĖS KODAS",M,H-70,CONTENT-110,24,600,"left",C.muted);
    words(ctx,(index+1)+" / "+TITLES.length,W-M,H-70,130,24,600,"right",C.muted);
  }
  function scenePanel(ctx,x,y,w,h){
    box(ctx,x,y,w,h,"#e8eef5","#d2dce8",28);
  }
  function pageText(index,choices,history){
    if(index===0)return "Mano laisvės knyga. Maža liepsnelė – didelė laisvė. Laisvės gynėjų dienai. "+MOTTO;
    if(index===1)return "Tai – mūsų Lietuva. Geltona, žalia, raudona. Tai Lietuvos vėliava. Lietuva – mūsų šalis.";
    if(index===2)return VOICES.map(v=>v[2]+". "+v[3]+".").join(" ")+" Mes bendraujame skirtingai. Kiekvienas turi teisę būti išgirstas ir suprastas.";
    if(index===3)return selected(choices).map(c=>c.name+": "+c.label).join(". ")+". Tu gali rinktis. Kiti taip pat gali rinktis.";
    if(index===4)return "Tu pastatei Vienybės tiltą. Geri poelgiai mus sujungia. "+BRIDGE.map(b=>b[1]).join(", ")+".";
    if(index===5)return "Mes esame skirtingi. Susivieniję esame stiprūs.";
    if(index===6)return history.map(h=>h.name+". "+h.text).join(" ");
    if(index===7)return "Ši gėlė vadinama neužmirštuole. Ji primena žmones, gynusius Lietuvos laisvę. Mes jų nepamirštame.";
    if(index===8)return "Sausio 13-ąją uždegame žvakutes. Prisimename žmones, gynusius Lietuvos laisvę. Prisimename. Dėkojame. Saugome laisvę.";
    return THANKS.join(" ")+" "+MOTTO;
  }
  async function renderPage(canvas,index,choices,history,load){
    if(!Number.isInteger(index)||index<0||index>=TITLES.length)throw Error("Neteisingas knygos puslapis");
    canvas.width=W;canvas.height=H;
    const ctx=canvas.getContext("2d");header(ctx,index);
    const cache=new Map();
    const get=p=>{const key=path(p);if(!cache.has(key))cache.set(key,Promise.resolve(load(key)));return cache.get(key);};
    const picture=async(p,x,y,w,h)=>fit(ctx,await get(p),x,y,w,h);
    const drawScene=async(p,x,y,w,h)=>ctx.drawImage(await get(p),x,y,w,h);
    if(index===0){
      await picture(LOGO,400,210,440,260);
      centered(ctx,"Maža liepsnelė – didelė laisvė",500,56,750);
      centered(ctx,"Laisvės gynėjų dienai",660,37,600,C.muted);
      await picture(COVER,150,760,940,690);
      centered(ctx,MOTTO,1480,36,750,C.ink,CONTENT-40);
    }else if(index===1){
      centered(ctx,"Tai – mūsų Lietuva.",236,44,700);
      const x=M,y=330,w=CONTENT,h=w*2/3;scenePanel(ctx,x,y,w,h);
      await drawScene("01-mano-lietuva/knyga-peizazas.webp",x,y,w,h);
      for(const [f,l,t,ww] of [["trispalve",.664,0,.11],["gandras",.26,.01,.19],["burlaivis",.10,.36,.12]])
        relative(ctx,await get("01-mano-lietuva/"+f+".webp"),x,y,w,h,l,t,ww);
      const fx=340,fy=1120,fw=560,fh=250;
      ["#FDB913","#006A44","#C1272D"].forEach((col,i)=>{ctx.fillStyle=col;ctx.fillRect(fx,fy+i*fh/3,fw,fh/3);});
      centered(ctx,"Geltona, žalia, raudona.",1420,40,750);
      centered(ctx,"Tai Lietuvos vėliava. Lietuva – mūsų šalis.",1490,37,500);
    }else if(index===2){
      for(let i=0;i<VOICES.length;i++){
        const [child,method,label,word]=VOICES[i],y=220+i*257;
        box(ctx,M,y,CONTENT,238);
        await picture("02-mano-balsas/vaikai/"+child+".webp",M+20,y+10,230,218);
        await picture("02-mano-balsas/simboliai/"+method+".webp",M+270,y+35,240,168);
        words(ctx,label,M+540,y+55,CONTENT-580,37,650);
        words(ctx,word,M+540,y+135,CONTENT-580,43,750,"left",C.ink);
      }
      centered(ctx,"Mes bendraujame skirtingai. Kiekvienas turi teisę būti išgirstas ir suprastas.",1510,32,650);
    }else if(index===3){
      const picks=selected(choices);
      scenePanel(ctx,M,215,CONTENT,480);
      await picture("03-pasirinkimu-medis/knyga-medis.webp",M+20,225,CONTENT-40,460);
      for(let i=0;i<picks.length;i++){
        const p=picks[i],row=i<3?0:1,col=i<3?i:i-3,cw=342,gap=20;
        const x=(row===0?M:(W-(2*cw+gap))/2)+col*(cw+gap),y=720+row*365;
        box(ctx,x,y,cw,345);
        words(ctx,p.name,x+cw/2,y+18,cw-22,28,650,"center",C.muted);
        await picture(p.file,x+15,y+64,cw-30,182);
        words(ctx,p.label,x+cw/2,y+256,cw-30,33,750,"center");
      }
      centered(ctx,"Tu gali rinktis. Kiti taip pat gali rinktis.",1480,39,650);
    }else if(index===4){
      const x=M,y=215,w=CONTENT,h=w*941/1672;
      scenePanel(ctx,x,y,w,h);
      await drawScene("04-vienybes-tiltas/sluoksniai/knyga-be-tilto.webp",x,y,w,h);
      for(let i=1;i<=5;i++)await drawScene("04-vienybes-tiltas/sluoksniai/tiltas-0"+i+".webp",x,y,w,h);
      for(const [k,l] of [["mergaite-kaire",.437],["berniukas-desine",.563]]){
        const img=await get("04-vienybes-tiltas/"+k+".webp"),[iw,ih]=metric(img),dw=w*.21,dh=dw*ih/iw;
        relative(ctx,img,x,y,w,h,l-.105,.465-dh*.98/h,.21,true);
      }
      for(let i=0;i<BRIDGE.length;i++){
        const [k,label]=BRIDGE[i],row=i<3?0:1,col=i<3?i:i-3,cw=342,gap=20;
        const bx=(row===0?M:(W-(2*cw+gap))/2)+col*(cw+gap),by=850+row*300;
        box(ctx,bx,by,cw,282);
        await picture("04-vienybes-tiltas/korteles/"+k+"-tinka.webp",bx+15,by+9,cw-30,208);
        words(ctx,label,bx+cw/2,by+225,cw-20,32,700,"center");
      }
      centered(ctx,"Geri poelgiai mus sujungia.",1485,43,750);
    }else if(index===5){
      const x=M,y=360,w=CONTENT,h=w*941/1672;scenePanel(ctx,x,y,w,h);
      await drawScene("05-vienybes-grandine/knyga-takas.webp",x,y,w,h);
      for(const [k,left,ww,ratio,zoom,cx,cy] of CHAIN){
        const img=await get("05-vienybes-grandine/"+k+".webp"),[iw,ih]=metric(img),dw=w*ww,dh=dw/ratio;
        const sw=iw/zoom,sh=sw/ratio;
        ctx.drawImage(img,sw*cx,sh*cy,sw,sh,x+w*left,y+h*(1-.364)-dh,dw,dh);
      }
      centered(ctx,"Mes esame skirtingi.",1150,47,650);
      centered(ctx,"Susivieniję esame stiprūs.",1250,50,750);
    }else if(index===6){
      if(history.length!==6)throw Error("Trūksta istorijos scenų");
      const cw=526,gap=28;
      for(let i=0;i<6;i++){
        const x=M+(i%2)*(cw+gap),y=210+Math.floor(i/2)*470;
        box(ctx,x,y,cw,452);
        await picture("06-istorija/scenos/"+HISTORY_FILES[i]+".webp",x+10,y+10,cw-20,270);
        words(ctx,history[i].name,x+18,y+292,cw-36,31,750);
        let size=25;
        while(size>20&&words(ctx,history[i].text,x+18,y+334,cw-36,size,500,"left",C.ink,1.15,true)>y+446)size--;
        words(ctx,history[i].text,x+18,y+334,cw-36,size,500,"left",C.ink,1.15);
      }
    }else if(index===7){
      const x=M,y=350,w=CONTENT,h=w*941/1671;scenePanel(ctx,x,y,w,h);
      await drawScene("07-neuzmirsk/knyga-pieva.webp",x,y,w,h);
      await picture(FLOWER,x+w*.25,y+40,w*.50,h*.80);
      centered(ctx,"Ši gėlė vadinama neužmirštuole.",1120,48,750);
      centered(ctx,"Ji primena žmones, gynusius Lietuvos laisvę. Mes jų nepamirštame.",1230,42,500);
    }else if(index===8){
      const x=M,y=350,w=CONTENT,h=w*941/1670;scenePanel(ctx,x,y,w,h);
      await drawScene("08-atminimo-zvakute/knyga-ziema.webp",x,y,w,h);
      const glow=ctx.createRadialGradient(x+w*.42,y+h*.45,w*.03,x+w*.42,y+h*.45,w*.42);
      glow.addColorStop(0,"#ffdf926e");glow.addColorStop(1,"#ffdf9200");ctx.fillStyle=glow;ctx.fillRect(x,y,w,h);
      const img=await get("bendra/zvake/deganti.webp"),[iw,ih]=metric(img),cw=w*.135,ch=cw*ih/iw;
      relative(ctx,img,x,y,w,h,.42-.135/2,.77-ch/h,.135);
      relative(ctx,await get(FLOWER),x,y,w,h,.58-.17/2,.77-w*.17/h,.17);
      centered(ctx,"Sausio 13-ąją uždegame žvakutes.",1130,44,750);
      centered(ctx,"Prisimename žmones, gynusius Lietuvos laisvę.",1230,40,500);
      centered(ctx,"Prisimename. Dėkojame. Saugome laisvę.",1430,37,750);
    }else{
      scenePanel(ctx,M,220,CONTENT,615);
      await picture(FINAL,M+10,230,CONTENT-20,594);
      let y=890;
      THANKS.forEach((t,i)=>{y=centered(ctx,t,y,i===0||i===4?42:36,i===0||i===4?750:500)+13;});
      await picture("finalas/apdovanojimas.webp",470,1270,300,280);
      centered(ctx,MOTTO,1560,31,750);
    }
    footer(ctx,index,index===6?"Meninės iliustracijos":"LAISVĖS KODAS");
    return canvas;
  }
  // Raster-backed A4 PDF, one high-quality JPEG per page; no external PDF library.
  // Binary stream offsets are calculated from bytes, not JS string lengths.
  function makePDF(jpegs){
    if(!Array.isArray(jpegs)||jpegs.length!==TITLES.length)throw Error("Trūksta knygos puslapių");
    const enc=new TextEncoder(),chunks=[],offset=[0];let length=0;
    const add=v=>{const bytes=typeof v==="string"?enc.encode(v):v;chunks.push(bytes);length+=bytes.length;};
    const obj=(n,body)=>{offset[n]=length;add(n+" 0 obj\n");for(const v of body)add(v);add("\nendobj\n");};
    const pw=595.276,ph=841.89;
    add("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
    obj(1,["<< /Type /Catalog /Pages 2 0 R >>"]);
    obj(2,["<< /Type /Pages /Count "+jpegs.length+" /Kids ["+jpegs.map((_,i)=>(3+i*3)+" 0 R").join(" ")+"] >>"]);
    jpegs.forEach((jpeg,i)=>{
      const p=3+i*3,im=p+1,content=p+2;
      if(!(jpeg instanceof Uint8Array)||jpeg[0]!==255||jpeg[1]!==216)throw Error("Neteisingas PDF puslapio vaizdas");
      obj(p,["<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+pw+" "+ph+"] /Resources << /XObject << /Im "+im+" 0 R >> >> /Contents "+content+" 0 R >>"]);
      obj(im,["<< /Type /XObject /Subtype /Image /Width "+W+" /Height "+H+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+jpeg.length+" >>\nstream\n",jpeg,"\nendstream"]);
      const draw=enc.encode("q\n"+pw+" 0 0 "+ph+" 0 0 cm\n/Im Do\nQ\n");
      obj(content,["<< /Length "+draw.length+" >>\nstream\n",draw,"endstream"]);
    });
    const pos=length,count=3+jpegs.length*3;
    add("xref\n0 "+count+"\n0000000000 65535 f \n");
    for(let i=1;i<count;i++)add(String(offset[i]).padStart(10,"0")+" 00000 n \n");
    add("trailer\n<< /Size "+count+" /Root 1 0 R >>\nstartxref\n"+pos+"\n%%EOF\n");
    const result=new Uint8Array(length);let off=0;for(const c of chunks){result.set(c,off);off+=c.length;}return result;
  }
  return {W,H,TITLES,requiredAssets,selected,pageText,renderPage,makePDF};
});
