import {Link} from "react-router";

// PAGE: die Seite zur Route *, sie erscheint, wenn keine andere Route zur URL passt
export function NotFoundPage() {
  return (
    <section>
      <h2>Page not found</h2>
      <p>There is no page at this address.</p>
      <Link to="/">Back to the workout list</Link>
    </section>
  )
}
