import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-2xl w-full p-6 bg-white rounded shadow">
        <h1 className="text-2xl font-bold mb-4">ManageIt</h1>
        <p className="mb-4">A lightweight property management task system — scaffold.</p>
        <div className="flex gap-2">
          <Link href="/signup"><a className="px-4 py-2 bg-blue-600 text-white rounded">Sign up</a></Link>
        </div>
      </div>
    </div>
  )
}
