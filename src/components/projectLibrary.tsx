'use client'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useState, useEffect, useTransition, useMemo } from 'react'

const projects = [
    {
        id: 1,
        title: 'High-Performance File Server',
        desc: 'An ElysiaJS microservice for streaming and processing large files with minimal overhead.',
        category: 'elysia',
        stars: 120,
        date: '2026-04-10'
    },
    {
        id: 2,
        title: 'LMS Education Dashboard',
        desc: 'An educational platform dashboard built with Next.js 15 using Server Components.',
        category: 'nextjs',
        stars: 450,
        date: '2026-05-01'
    },
    {
        id: 4,
        title: 'Edge Authentication Service',
        desc: 'A fast authentication service powered by Elysia and Redis, deployed on Edge Functions.',
        category: 'elysia',
        stars: 210,
        date: '2026-05-12'
    },
    {
        id: 5,
        title: 'Dark Minimalist UI Library',
        desc: 'A minimalist UI component library with server-side rendering support.',
        category: 'nextjs',
        stars: 330,
        date: '2026-02-20'
    }
]

export function ProjectsLibrary() {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const category = searchParams.get('category') || 'all'
    const sort = searchParams.get('sort') || 'newest'
    const [isPending, startTransition] = useTransition()
    const [searchQuery, setSearchQuery] = useState(searchParams.get('query') || '')

    useEffect(() => {
        const timer = setTimeout(() => {
            const params = new URLSearchParams(searchParams.toString())
            searchQuery ? params.set('query', searchQuery) : params.delete('query')
            startTransition(() => router.replace(`${pathname}?${params.toString()}`, { scroll: false }))
        }, 300)
        return () => clearTimeout(timer)
    }, [searchQuery, pathname, router])

    const filteredProjects = useMemo(() => {
        const query = searchParams.get('query') || ''
        return projects
            .filter((project) => {
                const matchesQuery =
                    project.title.toLowerCase().includes(query.toLowerCase()) ||
                    project.desc.toLowerCase().includes(query.toLowerCase())
                const matchesCategory = category === 'all' || project.category === category
                return matchesQuery && matchesCategory
            })
            .sort((a, b) => {
                if (sort === 'popular') return b.stars - a.stars
                return new Date(b.date).getTime() - new Date(a.date).getTime()
            })
    }, [searchParams, category, sort])

    const updateParams = (key: string, value: string | null) => {
        const params = new URLSearchParams(searchParams.toString())
        value && value !== 'all' ? params.set(key, value) : params.delete(key)
        startTransition(() => router.replace(`${pathname}?${params.toString()}`, { scroll: false }))
    }
    return (
        <div className='min-h-screen bg-black text-zinc-200 p-8 font-sans'>
            <div className='max-w-6xl mx-auto mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6'>
                <div>
                    <h1 className='text-5xl font-black text-white uppercase italic tracking-tighter mb-2'>
                        Project Library
                    </h1>
                    <p className='text-zinc-500 font-medium'>State Management: Search, Filters, Sorting.</p>
                </div>
                <div className='h-8 flex items-center'>
                    {isPending && (
                        <div className='flex items-center gap-2 text-blue-500 text-xs font-bold uppercase animate-pulse'>
                            <div className='w-2 h-2 bg-blue-500 rounded-full' />
                            Synchronizing...
                        </div>
                    )}
                </div>
            </div>
            <div className='max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8'>
                <aside className='space-y-8'>
                    <div className='space-y-3'>
                        <label className='text-[10px] font-black text-zinc-500 uppercase tracking-widest'>Search</label>
                        <input
                            type='text'
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder='Title or description...'
                            className='w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all'
                        />
                    </div>
                    <div className='space-y-3'>
                        <label className='text-[10px] font-black text-zinc-500 uppercase tracking-widest'>
                            Technology
                        </label>
                        <div className='flex flex-wrap gap-2'>
                            {['all', 'elysia', 'nextjs'].map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => updateParams('category', cat)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all ${
                                        category === cat
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-zinc-900 text-zinc-500 hover:bg-zinc-800'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className='space-y-3'>
                        <label className='text-[10px] font-black text-zinc-500 uppercase tracking-widest'>
                            Sorting
                        </label>
                        <select
                            value={sort}
                            onChange={(e) => updateParams('sort', e.target.value)}
                            className='w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm outline-none'
                        >
                            <option value='newest'>Newest first</option>
                            <option value='popular'>Most popular</option>
                        </select>
                    </div>
                </aside>
                <main className='lg:col-span-3'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        {filteredProjects.map((project) => (
                            <div
                                key={project.id}
                                className='group bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl hover:border-blue-600/50 transition-all duration-300'
                            >
                                <div className='flex justify-between items-start mb-4'>
                                    <span className='text-[10px] font-bold bg-blue-600/10 text-blue-500 px-2 py-1 rounded uppercase'>
                                        {project.category}
                                    </span>
                                    <span className='text-xs font-mono text-zinc-600'>{project.stars} ★</span>
                                </div>
                                <h3 className='text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors'>
                                    {project.title}
                                </h3>
                                <p className='text-sm text-zinc-500 leading-relaxed'>{project.desc}</p>
                            </div>
                        ))}
                        {filteredProjects.length === 0 && (
                            <div className='col-span-full py-20 text-center border-2 border-dashed border-zinc-800 rounded-3xl'>
                                <p className='text-zinc-600 font-medium'>Nothing found</p>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    )
}
