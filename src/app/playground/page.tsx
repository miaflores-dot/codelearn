'use client'
import { useState, useCallback, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import dynamic from 'next/dynamic'

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false })

const LANGUAGES = [
  { id: 'python',     label: 'Python',      icon: '🐍', monacoLang: 'python' },
  { id: 'javascript', label: 'JavaScript',  icon: '⚡', monacoLang: 'javascript' },
  { id: 'java',       label: 'Java',        icon: '☕', monacoLang: 'java' },
  { id: 'cpp',        label: 'C++',         icon: '⚙️', monacoLang: 'cpp' },
  { id: 'go',         label: 'Go',          icon: '🐹', monacoLang: 'go' },
  { id: 'rust',       label: 'Rust',        icon: '🦀', monacoLang: 'rust' },
  { id: 'typescript', label: 'TypeScript',  icon: '🔷', monacoLang: 'typescript' },
  { id: 'bash',       label: 'Bash',        icon: '🖥️', monacoLang: 'shell' },
]

const STARTERS: Record<string, string> = {
  python: `# 🐍 Python Playground
def saludar(nombre):
    return f"¡Hola, {nombre}!"

print(saludar("CodeLearn"))

# Lista por comprensión
cuadrados = [x**2 for x in range(10)]
print("Cuadrados:", cuadrados)`,

  javascript: `// ⚡ JavaScript Playground
const saludar = (nombre) => \`¡Hola, \${nombre}!\`
console.log(saludar("CodeLearn"))

// Async/Await simulado
const esperar = (ms) => new Promise(r => setTimeout(r, ms))
async function main() {
  console.log("Procesando...")
  await esperar(100)
  console.log("¡Listo!")
}
main()`,

  java: `// ☕ Java Playground
public class Main {
    public static void main(String[] args) {
        System.out.println("¡Hola desde Java!");

        for (int i = 1; i <= 5; i++) {
            System.out.println(i + " x " + i + " = " + (i*i));
        }
    }
}`,

  cpp: `// ⚙️ C++ Playground
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    cout << "¡Hola desde C++!" << endl;

    vector<int> nums = {5, 3, 8, 1, 9, 2};
    sort(nums.begin(), nums.end());

    for(auto n : nums) cout << n << " ";
    cout << endl;
    return 0;
}`,

  go: `// 🐹 Go Playground
package main

import "fmt"

func fibonacci(n int) []int {
    seq := make([]int, n)
    for i := range seq {
        if i < 2 {
            seq[i] = i
        } else {
            seq[i] = seq[i-1] + seq[i-2]
        }
    }
    return seq
}

func main() {
    fmt.Println("¡Hola desde Go!")
    fmt.Println(fibonacci(10))
}`,

  rust: `// 🦀 Rust Playground
fn es_primo(n: u64) -> bool {
    if n < 2 { return false; }
    (2..=(n as f64).sqrt() as u64).all(|i| n % i != 0)
}

fn main() {
    println!("¡Hola desde Rust!");
    let primos: Vec<u64> = (2..30).filter(|&n| es_primo(n)).collect();
    println!("Primos menores a 30: {:?}", primos);
}`,

  typescript: `// 🔷 TypeScript Playground
interface Usuario {
  nombre: string
  edad: number
  rol: 'admin' | 'user' | 'mod'
}

function saludar(u: Usuario): string {
  return \`¡Hola \${u.nombre} (\${u.rol})!\`
}

const usuarios: Usuario[] = [
  { nombre: "Ana", edad: 25, rol: "admin" },
  { nombre: "Luis", edad: 30, rol: "user" },
]

usuarios.forEach(u => console.log(saludar(u)))`,

  bash: `#!/bin/bash
# 🖥️ Bash Playground
echo "¡Hola desde Bash!"
echo "Fecha: $(date '+%Y-%m-%d')"

for i in 1 2 3 4 5; do
  echo "Iteración $i"
done

echo "Archivos en /tmp: $(ls /tmp | wc -l)"`,
}

function PlaygroundContent() {
  const params = useSearchParams()
  const initialLang = params.get('lang') ?? 'python'
  const initialCode = params.get('code') ? decodeURIComponent(params.get('code')!) : STARTERS[initialLang] ?? STARTERS.python

  const [lang, setLang] = useState(initialLang)
  const [code, setCode] = useState(initialCode)
  const [output, setOutput] = useState('')
  const [running, setRunning] = useState(false)
  const [stdin, setStdin] = useState('')
  const [showStdin, setShowStdin] = useState(false)
  const [error, setError] = useState(false)
  const [execTime, setExecTime] = useState<number | null>(null)

  const changeLang = (newLang: string) => {
    setLang(newLang)
    setCode(STARTERS[newLang] ?? '')
    setOutput('')
    setExecTime(null)
  }

  const run = useCallback(async () => {
    setRunning(true)
    setOutput('')
    setError(false)
    const t0 = Date.now()
    try {
      const res = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, code, stdin }),
      })
      const data = await res.json()
      const elapsed = Date.now() - t0
      setExecTime(elapsed)
      if (data.stderr && !data.stdout) {
        setOutput(data.stderr)
        setError(true)
      } else {
        setOutput(data.stdout + (data.stderr ? '\n\nSTDERR:\n' + data.stderr : ''))
        setError(data.exitCode !== 0)
      }
    } catch (e) {
      setOutput('Error de conexión con el servidor de ejecución.')
      setError(true)
    }
    setRunning(false)
  }, [lang, code, stdin])

  const currentLang = LANGUAGES.find(l => l.id === lang)!

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col">
      {/* Toolbar */}
      <div className="border-b border-white/5 bg-black/40 px-4 py-3 flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 mr-2">
          <span className="text-2xl">⚡</span>
          <span className="font-bold text-lg gradient-text">Playground</span>
        </div>

        {/* Language selector */}
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {LANGUAGES.map(l => (
            <button key={l.id} onClick={() => changeLang(l.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all
                ${lang === l.id ? 'bg-sky-500 text-white' : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'}`}>
              {l.icon} {l.label}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2">
          <button onClick={() => setShowStdin(!showStdin)}
            className="text-xs text-slate-400 hover:text-white px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-all">
            📥 Stdin
          </button>
          <button onClick={() => { setCode(STARTERS[lang]); setOutput('') }}
            className="text-xs text-slate-400 hover:text-white px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-all">
            🔄 Reset
          </button>
          <button onClick={run} disabled={running}
            className={`flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-bold transition-all
              ${running ? 'bg-slate-700 text-slate-400 cursor-wait' : 'bg-green-600 hover:bg-green-500 text-white hover:scale-105'}`}>
            {running ? (
              <><span className="animate-spin">⚙️</span> Ejecutando...</>
            ) : (
              <>▶ Ejecutar</>
            )}
          </button>
        </div>
      </div>

      {/* Stdin */}
      {showStdin && (
        <div className="border-b border-white/5 bg-black/20 px-4 py-2">
          <label className="text-xs text-slate-500 mb-1 block">Entrada estándar (stdin):</label>
          <textarea
            value={stdin}
            onChange={e => setStdin(e.target.value)}
            placeholder="Escribe la entrada para tu programa aquí..."
            className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-sm code-font text-slate-300 outline-none focus:border-sky-500/50 h-20 resize-none"
          />
        </div>
      )}

      {/* Editor + Output */}
      <div className="flex-1 flex flex-col md:flex-row min-h-0">
        {/* Monaco Editor */}
        <div className="flex-1 min-h-[400px] md:min-h-0">
          <div className="h-full border-r border-white/5">
            <MonacoEditor
              height="100%"
              language={currentLang.monacoLang}
              value={code}
              onChange={(v) => setCode(v ?? '')}
              theme="vs-dark"
              options={{
                fontSize: 14,
                fontFamily: 'JetBrains Mono, Fira Code, monospace',
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                padding: { top: 16, bottom: 16 },
                lineNumbers: 'on',
                wordWrap: 'on',
                tabSize: 4,
                smoothScrolling: true,
                cursorSmoothCaretAnimation: 'on',
                formatOnPaste: true,
              }}
            />
          </div>
        </div>

        {/* Output panel */}
        <div className="w-full md:w-[420px] flex flex-col bg-slate-950">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Salida</span>
            {execTime !== null && (
              <span className="text-xs text-slate-600">⏱ {execTime}ms</span>
            )}
            {output && (
              <button onClick={() => setOutput('')} className="text-xs text-slate-600 hover:text-slate-400">✕ Limpiar</button>
            )}
          </div>
          <div className="flex-1 p-4 overflow-auto">
            {!output && !running && (
              <div className="text-slate-600 text-sm text-center mt-16">
                <div className="text-4xl mb-4">▶</div>
                <p>Presiona <strong className="text-slate-400">Ejecutar</strong> para ver la salida</p>
                <p className="text-xs mt-2">Soporta {LANGUAGES.length} lenguajes</p>
              </div>
            )}
            {running && (
              <div className="text-sky-400 text-sm text-center mt-16">
                <div className="text-4xl mb-4 animate-spin">⚙️</div>
                <p>Ejecutando en el servidor...</p>
              </div>
            )}
            {output && (
              <pre className={`text-sm code-font whitespace-pre-wrap leading-relaxed ${error ? 'text-red-400' : 'text-green-300'}`}>
                {output}
              </pre>
            )}
          </div>
          {/* Quick tips */}
          <div className="border-t border-white/5 px-4 py-3">
            <p className="text-xs text-slate-600">
              💡 <strong className="text-slate-500">Tip:</strong> Usa <kbd className="bg-white/10 px-1 rounded">Ctrl+Enter</kbd> para ejecutar rápido.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function PlaygroundPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen text-slate-400">Cargando playground...</div>}>
      <PlaygroundContent />
    </Suspense>
  )
}
