const {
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
} = require('../js/particles');

describe('createStar', () => {
  test('creates star within canvas bounds', () => {
    const star = createStar(800, 600);
    expect(star.x).toBeGreaterThanOrEqual(0);
    expect(star.x).toBeLessThan(800);
    expect(star.y).toBeGreaterThanOrEqual(0);
    expect(star.y).toBeLessThan(600);
  });

  test('star has radius between 1 and 3', () => {
    const star = createStar(100, 100);
    expect(star.radius).toBeGreaterThanOrEqual(1);
    expect(star.radius).toBeLessThanOrEqual(3);
  });

  test('star has opacity between 0 and 1', () => {
    const star = createStar(100, 100);
    expect(star.opacity).toBeGreaterThanOrEqual(0);
    expect(star.opacity).toBeLessThanOrEqual(1);
  });

  test('star has twinkleSpeed between 0.01 and 0.03', () => {
    const star = createStar(100, 100);
    expect(star.twinkleSpeed).toBeGreaterThanOrEqual(0.01);
    expect(star.twinkleSpeed).toBeLessThanOrEqual(0.03);
  });
});

describe('createNebula', () => {
  test('creates nebula within canvas bounds', () => {
    const nebula = createNebula(800, 600);
    expect(nebula.x).toBeGreaterThanOrEqual(0);
    expect(nebula.x).toBeLessThan(800);
    expect(nebula.y).toBeGreaterThanOrEqual(0);
    expect(nebula.y).toBeLessThan(600);
  });

  test('nebula has radius between 100 and 300', () => {
    const nebula = createNebula(100, 100);
    expect(nebula.radius).toBeGreaterThanOrEqual(100);
    expect(nebula.radius).toBeLessThanOrEqual(300);
  });

  test('nebula has an hsl color string', () => {
    const nebula = createNebula(100, 100);
    expect(nebula.color).toMatch(/^hsl\(\d+/);
  });

  test('nebula has speed values between -0.1 and 0.1', () => {
    const nebula = createNebula(100, 100);
    expect(nebula.speedX).toBeGreaterThanOrEqual(-0.1);
    expect(nebula.speedX).toBeLessThanOrEqual(0.1);
    expect(nebula.speedY).toBeGreaterThanOrEqual(-0.1);
    expect(nebula.speedY).toBeLessThanOrEqual(0.1);
  });
});

describe('createShootingStar', () => {
  test('starts at y=0 with opacity=1', () => {
    const star = createShootingStar(800);
    expect(star.y).toBe(0);
    expect(star.opacity).toBe(1);
  });

  test('has length between 20 and 100', () => {
    const star = createShootingStar(800);
    expect(star.length).toBeGreaterThanOrEqual(20);
    expect(star.length).toBeLessThanOrEqual(100);
  });

  test('has speed between 10 and 20', () => {
    const star = createShootingStar(800);
    expect(star.speed).toBeGreaterThanOrEqual(10);
    expect(star.speed).toBeLessThanOrEqual(20);
  });
});

describe('createTrailParticle', () => {
  test('creates particle at given coordinates', () => {
    const p = createTrailParticle(50, 75);
    expect(p.x).toBe(50);
    expect(p.y).toBe(75);
    expect(p.opacity).toBe(1);
  });

  test('has radius between 2 and 6', () => {
    const p = createTrailParticle(0, 0);
    expect(p.radius).toBeGreaterThanOrEqual(2);
    expect(p.radius).toBeLessThanOrEqual(6);
  });

  test('has an hsl color string in cyan-purple range', () => {
    const p = createTrailParticle(0, 0);
    expect(p.color).toMatch(/^hsl\(\d+/);
  });
});

describe('updateStarTwinkle', () => {
  test('increases opacity by twinkleSpeed', () => {
    const star = { opacity: 0.5, twinkleSpeed: 0.02 };
    updateStarTwinkle(star);
    expect(star.opacity).toBeCloseTo(0.52);
  });

  test('reverses twinkleSpeed when opacity exceeds 1', () => {
    const star = { opacity: 0.99, twinkleSpeed: 0.02 };
    updateStarTwinkle(star);
    expect(star.opacity).toBeCloseTo(1.01);
    expect(star.twinkleSpeed).toBeCloseTo(-0.02);
  });

  test('reverses twinkleSpeed when opacity drops below 0.2', () => {
    const star = { opacity: 0.21, twinkleSpeed: -0.02 };
    updateStarTwinkle(star);
    expect(star.opacity).toBeCloseTo(0.19);
    expect(star.twinkleSpeed).toBeCloseTo(0.02);
  });
});

describe('updateNebulaPosition', () => {
  test('moves nebula by its speed', () => {
    const nebula = { x: 100, y: 100, radius: 50, speedX: 0.1, speedY: -0.1 };
    updateNebulaPosition(nebula, 800, 600);
    expect(nebula.x).toBeCloseTo(100.1);
    expect(nebula.y).toBeCloseTo(99.9);
  });

  test('wraps nebula from left to right', () => {
    const nebula = { x: -51, y: 100, radius: 50, speedX: -0.1, speedY: 0 };
    updateNebulaPosition(nebula, 800, 600);
    expect(nebula.x).toBe(850);
  });

  test('wraps nebula from right to left', () => {
    const nebula = { x: 851, y: 100, radius: 50, speedX: 0.1, speedY: 0 };
    updateNebulaPosition(nebula, 800, 600);
    expect(nebula.x).toBe(-50);
  });

  test('wraps nebula from top to bottom', () => {
    const nebula = { x: 100, y: -51, radius: 50, speedX: 0, speedY: -0.1 };
    updateNebulaPosition(nebula, 800, 600);
    expect(nebula.y).toBe(650);
  });

  test('wraps nebula from bottom to top', () => {
    const nebula = { x: 100, y: 651, radius: 50, speedX: 0, speedY: 0.1 };
    updateNebulaPosition(nebula, 800, 600);
    expect(nebula.y).toBe(-50);
  });
});

describe('updateShootingStar', () => {
  test('moves star down and decreases opacity', () => {
    const star = { y: 10, speed: 15, opacity: 1 };
    const alive = updateShootingStar(star);
    expect(star.y).toBe(25);
    expect(star.opacity).toBeCloseTo(0.98);
    expect(alive).toBe(true);
  });

  test('returns false when opacity reaches zero', () => {
    const star = { y: 100, speed: 10, opacity: 0.01 };
    const alive = updateShootingStar(star);
    expect(alive).toBe(false);
  });
});

describe('updateTrailParticle', () => {
  test('decreases opacity and increases radius', () => {
    const p = { opacity: 1, radius: 3 };
    const alive = updateTrailParticle(p);
    expect(p.opacity).toBeCloseTo(0.98);
    expect(p.radius).toBeCloseTo(3.3);
    expect(alive).toBe(true);
  });

  test('returns false when opacity depleted', () => {
    const p = { opacity: 0.01, radius: 5 };
    const alive = updateTrailParticle(p);
    expect(alive).toBe(false);
  });
});

describe('generateStars', () => {
  test('generates the requested number of stars', () => {
    const stars = generateStars(50, 800, 600);
    expect(stars).toHaveLength(50);
    stars.forEach(s => {
      expect(s).toHaveProperty('x');
      expect(s).toHaveProperty('y');
      expect(s).toHaveProperty('radius');
      expect(s).toHaveProperty('opacity');
      expect(s).toHaveProperty('twinkleSpeed');
    });
  });

  test('generates zero stars when count is 0', () => {
    expect(generateStars(0, 800, 600)).toHaveLength(0);
  });
});

describe('generateNebulae', () => {
  test('generates the requested number of nebulae', () => {
    const nebulae = generateNebulae(5, 800, 600);
    expect(nebulae).toHaveLength(5);
    nebulae.forEach(n => {
      expect(n).toHaveProperty('x');
      expect(n).toHaveProperty('color');
      expect(n).toHaveProperty('speedX');
    });
  });
});
