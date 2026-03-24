<?php
// This file is generated. Do not modify it manually.
return array(
	'text-gradient' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'bip/text-gradient',
		'title' => 'Text Gradient',
		'category' => 'text',
		'icon' => 'editor-textcolor',
		'description' => 'Paragraph with gradient text',
		'attributes' => array(
			'content' => array(
				'type' => 'string',
				'source' => 'html',
				'selector' => 'p'
			),
			'gradient' => array(
				'type' => 'string',
				'default' => ''
			)
		),
		'editorScript' => 'file:./index.js'
	)
);
