import env from "./env"

const base = env.DOMAIN.replace(/\/$/, "")
export const ORG_ID = `${base}/#organization`
export const SITE_ID = `${base}/#website`

const pageUrl = (slug: string) => (slug === "home" ? `${base}/` : `${base}/${slug}`)

// Slugs that map to a specific schema.org page type; everything else is inferred.
const PAGE_TYPES: Record<string, string> = { about: "AboutPage", contact: "ContactPage" }

// Escape "<" so CMS content can never close the <script> tag.
export const serializeJsonLd = (data: unknown) =>
	JSON.stringify(data).replace(/</g, "\\u003c")

type Member = { name: string, title: string | null, portrait: { url: string } | null }

/** Sitewide: Organization + WebSite. Rendered once in the layout. */
export function siteJsonLd({ email, socials, motto }: {
	email: string
	socials: { url: string }[]
	motto?: string | null
}) {
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Organization",
				"@id": ORG_ID,
				"name": "Drone Construction Club",
				"alternateName": "DCC",
				"url": `${base}/`,
				"logo": `${base}/logo.png`,
				"slogan": motto ?? undefined,
				email,
				"sameAs": socials.map(s => s.url),
				"parentOrganization": {
					"@type": "CollegeOrUniversity",
					"name": "University of Southern Denmark, Sønderborg",
					"url": "https://www.sdu.dk/",
				},
			},
			{
				"@type": "WebSite",
				"@id": SITE_ID,
				"url": `${base}/`,
				"name": "Drone Construction Club @ SDU Sønderborg",
				"inLanguage": "en",
				"publisher": { "@id": ORG_ID },
			},
		],
	}
}

/** Per page: WebPage subtype, breadcrumb, and team members if the page has any. */
export function pageJsonLd({ slug, title, description, members }: {
	slug: string
	title: string
	description?: string | null
	members: Member[]
}) {
	const url = pageUrl(slug)
	const isHome = slug === "home"
	// The same person can appear in several groups; keep the first occurrence.
	const people = [...new Map(members.map(m => [m.name, m])).values()]
	const type = PAGE_TYPES[slug] ?? (people.length ? "CollectionPage" : "WebPage")

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": type,
				"@id": `${url}#webpage`,
				url,
				"name": title,
				"description": description ?? undefined,
				"isPartOf": { "@id": SITE_ID },
				"about": { "@id": ORG_ID },
				...(!isHome && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
			},
			...(!isHome
				? [{
					"@type": "BreadcrumbList",
					"@id": `${url}#breadcrumb`,
					"itemListElement": [
						{ "@type": "ListItem", "position": 1, "name": "Home", "item": `${base}/` },
						{ "@type": "ListItem", "position": 2, title, "item": url },
					],
				}]
				: []),
			...people.map(m => ({
				"@type": "Person",
				"@id": `${url}#person-${encodeURIComponent(m.name)}`,
				"name": m.name,
				"jobTitle": m.title ?? undefined,
				"image": m.portrait?.url,
				"memberOf": { "@id": ORG_ID },
			})),
		],
	}
}
