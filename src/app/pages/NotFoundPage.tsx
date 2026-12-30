import {Link} from "react-router";

// PAGE: die Seite zur Route *, sie erscheint, wenn keine andere Route zur URL passt
export function NotFoundPage() {
  return (
    <section className="flex flex-col items-start gap-2">
      <h2 className="text-xl font-semibold">Page not found</h2>
      <p>There is no page at this address.</p>
      <Link to="/" className="underline">Back to the workout list</Link>
    </section>
  )
}
