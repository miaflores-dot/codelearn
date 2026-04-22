'use client'
import { useState } from 'react'
import Link from 'next/link'
import { codeExamples } from '@/data/examples'

const langs = ['Todos', 'Python', 'JavaScript', 'Java', 'C++', 'Go', 'Rust', 'Solidity']

export default function ExamplesPage() {
  const [lang, setLang] = useState('Todos')
  const [q, setQ] = useState('')
  const [copied, setCopied] = useState<string | null>(null)

  const filtered = codeExamples.filter(e => {
    const matchLang = lang === 'Todos' || e.langLabel === lang
    const matchQ = q === '' || e.title.toLowerCase().includes(q.toLowerCase()) || e.tags.some(t => t.includes(q.toLowerCase()))
    return matchLang && matchQ
  })

  const copy = async (id: string, code: string) => {
    await navigator.clipboard.writeText(code)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black mb-4">💡 Ejemplos de Código</h1>
          <p className="text-slate-400 text-xl">Fragmentos listos para usar y aprender. Edítalos en el Playground.</p>
        </div>

        {/* Filters */}
        <div className="glass rounded-2xl p-4 mb-8 flex flex-col md:flex-row gap-3 items-center">
          <input
            value={q} onChange={e => setQ(e.target.value)}
            placeholder="🔍 Buscar ejemplo..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:border-sky-500/50 text-white placeholder:text-slate-500 w-full"
          />
          <div className="flex gap-2 flex-wrap">
            {langs.map(l => (
              <button key={l} onClick={() => setLang(l)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all
                  ${lang === l ? 'bg-sky-500 text-white' : 'bg-white/5 text-slate-400 hover:text-white'}`}>
                {l}
              </button>
            ))}
          </div>
        </div>

        <p className="text-slate-500 text-sm mb-6">{filtered.length} ejemplos</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map(ex => (
            <div key={ex.id} className="glass rounded-2xl overflow-hidden group">
              {/* Card header */}
              <div className="px-5 py-4 border-b border-white/5 flex items-center gap-3">
                <span className="text-3xl">{ex.icon}</span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-base">{ex.title}</h3>
                  <p className="text-slate-400 text-xs mt-0.5">{ex.description}</p>
                </div>
                <span className="text-xs px-2 py-1 rounded-full font-semibold shrink-0"
                  style={{ background: ex.color + '22', color: ex.color }}>
                  {ex.langLabel}
                </span>
              </div>

              {/* Code */}
              <div className="relative">
                <div className="flex items-center justify-between bg-slate-900/80 px-4 py-2 border-b border-white/5">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => copy(ex.id, ex.code)}
                      className="text-xs text-slate-500 hover:text-white transition-colors px-2 py-1 rounded hover:bg-white/5"
                    >
                      {copied === ex.id ? '✓ Copiado' : '📋 Copiar'}
                    </button>
                    <Link
                      href={`/playground?lang=${ex.language}&code=${encodeURIComponent(ex.code)}`}
                      className="text-xs text-sky-400 hover:text-sky-300 font-semibold px-2 py-1 rounded hover:bg-sky-500/10 transition-all"
                    >
                      ⚡ Abrir en Playground →
                    </Link>
                  </div>
                </div>
                <pre className="bg-slate-950 p-5 overflow-x-auto text-xs code-font text-slate-300 leading-relaxed max-h-64">
                  <code>{ex.code}</code>
                </pre>
              </div>

              {/* Tags */}
              <div className="px-5 py-3 flex gap-1.5 flex-wrap border-t border-white/5">
                {ex.tags.map(tag => (
                  <span key={tag} className="text-xs bg-white/5 text-slate-500 px-2 py-0.5 rounded-full">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
