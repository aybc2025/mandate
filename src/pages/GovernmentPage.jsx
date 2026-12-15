import { Link, useOutletContext } from 'react-router-dom'
import Cabinet from '../components/government/Cabinet'

export default function GovernmentPage() {
  const data = useOutletContext()

  if (!data.cabinet) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-8">
        <h1 className="font-display text-title font-bold">The Prime Minister’s Office and ministers</h1>
        <p className="mt-2 text-muted">No government has been formed yet.</p>
        <Link to="/paths" className="mt-2 inline-flex min-h-11 items-center font-bold text-accent underline">
          See every path to 61
        </Link>
      </div>
    )
  }
  return <Cabinet cabinet={data.cabinet} partyById={data.partyById} />
}
