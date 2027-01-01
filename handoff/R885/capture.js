// The R862–864 drawings already implement the lesson calculations. Retain their
// controls and pure view functions while the three local modules register.
// Keep the ordinary renderer for reopening earlier investigations.
const originalProjectKit885 = projectLabKit;
projectLabKit = function(className) {
  const kit = originalProjectKit885(className);
  if (!['terra862','terra863','terra864'].includes(className)) return kit;
  const originalLab = kit.lab;
  kit.lab = (id,title,model,prompt,controls,check,draw) => {
    originalLab(id,title,model,prompt,controls,check,draw);
    Object.defineProperty(kit.labs[id], 'source', {
      value: {title,prompt,controls,check,draw}
    });
  };
  return kit;
};
