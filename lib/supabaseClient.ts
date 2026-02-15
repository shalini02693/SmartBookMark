'use client'

import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    "https://wegbtayotbqqvmagwhch.supabase.co",
    "sb_publishable_upVQz9nTDUEbgh5Xawe4eg_BQ-0oHJt"
  )
}
