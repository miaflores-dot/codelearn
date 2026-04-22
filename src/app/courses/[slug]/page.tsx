'use client'
import { useState } from 'react'
import Link from 'next/link'
import { courses } from '@/data/courses'
import { useProgressStore } from '@/store/progressStore'
import { notFound } from 'next/navigation'

export default function CoursePage({ params }: { params: { slug: string } }) {
  const course = courses.find(c => c.slug === params.slug)
  if (!course) notFound()

  const [activeModule, setActiveModule] = useState(course.modules[0].id)
  const [activeLesson, setActiveLesson] = useState(course.modules[0].lessons[0])
  const { completedLessons, markLesson, xp } = useProgressStore()

  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0)
  const completedCount = course.modules
    .flatMap(m => m.lessons)
    .filter(l => completedLessons[l.id]).length

  const progress = Math.round((completedCount / totalLessons) * 100)

  return (
    <div className="min-h-screen">
      {/* Course header */}
      <div className={`bg-gradient-to-r ${course.bg} border-b border-white/5 px-4 py-12`}>
        <div className="max-w-7xl mx-auto">
          <Link href="/courses" className="text-slate-400 hover:text-white text-sm mb-4 inline-flex items-center gap-1">
            ← Volver a cursos
          </Link>
          <div className="flex items-start gap-6 mt-4">
            <span className="text-7xl">{course.icon}</span>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-bold px-2 py-1 rounded-full"
                  style={{ background: course.color + '33', color: course.color }}>
                  {course.level}
                </span>
                <span className="text-xs text-slate-400">{course.language}</span>
                <span className="text-xs text-yellow-400">⭐ {course.rating}</span>
              </div>
              <h1 className="text-4xl font-black mb-3">{course.title}</h1>
              <p className="text-slate-300 text-lg mb-4 max-w-2xl">{course.longDesc}</p>
              <div className="flex items-center gap-6 text-sm text-slate-400">
                <span>📖 {course.lessons} lecciones</span>
                <span>⏱ {course.duration} totales</span>
                <span>👥 {course.students.toLocaleString()} estudiantes</span>
              </div>
            </div>
            {/* Progress card */}
            <div className="glass rounded-2xl p-6 min-w-[220px] hidden md:block">
              <div className="text-center mb-4">
                <div className="text-4xl font-black gradient-text">{progress}%</div>
                <div className="text-slate-400 text-sm">completado</div>
              </div>
              <div className="h-2 bg-white/10 rounded-full mb-3">
                <div className="h-2 bg-sky-500 rounded-full transition-all" style={{ width: `${progress}%` }} />
              </div>
              <div className="text-xs text-slate-500 text-center">{completedCount}/{totalLessons} lecciones</div>
              {xp > 0 && (
                <div className="mt-3 text-center text-yellow-400 text-sm font-bold">⚡ {xp} XP ganados</div>
              )}
            </div>
          </div>
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-6">
            {course.tags.map(tag => (
              <span key={tag} className="text-xs bg-white/5 text-slate-300 px-3 py-1 rounded-full">{tag}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 flex gap-6">
        {/* Sidebar */}
        <div className="w-72 shrink-0 hidden lg:block">
          <div className="glass rounded-2xl overflow-hidden sticky top-20">
            <div className="p-4 border-b border-white/5">
              <h3 className="font-bold text-sm uppercase tracking-wider text-slate-400">Módulos del Curso</h3>
            </div>
            {course.modules.map((mod) => (
              <div key={mod.id}>
                <button
                  onClick={() => setActiveModule(mod.id)}
                  className={`w-full text-left p-4 text-sm font-semibold flex items-center justify-between transition-colors
                    ${activeModule === mod.id ? 'text-sky-400 bg-sky-500/5' : 'text-slate-400 hover:text-white'}`}
                >
                  {mod.title}
                  <span className="text-xs text-slate-600">{mod.lessons.length} lec.</span>
                </button>
                {activeModule === mod.id && (
                  <div className="border-t border-white/5">
                    {mod.lessons.map((lesson) => (
                      <button
                        key={lesson.id}
                        onClick={() => setActiveLesson(lesson)}
                        className={`w-full text-left px-4 py-3 text-xs flex items-center gap-3 transition-colors
                          ${activeLesson.id === lesson.id ? 'bg-sky-500/10 text-sky-300' : 'text-slate-500 hover:text-slate-300 hover:bg-white/3'}`}
                      >
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs shrink-0
                          ${completedLessons[lesson.id] ? 'bg-green-500 text-white' : 'bg-white/10 text-slate-400'}`}>
                          {completedLessons[lesson.id] ? '✓' : '○'}
                        </span>
                        <span className="flex-1 text-left">{lesson.title}</span>
                        <span className="text-slate-600 shrink-0">{lesson.duration}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Main lesson content */}
        <div className="flex-1 min-w-0">
          <div className="glass rounded-2xl p-8 mb-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sky-400 text-sm font-medium mb-1">📖 Lección activa</p>
                <h2 className="text-3xl font-black">{activeLesson.title}</h2>
                <p className="text-slate-400 mt-1">⏱ {activeLesson.duration}</p>
              </div>
              {!completedLessons[activeLesson.id] ? (
                <button
                  onClick={() => markLesson(activeLesson.id)}
                  className="bg-green-600 hover:bg-green-500 text-white font-bold px-5 py-2.5 rounded-xl transition-colors text-sm"
                >
                  ✓ Marcar como completada
                </button>
              ) : (
                <div className="flex items-center gap-2 text-green-400 font-bold text-sm bg-green-500/10 px-4 py-2.5 rounded-xl">
                  <span>✓</span> Completada (+10 XP)
                </div>
              )}
            </div>

            <p className="text-slate-300 text-lg leading-relaxed mb-8">{activeLesson.content}</p>

            {activeLesson.code && (
              <div className="rounded-xl overflow-hidden border border-white/10">
                <div className="flex items-center justify-between bg-slate-900 px-4 py-2.5 border-b border-white/10">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-slate-500 text-xs code-font">{activeLesson.language ?? 'code'}</span>
                  <div className="flex gap-2">
                    <Link
                      href={`/playground?lang=${activeLesson.language ?? 'python'}&code=${encodeURIComponent(activeLesson.code)}`}
                      className="text-sky-400 text-xs hover:text-sky-300 font-semibold"
                    >
                      ⚡ Abrir en Playground →
                    </Link>
                  </div>
                </div>
                <pre className="bg-slate-950 p-6 overflow-x-auto text-sm code-font text-slate-300 leading-relaxed">
                  <code>{activeLesson.code}</code>
                </pre>
              </div>
            )}
          </div>

          {/* Next lesson */}
          <div className="flex justify-between items-center">
            <div />
            {(() => {
              const allLessons = course.modules.flatMap(m => m.lessons)
              const idx = allLessons.findIndex(l => l.id === activeLesson.id)
              const next = allLessons[idx + 1]
              if (!next) return <div className="text-green-400 font-bold">🎉 ¡Módulo completado!</div>
              return (
                <button
                  onClick={() => {
                    markLesson(activeLesson.id)
                    setActiveLesson(next)
                  }}
                  className="bg-sky-500 hover:bg-sky-400 text-white font-bold px-6 py-3 rounded-xl transition-colors"
                >
                  Siguiente lección: {next.title} →
                </button>
              )
            })()}
          </div>
        </div>
      </div>
    </div>
  )
}
