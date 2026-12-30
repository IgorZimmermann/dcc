import { serializeJsonLd } from "../lib/json-ld"

export default function JsonLd({ data }: { data: unknown }) {
	return (
		<script
			type="application/ld+json"
			// eslint-disable-next-line react/dom-no-dangerously-set-innerhtml
			dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
		/>
	)
}
