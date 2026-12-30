import type { Metadata, Viewport } from "next"

import "./globals.css"

import localFont from "next/font/local"

import type { NavigationQuery } from "../types/generated/graphql"

import Footer from "../components/footer"
import Navbar from "../components/navbar"
import { cn } from "../lib/cn"
import { NavigationDocument } from "../types/generated/graphql"
import { query } from "./apollo-client"
import JsonLd from "../components/json-ld"
import { siteJsonLd } from "../lib/json-ld"

const din = localFont({
	src: [
		{ path: "../assets/fonts/DINCondensed-Bold.woff2", weight: "700", style: "normal" },
		{ path: "../assets/fonts/DINCondensed-Bold.woff", weight: "700", style: "normal" },
	],
	variable: "--font-din",
	display: "swap",
})

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	viewportFit: "cover",
	themeColor: "#fece1d",
}

export const metadata: Metadata = {
	title: {
		template: "%s | Drone Construction Club @ SDU Sønderborg",
		default: "Drone Construction Club @ SDU Sønderborg",
	},
	robots: {
		index: true,
		follow: true,
		nocache: false,
		googleBot: {
			index: true,
			follow: true,
			noimageindex: false,
		},
	},
	openGraph: {
		title: {
			template: "%s | Drone Construction Club @ SDU Sønderborg",
			default: "Drone Construction Club @ SDU Sønderborg",
		},
		type: "website",
		siteName: "Drone Construction Club @ SDU Sønderborg",
		locale: "en_DK",
	},
}

export const revalidate = 60

export default async function RootLayout({ children }: LayoutProps<"/">) {
	const navigationData = await query<NavigationQuery>({ query: NavigationDocument })

	return (
		<html lang="en" className="antialiased">
			<body className={cn(din.variable, "min-h-dvh")}>
				{navigationData.data?.navigation && (
					<JsonLd
						data={siteJsonLd({
							email: navigationData.data.navigation.email.address,
							socials: navigationData.data.navigation.socials.filter(x => x !== null),
							motto: navigationData.data.navigation.motto,
						})}
					/>
				)}
				{navigationData.data && navigationData.data.navigation && (
					<Navbar
						email={navigationData.data.navigation.email.address}
						links={navigationData.data.navigation.links.filter(x => x !== null)}
						socials={navigationData.data.navigation.socials.filter(x => x !== null)}
					/>
				)}

				<main>
					{children}
				</main>

				{navigationData.data && navigationData.data.navigation && (
					<Footer
						email={navigationData.data.navigation.email.address}
						links={navigationData.data.navigation.links.filter(x => x !== null)}
						socials={navigationData.data.navigation.socials.filter(x => x !== null)}
						motto={navigationData.data.navigation.motto}
					/>
				)}
			</body>
		</html>
	)
}
