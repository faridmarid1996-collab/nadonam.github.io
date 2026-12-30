export function CategoryBar({ categories, active, onChange }: { categories: string[]; active: string; onChange: (value: string) => void }) {
  return <div className="category-bar">{categories.map(category => <button key={category} className={active === category ? 'active' : ''} onClick={() => onChange(category)}>{category}</button>)}</div>
}
