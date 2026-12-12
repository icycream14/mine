(() => {
  'use strict';

  const root = 'assets/reference-art/';
  const sprites = {};
  for (const name of ['idle', 'rear', 'vein']) {
    const image = new Image();
    image.onload = () => {
      const sample = document.createElement('canvas');
      const scale = 256 / Math.max(image.naturalWidth, image.naturalHeight);
      sample.width = Math.ceil(image.naturalWidth * scale);
      sample.height = Math.ceil(image.naturalHeight * scale);
      const context = sample.getContext('2d', {willReadFrequently: true});
      if (!context) return;
      context.drawImage(image, 0, 0, sample.width, sample.height);
      const {data} = context.getImageData(0, 0, sample.width, sample.height);
      let left = sample.width, top = sample.height, right = 0, bottom = 0;
      for (let y = 0; y < sample.height; y++) {
        for (let x = 0; x < sample.width; x++) {
          if (data[(y * sample.width + x) * 4 + 3] < 48) continue;
          left = Math.min(left, x);
          top = Math.min(top, y);
          right = Math.max(right, x + 1);
          bottom = Math.max(bottom, y + 1);
        }
      }
      if (right > left && bottom > top) {
        const sx = image.naturalWidth / sample.width;
        const sy = image.naturalHeight / sample.height;
        sprites[name] = {image, box: [left * sx, top * sy, (right - left) * sx, (bottom - top) * sy]};
      }
    };
    image.src = root + name + '.png';
  }

  const equipment = window.DeepmineEquipmentArt;
  if (!equipment) return;
  const variants = new Map();
  function workwear(sprite, name, skin, underground) {
    const textile = equipment.textiles[skin] || equipment.textiles.basic;
    const key = [skin, name, underground].join(':');
    if (variants.has(key)) return variants.get(key);
    const canvas = document.createElement('canvas');
    const [, , width, height] = sprite.box;
    canvas.height = 62;
    canvas.width = Math.round(canvas.height * width / height);
    const ctx = canvas.getContext('2d', {willReadFrequently:true});
    if (!ctx) return sprite;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(sprite.image, ...sprite.box, 0, 0, canvas.width, canvas.height);
    const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = frame.data;
    for (let i = 0; i < data.length; i += 4) {
      if (!data[i+3]) continue;
      const r=data[i],g=data[i+1],b=data[i+2];
      const y=Math.floor(i/(4*canvas.width))/canvas.height;
      const fabric=y>.52&&y<.89&&r>105&&g>r*.55&&g<r*.88&&b<g*.52;
      const helmet=y<.39&&g>=r*1.22&&b>=r*1.18&&g>47;
      const target=fabric?textile.jacket:helmet?textile.helmet:null;
      const luminance=.26*r+.62*g+.12*b;
      const shade=fabric?r/212:g/111;
      data[i]=target?target[0]*shade:Math.max(20,r*.78+luminance*.12+4);
      data[i+1]=target?target[1]*shade:Math.max(25,g*.78+luminance*.12+6);
      data[i+2]=target?target[2]*shade:Math.max(35,b*.76+luminance*.13+10);
      if(underground){
        data[i]*=.88;
        data[i+1]*=.94;
        data[i+2]=data[i+2]*.96+5;
      }
    }
    ctx.putImageData(frame,0,0);
    const variant={image:canvas,box:[0,0,canvas.width,canvas.height]};
    variants.set(key,variant);
    return variant;
  }
  function fitSprite(sprite, width, height) {
    const [, , sw, sh] = sprite.box;
    const scale = Math.min(width / sw, height / sh);
    return {width:sw*scale,height:sh*scale};
  }
  function drawSprite(ctx, name, x, ground, width, height, skin, underground=false) {
    if (!sprites[name]) return false;
    const sprite = skin ? workwear(sprites[name], name, skin, underground) : sprites[name];
    const size=fitSprite(sprite,width,height);
    ctx.drawImage(sprite.image,...sprite.box,x-size.width/2,ground-size.height,size.width,size.height);
    return true;
  }

  const rig = window.DeepmineCharacterRig;
  const existingDraw = rig.draw;
  rig.supportsWorkwear = true;
  rig.supportsEquippedArt = true;
  rig.drawFitted = function(ctx,state) {
    const rear=typeof state.rear==='boolean'?state.rear:Math.sin(state.angle||0)<-.65;
    const frame=rear?'rear':'idle';
    if(!sprites[frame])return false;
    const sprite=workwear(sprites[frame],frame,state.skin,state.underground);
    const [left,top,width,height]=sprite.box;
    const motion=equipment.gait(state);
    const bodyHeight=37,visibleHeight=height*(rear?.846:.837);
    const bodyWidth=width*bodyHeight/visibleHeight;
    equipment.backdrop(ctx,state);
    ctx.save();
    ctx.translate(state.x,state.y+7);
    ctx.scale(state.face<0?-1:1,1);

    ctx.imageSmoothingEnabled=true;
    equipment.layer(ctx,rear,motion,state,()=>{
      // Follow the painted jawline so the original static sleeves and hands
      // never overlap the articulated body. Both views use the same scale.
      const jaw=rear?[[1,.30],[.89,.39],[.70,.475],[.28,.493],[0,.445]]:
                     [[1,.375],[.88,.447],[.73,.505],[.52,.532],[.29,.493],[0,.42]];
      ctx.save();
      ctx.beginPath();ctx.moveTo(-bodyWidth/2,-45);ctx.lineTo(bodyWidth/2,-45);
      for(const [x,y] of jaw)ctx.lineTo((x-.5)*bodyWidth,-45+y*height*bodyHeight/visibleHeight);
      ctx.closePath();ctx.clip();
      ctx.drawImage(sprite.image,left,top,width,visibleHeight,-bodyWidth/2,-bodyHeight-8,bodyWidth,bodyHeight);
      ctx.restore();
    });
    ctx.restore();
    return true;
  };
  rig.draw = (ctx,state) => rig.drawFitted(ctx,state) || existingDraw(ctx,state);

  const atlas = window.DeepminePixelArt;
  const atlasDraw = atlas.draw;
  atlas.draw = function(ctx, name, x, y, width, height, alpha = 1) {
    if (name !== 'miner0' || !sprites.idle) return atlasDraw.call(this, ctx, name, x, y, width, height, alpha);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.globalAlpha *= alpha;
    drawSprite(ctx, 'idle', x + width / 2, y + height, width, height, 'basic');
    ctx.restore();
    return true;
  };

  const art = window.DeepmineConceptArt;
  const previousDraw = art.draw;
  art.draw = (ctx, name, x, y, width, height) => {
    if (name === 'amethyst' && drawSprite(ctx, 'vein', x + width / 2, y + height, width, height)) return true;
    return previousDraw(ctx, name, x, y, width, height);
  };

  const cave = new Image();
  const patterns = new WeakMap();
  const reference = window.DeepmineReferenceArt;
  const previousFloor = reference.drawFloor;
  function cavePattern(ctx) {
    if (!cave.complete || !cave.naturalWidth) return null;
    let pattern = patterns.get(ctx);
    if (!pattern) {
      const sample = document.createElement('canvas');
      sample.width = sample.height = 288;
      sample.getContext('2d').drawImage(cave, 0, 0, 288, 288);
      pattern = ctx.createPattern(sample, 'repeat');
      if (pattern) patterns.set(ctx, pattern);
    }
    return pattern;
  }
  reference.drawWallTexture = (ctx) => {
    const pattern = cavePattern(ctx);
    if (!pattern) return;
    ctx.save();
    ctx.globalAlpha *= .37;
    ctx.fillStyle = pattern;
    ctx.fill();
    ctx.restore();
  };
  reference.drawFloor = (ctx, x, y, width, height) => {
    const pattern = cavePattern(ctx);
    if (!pattern) return previousFloor(ctx, x, y, width, height);
    ctx.save();
    ctx.fillStyle = pattern;
    ctx.fillRect(x, y, width, height);
    ctx.restore();
    return true;
  };
  cave.src = root + 'cave.png';
})();
