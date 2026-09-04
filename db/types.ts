/** Database-facing scalar and enum contracts for the approved D1 schema. */
export const LOCALE_CODES = ["tr", "en", "ar"] as const
export const DIRECTIONS = ["ltr", "rtl"] as const
export const MEDIA_KINDS = ["image", "video", "document", "logo"] as const
export const MEDIA_PROVIDERS = ["r2", "cloudflare-images", "external"] as const
export const PRODUCT_IMAGE_ROLES = ["main", "gallery"] as const
export const PROJECT_IMAGE_ROLES = ["hero", "gallery"] as const
export const STORE_REGION_TYPES = [
  "domestic",
  "outlet",
  "international",
] as const

export type BooleanInteger = 0 | 1
export type LocaleCode = (typeof LOCALE_CODES)[number]
export type Direction = (typeof DIRECTIONS)[number]
export type MediaKind = (typeof MEDIA_KINDS)[number]
export type MediaProvider = (typeof MEDIA_PROVIDERS)[number]
export type ProductImageRole = (typeof PRODUCT_IMAGE_ROLES)[number]
export type ProjectImageRole = (typeof PROJECT_IMAGE_ROLES)[number]
export type StoreRegionType = (typeof STORE_REGION_TYPES)[number]

export interface LocaleRow {
  readonly code: LocaleCode
  name: string
  direction: Direction
  is_default: BooleanInteger
}

export interface CategoryRow {
  readonly id: string
  parent_id: string | null
  sort_order: number
  is_active: BooleanInteger
}

export interface CategoryTranslationRow {
  readonly category_id: string
  readonly locale: LocaleCode
  name: string
}

export interface ProductRow {
  readonly id: string
  category_id: string
  rating: number | null
  reviews_count: number
  is_new: BooleanInteger
  is_bestseller: BooleanInteger
  in_stock: BooleanInteger
  lead_time_hours: number | null
  sort_order: number
  is_active: BooleanInteger
  created_at: string
  updated_at: string
}

export interface ProductTranslationRow {
  readonly product_id: string
  readonly locale: LocaleCode
  title: string
  subtitle: string
  description: string
  width_text: string
  height_text: string
  depth_text: string
  weight_text: string | null
  lead_time_text: string
}

export interface MaterialRow {
  readonly id: string
  sort_order: number
}

export interface MaterialTranslationRow {
  readonly material_id: string
  readonly locale: LocaleCode
  name: string
}

export interface ProductMaterialRow {
  readonly product_id: string
  readonly material_id: string
  position: number
}

export interface FabricRow {
  readonly id: string
}

export interface FabricTranslationRow {
  readonly fabric_id: string
  readonly locale: LocaleCode
  name: string
}

export interface ProductFabricRow {
  readonly product_id: string
  readonly fabric_id: string
  position: number
}

export interface MediaAssetRow {
  readonly id: string
  kind: MediaKind
  provider: MediaProvider
  r2_key: string | null
  cloudflare_image_id: string | null
  external_url: string | null
  mime_type: string | null
  width: number | null
  height: number | null
  byte_size: number | null
  checksum_sha256: string | null
  created_at: string
}

export interface MediaAssetTranslationRow {
  readonly asset_id: string
  readonly locale: LocaleCode
  alt_text: string
}

export interface ProductImageRow {
  readonly product_id: string
  readonly asset_id: string
  role: ProductImageRole
  position: number
}

export interface ProductSpecRow {
  readonly id: number
  readonly product_id: string
  position: number
}

export interface ProductSpecTranslationRow {
  readonly spec_id: number
  readonly locale: LocaleCode
  label: string
  value: string
}

export interface ProjectRow {
  readonly id: string
  year: number
  sort_order: number
  is_active: BooleanInteger
}

export interface ProjectTranslationRow {
  readonly project_id: string
  readonly locale: LocaleCode
  title: string
  category: string
  location: string
  scope: string
  client: string
  architect: string
  description: string
}

export interface ProjectImageRow {
  readonly project_id: string
  readonly asset_id: string
  role: ProjectImageRole
  position: number
}

export interface ProjectProductRow {
  readonly project_id: string
  readonly product_id: string
  position: number
}

export interface ProvinceRow {
  readonly code: string
  name_tr: string
  sort_order: number
}

export interface DistrictRow {
  readonly id: number
  province_code: string
  name_tr: string
}

export interface StoreRow {
  readonly id: string
  region_type: StoreRegionType
  province_code: string | null
  city_name: string
  district_name: string
  phone_display: string | null
  phone_e164: string | null
  mobile_display: string | null
  mobile_e164: string | null
  latitude: number
  longitude: number
  sort_order: number
  is_active: BooleanInteger
}

export interface StoreTranslationRow {
  readonly store_id: string
  readonly locale: LocaleCode
  name: string
  address: string
}

export interface SiteSettingRow {
  readonly key: string
  value: string
  updated_at: string
}

export interface SiteContentRow {
  readonly key: string
  readonly locale: LocaleCode
  value: string
}

export interface IntegrityViolationRow {
  invariant_name: string
  entity: string
  detail: string
}
