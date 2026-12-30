(() => {
  const root = document.documentElement
  const key = 'noir-theme'
  const system = matchMedia('(prefers-color-scheme: dark)')
  let choice
  try { choice = localStorage.getItem(key) } catch {}
  function paint() {
    const dark = choice === 'dark' || (choice !== 'light' && system.matches)
    root.dataset.theme = dark ? 'dark' : 'light'
    const button = document.querySelector('#theme')
    if (button) {
      button.hidden = false
      button.title = dark ? 'Açık temaya geç' : 'Koyu temaya geç'
      button.setAttribute('aria-label',button.title)
    }
  }
  paint()
  system.addEventListener('change', paint)
  window.addEventListener('storage', e => {
    if (e.key === key || !e.key) { choice = e.newValue; paint() }
  })
  document.addEventListener('DOMContentLoaded', () => {
    paint()
    document.querySelector('#theme').onclick = () => {
      choice = root.dataset.theme === 'dark' ? 'light' : 'dark'
      paint()
      try { localStorage.setItem(key, choice) } catch {}
    }
  })
})()
