class SiteNavigation extends HTMLElement {
  connectedCallback() {
    if (this.firstElementChild) return
    const en = document.documentElement.lang === 'en'
    const L = (th, english) => (en ? english : th)
    const destinations = [
      ['/', L('ใบอนุญาตและหน่วยงาน', 'Licenses & agencies'), 'license'],
      ['/order.html#overview', L('ขั้นตอนการขออนุญาต', 'Licensing process'), 'workflow'],
      ['/order.html#krapao', L('เส้นทางผู้ประกอบการ', 'Operator journey'), 'journey'],
      ['/lesson.html', L('ข้อกำหนดและสถานะ', 'Requirements & statuses'), 'book'],
      ['/atlas.html', L('ทดลองระบบ', 'Try the system'), 'experiment'],
      ['/mood-tone.html', L('ออกแบบ UX/UI ภาครัฐ', 'Public-sector UX/UI'), 'layout'],
      ['/mockup.html', L('ต้นแบบ UI · Figma', 'UI prototype · Figma'), 'prototype'],
      ['/hotel-exercise.html', L('สรุปคำตอบ 4 ข้อ', 'The 4 answers'), 'hotel']
    ]
    const nav = document.createElement('nav')
    nav.setAttribute('aria-label', L('หน้าต่าง ๆ ของเว็บไซต์', 'Site pages'))
    const links = destinations.map(([href, label, icon]) => {
      const link = document.createElement('a')
      link.href = href
      link.textContent = label
      const image = new Image(19, 19)
      image.alt = ''
      image.src = '/assets/hotel/icons/' + icon + '.svg'
      link.prepend(image)
      nav.append(link)
      return link
    })
    const bar = document.createElement('div')
    bar.className = 'site-menu-bar'
    const trigger = document.createElement('button')
    trigger.type = 'button'
    trigger.textContent = L('☰　เมนู', '☰　Menu')
    trigger.setAttribute('aria-haspopup', 'dialog')
    trigger.setAttribute('aria-controls', 'site-menu-panel')
    trigger.setAttribute('aria-expanded', 'false')
    const current = document.createElement('span')
    bar.append(trigger, current)

    const panel = document.createElement('dialog')
    panel.id = 'site-menu-panel'
    panel.setAttribute('aria-label', L('เมนูเว็บไซต์', 'Site menu'))
    const head = document.createElement('header')
    const title = document.createElement('strong')
    title.textContent = L('เมนูเว็บไซต์', 'Site menu')
    const close = document.createElement('button')
    close.type = 'button'
    close.textContent = L('ปิด ×', 'Close ×')
    head.append(title, close)
    panel.append(head)
    this.append(bar, nav, panel)

    // The home page (React app, #root) has its own theme button in its toolbar.
    if (!document.getElementById('root')) {
      const toggle = document.createElement('button')
      toggle.type = 'button'
      toggle.className = 'ds-theme-toggle'
      toggle.innerHTML = '<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg><svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
      const label = () => {
        const dark = document.documentElement.dataset.theme === 'dark'
        toggle.setAttribute('aria-label', dark
          ? L('เปลี่ยนเป็นโหมดสว่าง', 'Switch to light mode')
          : L('เปลี่ยนเป็นโหมดมืด', 'Switch to dark mode'))
        toggle.title = toggle.getAttribute('aria-label')
      }
      toggle.onclick = () => {
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
        document.documentElement.dataset.theme = next
        try { localStorage.setItem('wf-theme', next) } catch {}
        label()
        window.dispatchEvent(new CustomEvent('wf-theme', { detail: next }))
      }
      label()
      this.classList.add('has-theme-toggle')
      this.append(toggle)
    }

    // Language switch: stores the choice like the theme, then reloads so every
    // script renders in the new language. `?lang=` in the address wins over the
    // stored choice, so it is dropped when switching.
    const language = document.createElement('a')
    language.className = 'ds-lang-toggle'
    language.lang = en ? 'th' : 'en'
    language.textContent = en ? 'ไทย' : 'EN'
    language.title = en ? 'เปลี่ยนเป็นภาษาไทย' : 'Switch to English'
    language.setAttribute('aria-label', language.title)
    const target = new URL(location.href)
    target.searchParams.set('lang', en ? 'th' : 'en')
    language.href = target.pathname + target.search + target.hash
    language.onclick = event => {
      event.preventDefault()
      try { localStorage.setItem('wf-lang', en ? 'th' : 'en') } catch {}
      const next = new URL(location.href)
      if (next.searchParams.has('lang')) {
        next.searchParams.delete('lang')
        location.replace(next.href)
      } else location.reload()
    }
    this.append(language)

    const mobile = matchMedia('(max-width: 700px)')
    function arrange() {
      if (panel.open) panel.close()
      if (mobile.matches) panel.append(nav)
      else panel.before(nav)
    }
    trigger.onclick = () => {
      panel.showModal()
      trigger.setAttribute('aria-expanded', 'true')
      close.focus()
    }
    close.onclick = () => panel.close()
    panel.onclose = () => trigger.setAttribute('aria-expanded', 'false')
    panel.onclick = event => {
      if (event.target.closest('a') || event.clientX > panel.getBoundingClientRect().right)
        panel.close()
    }
    arrange()
    mobile.addEventListener('change', arrange)
    const select = (href) => {
      const active = links.find(link => link.getAttribute('href') === href) || links[0]
      links.forEach(link => link.removeAttribute('aria-current'))
      active.setAttribute('aria-current', href.includes('#') ? 'location' : 'page')
      current.textContent = active.textContent
      if (mobile.matches) return
      const x = active.offsetLeft - nav.offsetLeft
      if (x < nav.scrollLeft || x + active.offsetWidth > nav.scrollLeft + nav.clientWidth)
        nav.scrollLeft = x - (nav.clientWidth - active.offsetWidth) / 2
    }
    const sync = () => select(location.pathname === '/order.html'
      ? '/order.html' + (location.hash === '#krapao' ? '#krapao' : '#overview')
      : location.pathname)
    sync()
    window.addEventListener('hashchange', sync)
    window.addEventListener('pageshow', sync)
    if (location.pathname === '/order.html') {
      const comic = document.getElementById('krapao')
      if (comic) new IntersectionObserver(([entry]) => {
        select('/order.html' + (entry.isIntersecting ? '#krapao' : '#overview'))
      }, {rootMargin:'-50px 0px -35% 0px'}).observe(comic)
    }
  }
}
customElements.define('site-navigation', SiteNavigation)
