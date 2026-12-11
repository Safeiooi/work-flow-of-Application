// Translates a page's fixed Thai markup into English before the page's own scripts run.
// Load order in <head>: the page dictionary (assets/i18n/<page>.js), then this file,
// both `defer` and placed before any module script.
//
// The dictionary maps Thai to English. A key is either the innerHTML of the smallest
// element that holds Thai text and contains only inline elements, or a lone Thai text
// node or attribute, always with whitespace collapsed. Text with no entry stays Thai
// and is listed in window.WF_I18N_MISSES. Text that scripts render later is translated
// by those scripts (assets/i18n.js), not here.
;(() => {
  const thai = /[฀-๿]/
  const inline = new Set(
    'A ABBR B BDI BR CITE CODE DFN EM I IMG KBD MARK Q S SMALL SPAN STRONG SUB SUP TIME U WBR'.split(' ')
  )
  const attributes = ['alt', 'title', 'aria-label', 'placeholder']
  const norm = (s) => s.replace(/\s+/g, ' ').trim()
  const skipped = (el) =>
    /^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT|SITE-NAVIGATION)$/.test(el.tagName) ||
    el.getAttribute('translate') === 'no' ||
    /^th/.test(el.getAttribute('lang') || '')
  const flat = (el) => [...el.children].every((c) => inline.has(c.tagName) && flat(c))

  // Walks a document and calls `found(kind, key, apply)` for each piece of Thai text,
  // in document order. `apply(english)` writes the translation in place.
  function walk(doc, found) {
    const meta = doc.querySelector('meta[name="description"]')
    if (thai.test(doc.title)) found('title', norm(doc.title), (t) => (doc.title = t))
    if (meta && thai.test(meta.content)) found('meta', norm(meta.content), (t) => (meta.content = t))
    const visit = (el) => {
      if (skipped(el) || !thai.test(el.textContent)) return
      if (el !== doc.body && flat(el)) {
        found('html', norm(el.innerHTML), (t) => (el.innerHTML = t))
        return
      }
      for (const node of [...el.childNodes]) {
        if (node.nodeType === 1) visit(node)
        else if (node.nodeType === 3 && thai.test(node.data))
          found('text', norm(node.data), (t) => {
            node.data = node.data.match(/^\s*/)[0] + t + node.data.match(/\s*$/)[0]
          })
      }
    }
    visit(doc.body)
    // Attributes last, so that units translated above already carry English attributes.
    const kept = (el) => {
      for (let e = el; e && e !== doc.body; e = e.parentElement) if (skipped(e)) return true
      return false
    }
    for (const el of doc.body.querySelectorAll(attributes.map((a) => '[' + a + ']').join(','))) {
      if (kept(el)) continue
      for (const a of attributes) {
        const v = el.getAttribute(a)
        if (v && thai.test(v)) found('attr', norm(v), (t) => el.setAttribute(a, t))
      }
    }
  }

  // For tooling: list every key a page needs, from its untouched source.
  //   const doc = new DOMParser().parseFromString(await (await fetch(location.pathname)).text(), 'text/html')
  //   WF_I18N.keys(doc)
  window.WF_I18N = {
    keys(doc = document) {
      const keys = []
      walk(doc, (kind, key) => keys.push(key))
      return [...new Set(keys)]
    }
  }

  const root = document.documentElement
  if (root.lang === 'en') {
    const dict = window.WF_I18N_PAGE || {}
    const misses = (window.WF_I18N_MISSES = [])
    walk(document, (kind, key, apply) => {
      if (Object.prototype.hasOwnProperty.call(dict, key)) apply(dict[key])
      else misses.push(key)
    })
    if (misses.length) console.warn('[i18n] ' + misses.length + ' Thai text(s) without English', misses)
  }
  document.getElementById('i18n-wait')?.remove()
})()
