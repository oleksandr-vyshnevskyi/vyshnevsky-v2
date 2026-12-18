export type Spring = {
  value: number;
  velocity: number;
  step: (target: number, dt: number) => number;
};

const MAX_STEP = 0.008;

export function createSpring(stiffness: number, damping: number, value = 0): Spring {
  return {
    value,
    velocity: 0,
    step(target, dt) {
      const steps = Math.max(1, Math.ceil(dt / MAX_STEP));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        this.velocity += ((target - this.value) * stiffness - this.velocity * damping) * h;
        this.value += this.velocity * h;
      }
      return this.value;
    },
  };
}
