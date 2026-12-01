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

  function drawSprite(ctx, name, x, ground, width, height) {
    const sprite = sprites[name];
    if (!sprite) return false;
    const [, , sw, sh] = sprite.box;
    const scale = Math.min(width / sw, height / sh);
    ctx.drawImage(sprite.image, ...sprite.box, x - sw * scale / 2, ground - sh * scale, sw * scale, sh * scale);
    return true;
  }

  const rig = window.DeepmineCharacterRig;
  const existingDraw = rig.draw;
  rig.draw = (ctx, state) => {
    const {angle, face, working, distance, blend, attackPhase, aim, tool} = state;
    if (!sprites.idle || !sprites.walk || !sprites.mine || !sprites.rear) {
      return existingDraw(ctx, state);
    }
    const cycle = (distance % 40) / 40;
    const moving = !working && blend > .12;
    const stride = Math.sin(cycle * Math.PI * 2);
    const step = moving && Math.abs(stride) > .4;
    const facingAway = Math.sin(angle) < -.62;
    const contact = working && attackPhase < .4;
    const frame = facingAway ? 'rear' : contact ? 'mine' : step ? 'walk' : 'idle';
    const bob = moving ? -Math.abs(Math.sin(cycle * Math.PI * 2)) * blend * 1.5 : 0;
    const recoil = working ? Math.max(0, 1 - attackPhase * 6) : 0;
    ctx.save();
    ctx.translate(state.x, state.y + bob);
    ctx.scale(face < 0 ? -1 : 1, 1);
    ctx.imageSmoothingEnabled = true;
    ctx.save();
    const ground = 9;
    ctx.translate(-recoil * 1.5, ground);
    if (moving) ctx.rotate(stride * blend * (facingAway ? .055 : .035));
    drawSprite(ctx, frame, 0, 0, 62, 56);
    if (working) {
      const drill = tool?.icon === 'drill';
      const hammer = tool?.icon === 'hammer';
      const lift = Math.sin(Math.PI * attackPhase);
      // Position the handle on the glove in each pose, in the same transform
      // as the sprite so the grip follows recoil and mirroring.
      const [gripX, gripY] = facingAway ? [12, -25] : contact ? [19, -33] : [13, -24];
      ctx.translate(gripX, gripY);
      ctx.rotate((Number.isFinite(aim) ? aim : 0) - (drill ? 0 : lift * 1.25));
      ctx.lineWidth = 2.2;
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
  reference.drawFloor = (ctx, x, y, width, height) => {
    if (!cave.complete || !cave.naturalWidth) return previousFloor(ctx, x, y, width, height);
    let pattern = patterns.get(ctx);
    if (!pattern) {
      const sample = document.createElement('canvas');
      sample.width = sample.height = 420;
      sample.getContext('2d').drawImage(cave, 0, 0, 420, 420);
      pattern = ctx.createPattern(sample, 'repeat');
      if (!pattern) return previousFloor(ctx, x, y, width, height);
      patterns.set(ctx, pattern);
    }
    ctx.save();
    ctx.fillStyle = pattern;
    ctx.fillRect(x, y, width, height);
    ctx.restore();
    return true;
  };
  cave.src = root + 'cave.png';
})();
