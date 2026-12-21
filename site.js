const root = document.documentElement
const theme = document.querySelector('#theme')
const menu = document.querySelector('#menu')
const nav = document.querySelector('nav')
const links = [...nav.querySelectorAll('a')]

theme.hidden = menu.hidden = false
theme.setAttribute('aria-pressed', root.dataset.theme === 'dark')
theme.addEventListener('click', () => {
  const dark = root.dataset.theme !== 'dark'
  root.dataset.theme = dark ? 'dark' : 'light'
  theme.setAttribute('aria-pressed', dark)
  try {
    localStorage.setItem('theme', root.dataset.theme)
  } catch {}
})

menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true')
})

document.addEventListener('click', event => {
  if (!menu.contains(event.target)) menu.setAttribute('aria-expanded', false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', false)
    menu.focus()
  }
})

// Short sections can share the last viewport. Prefer the chosen anchor there.
function highlightSection() {
  const atBottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2
  const active = atBottom
    ? (location.hash === '#about' ? '#about' : '#contact')
    : links.filter(link => document.querySelector(link.hash).getBoundingClientRect().top <= 110).at(-1)?.hash
  for (const link of links) {
    if (link.hash === active) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
for (const event of ['scroll', 'resize', 'hashchange', 'load']) {
  window.addEventListener(event, highlightSection)
}
highlightSection()
