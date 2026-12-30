import Image from "next/image"

import { cn } from "../lib/cn"
import FlexHeading from "./flex-heading"
import { Marquee } from "./marquee"

type SponsorsHeaderProps = {
	title: string
	background: {
		alternativeText: string | null
		url: string
	}
	foreground: {
		alternativeText: string | null
		url: string
	} | null
	sponsors: {
		image: {
			alternativeText: string | null
			url: string
		}
		url: string
		name: string
	}[]
	index: number
}

export default function SponsorsHeader({ title, background, foreground, sponsors, index }: SponsorsHeaderProps) {
	const zIndex = index * 10

	return (
		<>
			{/* Background: sticks */}
			<Image
				src={background.url}
				alt={background.alternativeText ?? ""}
				width={1920}
				height={1080}
				sizes="100vw"
				priority
				className={cn("sticky top-0 h-dvh w-full object-cover object-center")}
				style={{ zIndex }}
			/>

			{/* Hover image: same size as the background, sticks in sync above the text */}
			{foreground != null && (
				<Image
					src={foreground.url}
					alt={foreground.alternativeText ?? ""}
					width={1920}
					height={1080}
					sizes="100vw"
					priority
					className={cn("sticky top-0 h-dvh w-full -mt-[100dvh] object-cover object-center pointer-events-none")}
					style={{ zIndex: zIndex + 2 }}
				/>
			)}

			{/* Text: scrolls normally */}
			<div
				className={cn("relative flex flex-col justify-center overflow-x-hidden h-dvh w-full px-5 -mt-[100dvh] snap-start")}
				style={{ zIndex: zIndex + 1 }}
				headingoffset={1}
			>
				<FlexHeading
					text={title}
					className={cn("font-bold text-center text-6xl uppercase text-[#fece1d] whitespace-nowrap shrink-0")}
				/>
				<Marquee className="mt-40 -mx-5">
					{[...sponsors, ...sponsors].map((sponsor, i) => (
						<Image
							src={sponsor.image.url}
							alt={i < sponsors.length ? sponsor.name : ""}
							aria-hidden={i >= sponsors.length}
							width={1200}
							height={1200}
							className={cn("max-w-[80dvw] w-auto max-h-[25dvh] h-auto shrink-0 mx-[calc(10dvw-(var(--spacing)_*_5))]")}
							// eslint-disable-next-line react/no-array-index-key
							key={sponsor.name + i}
						/>
					))}
				</Marquee>
			</div>
		</>
	)
}
