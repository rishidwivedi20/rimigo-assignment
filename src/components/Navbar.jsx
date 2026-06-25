import Logo from './Logo'
import Button from './Button'

/**
 * Top navigation. On desktop both actions show; on mobile only "Log In"
 * remains (the design moves "Plan my trip" to a sticky footer bar).
 */
export default function Navbar({ brand, actions }) {
  return (
    <nav className="flex items-center justify-between">
      <Logo name={brand} />

      <div className="flex items-center gap-6">
        {actions.map((action) => (
          <Button
            key={action.id}
            variant={action.variant}
            className={action.id === 'plan' ? 'hidden sm:inline-flex' : ''}
          >
            {action.label}
          </Button>
        ))}
      </div>
    </nav>
  )
}
