'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabaseClient'

export default function BookmarkForm({ userId }: { userId: string }) {
  const supabase = createClient()
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')

  const addBookmark = async () => {
    if (!title || !url) return

    await supabase.from('bookmarks').insert({
      title,
      url,
      user_id: userId
    })

    setTitle('')
    setUrl('')
  }

  return (
    <div className="flex gap-2 mb-4">
      <input
        className="border p-2"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        className="border p-2"
        placeholder="URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <button
        onClick={addBookmark}
        className="bg-green-600 text-white px-4 rounded"
      >
        Add
      </button>
    </div>
  )
}
