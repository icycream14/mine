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
    if(id==='fieldpack'){
      box(ctx,x,y-2,w,5,'#ce9259');
      box(ctx,x+3,y-2,2,6,'#633f36');
      box(ctx,x+w-4,y-2,2,6,'#633f36');
      box(ctx,x+2,y+8,w-4,5,'#438271');
    }else if(large){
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
    polygon(ctx,[[-3,-4],[2,-4],[4,-1],[5,2],[-4,2],[-4,0]],id==='dashboots'?'#477577':id==='wingboots'?'#6f829f':id==='trailboots'?'#997853':'#525667');
    box(ctx,-3,1,7,1,'#b0b6a6');
    if(id==='riftstep'||id==='sunstep'){
      const trim=id==='sunstep'?'#ffd578':'#60ebdb';
      box(ctx,-4,-4,6,5,'#2a4865');
      box(ctx,-4,1,9,1,trim);
      polygon(ctx,[[-3,-5],[0,-3],[-2,0],[-5,-3]],trim);
      if(id==='sunstep')box(ctx,2,-1,3,2,'#f6ab53');
    }else if(id==='springboots'){
      box(ctx,-6,-4,5,4,'#4679ae');
      box(ctx,-6,-3,4,1,'#c1ebff');
      box(ctx,-4,1,8,1,'#74cfff');
    }else if(id==='dashboots'){box(ctx,-5,-3,3,4,'#a5e7d8');box(ctx,-5,1,7,1,'#75b9b8')}
    else if(id==='wingboots')polygon(ctx,[[-3,-3],[-7,-5],[-6,-1],[-3,0]],'#c1c8d4');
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
    const gems={earthseal:'#b89668',moonlens:'#b6afdf',ancientgear:'#79aeb0',faultcore:'#8fe6ef',saltcharm:'#f8c8ac',opalheart:'#ff925b'};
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
      const material=id==='firepick'?'#db775b':id==='diamondpick'?'#77aeb7':id==='ironpick'?'#919fa8':id==='prospectpick'?'#b99b6f':'#7f8b96';
      polygon(ctx,[[9,-8],[16,-7],[21,-2],[21,7],[17,3],[15,-2],[12,-4]],material);
      if(id==='firepick')polygon(ctx,[[12,-4],[16,-7],[19,-3],[16,0]],'#ffdf8d');
      box(ctx,15,-5,4,1,id==='diamondpick'?'#c1e3de':trim);
    }
  }

  function gait(state) {
    const angle=state.angle||0,cycle=(state.distance||0)/54;
    const phase=cycle*2*Math.PI,weight=Math.max(0,Math.min(1,state.blend||0));
    const axis=Math.abs(Math.cos(angle)),depth=Math.sin(angle),vertical=Math.abs(depth);
    const planted=state.working?1-weight:0,dash=!!state.dashing;
    const feet=[-1,1].map(side=>{
      const support=.34,t=(cycle+support/2+(side<0?0:.5))%1,stance=t<support;
      const u=stance?t/support:(t-support)/(1-support);
      // During support the ankle moves back one world unit per unit travelled.
      const span=54*support;
      const travel=(stance?span*(.5-u):span*(u-.5)-54*Math.sin(u*2*Math.PI)/(2*Math.PI))*weight;
      const lift=stance?0:Math.sin(u*Math.PI)**2*4*weight;
      return {
        hip:side*4.8,tilt:dash?-.15:lift*.045,stance,lift,
        x:dash?(side<0?-13:2):side*(5.1+planted*1.45)+travel*axis,
        y:dash?(side<0?-1:-5):side*.75+travel*depth-lift
      };
    });
    const beat=Math.max(0,Math.min(1,state.attackPhase||0));
    const drill=state.tool?.icon==='drill',heavy=state.tool?.icon==='hammer';
    // Hold contact, draw the tool back, then accelerate into the following strike.
    // Pick and hammer pull back slowly, then fall into the next contact.
    const peak=heavy?.72:.63;
    const pull=Math.max(0,Math.min(1,(beat-.09)/(peak-.09)));
    const fall=Math.max(0,(beat-peak)/(1-peak));
    const wind=state.working?pull*pull*(3-2*pull)*(1-fall*fall):0;
    const vibration=drill&&state.working?Math.sin(beat*Math.PI*8):0;
    const contact=state.working?Math.max(0,1-beat/.23):0;
    const arc=drill?.06:heavy?1.12:.96;
    const carry=.98+Math.sin(phase)*weight*.14;
    const targetAim=Number.isFinite(state.aim)?state.aim:0;
    const release=state.working?1:(state.release||0);
    const delta=targetAim-wind*arc-carry;
    const angleToTool=carry+Math.atan2(Math.sin(delta),Math.cos(delta))*release;
    const reach=6+(6+vibration*1.15+contact*(heavy?3:1.8)-wind*(drill?1:3))*release;
    const shoulder={x:5.8-wind-vertical*1.6,y:-21-wind*1.7+depth*.9};
    const grip={
      x:shoulder.x+Math.cos(angleToTool)*reach,
      y:shoulder.y+Math.sin(angleToTool)*reach
    };
    // Equal-length links meet at the elbow; the palm remains on the handle.
    const bend=Math.sqrt(Math.max(0,8.1**2-(reach/2)**2));
    const elbow={x:(shoulder.x+grip.x)/2-Math.sin(angleToTool)*bend,
                 y:(shoulder.y+grip.y)/2+Math.cos(angleToTool)*bend};
    return {
      feet,shoulder,elbow,grip,angleToTool,fall,drill,vibration,armSwing:Math.sin(phase)*weight,
      packBob:Math.sin(phase*2-.7)*weight*.85,
      brace:contact*(heavy?2.5:1.3)-wind,

      bob:dash?1.3:-Math.abs(Math.sin(phase))*.85*weight,
      lean:dash?.14:Math.sin(phase)*weight*.024+contact*(heavy?.09:.055)-wind*(drill?.015:.075)
    };
  }

  function layer(ctx, rear, motion, state, body) {
    const gear=state.gear||{},cloth=(textiles[state.skin]||textiles.basic).jacket;
    const dye=(factor)=>'rgb('+cloth.map((v,i)=>Math.round(v*factor*(state.underground?[.88,.94,.96][i]:1))).join(',')+')';
    const jacket=dye(.92),shade=dye(.66),light=dye(1.17);
    const at=(x,y,draw)=>{ctx.save();ctx.translate(x,y);draw();ctx.restore()};
    function limb(a,b,width,fill){
      ctx.lineCap='round';
      for(const [w,color] of [[width+1.7,ink],[width,fill]]){
        ctx.lineWidth=w;ctx.strokeStyle=color;ctx.beginPath();
        ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
      }
      ctx.lineWidth=1.1;
    }
    ctx.lineWidth=1.1;ctx.lineJoin='round';
    for(const foot of motion.feet.slice().sort((a,b)=>a.y-b.y)){
      const knee={x:(foot.hip+foot.x)/2+foot.lift*.55,y:foot.y*.45-6};
      limb({x:foot.hip,y:-10+motion.brace+motion.bob},knee,4.7,'#54535a');
      limb(knee,{x:foot.x,y:foot.y-2},4.3,'#49454c');
      at(foot.x,foot.y,()=>{ctx.rotate(foot.tilt);boots(ctx,gear.feet)});
    }
    ctx.translate(0,motion.brace+motion.bob-10);
    ctx.rotate(motion.lean);ctx.translate(0,10);
    const sway=motion.armSwing;
    const farHand={x:-7-sway*2+(state.working?3:0),y:-12+Math.abs(sway)*.8};
    limb({x:-5.8,y:-21},farHand,4.1,shade);
    spot(ctx,farHand.x,farHand.y,2.5,2.7,'#b1825e',ink);
    if(!rear)at(-8,-16+motion.packBob,()=>pack(ctx,gear.pack,false));
    polygon(ctx,[[-6,-24],[3,-25],[7,-22],[8,-13],[6,-9],[-5,-9],[-8,-12]],jacket);
    polygon(ctx,[[-6,-22],[-3,-23],[-3,-13],[-6,-12]],shade,null);
    polygon(ctx,[[-3,-23],[1,-24],[5,-22],[2,-19]],light,null);
    polygon(ctx,[[-7,-13],[7,-14],[7,-11],[-6,-10]],'#574b43');
    if(!rear){box(ctx,2,-14,3,3,'#b9a485');box(ctx,-4,-20,1.5,6,light)}
    else polygon(ctx,[[-5,-24],[-2,-24],[5,-13],[3,-12]],'#72583e');
    body();
    if(rear)at(-2,-17+motion.packBob,()=>pack(ctx,gear.pack,true));
    at(-6,-22,()=>{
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
    at(rear?3:6,-34,()=>skinDetail(ctx,state.skin,rear));
    at(rear?11:8,-38,()=>lamp(ctx,gear.head,rear));
    at(3,-13,()=>attachments(ctx,gear));
    const {shoulder,elbow,grip,angleToTool}=motion;
    const aim=angleToTool,length=Math.hypot(grip.x-shoulder.x,grip.y-shoulder.y);
    limb(shoulder,elbow,4.9,jacket);
    limb(elbow,grip,3.5,state.skin==='robot'?'#80959a':'#bf9069');
    if(state.effects&&state.working&&!motion.drill&&motion.fall>.38){
      ctx.save();ctx.translate(shoulder.x,shoulder.y);
      ctx.strokeStyle=state.tool?.id==='firepick'?'#ffd188b0':'#f5e8c681';
      ctx.lineWidth=1.6;
      ctx.beginPath();ctx.arc(0,0,length+19,aim-.48*motion.fall,aim);ctx.stroke();
      ctx.restore();
    }
    at(grip.x,grip.y,()=>{
      ctx.save();
      ctx.rotate(angleToTool);
      ctx.scale(.82,.82);
      tool(ctx,state.tool?.id);
      if(state.effects&&state.working&&motion.drill&&state.tool?.id!=='laser'){
        for(let i=0;i<3;i++)box(ctx,13+i*2.6+motion.vibration,-2+i*.4,1,4-i*.8,'#e2e9db');
      }
      ctx.restore();
      spot(ctx,0,0,gear.hands?3.2:2.1,gear.hands?2.8:1.8,gear.hands==='riggloves'?'#937f64':gear.hands==='gripgloves'?'#756989':gear.hands?'#778b8e':'#ab7e56',ink);
      if(gear.hands==='riftgrip'||gear.hands==='sungrip'){
        polygon(ctx,[[0,-4],[4,0],[0,4],[-4,0]],gear.hands==='sungrip'?'#ffbb65':'#55dcca');
        box(ctx,-1,-2,2,4,'#fff4c4');
      }
      if(gear.hands==='pulsegloves')box(ctx,-3,-2,5,4,'#4ebfc6');
      if(gear.hands)box(ctx,-2,-2,3,1,'#acbcbb');
    });
  }

  window.DeepmineEquipmentArt={textiles,backdrop,gait,layer};
})();
