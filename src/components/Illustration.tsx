import { useState } from 'react'
import type { Product, ProductType } from '../data'
import { variantColor } from '../data'

/**
 * Inline SVG product illustrations, ported from the delivered prototype.
 * They are simple line/shape drawings, now kept only as the fallback when
 * a real product photo fails to load (see `ProductPhoto` below), and for
 * the plan shield. The drawings stay consistent between cards and review
 * lines.
 */
export interface IllustrationProps {
  type: ProductType
  variant?: string
}

export function Illustration({ type, variant = 'White' }: IllustrationProps) {
  const body = variantColor(variant)
  const lens = '#111827'
  const hi = '#7dd3fc'
  const frame = 'stroke="#c3ccd9" stroke-width="1.5"'
  let inner = ''
  switch (type) {
    case 'camv4':
      inner = `<rect x="26" y="14" width="44" height="44" rx="12" fill="${body}" ${frame}/><circle cx="48" cy="33" r="11" fill="${lens}"/><circle cx="48" cy="33" r="5.5" fill="${hi}"/><circle cx="44.5" cy="29.5" r="2" fill="#fff" opacity=".85"/><rect x="40" y="50" width="16" height="3.5" rx="1.75" fill="#98a2b3"/><rect x="34" y="58" width="28" height="5" rx="2.5" fill="${body}" ${frame}/>`
      break
    case 'pan':
      inner = `<rect x="30" y="8" width="36" height="34" rx="10" fill="${body}" ${frame}/><circle cx="48" cy="24" r="9.5" fill="${lens}"/><circle cx="48" cy="24" r="4.5" fill="${hi}"/><circle cx="45" cy="21" r="1.8" fill="#fff" opacity=".85"/><rect x="44" y="42" width="8" height="10" fill="${body}" ${frame}/><ellipse cx="48" cy="58" rx="20" ry="5.5" fill="${body}" ${frame}/>`
      break
    case 'flood':
      inner = `<circle cx="22" cy="20" r="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/><circle cx="74" cy="20" r="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/><path d="M28 26 L44 36 M68 26 L52 36" stroke="#98a2b3" stroke-width="2.5" stroke-linecap="round"/><rect x="35" y="32" width="26" height="26" rx="7" fill="${body}" ${frame}/><circle cx="48" cy="44" r="7" fill="${lens}"/><circle cx="48" cy="44" r="3.2" fill="${hi}"/><rect x="42" y="58" width="12" height="5" rx="2.5" fill="${body}" ${frame}/>`
      break
    case 'doorbell':
      inner = `<rect x="34" y="6" width="28" height="60" rx="13" fill="${body}" ${frame}/><circle cx="48" cy="21" r="6.5" fill="${lens}"/><circle cx="48" cy="21" r="3" fill="${hi}"/><circle cx="48" cy="38" r="6.5" fill="${lens}"/><circle cx="48" cy="38" r="3" fill="#f59e0b"/><circle cx="48" cy="55" r="4.5" fill="none" stroke="#98a2b3" stroke-width="1.8"/>`
      break
    case 'battery':
      inner = `<rect x="24" y="18" width="48" height="38" rx="11" fill="${body}" ${frame}/><circle cx="48" cy="36" r="10.5" fill="${lens}"/><circle cx="48" cy="36" r="5" fill="${hi}"/><circle cx="44.5" cy="32.5" r="2" fill="#fff" opacity=".85"/><rect x="60" y="24" width="7" height="12" rx="2" fill="#22c55e"/><rect x="61.5" y="21.5" width="4" height="3" rx="1" fill="#22c55e"/>`
      break
    case 'motion':
      inner = `<path d="M28 56 a20 22 0 0 1 40 0 z" fill="${body}" ${frame}/><ellipse cx="48" cy="42" rx="9" ry="11" fill="#e0f2fe" stroke="#c3ccd9" stroke-width="1.5"/><rect x="34" y="56" width="28" height="5" rx="2.5" fill="${body}" ${frame}/>`
      break
    case 'hub':
      inner = `<rect x="20" y="24" width="56" height="34" rx="10" fill="${body}" ${frame}/><circle cx="34" cy="41" r="4" fill="#22c55e"/><path d="M52 34 a10 10 0 0 1 10 10 M57 29 a16 16 0 0 1 16 16" fill="none" stroke="#5b34f2" stroke-width="2.4" stroke-linecap="round"/><circle cx="48" cy="48" r="2.4" fill="#5b34f2"/>`
      break
    case 'entry':
      inner = `<rect x="22" y="16" width="16" height="42" rx="5" fill="${body}" ${frame}/><rect x="58" y="24" width="16" height="26" rx="5" fill="${body}" ${frame}/><circle cx="30" cy="26" r="2.4" fill="#22c55e"/><circle cx="66" cy="33" r="2.4" fill="#98a2b3"/>`
      break
    case 'sd':
      inner = `<path d="M32 12 h22 l10 10 v38 a4 4 0 0 1 -4 4 H32 a4 4 0 0 1 -4 -4 V16 a4 4 0 0 1 4 -4z" fill="#1f2937"/><path d="M36 12 v10 M42 12 v10 M48 12 v10" stroke="#f59e0b" stroke-width="2.6"/><rect x="36" y="34" width="24" height="20" rx="2" fill="#374151"/><text x="48" y="48" text-anchor="middle" font-size="9" font-weight="800" fill="#fff" font-family="Inter,sans-serif">SD</text>`
      break
    case 'solar':
      inner = `<rect x="16" y="14" width="64" height="40" rx="5" fill="#1e3a5f" stroke="#0f2440" stroke-width="1.5"/><path d="M32 14 v40 M48 14 v40 M64 14 v40 M16 27 h64 M16 41 h64" stroke="#3b82f6" stroke-width="1.6"/><path d="M48 54 v8 M36 66 h24" stroke="#98a2b3" stroke-width="3" stroke-linecap="round"/>`
      break
    case 'shield':
      inner = `<path d="M48 8 L78 18 V38 c0 16 -12.5 24.5 -30 30 C30.5 62.5 18 54 18 38 V18 Z" fill="#5b34f2"/><path d="M35 38 l9 9 l18 -19" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
      break
    default:
      inner = `<rect x="26" y="14" width="44" height="44" rx="12" fill="${body}" ${frame}/>`
  }
  return (
    <svg
      viewBox="0 0 96 72"
      role="img"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  )
}

/**
 * Real product photos, downloaded into `public/products/` from the
 * manufacturers'/retailers' public listings (Wyze store, Home Depot,
 * Amazon, Walmart, Consumer Reports) so the build does not hotlink
 * anything. One photo per product, plus one per colour variant for the
 * cameras (see `VARIANT_PHOTOS`); the variant options show a small
 * thumbnail of the camera in that colour, as in Figma Frame 1735.
 * If a photo fails to load, the card falls back to the SVG illustration.
 */
const PHOTOS: Record<string, string> = {
  'cam-v4': '/products/cam-v4.webp',
  'cam-pan-v3': '/products/cam-pan-v3.webp',
  'cam-floodlight-v2': '/products/cam-floodlight-v2.jpg',
  'duo-doorbell': '/products/duo-doorbell.webp',
  'battery-cam-pro': '/products/battery-cam-pro.webp',
  'sense-motion': '/products/sense-motion.webp',
  'sense-hub': '/products/sense-hub.webp',
  'sense-entry': '/products/sense-entry.webp',
  'sd-256': '/products/sd-256.webp',
  'sd-128': '/products/sd-128.webp',
  'solar-panel': '/products/solar-panel.webp',
}

export interface ProductPhotoProps {
  product: Product
  variant?: string
}

export function ProductPhoto({ product, variant = 'White' }: ProductPhotoProps) {
  const [failed, setFailed] = useState(false)
  const src = PHOTOS[product.id]
  if (failed || !src) return <Illustration type={product.type} variant={variant} />
  return <img src={src} alt={product.name} loading="lazy" onError={() => setFailed(true)} />
}

/**
 * Per-colour thumbnails for the variant options (Figma Frame 1735 shows
 * each option with a small photo of the camera in that colour, not a
 * coloured dot). White reuses the main product photo; Black/Grey live in
 * `public/products/variants/`. Falls back to the tinted SVG illustration.
 */
const VARIANT_PHOTOS: Record<string, string> = {
  'cam-v4|White': '/products/cam-v4.webp',
  'cam-v4|Grey': '/products/variants/cam-v4-grey.webp',
  'cam-v4|Black': '/products/variants/cam-v4-black.webp',
  'cam-pan-v3|White': '/products/cam-pan-v3.webp',
  'cam-pan-v3|Black': '/products/variants/cam-pan-v3-black.webp',
  'cam-floodlight-v2|White': '/products/cam-floodlight-v2.jpg',
  'cam-floodlight-v2|Black': '/products/variants/cam-floodlight-v2-black.jpg',
  'battery-cam-pro|White': '/products/battery-cam-pro.webp',
  'battery-cam-pro|Black': '/products/variants/battery-cam-pro-black.jpg',
}

export interface VariantThumbProps {
  product: Product
  variant: string
}

export function VariantThumb({ product, variant }: VariantThumbProps) {
  const [failed, setFailed] = useState(false)
  const src = VARIANT_PHOTOS[`${product.id}|${variant}`]
  if (failed || !src) return <Illustration type={product.type} variant={variant} />
  return <img src={src} alt="" aria-hidden="true" loading="lazy" onError={() => setFailed(true)} />
}

export interface StepIconProps {
  name: 'camera' | 'shield' | 'sensor' | 'grid'
}

export function StepIcon({ name }: StepIconProps) {
  let p = ''
  if (name === 'camera')
    p = '<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.6"/><path d="M8.5 7l1.6-2.5h3.8L15.5 7"/>'
  else if (name === 'shield')
    p = '<path d="M12 3l7 2.6v5.2c0 4.6-3 7.7-7 9.2-4-1.5-7-4.6-7-9.2V5.6z"/><path d="M9 11.6l2.2 2.2 4-4.2"/>'
  else if (name === 'sensor')
    p = '<path d="M4 18a13 13 0 0 1 16 0M6.8 14.5a9 9 0 0 1 10.4 0M9.6 11a5 5 0 0 1 4.8 0"/><circle cx="12" cy="17.5" r="1.6" fill="currentColor"/>'
  else
    p = '<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13.5" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13.5" width="7" height="7" rx="1.6"/><path d="M17 13.5v7M13.5 17h7"/>'
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: p }}
    />
  )
}

/** The checkmark used in the review panel's confirmation messages. */
export function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  )
}
