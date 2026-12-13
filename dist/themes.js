(() => {
  const names = {classic:'旧版', korone:'面包狗', kirby:'星之卡比', modern:'现代'};
  const key = 'game-event-deadlines.theme';
  const root = document.documentElement;
  function apply(value) {
    root.dataset.theme = Object.hasOwn(names, value) ? value : 'modern';
  }
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  apply(saved);
  document.addEventListener('DOMContentLoaded', () => {
    const panel = document.querySelector('#theme-panel');
    const open = document.querySelector('#theme-open');
    const options = document.querySelector('#theme-options');
    for (const [id, label] of Object.entries(names)) {
      const button = document.createElement('button');
      button.dataset.choice = id;
      button.innerHTML = '<span class="sample" aria-hidden="true"></span><span>'+label+'</span>';
      button.onclick = () => {
        apply(id);
        try { localStorage.setItem(key, id); } catch {}
        sync();
        panel.close();
      };
      options.append(button);
    }
    function sync(){
      open.title = '当前主题 · ' + names[root.dataset.theme];
      for (const b of options.children) b.setAttribute('aria-pressed', b.dataset.choice === root.dataset.theme);
    }
    sync();
    open.onclick = () => {
      panel.showModal();
      options.querySelector('[aria-pressed="true"]').focus();
    };
    document.querySelector('#theme-close').onclick = () => panel.close();
    panel.onclick = e => {
      if(e.target !== panel) return;
      const box = panel.getBoundingClientRect();
      if(e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) panel.close();
    };
    window.addEventListener('storage', e => {
      if(e.key === key) { apply(e.newValue); sync(); }
    });
  });
})();
