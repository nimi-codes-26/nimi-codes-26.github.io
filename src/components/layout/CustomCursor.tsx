import { useEffect, useRef } from 'react'

function CustomCursor() {
	const cursorRef = useRef<HTMLDivElement>(null)
	const trailRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const cursor = cursorRef.current
		const trail = trailRef.current
		if (
			!cursor ||
			!trail ||
			!window.matchMedia('(pointer: fine)').matches ||
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		)
			return

		let active = true
		let cleanup = () => {}

		const initializeCursor = async () => {
			const { gsap } = await import('../../lib/gsap')
			if (!active) return

			gsap.set(cursor, { xPercent: -50, yPercent: -50 })
			gsap.set(trail, { xPercent: -50, yPercent: -50 })
			const moveX = gsap.quickTo(cursor, 'x', {
				duration: 0.14,
				ease: 'power3.out',
			})
			const moveY = gsap.quickTo(cursor, 'y', {
				duration: 0.14,
				ease: 'power3.out',
			})
			const trailX = gsap.quickTo(trail, 'x', {
				duration: 0.38,
				ease: 'power3.out',
			})
			const trailY = gsap.quickTo(trail, 'y', {
				duration: 0.38,
				ease: 'power3.out',
			})

			const onPointerMove = (event: PointerEvent) => {
				moveX(event.clientX)
				moveY(event.clientY)
				trailX(event.clientX)
				trailY(event.clientY)
				cursor.classList.add('is-visible')
				trail.classList.add('is-visible')
				const target =
					event.target instanceof Element
						? event.target.closest('a, button, summary, [data-cursor]')
						: null
				cursor.dataset.state = target ? 'interactive' : 'default'
				trail.dataset.state = target ? 'interactive' : 'default'
			}
			const onPointerLeave = () => {
				cursor.classList.remove('is-visible')
				trail.classList.remove('is-visible')
			}

			window.addEventListener('pointermove', onPointerMove, { passive: true })
			document.documentElement.addEventListener('pointerleave', onPointerLeave)
			cleanup = () => {
				window.removeEventListener('pointermove', onPointerMove)
				document.documentElement.removeEventListener(
					'pointerleave',
					onPointerLeave,
				)
				gsap.killTweensOf(cursor)
				gsap.killTweensOf(trail)
			}
		}

		void initializeCursor().catch((error: unknown) => {
			console.error('Unable to initialize the custom cursor.', error)
		})

		return () => {
			active = false
			cleanup()
		}
	}, [])

	return (
		<>
			<div className="custom-cursor-trail" ref={trailRef} aria-hidden="true" />
			<div className="custom-cursor" ref={cursorRef} aria-hidden="true">
				<span className="cursor-ring" />
				<span className="cursor-core" />
			</div>
		</>
	)
}

export default CustomCursor
