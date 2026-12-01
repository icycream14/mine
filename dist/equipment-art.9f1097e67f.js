(() => {
  'use strict';

  const ink = '#232937';
  const metal = '#64798b';
  const trim = '#a9bac0';
  const textiles = {
    basic: {jacket:[171,125,69], helmet:[57,103,110]},
    bunny: {jacket:[150,111,127], helmet:[81,111,108]},
    mole: {jacket:[148,117,82], helmet:[96,102,113]},
    robot: {jacket:[77,123,131], helmet:[66,90,112]},
    star: {jacket:[123,110,154], helmet:[84,87,126]},
    granite: {jacket:[107,113,123], helmet:[121,112,102]},
    spelunker: {jacket:[94,127,108], helmet:[77,110,102]},
    quartermaster: {jacket:[139,114,84], helmet:[128,107,84]}
  };
  const poses = {
    idle:{lamp:[.84,.16],head:[.68,.27],pack:[.18,.65],belt:[.55,.76],grip:[.83,.73],shoulder:[.29,.58],feet:[[.35,.93],[.65,.94]]},
    walk:{lamp:[.82,.16],head:[.68,.27],pack:[.19,.62],belt:[.54,.74],grip:[.83,.65],shoulder:[.28,.54],feet:[[.32,.89],[.75,.91]]},
    mine:{lamp:[.82,.16],head:[.70,.26],pack:[.16,.66],belt:[.48,.77],grip:[.90,.62],shoulder:[.26,.58],feet:[[.31,.95],[.66,.95]]},
    rear:{lamp:[.91,.18],head:[.58,.29],pack:[.51,.67],belt:[.77,.77],grip:[.88,.69],shoulder:[.28,.55],feet:[[.35,.93],[.66,.94]]}
  };

  function polygon(ctx, points, fill, stroke=ink) {
    ctx.beginPath();
    points.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  }
  function box(ctx,x,y,w,h,fill) {
    ctx.fillStyle=fill;
    ctx.fillRect(x,y,w,h);
  }
  function spot(ctx,x,y,rx,ry,fill,edge) {
    ctx.beginPath();
    ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);
    ctx.fillStyle=fill;
    ctx.fill();
    if(edge){ctx.strokeStyle=edge;ctx.stroke()}
  }

  function backdrop(ctx, state) {
    const {x,y,underground}=state;
    ctx.save();
    spot(ctx,x,y+8,15,4.5,underground?'#080d1982':'#24332472');
    spot(ctx,x,y+8,9,2.5,underground?'#080d1966':'#26342940');
    ctx.restore();
  }

  function lamp(ctx,id,rear) {
    if(id==='sunlamp'){
      polygon(ctx,[[-5,-3],[3,-4],[6,-1],[5,4],[-4,4]],'#7c694b');
      box(ctx,-2,-2,5,4,rear?'#b5a078':'#f8d989');
      box(ctx,-1,-1,2,2,'#fff0bd');
    } else if(id==='cavelight'||id==='lens'){
      polygon(ctx,[[-5,-3],[5,-3],[5,3],[-5,3]],id==='lens'?'#57566d':'#375d61');
      box(ctx,-3,-1,6,2,id==='lens'?'#c2acce':'#afe5cf');
    } else if(id==='lamp'){
      spot(ctx,0,0,4,4,'#334e53',ink);
      spot(ctx,0,0,2.6,2.9,'#a0cf9d');
      box(ctx,-1,-1,2,2,'#ebf1bc');
    }
  }

  function pack(ctx,id,rear) {
    if(!id)return;
    const large=id==='cargo',pouch=id==='pouch',survey=id==='surveybag';
    const w=rear?(large?20:pouch?12:16):(large?14:pouch?8:11);
    const h=large?18:pouch?10:15;
    const x=-w/2-(rear?0:2),y=-h/2;
    polygon(ctx,[[x,y+3],[x+3,y],[x+w-2,y],[x+w,y+3],[x+w,y+h],[x+1,y+h]],large?'#465e69':pouch?'#87674e':survey?'#625973':'#64715d');
    box(ctx,x+1,y+3,w-2,3,large?'#748b94':'#9a896a');
    box(ctx,x+w/2-1,y+6,2,3,'#c8b179');
    if(large){
      box(ctx,x+2,y+8,2,8,'#a4b4b4');
      box(ctx,x+w-4,y+8,2,8,'#a4b4b4');
    }else if(!pouch){
      box(ctx,x+2,y-2,w-4,3,'#b19a73');
    }
  }

  function skinDetail(ctx,id,rear) {
    if(id==='granite'){
      polygon(ctx,[[-9,-5],[0,-8],[6,-6],[7,1],[-7,3]],'#737884');
      box(ctx,-6,-4,4,2,'#c2ab7d');
    }else if(id==='spelunker'){
      polygon(ctx,[[-6,-4],[7,-4],[6,3],[-4,4]],'#517971');
      box(ctx,-4,-2,8,2,'#b9d7a2');
    }else if(id==='quartermaster'){
      polygon(ctx,[[-7,0],[2,-2],[8,1],[7,4],[-6,4]],'#9c7750');
      box(ctx,-4,0,5,2,'#dac09b');
    }else if(id==='robot'){
      polygon(ctx,[[-7,-2],[5,-3],[8,0],[5,4],[-6,4]],'#303d51');
      box(ctx,-5,0,9,2,'#a0d4cc');
      box(ctx,-4,0,3,1,'#d5eee0');
    }else if(id==='star'){
      polygon(ctx,[[0,-5],[3,-1],[1,4],[-2,2],[-3,-1]],'#b8a6d5');
      box(ctx,-1,-2,2,2,'#e3d7ee');
    }else if(id==='mole'){
      polygon(ctx,[[-7,-3],[3,-4],[6,-1],[4,3],[-7,3]],'#788493');
      box(ctx,-5,0,2,2,'#b1b6b7');
      box(ctx,1,0,2,2,'#b1b6b7');
    }else if(id==='bunny'){
      polygon(ctx,[[-7,0],[-4,-5],[-1,-5],[0,3]],'#688777');
      box(ctx,-4,-3,2,3,'#b6c7a9');
      if(!rear)box(ctx,1,1,4,2,'#bd8d9b');
    }
  }

  function boots(ctx,id) {
    if(!id)return;
    polygon(ctx,[[-3,-4],[2,-4],[4,-1],[5,2],[-4,2],[-4,0]],id==='wingboots'?'#6f829f':id==='trailboots'?'#997853':'#777965');
    box(ctx,-3,1,7,1,'#b0b6a6');
    if(id==='wingboots')polygon(ctx,[[-3,-3],[-7,-5],[-6,-1],[-3,0]],'#c1c8d4');
    else box(ctx,-2,-2,3,1,'#d3c6a9');
  }

  function attachments(ctx,gear) {
    if(gear.charm==='chip'){
      polygon(ctx,[[-3,-3],[3,-3],[3,3],[-3,3]],'#53798c');
      box(ctx,-1,-2,2,4,'#b3d4aa');
    }else if(gear.charm==='cell'){
      polygon(ctx,[[-3,-3],[2,-3],[2,3],[-3,3]],'#63857a');
      box(ctx,-2,-2,3,1,'#c6dfa0');
    }else if(gear.charm==='clover'){
      for(const [x,y] of [[-2,-2],[1,-2],[-2,1],[1,1]])spot(ctx,x,y,1.6,1.6,'#79a588');
      box(ctx,-1,1,1,3,'#446e58');
    }else if(gear.charm==='merchant'){
      box(ctx,-3,-2,6,1,'#d0ae76');
      box(ctx,-.5,-3,1,6,'#e0be83');
      spot(ctx,-3,0,1.7,1.2,'#b79262');
      spot(ctx,3,0,1.7,1.2,'#b79262');
    }
    const gems={earthseal:'#b89668',moonlens:'#b6afdf',ancientgear:'#79aeb0'};
    if(gems[gear.relic])polygon(ctx,[[7,-3],[10,0],[7,4],[4,0]],gems[gear.relic]);
  }

  function tool(ctx,id) {
    if(id==='laser'){
      polygon(ctx,[[-6,-4],[9,-5],[17,-3],[17,3],[8,5],[-6,4]],'#456375');
      box(ctx,9,-2,9,4,'#7dc2c3');
      box(ctx,11,-1,5,2,'#d2e8d7');
      return;
    }
    if(id==='drill'||id==='stardrill'||id==='excavator'||id==='coraldrill'){
      const heavy=id==='excavator',purple=id==='stardrill';
      polygon(ctx,[[-6,-5],[8,-6],[13,-4],[13,5],[-6,5]],heavy?'#847659':purple?'#7e739f':id==='coraldrill'?'#a46f68':'#a08154');
      polygon(ctx,[[12,-5],[heavy?27:24,0],[12,5]],metal);
      box(ctx,0,-3,6,2,purple?'#cac2e2':'#d8bc83');
      box(ctx,13,-1,5,2,trim);
      if(heavy)box(ctx,4,-4,4,8,'#5b6260');
      return;
    }
    polygon(ctx,[[-5,-1.5],[16,-2],[17,1],[-5,1.5]],id==='diamondpick'?'#617a81':'#886c52');
    if(id==='hammer'||id==='tunnelhammer'){
      polygon(ctx,[[11,-7],[22,-7],[23,-5],[22,7],[11,7]],id==='tunnelhammer'?'#697d72':metal);
      box(ctx,14,-5,7,2,trim);
    }else{
      const material=id==='diamondpick'?'#77aeb7':id==='ironpick'?'#919fa8':id==='prospectpick'?'#b99b6f':'#7f8b96';
      polygon(ctx,[[9,-8],[16,-7],[21,-2],[21,7],[17,3],[15,-2],[12,-4]],material);
      box(ctx,15,-5,4,1,id==='diamondpick'?'#c1e3de':trim);
    }
  }

  function layer(ctx,pose,size,state,body) {
    const anchors=poses[pose],gear=state.gear||{},rear=pose==='rear';
    const at=(key,draw) => {
      const anchor=Array.isArray(key)?key:anchors[key];
      ctx.save();
      ctx.translate(Math.round((anchor[0]-.5)*size.width),Math.round((anchor[1]-1)*size.height));
      draw();
      ctx.restore();
    };
    ctx.lineWidth=1.15;
    ctx.lineJoin='round';
    if(!rear)at('pack',()=>pack(ctx,gear.pack,false));
    body();
    if(rear)at('pack',()=>pack(ctx,gear.pack,true));
    for(const foot of anchors.feet)at(foot,()=>boots(ctx,gear.feet));
    at('shoulder',()=>{
      if(state.skin==='mole'||state.skin==='granite'){
        polygon(ctx,[[-3,-3],[3,-2],[4,2],[-3,2]],'#687785');
        box(ctx,-2,-2,4,1,'#9ca8a8');
      }else if(state.skin==='robot'||state.skin==='spelunker'){
        box(ctx,-3,-2,6,3,'#405c63');
        box(ctx,-2,-1,3,1,'#a1c4aa');
      }else if(state.skin==='star'||state.skin==='quartermaster'){
        box(ctx,-3,-2,6,3,state.skin==='star'?'#a99bc6':'#bf9e70');
      }
    });
    at('head',()=>skinDetail(ctx,state.skin,rear));
    at('lamp',()=>lamp(ctx,gear.head,rear));
    at('belt',()=>attachments(ctx,gear));
    if(!rear||state.working)at('grip',()=>{
      ctx.save();
      const angle=state.working?(Number.isFinite(state.aim)?state.aim:0)-Math.sin(Math.PI*state.attackPhase)*.84:.88;
      ctx.rotate(angle);
      if(!state.working)ctx.scale(.66,.66);
      tool(ctx,state.tool?.id);
      ctx.restore();
      spot(ctx,0,0,gear.hands?3.2:2.1,gear.hands?2.8:1.8,gear.hands==='riggloves'?'#937f64':gear.hands==='gripgloves'?'#756989':gear.hands?'#778b8e':'#a47754',ink);
      if(gear.hands)box(ctx,-2,-2,3,1,'#acbcbb');
    });
  }

  window.DeepmineEquipmentArt={textiles,backdrop,layer};
})();
