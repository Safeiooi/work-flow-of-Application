class SiteNavigation extends HTMLElement {
  connectedCallback() {
    if (this.firstElementChild) return
    const destinations = [
      ['/', 'แผนผังการชำระเงิน'],
      ['/order.html#overview', 'เส้นทางออเดอร์'],
      ['/order.html#krapao', 'การ์ตูน 9 ฉาก'],
      ['/lesson.html', 'บทเรียน 28 จังหวะ'],
      ['/atlas.html', 'ห้องทดลองแอป'],
      ['/mood-tone.html', 'ออกแบบ UX/UI'],
      ['/mockup.html', 'Mock up UI · Figma'],
      ['/hotel-exercise.html', 'กรณีศึกษาโรงแรม']
    ]
    const nav = document.createElement('nav')
    nav.setAttribute('aria-label', 'หน้าต่าง ๆ ของเว็บไซต์')
    const icons = ['pay', 'order', 'comic', 'lesson', 'lab', 'design', 'phone', 'hotel'];
    const links = destinations.map(([href, label], index) => {
      const link = document.createElement('a')
      link.href = href
      link.textContent = label
      const icon = new Image(19, 19)
      icon.alt = ''
      icon.src = icons[index] === 'hotel' ? '/assets/hotel-exercise/hotel.svg' : '/assets/visuals/icons/' + icons[index] + '.svg'
      link.prepend(icon)
      nav.append(link)
      return link
    })
    const bar = document.createElement('div')
    bar.className = 'site-menu-bar'
    const trigger = document.createElement('button')
    trigger.type = 'button'
    trigger.textContent = '☰　เมนู'
    trigger.setAttribute('aria-haspopup', 'dialog')
    trigger.setAttribute('aria-controls', 'site-menu-panel')
    trigger.setAttribute('aria-expanded', 'false')
    const current = document.createElement('span')
    bar.append(trigger, current)

    const panel = document.createElement('dialog')
    panel.id = 'site-menu-panel'
    panel.setAttribute('aria-label', 'เมนูเว็บไซต์')
    const head = document.createElement('header')
    const title = document.createElement('strong')
    title.textContent = 'เมนูเว็บไซต์'
    const close = document.createElement('button')
    close.type = 'button'
    close.textContent = 'ปิด ×'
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
        toggle.setAttribute('aria-label', dark ? 'เปลี่ยนเป็นโหมดสว่าง' : 'เปลี่ยนเป็นโหมดมืด')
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
