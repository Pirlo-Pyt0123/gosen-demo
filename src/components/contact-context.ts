import { createContext, useContext } from 'react'
import type { Lot, Project } from '../types'

export interface ContactSubject {
  project?: Project
  lot?: Lot
}

export const ContactContext = createContext<(subject?: ContactSubject) => void>(() => undefined)

export const useContact = () => useContext(ContactContext)
