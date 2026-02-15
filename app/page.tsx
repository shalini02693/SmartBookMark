import { createClient } from '@/lib/supabaseServer'
import LoginButton from '@/components/LoginButton'
import BookmarkForm from '@/components/BookmarkForm'
import BookmarkList from '@/components/BookmarkList'

export default async function Home() {
  const supabase = await createClient()

  const {
    data: { user }
  } = await supabase.auth.getUser()

  if (!user) {

    return (
      <div className="flex justify-center mt-20">
        <LoginButton />
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">My Bookmarks</h1>
      <BookmarkForm userId={user.id} />
      <BookmarkList userId={user.id} />
    </div>
  )
}
