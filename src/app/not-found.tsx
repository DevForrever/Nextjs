import Link from 'next/link'

export default function NotFound() {
    return (
        <div className='flex flex-col items-center justify-center min-h-[60vh] text-center p-10'>
            <h1 className='text-6xl font-black text-zinc-200 mb-4'>404</h1>
            <h2 className='text-2xl font-bold text-white mb-2'>Page not found</h2>
            <p className='text-zinc-500 mb-8 max-w-sm'>
                Looks like you've taken a wrong turn. This page does not exist or has been moved.
            </p>
            <Link
                href='/'
                className='px-6 py-3 bg-gray-900 text-white rounded-full font-medium hover:bg-zinc-800 transition-all'
            >
                Back to home
            </Link>
        </div>
    )
}
