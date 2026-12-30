"use client"
import type { ReactNode } from "react"

import { useEffect, useRef } from "react"

import { cn } from "../lib/cn"

export function Marquee({
	children,
	className,
	speed = 50, // pixels per second
}: {
	children: ReactNode
	className?: string
	speed?: number
}) {
	const ref = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const el = ref.current
		if (!el)
			return

		// Fires once on observe, then whenever the content width changes
		const observer = new ResizeObserver(() => {
			const distance = el.offsetWidth / 2 // matches translateX(-50%)
			el.style.animationDuration = `${distance / speed}s`
		})

		observer.observe(el)
		return () => observer.disconnect()
	}, [speed])

	return (
		<div className={cn("overflow-hidden", className)}>
			<div ref={ref} className="flex w-max animate-marquee">
				<div className="flex shrink-0 gap-8 pr-8">{children}</div>
				<div className="flex shrink-0 gap-8 pr-8" aria-hidden="true">
					{children}
				</div>
			</div>
		</div>
	)
}
