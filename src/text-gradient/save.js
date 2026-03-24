import { RichText } from "@wordpress/block-editor";

export default function save({ attributes }) {
	const { content, gradient } = attributes;

	return (
		<RichText.Content
			tagName="p"
			value={content}
			style={
				gradient
					? {
							background: gradient,
							WebkitBackgroundClip: "text",
							color: "transparent",
							width: 'fit-content'
					  }
					: {}
			}
		/>
	);
}
