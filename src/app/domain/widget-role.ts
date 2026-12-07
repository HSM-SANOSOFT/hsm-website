export type WidgetRole = 'container' | 'title' | 'paragraph' | 'action' | 'media' | 'carousel' | 'card' | 'counter' | 'accordion' | 'directory' | 'metadata' | 'embed' | 'form' | 'navigation' | 'decoration'

const roles: Record<string, WidgetRole> = {
  row: 'container', column: 'container',
  'elementskit-heading': 'title', heading: 'title', jkit_heading: 'title', jkit_post_title: 'title',
  'text-editor': 'paragraph', 'theme-post-content': 'paragraph',
  button: 'action', jkit_button: 'action',
  image: 'media', video: 'media', jkit_post_featured_image: 'media',
  jkit_client_logo: 'carousel', 'bdt-logo-grid': 'carousel', 'image-carousel': 'carousel', 'bdt-video-gallery': 'carousel', 'jkit_product_carousel': 'carousel', 'bdt-image-accordion': 'carousel', jkit_post_block: 'carousel',
  jkit_icon_box: 'card', 'icon-box': 'card',
  jkit_fun_fact: 'counter', jkit_accordion: 'accordion',
  'shopengine-advanced-search': 'directory', 'shopengine-product-filters': 'directory', 'shopengine-archive-result-count': 'directory', 'shopengine-archive-view-mode': 'directory', 'shopengine-archive-products': 'directory',
  'jkit_post_date': 'metadata', 'jkit_post_terms': 'metadata',
  'bdt-iframe': 'embed', google_maps: 'embed', shortcode: 'embed',
  metform: 'form', 'icon-list': 'navigation', 'social-icons': 'navigation',
  divider: 'decoration', icon: 'decoration', 'star-rating': 'decoration', 'menu-anchor': 'navigation',
}

export function widgetRole(type: string): WidgetRole | null { return roles[type] ?? null }
