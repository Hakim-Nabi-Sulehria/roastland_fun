import type { SoundKey } from './sounds'
import {
  contactSounds,
  employmentSounds,
  hearAboutSounds,
  relationshipSounds,
} from './sounds'

export const initialFormData = {
  fullName: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  address: '',
  city: '',
  state: '',
  zipCode: '',
  country: '',
  password: '',
  confirmPassword: '',
  employmentStatus: '',
  companyName: '',
  jobTitle: '',
  relationshipStatus: '',
  emergencyContactName: '',
  emergencyContactPhone: '',
  hearAboutUs: '',
  preferredContact: '',
  bio: '',
  linkedInUrl: '',
  referralCode: '',
  securityQuestion: '',
  securityAnswer: '',
  mothersMaidenName: '',
  idLastFour: '',
}

export type FormData = typeof initialFormData
export type FormField = keyof FormData

type FieldType = 'text' | 'email' | 'tel' | 'date' | 'password' | 'textarea' | 'select'

export type FormFieldConfig = {
  name: FormField
  label: string
  type: FieldType
  placeholder?: string
  options?: string[]
  soundMap?: Record<string, SoundKey>
  section?: string
}

export const formFields: FormFieldConfig[] = [
  { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'John Smith', section: 'Personal Information' },
  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'john.smith@email.com', section: 'Personal Information' },
  { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+1 (555) 000-0000', section: 'Personal Information' },
  { name: 'dateOfBirth', label: 'Date of Birth', type: 'date', section: 'Personal Information' },
  { name: 'address', label: 'Street Address', type: 'text', placeholder: '123 Main Street', section: 'Personal Information' },
  { name: 'city', label: 'City', type: 'text', placeholder: 'New York', section: 'Personal Information' },
  { name: 'state', label: 'State / Province', type: 'text', placeholder: 'NY', section: 'Personal Information' },
  { name: 'zipCode', label: 'ZIP / Postal Code', type: 'text', placeholder: '10001', section: 'Personal Information' },
  { name: 'country', label: 'Country', type: 'text', placeholder: 'United States', section: 'Personal Information' },
  { name: 'password', label: 'Password', type: 'password', placeholder: 'Minimum 8 characters', section: 'Account Security' },
  { name: 'confirmPassword', label: 'Confirm Password', type: 'password', placeholder: 'Re-enter your password', section: 'Account Security' },
  {
    name: 'employmentStatus',
    label: 'Employment Status',
    type: 'select',
    options: ['Employed', 'Self-employed', 'Student', 'Unemployed', 'Retired'],
    soundMap: employmentSounds,
    section: 'Professional Details',
  },
  { name: 'companyName', label: 'Company Name', type: 'text', placeholder: 'Acme Corporation', section: 'Professional Details' },
  { name: 'jobTitle', label: 'Job Title', type: 'text', placeholder: 'Software Engineer', section: 'Professional Details' },
  {
    name: 'relationshipStatus',
    label: 'Relationship Status',
    type: 'select',
    options: ['Single', 'In a relationship', 'Married', 'Divorced', 'Prefer not to say'],
    soundMap: relationshipSounds,
    section: 'Personal Information',
  },
  { name: 'emergencyContactName', label: 'Emergency Contact Name', type: 'text', placeholder: 'Jane Smith', section: 'Emergency Contact' },
  { name: 'emergencyContactPhone', label: 'Emergency Contact Phone', type: 'tel', placeholder: '+1 (555) 000-0001', section: 'Emergency Contact' },
  {
    name: 'hearAboutUs',
    label: 'How did you hear about us?',
    type: 'select',
    options: ['Search engine', 'Social media', 'Friend or colleague', 'Advertisement', 'Other source'],
    soundMap: hearAboutSounds,
    section: 'Preferences',
  },
  {
    name: 'preferredContact',
    label: 'Preferred Contact Method',
    type: 'select',
    options: ['Email', 'Phone', 'SMS'],
    soundMap: contactSounds,
    section: 'Preferences',
  },
  { name: 'bio', label: 'Short Bio', type: 'textarea', placeholder: 'Tell us a little about yourself...', section: 'Profile' },
  { name: 'linkedInUrl', label: 'LinkedIn Profile URL', type: 'text', placeholder: 'https://linkedin.com/in/yourprofile', section: 'Profile' },
  { name: 'referralCode', label: 'Referral Code (if applicable)', type: 'text', placeholder: 'Optional', section: 'Profile' },
  { name: 'securityQuestion', label: 'Security Question', type: 'text', placeholder: 'What city were you born in?', section: 'Account Security' },
  { name: 'securityAnswer', label: 'Security Answer', type: 'text', placeholder: 'Your answer', section: 'Account Security' },
  { name: 'mothersMaidenName', label: "Mother's Maiden Name", type: 'text', placeholder: 'For identity verification', section: 'Account Security' },
  { name: 'idLastFour', label: 'Government ID — Last 4 Digits', type: 'text', placeholder: '1234', section: 'Account Security' },
]

export const formSections = [...new Set(formFields.map((f) => f.section!))]

export function getEmptyFields(data: FormData): FormField[] {
  return (Object.keys(data) as FormField[]).filter((key) => !data[key].trim())
}
