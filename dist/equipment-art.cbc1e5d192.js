(() => {
  'use strict';

  const ink = '#152131';
  const metal = '#718899';
  const trim = '#c2d7df';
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
    if(id==='emberlamp'){
      spot(ctx,0,0,5,4,'#b65637',ink);spot(ctx,0,0,3,3,'#ffcf61');box(ctx,-1,-2,2,3,'#fff9c4');
    }else if(id==='sunlamp'){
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
    if(id==='vaultpack'){
      box(ctx,x+1,y+1,w-2,h-2,'#44657b');spot(ctx,x+w/2,y+7,4,4,'#edb24d',ink);
    }else if(id==='courierpack'){
      polygon(ctx,[[x,y+3],[x+w,y+3],[x+w/2,y+10]],'#dda462');
    }else if(id==='fieldpack'){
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

  function attachments(ctx,gear) {
    if(gear.charm==='steamclock'){
      spot(ctx,0,0,3.5,3.5,'#faca76',ink);box(ctx,0,-2,1,3,ink);
    }else if(gear.charm==='geodebrooch'){
      polygon(ctx,[[0,-4],[3,0],[0,4],[-3,0]],'#b796ef');
    }else if(gear.charm==='chip'){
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
    if(id==='shaftdrill'||id==='drill'||id==='stardrill'||id==='excavator'||id==='coraldrill'){
      const heavy=id==='excavator',purple=id==='stardrill';
      polygon(ctx,[[-6,-5],[8,-6],[13,-4],[13,5],[-6,5]],id==='shaftdrill'?'#4aaaab':heavy?'#847659':purple?'#7e739f':id==='coraldrill'?'#a46f68':'#a08154');
      polygon(ctx,[[12,-5],[heavy?27:24,0],[12,5]],metal);
      box(ctx,0,-3,6,2,purple?'#cac2e2':'#d8bc83');
      box(ctx,13,-1,5,2,trim);
      if(heavy)box(ctx,4,-4,4,8,'#5b6260');
      return;
    }
    polygon(ctx,[[-5,-1.5],[16,-2],[17,1],[-5,1.5]],id==='diamondpick'?'#617a81':'#886c52');
    polygon(ctx,[[-4,-1],[12,-1.5],[12,-.4],[-4,0]],'#e1b576',null);
    for(const x of [-3,0,3])box(ctx,x,-1.5,1,3,'#513d32');
    if(id==='faultmaul'||id==='hammer'||id==='tunnelhammer'){
      polygon(ctx,[[11,-7],[22,-7],[23,-5],[22,7],[11,7]],id==='faultmaul'?'#c66b4b':id==='tunnelhammer'?'#697d72':metal);
      box(ctx,14,-5,7,2,trim);
    }else{
      if(id==='crescent'||id==='wingpick'){
        polygon(ctx,[[9,-13],[19,-9],[22,0],[19,9],[9,13],[15,4],[15,-4]],id==='crescent'?'#afabfa':'#6ee6d0');
        polygon(ctx,[[9,-13],[19,-9],[21,-2],[17,-7]],'#ecfff7');
        box(ctx,14,-3,7,6,'#efb265');return;
      }
      const material=id==='flintpick'?'#efa060':id==='firepick'?'#db775b':id==='diamondpick'?'#73ddd7':id==='ironpick'?'#c2d7df':id==='prospectpick'?'#daaa68':'#96a6ac';
      ctx.beginPath();ctx.moveTo(10,-11);
      ctx.bezierCurveTo(20,-9,23,-1,19,10);
      ctx.quadraticCurveTo(16,-3,10,-11);paint(ctx,material);
      ctx.beginPath();ctx.moveTo(11,-10);ctx.quadraticCurveTo(19,-7,19.7,3);
      ctx.quadraticCurveTo(17,-5,11,-10);paint(ctx,'#f7fbffac',null);
      polygon(ctx,[[14,-3],[19,-2],[19,2],[14,2]],'#657185');
      spot(ctx,16.5,0,1.18,1.18,'#ffda82');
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

    const surge=state.dashBlend??(dash?1:0);
    const peak=drill? .68 : heavy? .71 : .66;
    const pull=smooth((beat-.08)/(peak-.08));
    const swingProgress=Math.max(0,(beat-peak)/(1-peak));
    const fall=state.returning?0:drill?smooth(swingProgress):swingProgress**2.45;
    const recoil=drill?0:Math.sin(Math.PI*Math.min(1,beat/.29))*.42;
    const wind=state.working?(state.returning?Math.sin(beat*Math.PI)*.72:pull*(1-fall))*work:0;
    const vibration=drill&&state.working?Math.sin(beat*Math.PI*8)*work:0;
    const contact=state.working?1-smooth(beat/.24):0;
    const rest=state.effects&&!dash?(1-weight)*(1-work)*Math.sin((state.time||0)*2.75):0;
    const bounce=Math.sin(phase)**2;
    const bob=surge*1.35+(1-surge)*(-weight*bounce*4.2+rest*.7);
    const lean=surge*.15*axis+Math.sin(phase)*weight*.075+contact*(drill?.17:heavy?.37:.32)-wind*(drill?.04:.39)-recoil*work*.23;
    const brace=contact*(drill?3:heavy?6.6:state.strong?6:4.8)-wind*(drill?2:5.8)-recoil*work*4;
    const shoulder={x:8.2-wind-vertical*.85,y:-19-wind*1.7+depth*.8};
    const carry=-.94-2.36*surge+Math.sin(phase-.45)*weight*.13+rest*.022;
    const carryArm=0.45-1.35*surge+Math.sin(phase)*weight*.31;
    const arc=drill?.065:heavy?3.05:2.95;
    const tip=drill?(state.tool.id==='excavator'?27:state.tool.id==='laser'?18:24):heavy?23:19;
    const edge=drill||heavy?0:10;
    const size=drill?.86:.98+wind*.08;
    // Convert the wall point to the rotating shoulder's coordinate system.
    const tx=state.contact?.x||0,ty=(state.contact?.y||0)+10-brace-bob;
    const dx=tx*Math.cos(lean)+ty*Math.sin(lean)-shoulder.x;
    const dy=ty*Math.cos(lean)-tx*Math.sin(lean)-10-shoulder.y;
    const radius=Math.hypot(dx,dy);
    const scale=state.contact?Math.min(size,Math.max(.1,(radius-6)/Math.hypot(tip,edge))):size;
    const extension=Math.sqrt(Math.max(0,radius*radius-(edge*scale)**2));
    const maxReach=15.8;
    const reachAtHit=state.contact?Math.min(maxReach,Math.max(6,extension-tip*scale)):13.8;
    const reach=12+(reachAtHit-12)*work+vibration*.75-wind*(drill?.4:2.2);
    const targetAim=state.contact?Math.atan2(dy,dx):state.aim||0;
    const correction=Math.atan2(edge*scale,reach+tip*scale);
    const delta=targetAim-correction-carry;
    const angleToTool=carry+Math.atan2(Math.sin(delta),Math.cos(delta))*work-wind*arc+recoil*work;
    const tipDistance=Math.hypot(reach+tip*scale,edge*scale);
    const gap=state.contact?Math.max(0,radius-tipDistance):0;
    // The wrist can cock the pick independently while the hand hangs by the belt.
    const wrist=(1-work)*(carryArm-carry);
    const grip={
      x:shoulder.x+Math.cos(angleToTool+wrist)*reach,
      y:shoulder.y+Math.sin(angleToTool+wrist)*reach
    };
    return {
      shoulder,grip,angleToTool,fall,drill,vibration,work,scale,tip,edge,
      packBob:Math.sin(phase*2-.7)*weight*.55,
      brace,bob,lean,gap,contact,tipDistance,correction
    };
  }

  function layer(ctx, rear, motion, state, body) {
    const gear=state.gear||{},cloth=(textiles[state.skin]||textiles.basic).jacket;
    const dye=(factor)=>'rgb('+cloth.map((v,i)=>Math.round(v*factor*(state.underground?[.88,.94,.96][i]:1))).join(',')+')';
    const at=(x,y,draw)=>{ctx.save();ctx.translate(x,y);draw();ctx.restore()};
    ctx.lineWidth=1.15;ctx.lineJoin='round';
    ctx.translate(0,motion.brace+motion.bob-10);
    ctx.rotate(motion.lean);ctx.translate(0,10);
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
    if(behind)drawTool();
    ctx.save();
    ctx.translate(0,4.6);
    if(!rear)at(-10,-15+motion.packBob,()=>pack(ctx,gear.pack,false));
    // A single curved jacket hem sits under the illustrated belt.
    spot(ctx,0,-9,10.1,5.1,dye(.75),ink);
    body();
    if(!rear&&state.skin!=='robot'){
      spot(ctx,-3.4,-23.4,1.95,1,'#f56f627d');
      spot(ctx,10.4,-25,1.45,.85,'#f56f627d');
    }
    if(rear)at(-1,-16+motion.packBob,()=>pack(ctx,gear.pack,true));
    at(-6,-35,()=>skinDetail(ctx,state.skin,rear));
    if(!rear)at(7.7,-37,()=>lamp(ctx,gear.head,false));
    at(1,-11,()=>attachments(ctx,gear));
    ctx.restore();
    if(!behind)drawTool();

    function drawTool(){
      const {shoulder,grip,angleToTool}=motion;
      const aim=angleToTool+motion.correction;
      // Keep the leading edge on the pick. The narrowing tail survives the first impact.
      const trail=Math.max(motion.fall,motion.contact);
      if(state.effects&&state.working&&!motion.drill&&trail>.025){
        ctx.save();ctx.translate(shoulder.x,shoulder.y);ctx.rotate(aim);
        const radius=motion.tipDistance;
        const sweep=(state.strong?2.48:2.12)*Math.sqrt(trail);
        const width=(state.strong?11:8)*Math.sqrt(trail);
        const fire=state.tool?.id==='firepick',ice=state.tool?.id==='diamondpick';
        ctx.globalAlpha*=Math.min(1,trail*1.7);
        function ribbon(offset,thickness,span,color){
          const r=radius+offset;
          ctx.beginPath();ctx.arc(0,0,r,-span,0);
          for(let i=0;i<=10;i++){
            const f=i/10,d=r-thickness*(1-f)**1.4;
            ctx.lineTo(d*Math.cos(span*f),-d*Math.sin(span*f));
          }
          paint(ctx,color,null);
        }
        ribbon(1,width,sweep,fire?'#ff7222c9':ice?'#51e7f0ad':'#ffb52eaa');
        ribbon(1,3,sweep*.91,'#fffadf');
        if(!state.eco){
          ribbon(4,1.4,sweep*.65,ice?'#b9ffff':'#ffdd81');
          ribbon(-width-1,1.7,sweep*.74,'#fff3cdaf');
        }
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
      });
    }
  }

  window.DeepmineEquipmentArt={textiles,backdrop,gait,layer};
})();
