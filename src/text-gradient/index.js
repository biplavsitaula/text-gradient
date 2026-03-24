import { registerBlockType } from '@wordpress/blocks';
import Edit from './edit';
import save from './save';

registerBlockType('bip/text-gradient', {
	title: 'Text Gradient',
	icon: 'editor-textcolor',
	category: 'text',

	attributes: {
		content: {
			type: 'string',
			source: 'html',
			selector: 'p',
		},
		gradient: {
			type: 'string',
			default: '',
		},
	},

	edit: Edit,
	save,
});