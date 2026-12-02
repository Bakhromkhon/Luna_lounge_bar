let productMediaManifestLoaded = false;
const productMediaById = new Map();

function acceptProductMediaManifest(manifest) {
  if (!Array.isArray(manifest?.items)) return;
  productMediaById.clear();
  for (const item of manifest.items) {
    if (item && typeof item.id === 'string') productMediaById.set(item.id, item);
  }
  productMediaManifestLoaded = true;
  window.dispatchEvent(new Event('luna-media-manifest-ready'));
}

function productImageSources(item, variant) {
  if (item.id.startsWith('menu-')) {
    const manifestItem = productMediaById.get(item.id);
    const variants = Array.isArray(manifestItem?.images)
      ? manifestItem.images.filter(source => typeof source === 'string' && source)
      : [];
    if (variant === 'detail' && variants.length > 1) return variants;
    if (variants.length) return [variants[0]];
    const source = manifestItem?.image;
    return source ? [source] : [];
  }
  const legacyImage = academyContent[item.id]?.image;
  return legacyImage ? [legacyImage] : [];
}

function productImageSource(item) {
  return productImageSources(item, 'row')[0] || null;
}

function productVisual(item, variant) {
  const visual = element('span', 'product-visual product-visual--' + variant);
  visual.setAttribute('aria-hidden', 'true');
  visual.dataset.category = item.category;
  visual.dataset.kind = item.category in foodCategories ? 'food' : 'drink';

  const fallback = element('span', 'product-visual__fallback');
  const label = allCategories[item.category]?.[language] || translate('Напиток', 'Drink');
  fallback.textContent = label;
  visual.append(fallback);

  const sources = productImageSources(item, variant);
  if (!sources.length) {
    visual.classList.add('is-fallback');
    return visual;
  }

  if (variant === 'detail' && sources.length > 1) {
    const gallery = element('span', 'product-gallery');
    updateProductGalleryLayout(gallery, sources.length);
    const variantNames = item.description?.[language]?.split(/\s*\/\s*/);
    for (const [index, source] of sources.entries()) {
      const frame = element('span', 'product-gallery__item');
      const image = element('img', 'product-gallery__image');
      image.src = source;
      image.alt = '';
      image.decoding = 'async';
      image.loading = 'eager';
      image.onerror = () => {
        frame.remove();
        updateProductGalleryLayout(gallery);
        if (!gallery.children.length) visual.classList.add('is-fallback');
      };
      frame.append(image);
      if (variantNames?.length === sources.length) {
        frame.append(element('span', 'product-gallery__label', variantNames[index]));
      }
      gallery.append(frame);
    }
    visual.append(gallery);
    return visual;
  }

  const image = element('img', 'product-visual__image');
  image.src = sources[0];
  image.alt = '';
  image.decoding = 'async';
  image.loading = variant === 'detail' || variant === 'hero' ? 'eager' : 'lazy';
  image.onerror = () => {
    visual.classList.add('is-fallback');
    image.remove();
  };
  visual.append(image);
  return visual;
}

function updateProductGalleryLayout(gallery, knownCount) {
  const count = Math.max(knownCount ?? gallery.children.length, 1);
  const columns = window.matchMedia('(max-width: 370px)').matches
    ? Math.min(count, 2)
    : window.matchMedia('(max-width: 600px)').matches
      ? Math.min(count, 3)
      : count;
  gallery.style.setProperty('--product-image-count', count);
  gallery.style.setProperty('--product-image-columns', columns);
}

window.addEventListener('resize', () => {
  document.querySelectorAll('.product-gallery').forEach(gallery => updateProductGalleryLayout(gallery));
});

const embeddedProductManifest = window.LUNA_MEDIA_MANIFEST;
if (embeddedProductManifest) {
  acceptProductMediaManifest(embeddedProductManifest);
} else {
  fetch('media-manifest.json')
    .then(response => response.ok ? response.json() : null)
    .then(acceptProductMediaManifest)
    .catch(() => {});
}
