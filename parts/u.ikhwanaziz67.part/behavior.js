definePart({
  params: {
    mass: {
      type: 'number',
      default: 2,
      min: 0.1,
      max: 50,
      step: 0.1,
      label: 'Mass (kg)',
      desc: 'Physical mass of the PaperTray'
    },
    trayColor: {
      type: 'color',
      default: '#17be30',
      label: 'PaperTray color',
      desc: 'Change the visible colour of the PaperTray body'
    }
  },

  step(ctx) {
    // Physics engine handles gravity and collisions.
    // No automatic movement.
  }
});
