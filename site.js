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

const viewer = document.querySelector('#cover-viewer')
const covers = [...document.querySelectorAll('.cover')]
let currentCover = 0

function displayCover(index) {
  currentCover = (index + covers.length) % covers.length
  const cover = covers[currentCover]
  viewer.querySelector('img').src = cover.href
  viewer.querySelector('strong').textContent = cover.querySelector('strong').textContent
  viewer.querySelector('span').textContent = cover.querySelector('span').textContent
}

if (typeof viewer.showModal === 'function') {
  covers.forEach((cover, index) => {
    cover.setAttribute('aria-haspopup', 'dialog')
    cover.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      displayCover(index)
      viewer.showModal()
    })
  })
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') displayCover(currentCover + 1)
    if (event.key === 'ArrowLeft') displayCover(currentCover - 1)
  })
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return
    const box = viewer.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) viewer.close()
  })
}
