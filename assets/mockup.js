// /mockup.html: switch between the Figma board, the clickable prototype and a still image.
// The Figma page follows the site theme (Light page 0:1 / Dark page 9:157).
;(() => {
  const FILE = '05gU3iR0LIUjhtTnRwTpfU'
  const NAME = 'A1042-Mock-up-UI-Screen'
  const HOST = 'work-flow-of-application'
  const NODES = {
    light: { page: '0-1', start: '3-3' },
    dark: { page: '9-157', start: '9-181' }
  }
  const panel = document.getElementById('panel-board')
  const frame = document.getElementById('figma-embed')
  const still = panel.querySelector('.mk-still')
  const open = document.getElementById('open-figma')
  const hint = document.getElementById('board-hint')
  const tabs = [...document.querySelectorAll('.mk-tabs [role=tab]')]
  let view = 'design'

  const theme = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

  function urls(v) {
    const n = NODES[theme()]
    const start = n.start.replace('-', '%3A')
    if (v === 'proto')
      return {
        embed: `https://embed.figma.com/proto/${FILE}/${NAME}?node-id=${n.start}&starting-point-node-id=${start}&embed-host=${HOST}&scaling=scale-down&content-scaling=fixed&hotspot-hints=true&footer=false`,
        open: `https://www.figma.com/proto/${FILE}/${NAME}?node-id=${n.start}&starting-point-node-id=${start}`
      }
    return {
      embed: `https://embed.figma.com/design/${FILE}/${NAME}?node-id=${n.page}&embed-host=${HOST}&theme=${theme()}&footer=false&page-selector=false`,
      open: `https://www.figma.com/design/${FILE}/${NAME}?node-id=${n.page}`
    }
  }

  const hints = {
    design: 'ลากเพื่อเลื่อนดู ใช้ปุ่ม + และ − ของ Figma ซูม แผ่นงานเปลี่ยนเป็นภาพมืดเมื่อเปิดโหมดมืดของเว็บ ถ้ากรอบว่าง ให้ดูแท็บ “ภาพนิ่ง” หรือเปิดใน Figma',
    proto: 'แตะปุ่มในหน้าจอเหมือนใช้แอปจริง เริ่มที่หน้าเมนู ในหน้ารอผลธนาคารมีปุ่มจำลองให้เลือกว่าอนุมัติหรือปฏิเสธ กด R เพื่อเริ่มใหม่',
    image: 'ภาพนิ่งไม่ต้องโหลด Figma เหมาะกับเน็ตช้าหรือพิมพ์ แตะภาพเพื่อเปิดขนาดเต็มแล้วซูมดูรายละเอียด'
  }

  function render() {
    panel.dataset.view = view
    panel.setAttribute('aria-labelledby', 'tab-' + view)
    hint.textContent = hints[view]
    if (view === 'image') {
      frame.hidden = true
      still.hidden = false
      open.href = urls('design').open
      return
    }
    still.hidden = true
    frame.hidden = false
    const u = urls(view)
    frame.title = view === 'proto' ? 'Prototype ใน Figma: ลองกดตามหน้าจอ A1042' : 'แผ่นงาน Mock up UI Screen ใน Figma'
    if (frame.getAttribute('src') !== u.embed) frame.setAttribute('src', u.embed)
    open.href = u.open
  }

  function select(tab, focus) {
    tabs.forEach((t) => {
      const on = t === tab
      t.setAttribute('aria-selected', on)
      t.tabIndex = on ? 0 : -1
    })
    if (focus) tab.focus()
    view = tab.dataset.view
    render()
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab))
    tab.addEventListener('keydown', (e) => {
      const k = e.key
      let j = null
      if (k === 'ArrowRight') j = (i + 1) % tabs.length
      if (k === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length
      if (k === 'Home') j = 0
      if (k === 'End') j = tabs.length - 1
      if (j !== null) {
        e.preventDefault()
        select(tabs[j], true)
      }
    })
  })

  // Still image: open the full-size file in a new tab so it can be zoomed.
  still.querySelectorAll('img').forEach((img) => {
    const a = document.createElement('a')
    a.href = img.getAttribute('src')
    a.target = '_blank'
    a.rel = 'noopener'
    img.replaceWith(a)
    a.append(img)
    a.className = img.className
    img.removeAttribute('class')
  })

  // Re-point the embed when the site theme changes (toggle in the top menu).
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

  render()
})()
