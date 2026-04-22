'use client'
import { useState } from 'react'
import { videoTutorials } from '@/data/examples'

const langs = ['Todos', 'Python', 'JavaScript', 'Java', 'IA/DL', 'Go', 'Rust', 'Solidity', 'Blockchain', 'Jupyter', 'TypeScript', 'Python/IA', 'C++']
const levels = ['Todos', 'Principiante', 'Intermedio', 'Avanzado']

export default function VideosPage() {
  const [lang, setLang] = useState('Todos')
  const [level, setLevel] = useState('Todos')
  const [selected, setSelected] = useState(videoTutorials[0])
  const [q, setQ] = useState('')

  const filtered = videoTutorials.filter(v => {
    const matchLang = lang === 'Todos' || v.lang === lang
    const matchLevel = level === 'Todos' || v.level === level
    const matchQ = q === '' || v.title.toLowerCase().includes(q.toLowerCase())
    return matchLang && matchLevel && matchQ
  })

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black mb-4">🎬 Videos Tutoriales</h1>
          <p className="text-slate-400 text-xl">Más de 30 horas de contenido gratuito para todos los niveles.</p>
        </div>

        {/* Video Player Principal */}
        <div className="glass rounded-2xl overflow-hidden mb-10">
          <div className="aspect-video w-full bg-black">
            <iframe
              key={selected.embedId}
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${selected.embedId}?rel=0&autoplay=0`}
              title={selected.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
          <div className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{selected.icon}</span>
                  <span className="text-xs px-2 py-1 rounded-full font-semibold"
                    style={{ background: selected.color + '22', color: selected.color }}>
                    {selected.lang}
                  </span>
                  <span className="text-xs text-slate-500 bg-white/5 px-2 py-1 rounded-full">{selected.level}</span>
                </div>
                <h2 className="text-2xl font-black mb-1">{selected.title}</h2>
                <p className="text-slate-400 text-sm">Por <strong>{selected.instructor}</strong> · {selected.duration} · {selected.views} vistas</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="glass rounded-2xl p-4 mb-6 flex flex-col gap-3">
          <input
            value={q} onChange={e => setQ(e.target.value)}
            placeholder="🔍 Buscar video..."
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:border-sky-500/50 text-white placeholder:text-slate-500"
          />
          <div className="flex flex-wrap gap-2">
            {levels.map(l => (
              <button key={l} onClick={() => setLevel(l)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all
                  ${level === l ? 'bg-sky-500 text-white' : 'bg-white/5 text-slate-400 hover:text-white'}`}>
                {l}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {langs.filter(l => l === 'Todos' || videoTutorials.some(v => v.lang === l)).map(l => (
              <button key={l} onClick={() => setLang(l)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all
                  ${lang === l ? 'bg-indigo-500 text-white' : 'bg-white/5 text-slate-400 hover:text-white'}`}>
                {l}
              </button>
            ))}
          </div>
        </div>

        <p className="text-slate-500 text-sm mb-4">{filtered.length} videos encontrados</p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(v => (
            <button
              key={v.id}
              onClick={() => { setSelected(v); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
              className={`glass rounded-xl overflow-hidden text-left hover:scale-105 transition-all group
                ${selected.id === v.id ? 'ring-2 ring-sky-500' : ''}`}
            >
              {/* Thumbnail */}
              <div className="relative aspect-video bg-slate-900">
                <img
                  src={`https://img.youtube.com/vi/${v.embedId}/mqdefault.jpg`}
                  alt={v.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-black/60 flex items-center justify-center text-white text-xl group-hover:bg-red-600 transition-colors">
                    ▶
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-0.5 rounded">
                  {v.duration}
                </div>
              </div>
              <div className="p-3">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <span className="text-sm">{v.icon}</span>
                  <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold"
                    style={{ background: v.color + '22', color: v.color }}>{v.lang}</span>
                  <span className="text-xs text-slate-600 ml-auto">{v.views}</span>
                </div>
                <h3 className="font-bold text-sm leading-tight mb-1 group-hover:text-sky-400 transition-colors line-clamp-2">
                  {v.title}
                </h3>
                <p className="text-xs text-slate-500">{v.instructor}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
