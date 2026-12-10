import { useId } from 'react'
import search from '../assets/icons/search.svg'
import { Icon } from './Icon'
import styles from './SearchField.module.css'

interface SearchFieldProps {
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
}

/** Full-width "Desktop/Default" text field with a search icon. */
export function SearchField({ label, placeholder, value, onChange }: SearchFieldProps) {
  const id = useId()
  return (
    <div className={styles.field}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Icon src={search} className={styles.icon} />
      <input
        id={id}
        type="search"
        className={`type-small ${styles.input}`}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
