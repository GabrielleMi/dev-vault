exports.load = (app) => {
  app.renderer.on('beginRender', (event) => {
    if (event.project.groups) {
      for (const group of event.project.groups) {
        if (group.title === 'Modules') {
          group.title = 'Packages';
        }
      }
    }
  });
};
