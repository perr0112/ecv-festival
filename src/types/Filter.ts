export type FilterOption<T extends string | number> = {
  value: T
  label: string
  /** Nombre de résultats pour cette option (affiché dans la liste) */
  count?: number
  /** Par défaut : désactivée si count === 0 */
  disabled?: boolean
}
