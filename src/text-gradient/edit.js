import {
	RichText,
	InspectorControls,
	useBlockProps,
} from "@wordpress/block-editor";
import { PanelBody, TextControl, GradientPicker } from "@wordpress/components";
import "./editor.scss";

export default function Edit({ attributes, setAttributes }) {
	const { content, gradient } = attributes;

	return (
		<>
			<InspectorControls>
				<PanelBody title="Gradient Settings">
					<GradientPicker
						value={{...gradient, orientation: 0} || ""}
						onChange={(newGradient) => setAttributes({ gradient: newGradient })}
						gradients={[
							{
								name: "Text gradient",
								gradient: { ...gradient, orientation: 0 },
								slug: "text-gadient",
							},
						]}
					/>
				</PanelBody>
			</InspectorControls>

			<RichText
				{...useBlockProps()}
				tagName="p"
				value={content}
				onChange={(value) => setAttributes({ content: value })}
				placeholder="Write text..."
				style={
					gradient
						? {
								background: gradient,
								WebkitBackgroundClip: "text",
								color: "transparent",
								width: "fit-content",
						  }
						: {}
				}
			/>
		</>
	);
}
