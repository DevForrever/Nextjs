import { ProjectsLibrary } from '@/components/projectLibrary'
import { Suspense } from 'react'

export default function ProjectsPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ProjectsLibrary />
        </Suspense>
    )
}
