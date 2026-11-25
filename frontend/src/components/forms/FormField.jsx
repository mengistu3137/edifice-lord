import React from 'react'
import { Label } from '../ui/Label.jsx'

export const FormField = ({ label, error, children }) => {
  return (
    <div className="mb-4">
      {label && <Label className="mb-1.5">{label}</Label>}
      {children}
      {error && <p className="mt-1.5 text-xs font-semibold text-secondary-600">{error}</p>}
    </div>
  )
}
