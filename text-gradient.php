<?php
/**
 * Plugin Name:       Text Gradient
 * Description:       This is text gradient block.
 * Version:           0.1.0
 * Requires at least: 6.8
 * Requires PHP:      7.4
 * Author:            The WordPress Contributors
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       text-gradient
 *
 * @package CreateBlock
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
function bip_register_text_gradient_block() {
	register_block_type( __DIR__ . '/build/text-gradient' );
}

add_action( 'init', 'bip_register_text_gradient_block' );