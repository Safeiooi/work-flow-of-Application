import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'motion/react'
import { X } from 'lucide-react'
import { L } from '../lib/i18n'
export function Modal({
  title,
  close,
  children,
  reduced
}: {
  title: string
  close: () => void
  children: ReactNode
  reduced: boolean
}) {
  const ref = useRef<HTMLDivElement>(null),
    cb = useRef(close)
  cb.current = close
  useEffect(() => {
    const old = document.activeElement as HTMLElement,
      last = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const box = ref.current!
    box.querySelector('button')?.focus()
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') cb.current()
      if (e.key === 'Tab') {
        const all = Array.from(
          box.querySelectorAll<HTMLElement>(
            'button:not(:disabled),a[href],select,input,[tabindex="0"]'
          )
        )
        const first = all[0],
          end = all.at(-1)
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          end?.focus()
        } else if (!e.shiftKey && document.activeElement === end) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', key)
    return () => {
      document.body.style.overflow = last
      document.removeEventListener('keydown', key)
      old?.focus({ preventScroll: true })
    }
  }, [])
  return createPortal(
    <div
      className="backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <motion.div
        ref={ref}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        initial={reduced ? false : { y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 28, stiffness: 330 }}
      >
        <div
          className="grip"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            e.currentTarget.dataset.y = String(e.clientY)
          }}
          onPointerUp={(e) => {
            if (e.clientY - Number(e.currentTarget.dataset.y) > 45) close()
          }}
        />
        <header>
          <h2 id="modal-title">{title}</h2>
          <button aria-label={L('ปิด', 'Close')} onClick={close}>
            <X />
          </button>
        </header>
        {children}
      </motion.div>
    </div>,
    document.body
  )
}
