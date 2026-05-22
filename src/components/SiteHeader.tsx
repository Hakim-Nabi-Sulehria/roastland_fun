import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { playSound } from '@/lib/sounds'

type SiteHeaderProps = {
  onSignIn?: () => void
  onGetStarted?: () => void
}

function handleNavClick() {
  playSound('faaah')
}

export function SiteHeader({ onSignIn, onGetStarted }: SiteHeaderProps) {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
            CH
          </div>
          <span className="text-lg font-semibold text-foreground">ConnectHub</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground" onClick={handleNavClick}>Features</a>
          <a href="#pricing" className="hover:text-foreground" onClick={handleNavClick}>Pricing</a>
          <a href="#about" className="hover:text-foreground" onClick={handleNavClick}>About</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={onSignIn}>
            Sign In
          </Button>
          <Button size="sm" asChild>
            <Link to="/signup" onClick={onGetStarted}>Get Started</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
