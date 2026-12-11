class SiteNavigation extends HTMLElement {
  connectedCallback() {
    if (this.firstElementChild) return
    const destinations = [
      ['/', 'แผนผังการชำระเงิน'],
      ['/order.html#overview', 'เส้นทางออเดอร์'],
      ['/order.html#krapao', 'การ์ตูน 9 ฉาก'],
      ['/lesson.html', 'บทเรียน 28 จังหวะ'],
      ['/atlas.html', 'ห้องทดลองแอป'],
      ['/mood-tone.html', 'แนวทางการออกแบบ']
    ]
    const nav = document.createElement('nav')
    nav.setAttribute('aria-label', 'หน้าต่าง ๆ ของเว็บไซต์')
    const links = destinations.map(([href, label]) => {
      const link = document.createElement('a')
      link.href = href
      link.textContent = label
      nav.append(link)
      return link
    })
    this.append(nav)
    const select = (href) => {
      const active = links.find(link => link.getAttribute('href') === href) || links[0]
      links.forEach(link => link.removeAttribute('aria-current'))
      active.setAttribute('aria-current', href.includes('#') ? 'location' : 'page')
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
