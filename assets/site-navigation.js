class SiteNavigation extends HTMLElement {
  connectedCallback() {
    if (this.firstElementChild) return
    const destinations = [
      ['/', 'แผนผังการชำระเงิน'],
      ['/order.html#overview', 'เส้นทางออเดอร์'],
      ['/order.html#krapao', 'การ์ตูน 9 ฉาก'],
      ['/lesson.html', 'บทเรียน 28 จังหวะ'],
      ['/atlas.html', 'ห้องทดลองแอป'],
      ['/mood-tone.html', 'ออกแบบ UX/UI']
    ]
    const nav = document.createElement('nav')
    nav.setAttribute('aria-label', 'หน้าต่าง ๆ ของเว็บไซต์')
    const icons = ['pay', 'order', 'comic', 'lesson', 'lab', 'design'];
    const links = destinations.map(([href, label], index) => {
      const link = document.createElement('a')
      link.href = href
      link.textContent = label
      const icon = new Image(19, 19)
      icon.alt = ''
      icon.src = '/assets/visuals/icons/' + icons[index] + '.svg'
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
