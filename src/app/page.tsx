import Link from 'next/link'
import { courses } from '@/data/courses'

const stats = [
  { value: '9', label: 'Lenguajes', icon: '💻' },
  { value: '300+', label: 'Lecciones', icon: '📚' },
  { value: '60K+', label: 'Estudiantes', icon: '👩‍💻' },
  { value: '4.9★', label: 'Calificación', icon: '⭐' },
]

const features = [
  { icon: '⚡', title: 'Corredor de Código', desc: 'Ejecuta Python, Java, Go, Rust y más directamente en el navegador sin instalar nada.' },
  { icon: '🎬', title: 'Videos Tutoriales', desc: 'Más de 100 horas de contenido en video para reforzar cada concepto del curso.' },
  { icon: '💡', title: 'Ejemplos Interactivos', desc: 'Biblioteca de ejemplos de código reales que puedes editar y ejecutar al instante.' },
  { icon: '🔗', title: 'Blockchain Integrado', desc: 'Aprende Solidity, conecta tu wallet y practica contratos inteligentes reales.' },
  { icon: '🛡️', title: 'Smart Contract Security', desc: 'Aprende patrones de seguridad, auditoría de contratos y vulnerabilidades comunes.' },
  { icon: '🤖', title: 'IA y Machine Learning', desc: 'Desde regresión lineal hasta redes neuronales con Python y TensorFlow.' },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4">
        {/* Background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-3xl" />

        <div className="relative text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-500/20 rounded-full px-4 py-1.5 text-sky-400 text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
            Nueva plataforma de programación con IA y Blockchain
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            Aprende a{' '}
            <span className="gradient-text">Programar</span>
            <br />
            con IA y Blockchain
          </h1>

          <p className="text-slate-400 text-xl md:text-2xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Cursos de Python, Java, JavaScript, IA y Solidity con <strong className="text-white">corredor de código integrado</strong>, videos y ejemplos interactivos.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/courses"
              className="bg-sky-500 hover:bg-sky-400 text-white font-bold px-8 py-4 rounded-xl text-lg transition-all hover:scale-105 glow"
            >
              🚀 Empezar Gratis
            </Link>
            <Link
              href="/playground"
              className="glass hover:bg-white/5 text-white font-bold px-8 py-4 rounded-xl text-lg transition-all"
            >
              ⚡ Probar Playground
            </Link>
          </div>

          {/* Mini code preview */}
          <div className="mt-16 glass rounded-2xl p-6 text-left max-w-lg mx-auto code-font text-sm">
            <div className="flex gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 text-slate-500 text-xs">playground.py</span>
            </div>
            <pre className="text-slate-300">
{`<span class="text-purple-400">def</span> <span class="text-sky-400">fibonacci</span>(n):
    a, b = 0, 1
    <span class="text-purple-400">for</span> _ <span class="text-purple-400">in</span> <span class="text-yellow-400">range</span>(n):
        <span class="text-purple-400">yield</span> a
        a, b = b, a + b

<span class="text-green-400"># ✓ Ejecutado en 0.003s</span>
<span class="text-slate-400">>> [0, 1, 1, 2, 3, 5, 8, 13...]</span>`}
            </pre>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 border-y border-white/5">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(({ value, label, icon }) => (
            <div key={label} className="text-center">
              <div className="text-3xl mb-1">{icon}</div>
              <div className="text-4xl font-black gradient-text">{value}</div>
              <div className="text-slate-500 text-sm mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">Todo lo que necesitas para aprender</h2>
            <p className="text-slate-400 text-lg">Una plataforma completa: teoría, práctica y proyectos reales.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon, title, desc }) => (
              <div key={title} className="glass rounded-2xl p-6 hover:bg-white/5 transition-all group">
                <div className="text-4xl mb-4">{icon}</div>
                <h3 className="font-bold text-lg mb-2 group-hover:text-sky-400 transition-colors">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses preview */}
      <section className="py-24 px-4 bg-white/2">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-black mb-2">Cursos Disponibles</h2>
              <p className="text-slate-400">De principiante a experto en los lenguajes más demandados.</p>
            </div>
            <Link href="/courses" className="text-sky-400 hover:text-sky-300 font-semibold flex items-center gap-1">
              Ver todos →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.slice(0, 6).map((course) => (
              <Link
                key={course.slug}
                href={`/courses/${course.slug}`}
                className={`glass rounded-2xl p-6 bg-gradient-to-br ${course.bg} hover:scale-105 transition-all group`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">{course.icon}</span>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full`}
                    style={{ background: course.color + '22', color: course.color }}>
                    {course.level}
                  </span>
                </div>
                <h3 className="font-bold text-lg mb-1 group-hover:text-sky-300 transition-colors">{course.title}</h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">{course.description}</p>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span>📖 {course.lessons} lecciones</span>
                  <span>⏱ {course.duration}</span>
                  <span>⭐ {course.rating}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Languages strip */}
      <section className="py-16 px-4 border-y border-white/5 overflow-hidden">
        <p className="text-center text-slate-500 text-sm mb-8 uppercase tracking-widest">Lenguajes que aprenderás</p>
        <div className="flex gap-8 justify-center flex-wrap">
          {courses.map((c) => (
            <div key={c.slug} className="flex flex-col items-center gap-2 group cursor-pointer">
              <span className="text-5xl group-hover:scale-125 transition-transform">{c.icon}</span>
              <span className="text-xs text-slate-500 group-hover:text-slate-300 transition-colors">{c.language}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-5xl font-black mb-6">
            Empieza a programar <span className="gradient-text">hoy mismo</span>
          </h2>
          <p className="text-slate-400 text-xl mb-10">Gratis para siempre. Sin tarjeta de crédito. Sin instalaciones.</p>
          <Link
            href="/courses"
            className="inline-block bg-sky-500 hover:bg-sky-400 text-white font-black px-12 py-5 rounded-2xl text-xl transition-all hover:scale-105 glow"
          >
            🎓 Comenzar ahora — Es gratis
          </Link>
        </div>
      </section>
    </div>
  )
}
