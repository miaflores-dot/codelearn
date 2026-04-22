'use client'
import { useState } from 'react'
import Link from 'next/link'
import { courses } from '@/data/courses'

const levels = ['Todos', 'Principiante', 'Intermedio', 'Avanzado']
const languages = ['Todos', 'Python', 'Java', 'JavaScript', 'Go', 'Rust', 'C++', 'Solidity']

export default function CoursesPage() {
  const [level, setLevel] = useState('Todos')
  const [lang, setLang] = useState('Todos')
  const [q, setQ] = useState('')

  const filtered = courses.filter((c) => {
    const matchLevel = level === 'Todos' || c.level === level
    const matchLang = lang === 'Todos' || c.language === lang
    const matchQ = q === '' || c.title.toLowerCase().includes(q.toLowerCase()) || c.tags.some(t => t.toLowerCase().includes(q.toLowerCase()))
    return matchLevel && matchLang && matchQ
  })

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black mb-4">📚 Catálogo de Cursos</h1>
          <p className="text-slate-400 text-xl">Elige tu lenguaje y comienza a programar hoy.</p>
        </div>

        {/* Filters */}
        <div className="glass rounded-2xl p-4 mb-8 flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="🔍 Buscar curso o tecnología..."
            value={q}
            onChange={e => setQ(e.target.value)}
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-sky-500/50"
          />
          <div className="flex gap-2 flex-wrap">
            {levels.map(l => (
              <button key={l} onClick={() => setLevel(l)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all
                  ${level === l ? 'bg-sky-500 text-white' : 'bg-white/5 text-slate-400 hover:text-white'}`}>
                {l}
              </button>
            ))}
          </div>
          <div className="flex gap-2 flex-wrap">
            {languages.map(l => (
              <button key={l} onClick={() => setLang(l)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all
                  ${lang === l ? 'bg-indigo-500 text-white' : 'bg-white/5 text-slate-400 hover:text-white'}`}>
                {l}
              </button>
            ))}
          </div>
        </div>

        <p className="text-slate-500 text-sm mb-6">{filtered.length} cursos encontrados</p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course) => (
            <Link
              key={course.slug}
              href={`/courses/${course.slug}`}
              className={`glass rounded-2xl overflow-hidden bg-gradient-to-br ${course.bg} hover:scale-105 transition-all group cursor-pointer`}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-5xl">{course.icon}</span>
                  <div className="flex flex-col items-end gap-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                      style={{ background: course.color + '22', color: course.color }}>
                      {course.level}
                    </span>
                    <span className="text-xs text-slate-500">{course.language}</span>
                  </div>
                </div>
                <h3 className="font-black text-xl mb-2 group-hover:text-sky-300 transition-colors">{course.title}</h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">{course.description}</p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {course.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-xs bg-white/5 text-slate-400 px-2 py-0.5 rounded-full">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-sm border-t border-white/5 pt-4">
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span>📖 {course.lessons} lecciones</span>
                    <span>⏱ {course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-400 text-xs font-bold">
                    ⭐ {course.rating}
                  </div>
                </div>
                <div className="mt-3 text-xs text-slate-500 flex items-center gap-1">
                  👥 {course.students.toLocaleString()} estudiantes
                </div>
              </div>
              <div className="px-6 pb-4">
                <div className="w-full bg-sky-500 hover:bg-sky-400 text-white text-sm font-bold py-2.5 rounded-xl text-center transition-colors">
                  Ir al curso →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
