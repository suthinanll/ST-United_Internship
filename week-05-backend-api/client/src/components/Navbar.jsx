import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { cn } from 'cn'
import { Menu, SquareKanban, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
]

function MenuLinks({ onNavigate, className }) {
  return LINKS.map((link) => (
    <NavLink
      key={link.to}
      to={link.to}
      end={link.to === '/'}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          'rounded-full px-5 py-2 text-sm font-medium transition-colors',
          isActive ? 'bg-brand text-white' : 'text-muted-foreground hover:text-foreground',
          className,
        )
      }
    >
      {link.label}
    </NavLink>
  ))
}

export default function Navbar() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  function handleLogout() {
    close()
    logout()
  }

  return (
    <header className="rounded-3xl border bg-card px-4 py-3 shadow-sm md:px-6">
      <div className="flex items-center justify-between md:grid md:grid-cols-3">
        <Link to="/" onClick={close} className="flex items-center gap-2 text-lg font-semibold">
          <span className="bg-brand rounded-xl p-1.5 text-white">
            <SquareKanban className="size-5" aria-hidden="true" />
          </span>
          TaskFlow
        </Link>

        {user ? (
          <>
            <nav
              aria-label="Main"
              className="hidden gap-1 justify-self-center rounded-full bg-muted p-1 md:flex"
            >
              <MenuLinks />
            </nav>
            <div className="hidden min-w-0 items-center gap-3 justify-self-end md:flex">
              <span className="truncate text-sm font-medium">{user.name}</span>
              <Button variant="outline" onClick={handleLogout}>
                Sign out
              </Button>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </>
        ) : (
          <Button asChild className="col-start-3 justify-self-end">
            <Link to="/login">Sign in</Link>
          </Button>
        )}
      </div>

      {user && open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="mt-3 flex flex-col gap-1 border-t pt-3 md:hidden"
        >
          <MenuLinks onNavigate={close} className="py-3" />
          <p className="mt-2 truncate px-5 text-sm text-muted-foreground">
            Signed in as {user.name}
          </p>
          <Button variant="outline" onClick={handleLogout}>
            Sign out
          </Button>
        </nav>
      )}
    </header>
  )
}
