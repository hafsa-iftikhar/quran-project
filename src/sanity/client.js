
import { createClient } from '@sanity/client'

export const client = createClient({
  projectId: 'm22opz63',
  dataset: 'production',
  apiVersion: '2025-01-01',
  useCdn: true,
})
