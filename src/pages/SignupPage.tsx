import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { SiteHeader } from '@/components/SiteHeader'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { incrementAttempts } from '@/lib/attempts'
import {
  formFields,
  formSections,
  getEmptyFields,
  initialFormData,
  type FormData,
  type FormField,
} from '@/lib/form-fields'
import {
  playRandomSound,
  playSound,
  validationFailSounds,
  type SoundKey,
} from '@/lib/sounds'

const focusSounds: SoundKey[] = [
  'vineBoom',
  'animeWow',
  'chalo',
  'punch',
  'dunDun',
  'amongUs',
]

const resetSounds: SoundKey[] = ['bruh', 'emotionalDamage', 'punch']
const confirmResetSounds: SoundKey[] = ['sadViolin', 'runVine', 'undertaker', 'sadMeow', 'spiderman', 'skibidi']

export default function SignupPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState<FormData>({ ...initialFormData })
  const [errors, setErrors] = useState<FormField[]>([])
  const [saveDialogOpen, setSaveDialogOpen] = useState(false)
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false)
  const [failCount, setFailCount] = useState(0)
  const focusCountRef = useRef(0)
  const [isSaving, setIsSaving] = useState(false)

  function updateField(name: FormField, value: string, soundMap?: Record<string, SoundKey>) {
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => prev.filter((field) => field !== name))
    if (soundMap?.[value]) {
      playSound(soundMap[value])
    }
  }

  function handleFieldBlur(name: FormField) {
    const blurSounds: Partial<Record<FormField, SoundKey>> = {
      mothersMaidenName: 'dunDun',
      idLastFour: 'undertaker',
      securityAnswer: 'amongUs',
      linkedInUrl: 'spiderman',
      referralCode: 'chalo',
      bio: 'sadMeow',
    }
    const sound = blurSounds[name]
    if (sound && formData[name].trim()) {
      playSound(sound)
    }
  }

  function handleFieldFocus() {
    focusCountRef.current += 1
    const next = focusCountRef.current
    if (next % 4 === 0) {
      playSound(focusSounds[(next / 4 - 1) % focusSounds.length])
    }
  }

  function handleSave() {
    const empty = getEmptyFields(formData)
    if (empty.length > 0) {
      setErrors(empty)
      playSound(validationFailSounds[failCount % validationFailSounds.length])
      setFailCount((c) => c + 1)
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setErrors(['password', 'confirmPassword'])
      playSound('dunDun')
      setFailCount((c) => c + 1)
      return
    }

    setIsSaving(true)
    playSound('laggingLoading')
    setTimeout(() => {
      setIsSaving(false)
      incrementAttempts()
      playSound('animeWow')
      setSaveDialogOpen(true)
    }, 1800)
  }

  function clearForm() {
    setFormData({ ...initialFormData })
    setErrors([])
  }

  function handleReset() {
    clearForm()
    playSound(resetSounds[Math.floor(Math.random() * resetSounds.length)])
    setSaveDialogOpen(false)
  }

  function handleCancelClick() {
    setSaveDialogOpen(false)
    playSound('vineBoom')
    setConfirmDialogOpen(true)
  }

  function handleConfirmReset() {
    clearForm()
    playRandomSound(confirmResetSounds)
    setConfirmDialogOpen(false)
    navigate('/')
  }

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader
        onSignIn={() => playSound('laggingLoading')}
        onGetStarted={() => playSound('yay')}
      />

      <div className="mx-auto max-w-2xl px-4 py-10">
        <div className="mb-6">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
            &larr; Back to home
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Create your account</CardTitle>
            <CardDescription>
              Complete all fields below to register. Fields marked with * are required.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              className="space-y-8"
              onSubmit={(e) => {
                e.preventDefault()
                handleSave()
              }}
            >
              {formSections.map((section) => (
                <div key={section} className="space-y-5">
                  <h3 className="border-b border-border pb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                    {section}
                  </h3>
                  {formFields
                    .filter((f) => f.section === section)
                    .map((field) => (
                      <div key={field.name} className="space-y-2">
                        <Label
                          htmlFor={field.name}
                          className={errors.includes(field.name) ? 'text-destructive' : ''}
                        >
                          {field.label} *
                        </Label>

                        {field.type === 'textarea' ? (
                          <Textarea
                            id={field.name}
                            placeholder={field.placeholder}
                            value={formData[field.name]}
                            onChange={(e) => updateField(field.name, e.target.value)}
                            onFocus={handleFieldFocus}
                            onBlur={() => handleFieldBlur(field.name)}
                            className={errors.includes(field.name) ? 'border-destructive' : ''}
                          />
                        ) : field.type === 'select' ? (
                          <Select
                            value={formData[field.name]}
                            onValueChange={(value) =>
                              updateField(field.name, value, field.soundMap)
                            }
                          >
                            <SelectTrigger
                              id={field.name}
                              className={errors.includes(field.name) ? 'border-destructive' : ''}
                            >
                              <SelectValue placeholder="Select an option" />
                            </SelectTrigger>
                            <SelectContent>
                              {field.options?.map((option) => (
                                <SelectItem key={option} value={option}>
                                  {option}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        ) : (
                          <Input
                            id={field.name}
                            type={field.type}
                            placeholder={field.placeholder}
                            value={formData[field.name]}
                            onChange={(e) => updateField(field.name, e.target.value)}
                            onFocus={handleFieldFocus}
                            onBlur={() => handleFieldBlur(field.name)}
                            className={errors.includes(field.name) ? 'border-destructive' : ''}
                          />
                        )}
                      </div>
                    ))}
                </div>
              ))}

              {errors.length > 0 && (
                <p className="text-sm text-destructive">
                  Please complete all required fields before submitting.
                </p>
              )}

              <Button type="submit" size="lg" className="w-full" disabled={isSaving}>
                {isSaving ? 'Processing...' : 'Create Account'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm submission</DialogTitle>
            <DialogDescription>
              Your registration details have been reviewed. Would you like to submit
              your application or start over?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={handleCancelClick}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleReset}>
              Reset
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={confirmDialogOpen} onOpenChange={setConfirmDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Discard changes?</DialogTitle>
            <DialogDescription>
              Are you sure you want to discard your registration? All entered
              information will be cleared and cannot be recovered.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmDialogOpen(false)}>
              Keep editing
            </Button>
            <Button variant="destructive" onClick={handleConfirmReset}>
              OK
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
