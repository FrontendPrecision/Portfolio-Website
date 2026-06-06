/**
 * Canvas-based cosmic particle system: stars, nebulae, shooting stars, mouse trail.
 */

function createStar(canvasWidth, canvasHeight) {
  return {
    x: Math.random() * canvasWidth,
    y: Math.random() * canvasHeight,
    radius: Math.random() * 2 + 1,
    opacity: Math.random(),
    twinkleSpeed: Math.random() * 0.02 + 0.01,
  };
}

function createNebula(canvasWidth, canvasHeight) {
  return {
    x: Math.random() * canvasWidth,
    y: Math.random() * canvasHeight,
    radius: Math.random() * 200 + 100,
    color: `hsl(${Math.random() * 360}, 70%, 50%)`,
    speedX: Math.random() * 0.2 - 0.1,
    speedY: Math.random() * 0.2 - 0.1,
  };
}

function createShootingStar(canvasWidth) {
  return {
    x: Math.random() * canvasWidth,
    y: 0,
    length: Math.random() * 80 + 20,
    speed: Math.random() * 10 + 10,
    opacity: 1,
  };
}

function createTrailParticle(x, y) {
  return {
    x,
    y,
    radius: Math.random() * 4 + 2,
    opacity: 1,
    color: `hsl(${Math.random() * 60 + 180}, 100%, 70%)`,
  };
}

function updateStarTwinkle(star) {
  star.opacity += star.twinkleSpeed;
  if (star.opacity > 1 || star.opacity < 0.2) {
    star.twinkleSpeed *= -1;
  }
}

function updateNebulaPosition(nebula, canvasWidth, canvasHeight) {
  nebula.x += nebula.speedX;
  nebula.y += nebula.speedY;
  if (nebula.x < -nebula.radius) nebula.x = canvasWidth + nebula.radius;
  if (nebula.x > canvasWidth + nebula.radius) nebula.x = -nebula.radius;
  if (nebula.y < -nebula.radius) nebula.y = canvasHeight + nebula.radius;
  if (nebula.y > canvasHeight + nebula.radius) nebula.y = -nebula.radius;
}

function updateShootingStar(star) {
  star.y += star.speed;
  star.opacity -= 0.02;
  return star.opacity > 0;
}

function updateTrailParticle(particle) {
  particle.opacity -= 0.02;
  particle.radius += 0.3;
  return particle.opacity > 0;
}

function generateStars(count, canvasWidth, canvasHeight) {
  const stars = [];
  for (let i = 0; i < count; i++) {
    stars.push(createStar(canvasWidth, canvasHeight));
  }
  return stars;
}

function generateNebulae(count, canvasWidth, canvasHeight) {
  const nebulae = [];
  for (let i = 0; i < count; i++) {
    nebulae.push(createNebula(canvasWidth, canvasHeight));
  }
  return nebulae;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    createStar,
    createNebula,
    createShootingStar,
    createTrailParticle,
    updateStarTwinkle,
    updateNebulaPosition,
    updateShootingStar,
    updateTrailParticle,
    generateStars,
    generateNebulae,
  };
}
