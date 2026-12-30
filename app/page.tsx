import { CallingCard } from '@/components/calling-card'

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col bg-orange-50/60">
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <CallingCard />
      </main>
      <footer className="px-4 pb-10 text-center">
        <p className="text-sm leading-relaxed text-slate-500">Built with v0, run from my own terminal</p>
      </footer>
    </div>
  )
}
