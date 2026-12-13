(() => {
  'use strict';

  const ink = '#1a1b2a';
  const metal = '#64798b';
  const trim = '#a9bac0';
  const textiles = {
    basic: {jacket:[219,151,47], helmet:[38,137,137]},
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

  function paint(ctx,fill,stroke=ink){
    ctx.closePath();
    ctx.fillStyle=fill;ctx.fill();
    if(stroke){ctx.strokeStyle=stroke;ctx.stroke()}
  }

  function trouser(ctx,foot,motion,far){
    const x=foot.hip,hip=-11+motion.brace+motion.bob;
    const knee=(x+foot.x)/2+foot.lift*.47;
    const y=(hip+foot.y)/2-1.4;
    ctx.beginPath();
    ctx.moveTo(x-3.4,hip-2);
    ctx.quadraticCurveTo(knee-4,y,foot.x-3,foot.y-.8);
    ctx.lineTo(foot.x+3,foot.y-.8);
    ctx.quadraticCurveTo(knee+4.7,y, x+3.6,hip-2);
    paint(ctx,far?'#343041':'#554759');
    ctx.beginPath();ctx.moveTo(knee-2.7,y);ctx.lineTo(knee+2,y+1);
    ctx.lineTo(foot.x-1,foot.y-.8);paint(ctx,'#241f325e',null);
  }

  function sleeve(ctx,start,elbow,hand,cloth,shade,light,skin){
    const angle=Math.atan2(elbow.y-start.y,elbow.x-start.x);
    const length=Math.hypot(elbow.x-start.x,elbow.y-start.y);
    ctx.save();ctx.translate(start.x,start.y);ctx.rotate(angle);
    ctx.beginPath();ctx.moveTo(-2,-3);
    ctx.quadraticCurveTo(length*.45,-5.2,length+1,-3.2);
    ctx.lineTo(length+1,3.4);ctx.quadraticCurveTo(-5,5.5,-2,-3);
    paint(ctx,cloth);
    ctx.beginPath();ctx.moveTo(-1,1);ctx.quadraticCurveTo(2,3,length,1);
    ctx.lineTo(length,3);ctx.quadraticCurveTo(-2,4,-1,1);paint(ctx,shade,null);
    ctx.beginPath();ctx.moveTo(0,-2.8);ctx.lineTo(length-2,-3.2);
    ctx.lineTo(length-2,-2);paint(ctx,light,null);
    ctx.restore();
    ctx.save();ctx.translate(elbow.x,elbow.y);
    ctx.rotate(Math.atan2(hand.y-elbow.y,hand.x-elbow.x));
    const forearm=Math.hypot(hand.x-elbow.x,hand.y-elbow.y);
    ctx.beginPath();ctx.moveTo(-1,-2.6);ctx.lineTo(forearm,-2.2);
    ctx.lineTo(forearm,2.1);ctx.lineTo(-1,2.5);paint(ctx,skin);
    ctx.beginPath();ctx.moveTo(-1.8,-3.7);ctx.quadraticCurveTo(.4,-4.6,1.7,-3.4);
    ctx.quadraticCurveTo(1,0,1.7,3.5);ctx.quadraticCurveTo(0,4.7,-1.8,3.8);
    ctx.quadraticCurveTo(-2.6,0,-1.8,-3.7);paint(ctx,cloth);
    ctx.restore();
  }

  function boots(ctx,id) {
    const leather=id==='dashboots'?'#477577':id==='wingboots'?'#6f829f':id==='trailboots'?'#997853':'#51404a';
    ctx.beginPath();ctx.moveTo(-3.4,-4.2);
    ctx.quadraticCurveTo(-.7,-5.2,2,-3.7);
    ctx.bezierCurveTo(5.1,-3.2,6.3,1.7,4,2.1);
    ctx.quadraticCurveTo(0,3,-3.8,2);ctx.quadraticCurveTo(-4.8,.4,-3.4,-4.2);
    paint(ctx,leather);
    ctx.beginPath();ctx.moveTo(-3.7,0);ctx.quadraticCurveTo(0,.9,4.7,0);
    ctx.lineTo(4,1.6);ctx.lineTo(-3.4,1.5);paint(ctx,'#272336',null);
    spot(ctx,2.1,-1.9,1.7,.85,'#ffffff40');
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
    else if(id)box(ctx,-2,-2,3,1,'#d3c6a9');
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
      ctx.beginPath();ctx.moveTo(10,-11);
      ctx.bezierCurveTo(20,-9,23,-1,19,10);
      ctx.quadraticCurveTo(16,-3,10,-11);paint(ctx,material);
      ctx.beginPath();ctx.moveTo(11,-10);ctx.quadraticCurveTo(19,-7,19.7,3);
      ctx.quadraticCurveTo(17,-5,11,-10);paint(ctx,'#f7fbffac',null);
      polygon(ctx,[[14,-3],[19,-2],[19,2],[14,2]],'#657185');
      if(id==='firepick')polygon(ctx,[[12,-4],[16,-7],[19,-3],[16,0]],'#ffdf8d');
      box(ctx,15,-5,4,1,id==='diamondpick'?'#c1e3de':trim);
    }
  }

  function gait(state) {
    const angle=state.angle||0,cycle=(state.distance||0)/54;
    const phase=cycle*2*Math.PI,weight=Math.max(0,Math.min(1,state.blend||0));
    const axis=Math.abs(Math.cos(angle)),depth=Math.sin(angle),vertical=Math.abs(depth);
    const dash=!!state.dashing;
    const beat=Math.max(0,Math.min(1,state.attackPhase||0));
    const drill=state.tool?.icon==='drill',heavy=state.tool?.icon==='hammer';
    const smooth=value=>{
      const t=Math.min(1,Math.max(0,value));
      return t*t*(3-2*t);
    };
    const recovery=state.returning?smooth((beat-.1)/.7):0;
    const work=state.working?1-recovery:smooth(state.release||0);
    const planted=work*(1-weight);
    const surge=state.dashBlend??(dash?1:0);
    const feet=[-1,1].map(side=>{
      const support=.34,t=(cycle+support/2+(side<0?0:.5))%1,stance=t<support;
      const u=stance?t/support:(t-support)/(1-support);
      // During support the ankle moves back one world unit per unit travelled.
      const span=54*support;
      const travel=(stance?span*(.5-u):span*(u-.5)-54*Math.sin(u*2*Math.PI)/(2*Math.PI))*weight;
      const lift=stance?0:Math.sin(u*Math.PI)**2*4*weight;
      // The further leg is foreshortened in the overhead view.
      const forward=travel*depth;
      const projected=Math.abs(forward)<=2?forward:Math.sign(forward)*(2+3*Math.tanh((Math.abs(forward)-2)/3));
      const walkX=side*(5.1+planted*1.45)+travel*axis;
      const walkY=side*.75+projected-lift;
      const dashX=side*4.5-(side<0?9:3)*axis;
      const dashY=-2-side*2-depth*(side<0?3:1);
      return {
        hip:side*4.8,tilt:lift*.045*(1-surge)-surge*.15,stance,lift,
        x:walkX+(dashX-walkX)*surge,y:walkY+(dashY-walkY)*surge
      };
    });
    const peak=heavy?.75:.68;
    const pull=smooth((beat-.08)/(peak-.08));
    const fall=state.returning?0:smooth((beat-peak)/(1-peak));
    const wind=state.working?(state.returning?Math.sin(beat*Math.PI)*.55:pull*(1-fall))*work:0;
    const vibration=drill&&state.working?Math.sin(beat*Math.PI*8)*work:0;
    const contact=state.working?1-smooth(beat/.24):0;
    const rest=state.effects&&!dash?(1-weight)*(1-work)*Math.sin((state.time||0)*2.75):0;
    const bounce=(1-Math.cos(2*phase))*.5;
    const bob=surge*1.35+(1-surge)*(weight*(bounce*1.35-.95)+rest*.46);
    const lean=surge*.15*axis+Math.sin(phase)*weight*.024+contact*(heavy?.21:.15)-wind*(drill?.04:.19);
    const brace=contact*(heavy?3.8:state.strong?3.4:2.25)-wind*2.65;
    const shoulder={x:8.2-wind-vertical*.85,y:-19-wind*1.7+depth*.8};
    const carry=-.94-2.36*surge+Math.sin(phase-.45)*weight*.13+rest*.022;
    const carryArm=1.15-2.05*surge+Math.sin(phase)*weight*.31;
    const arc=drill?.065:heavy?1.86:1.65;
    const tip=drill?(state.tool.id==='excavator'?27:state.tool.id==='laser'?18:24):heavy?23:19;
    const edge=drill||heavy?0:10;
    const scale=.86;
    // Convert the wall point to the rotating shoulder's coordinate system.
    const tx=state.contact?.x||0,ty=(state.contact?.y||0)+10-brace-bob;
    const dx=tx*Math.cos(lean)+ty*Math.sin(lean)-shoulder.x;
    const dy=ty*Math.cos(lean)-tx*Math.sin(lean)-10-shoulder.y;
    const radius=Math.hypot(dx,dy);
    const extension=Math.sqrt(Math.max(0,radius*radius-(edge*scale)**2));
    const maxReach=15.8;
    const reachAtHit=state.contact?Math.min(maxReach,Math.max(6,extension-tip*scale)):13.8;
    const reach=9+(reachAtHit-9)*work+vibration*.75-wind*(drill?.4:2.2);
    const targetAim=state.contact?Math.atan2(dy,dx):state.aim||0;
    const correction=Math.atan2(edge*scale,reach+tip*scale);
    const delta=targetAim-correction-carry;
    const angleToTool=carry+Math.atan2(Math.sin(delta),Math.cos(delta))*work-wind*arc;
    const tipDistance=Math.hypot(reach+tip*scale,edge*scale);
    const gap=state.contact?Math.max(0,radius-tipDistance):0;
    // The wrist can cock the pick independently while the hand hangs by the belt.
    const wrist=(1-work)*(carryArm-carry);
    const grip={
      x:shoulder.x+Math.cos(angleToTool+wrist)*reach,
      y:shoulder.y+Math.sin(angleToTool+wrist)*reach
    };
    // Equal-length links meet at the elbow; the palm remains on the handle.
    const bend=Math.sqrt(Math.max(0,8.1**2-(reach/2)**2));
    const elbow={x:(shoulder.x+grip.x)/2-Math.sin(angleToTool+wrist)*bend,
                 y:(shoulder.y+grip.y)/2+Math.cos(angleToTool+wrist)*bend};
    return {
      feet,shoulder,elbow,grip,angleToTool,fall,drill,vibration,work,scale,tip,edge,
      armSwing:Math.sin(phase)*weight*(1-surge)-surge,packBob:Math.sin(phase*2-.7)*weight*.55,
      brace,bob,lean,gap,contact,tipDistance,correction
    };
  }

  function layer(ctx, rear, motion, state, body) {
    const gear=state.gear||{},cloth=(textiles[state.skin]||textiles.basic).jacket;
    const dye=(factor)=>'rgb('+cloth.map((v,i)=>Math.round(v*factor*(state.underground?[.88,.94,.96][i]:1))).join(',')+')';
    const jacket=dye(.92),shade=dye(.66),light=dye(1.17);
    const at=(x,y,draw)=>{ctx.save();ctx.translate(x,y);draw();ctx.restore()};
    ctx.lineWidth=1.15;ctx.lineJoin='round';
    const ordered=motion.feet.slice().sort((a,b)=>a.y-b.y);
    for(const foot of ordered){
      if(!state.dashing&&foot.stance)spot(ctx,foot.x,foot.y+2,5.5,1.4,'#15101b72');
      trouser(ctx,foot,motion,foot===ordered[0]);
      at(foot.x,foot.y,()=>{ctx.rotate(foot.tilt);boots(ctx,gear.feet)});
    }
    ctx.translate(0,motion.brace+motion.bob-10);
    ctx.rotate(motion.lean);ctx.translate(0,10);
    const skin=state.skin==='robot'?'#80959a':'#e7a36c';
    const sway=motion.armSwing;
    const freeHand={x:-10.5+sway*5-motion.work*2,y:-10-Math.abs(sway)*1.6-motion.work*1.6};
    function freeArm(){
      const elbow={x:-11.6+sway*2.6,y:-14.5-motion.work};
      sleeve(ctx,{x:-8.4,y:-20.5},elbow,freeHand,jacket,shade,light,skin);
      spot(ctx,freeHand.x,freeHand.y,3.4,3.6,gear.hands?'#736475':skin,ink);
      spot(ctx,freeHand.x+2,freeHand.y-.8,1.5,1.8,gear.hands?'#998779':'#f7bb83');
    }
    // The helmet occludes the raised tool on the far side of the miner.
    const behind=rear||motion.grip.y < -22.5||motion.grip.x<3;
    if(state.effects&&motion.drill&&motion.work>.6){
      at(motion.grip.x,motion.grip.y,()=>{
        ctx.rotate(motion.angleToTool);
        const tip=motion.tip*motion.scale;
        const length=4+2*motion.vibration;
        for(const side of [-1,1]){
          polygon(ctx,[[tip,0],[tip-length,side*6],[tip-2,side*2]],'#96f6ff',null);
        }
      });
    }
    if(behind)toolArm();
    if(!rear)at(-10,-15+motion.packBob,()=>pack(ctx,gear.pack,false));
    body();
    freeArm();
    if(rear)at(-1,-16+motion.packBob,()=>pack(ctx,gear.pack,true));
    at(-6,-35,()=>skinDetail(ctx,state.skin,rear));
    if(!rear)at(7.7,-37,()=>lamp(ctx,gear.head,false));
    at(1,-11,()=>attachments(ctx,gear));
    if(!behind)toolArm();

    function toolArm(){
      const {shoulder,elbow,grip,angleToTool}=motion;
      const aim=angleToTool+motion.correction;
      sleeve(ctx,shoulder,elbow,grip,jacket,shade,light,skin);
      if(state.effects&&state.working&&!motion.drill&&motion.fall>.12){
        ctx.save();ctx.translate(shoulder.x,shoulder.y);
        const radius=motion.tipDistance;
        const sweep=motion.fall*1.28;
        const fire=state.tool?.id==='firepick';
        ctx.beginPath();
        ctx.arc(0,0,radius,aim-sweep,aim);
        ctx.arc(0,0,radius-6,aim,aim-sweep,true);
        paint(ctx,fire?'#ff883c94':'#ffdb885e',null);
        ctx.strokeStyle=fire?'#ffb059':'#fff4c9';
        ctx.lineWidth=2;
        ctx.beginPath();ctx.arc(0,0,radius,aim-sweep*.83,aim);ctx.stroke();
        ctx.lineWidth=1;
        ctx.beginPath();ctx.arc(0,0,radius-8,aim-sweep*.64,aim);ctx.stroke();
        ctx.restore();
      }
      at(grip.x,grip.y,()=>{
        ctx.save();
        ctx.rotate(angleToTool);
        if(state.effects&&motion.contact>0&&motion.gap>.5){
          ctx.save();
          ctx.globalAlpha*=motion.contact;
          ctx.translate(motion.tip*motion.scale,motion.edge*motion.scale);
          ctx.rotate(motion.correction);
          const laser=state.tool?.id==='laser';
          polygon(ctx,[[0,-1.35],[motion.gap,0],[0,1.35]],laser?'#99f7f2':'#ffe4a9',null);
          ctx.restore();
        }
        ctx.scale(motion.scale,motion.scale);
        tool(ctx,state.tool?.id);
        if(state.effects&&motion.work>.5&&motion.drill&&state.tool?.id!=='laser'){
          for(let i=0;i<3;i++)box(ctx,13+i*2.6+motion.vibration,-2+i*.4,1,4-i*.8,'#e2e9db');
        }
        ctx.restore();
        spot(ctx,0,0,gear.hands?3.8:3.1,gear.hands?3.5:3.1,gear.hands==='riggloves'?'#937f64':gear.hands==='gripgloves'?'#756989':gear.hands?'#778b8e':skin,ink);
        if(!gear.hands)spot(ctx,-1,-1,1.7,1.2,'#f6bd86');
        if(gear.hands==='riftgrip'||gear.hands==='sungrip'){
          polygon(ctx,[[0,-4],[4,0],[0,4],[-4,0]],gear.hands==='sungrip'?'#ffbb65':'#55dcca');
          box(ctx,-1,-2,2,4,'#fff4c4');
        }
        if(gear.hands==='pulsegloves')box(ctx,-3,-2,5,4,'#4ebfc6');
        if(gear.hands)box(ctx,-2,-2,3,1,'#acbcbb');
      });
    }
  }

  window.DeepmineEquipmentArt={textiles,backdrop,gait,layer};
})();
