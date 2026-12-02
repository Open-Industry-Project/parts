// Vial: a cargo part. Cargo is passive, so step() is empty.
definePart({
  params: {
    mass: { type: 'number', default: 0.08, min: 0.001, max: 500, step: 0.001, label: 'Mass (kg)' },
    uniScale: { type: 'number', default: 1, min: 0.01, max: 10, step: 0.001, label: 'Scale', desc: 'Uniform scale factor for the vial' }
  },
  step() {},
})
