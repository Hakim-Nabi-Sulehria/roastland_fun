import { useNavigate } from 'react-router-dom'
import { SiteHeader } from '@/components/SiteHeader'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { shouldShowAltHome } from '@/lib/attempts'
import { altHomepageButtonSounds, playSound } from '@/lib/sounds'
import {
  ArrowRight,
  BarChart3,
  Globe,
  Lock,
  Shield,
  Users,
  Zap,
} from 'lucide-react'

const features = [
  { icon: Shield, title: 'Enterprise Security', desc: 'Bank-grade encryption keeps your data protected at all times.' },
  { icon: Users, title: 'Team Collaboration', desc: 'Work seamlessly with colleagues across departments and time zones.' },
  { icon: BarChart3, title: 'Advanced Analytics', desc: 'Gain actionable insights with real-time dashboards and reports.' },
  { icon: Globe, title: 'Global Access', desc: 'Connect from anywhere with our reliable cloud infrastructure.' },
  { icon: Lock, title: 'Compliance Ready', desc: 'Built to meet industry standards including SOC 2 and GDPR.' },
  { icon: Zap, title: 'Fast Onboarding', desc: 'Get up and running in minutes with our guided setup process.' },
]

const altButtons = [
  { id: 'signup', label: 'Create Account', desc: 'Start your free trial today', primary: true, to: '/signup' },
  { id: 'signin', label: 'Sign In', desc: 'Access your existing account' },
  { id: 'demo', label: 'Request a Demo', desc: 'See ConnectHub in action' },
  { id: 'mobile', label: 'Download Mobile App', desc: 'Available on iOS and Android' },
  { id: 'partners', label: 'Partner Program', desc: 'Join our partner network' },
  { id: 'careers', label: 'Careers', desc: 'Explore open positions' },
  { id: 'support', label: 'Contact Support', desc: 'We are here to help 24/7' },
  { id: 'pricing', label: 'View Pricing', desc: 'Plans for every team size' },
  { id: 'docs', label: 'Documentation', desc: 'Guides, API references, and more' },
  { id: 'status', label: 'System Status', desc: 'Check platform availability' },
]

export default function LandingPage() {
  const navigate = useNavigate()
  const isAltHome = shouldShowAltHome()

  function handleSignUp() {
    playSound(altHomepageButtonSounds.signup)
    setTimeout(() => navigate('/signup'), 350)
  }

  function handleSignIn() {
    playSound(altHomepageButtonSounds.signin)
  }

  function handleAltButton(id: string, to?: string) {
    const sound = altHomepageButtonSounds[id]
    if (sound) playSound(sound)
    if (to) {
      setTimeout(() => navigate(to), 350)
    }
  }

  if (isAltHome) {
    return (
      <div className="min-h-svh bg-background">
        <SiteHeader
          onSignIn={() => handleAltButton('signin')}
          onGetStarted={() => handleAltButton('signup', '/signup')}
        />
        <main className="mx-auto max-w-4xl px-4 py-16">
          <div className="mb-12 text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Welcome back to ConnectHub
            </h1>
            <p className="mt-3 text-muted-foreground">
              Select an option below to continue. Your account setup is almost complete.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {altButtons.map((btn) => (
              <Card
                key={btn.id}
                className="cursor-pointer transition-shadow hover:shadow-md"
                onClick={() => handleAltButton(btn.id, btn.to)}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{btn.label}</CardTitle>
                  <CardDescription>{btn.desc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    variant={btn.primary ? 'default' : 'outline'}
                    size="sm"
                    className="w-full"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleAltButton(btn.id, btn.to)
                    }}
                  >
                    Continue
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="mt-10 text-center text-xs text-muted-foreground">
            &copy; 2026 ConnectHub Inc. All rights reserved.
          </p>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader onSignIn={handleSignIn} onGetStarted={handleSignUp} />

      <main>
        <section className="mx-auto max-w-6xl px-4 py-20 text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-primary">
            Trusted by 10,000+ professionals
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            The modern platform for seamless team connectivity
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            ConnectHub helps organizations streamline communication, manage profiles,
            and collaborate securely — all in one place.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" onClick={handleSignUp}>
              Create Free Account
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={handleSignIn}>
              Sign In
            </Button>
          </div>
        </section>

        <section id="features" className="border-t border-border bg-muted/40 py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-12 text-center">
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                Everything you need to stay connected
              </h2>
              <p className="mt-2 text-muted-foreground">
                Powerful features designed for modern teams and individuals.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(({ icon: Icon, title, desc }) => (
                <Card key={title}>
                  <CardHeader>
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{title}</CardTitle>
                    <CardDescription>{desc}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="py-20">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <h2 className="text-2xl font-bold text-foreground">Ready to get started?</h2>
            <p className="mt-2 text-muted-foreground">
              Create your account in minutes. No credit card required.
            </p>
            <Button size="lg" className="mt-8" onClick={handleSignUp}>
              Sign Up Now
            </Button>
          </div>
        </section>

        <footer id="about" className="border-t border-border py-8">
          <p className="text-center text-sm text-muted-foreground">
            &copy; 2026 ConnectHub Inc. All rights reserved.
          </p>
        </footer>
      </main>
    </div>
  )
}
