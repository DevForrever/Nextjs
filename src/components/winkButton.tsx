'use client'

export function WinkButton({ name }: { name: string }) {
    return (
        <button onClick={() => alert(`You winked ${name}!`)} className='ml-4'>
            Wink
        </button>
    )
}
