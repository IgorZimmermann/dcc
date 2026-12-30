import Header from "../../components/header"

export default function NotFound() {
	return (
		<Header
			title="page not found"
			background={{ alternativeText: "static image", url: "/static.jpg" }}
			foreground={null}
			index={1}
		/>
	)
}
