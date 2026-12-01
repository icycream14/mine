(() => {
  'use strict';

  const root = 'assets/reference-art/';
  const sprites = {};
  for (const name of ['idle', 'walk', 'mine', 'rear', 'vein']) {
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

  const uniforms = {bunny:[220,135,165],mole:[166,123,94],star:[151,122,213]};
  const variants = new Map();
  function workwear(sprite, name, skin) {
    const color = uniforms[skin];
    if (!color) return sprite;
    const key = skin + ':' + name;
    if (variants.has(key)) return variants.get(key);
    const canvas = document.createElement('canvas');
    const [, , width, height] = sprite.box;
    canvas.height = 192;
    canvas.width = Math.round(192 * width / height);
    const ctx = canvas.getContext('2d', {willReadFrequently:true});
    ctx.drawImage(sprite.image, ...sprite.box, 0, 0, canvas.width, canvas.height);
    const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < frame.data.length; i += 4) {
      const [r,g,b] = frame.data.subarray(i,i+3);
      const y = Math.floor(i / (4 * canvas.width)) / canvas.height;
      // The lower body contains the jacket; the helmet lamp and face keep their colors.
      if (y < .52 || y > .89 || !frame.data[i+3] || r < 104 || g < r*.56 || g > r*.88 || b > g*.48) continue;
      const light = r / 217;
      for (let channel = 0; channel < 3; channel++) frame.data[i+channel] = color[channel]*light;
    }
    ctx.putImageData(frame, 0, 0);
    const variant = {image:canvas,box:[0,0,canvas.width,canvas.height]};
    variants.set(key,variant);
    return variant;
  }
  function drawSprite(ctx, name, x, ground, width, height, skin) {
    if (!sprites[name]) return false;
    const sprite = workwear(sprites[name], name, skin);
    const [, , sw, sh] = sprite.box;
    const scale = Math.min(width / sw, height / sh);
    ctx.drawImage(sprite.image, ...sprite.box, x - sw * scale / 2, ground - sh * scale, sw * scale, sh * scale);
    return true;
  }

  const rig = window.DeepmineCharacterRig;
  const existingDraw = rig.draw;
  rig.supportsWorkwear = true;
  rig.draw = (ctx, state) => {
    const {angle, face, working, distance, blend, attackPhase, aim, tool, skin} = state;
    if (!sprites.idle || !sprites.walk || !sprites.mine || !sprites.rear) {
      return existingDraw(ctx, state);
    }
    const cycle = (distance % 40) / 40;
    const moving = state.moving && blend > .12;
    const stride = Math.sin(cycle * Math.PI * 2);
    const step = moving && Math.abs(stride) > .4;
    const facingAway = Math.sin(angle) < -.72;
    const frame = facingAway ? 'rear' : working ? 'mine' : step ? 'walk' : 'idle';
    const bob = moving ? -Math.abs(stride) * blend * .75 : 0;
    const recoil = working ? Math.max(0, 1 - attackPhase * 6) : 0;
    ctx.save();
    ctx.translate(state.x, state.y + bob);
    ctx.scale(face < 0 ? -1 : 1, 1);
    ctx.imageSmoothingEnabled = true;
    ctx.save();
    const ground = 9;
    ctx.translate(-recoil * 1.5, ground);
    if (moving) {
      ctx.translate(stride * blend * .85, 0);
      ctx.rotate(stride * blend * .028);
    }
    drawSprite(ctx, frame, 0, 0, 54, 51, skin);
    if (working) {
      const drill = tool?.icon === 'drill';
      const hammer = tool?.icon === 'hammer';
      const lift = Math.sin(Math.PI * attackPhase);
      // Position the handle on the glove in each pose, in the same transform
      // as the sprite so the grip follows recoil and mirroring.
      const [gripX, gripY] = facingAway ? [10, -23] : [17, -29];
      ctx.translate(gripX, gripY);
      ctx.rotate((Number.isFinite(aim) ? aim : 0) - (drill ? 0 : lift * 1.25));
      ctx.lineWidth = 1.55;
      ctx.strokeStyle = '#101424';
      ctx.lineJoin = 'round';
      const shape = (points, fill) => {
        ctx.beginPath();
        points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.stroke();
      };
      if (drill) {
        shape([[-5,-5],[11,-5],[13,5],[-5,5]], tool.id === 'laser' ? '#49bdcd' : '#ffbd2f');
        shape([[11,-6],[25,0],[11,6]], '#afbdd0');
      } else {
        shape([[-4,-2],[17,-2],[17,2],[-4,2]], '#be854b');
        shape(hammer ? [[11,-8],[22,-8],[22,8],[11,8]] : [[9,-10],[17,-8],[21,-2],[19,8],[15,2],[13,-4]], '#cbd4e0');
      }
    }
    ctx.restore();
    ctx.restore();
    return true;
  };

  const atlas = window.DeepminePixelArt;
  const atlasDraw = atlas.draw;
  atlas.draw = function(ctx, name, x, y, width, height, alpha = 1) {
    if (name !== 'miner0' || !sprites.idle) return atlasDraw.call(this, ctx, name, x, y, width, height, alpha);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.globalAlpha *= alpha;
    drawSprite(ctx, 'idle', x + width / 2, y + height, width, height);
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
