import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-20 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🎓</span>
              <span className="font-bold text-lg gradient-text">CodeLearn</span>
            </div>
            <p className="text-slate-500 text-sm">La plataforma de cursos de programación con IA, Blockchain y corredor de código integrado.</p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-300 mb-3">Cursos</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              {['Python','Java','JavaScript','IA & ML','Jupyter','Solidity'].map(c => (
                <li key={c}><Link href="/courses" className="hover:text-sky-400 transition-colors">{c}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-300 mb-3">Recursos</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link href="/playground" className="hover:text-sky-400 transition-colors">Playground</Link></li>
              <li><Link href="/videos" className="hover:text-sky-400 transition-colors">Videos</Link></li>
              <li><Link href="/examples" className="hover:text-sky-400 transition-colors">Ejemplos</Link></li>
              <li><Link href="/blockchain" className="hover:text-sky-400 transition-colors">Blockchain</Link></li>
              <li><Link href="/blockchain/security" className="hover:text-sky-400 transition-colors">Smart Contract Security</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-300 mb-3">Lenguajes</h4>
            <div className="flex flex-wrap gap-2">
              {['🐍','⚡','☕','🤖','🔗','🦀','⚙️','🐹'].map((icon, i) => (
                <span key={i} className="text-xl cursor-default hover:scale-125 transition-transform">{icon}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-slate-600 text-sm">
          <p>© 2025 CodeLearn. Construido con Next.js 14 + Blockchain.</p>
          <p className="gradient-text font-semibold">Aprende · Practica · Construye</p>
        </div>
      </div>
    </footer>
  )
}
