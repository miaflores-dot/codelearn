const PISTON_URL = 'https://emkc.org/api/v2/piston'

export type ExecuteResult = {
  stdout: string
  stderr: string
  output: string
  exitCode: number
}

const LANGUAGE_MAP: Record<string, { language: string; version: string }> = {
  python:     { language: 'python',     version: '3.10.0' },
  javascript: { language: 'javascript', version: '18.15.0' },
  java:       { language: 'java',       version: '15.0.2' },
  cpp:        { language: 'c++',        version: '10.2.0' },
  go:         { language: 'go',         version: '1.16.2' },
  rust:       { language: 'rust',       version: '1.50.0' },
  typescript: { language: 'typescript', version: '5.0.3' },
  bash:       { language: 'bash',       version: '5.2.0' },
}

export async function executeCode(lang: string, code: string, stdin = ''): Promise<ExecuteResult> {
  const runtime = LANGUAGE_MAP[lang] ?? LANGUAGE_MAP['python']

  const res = await fetch(`${PISTON_URL}/execute`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      language: runtime.language,
      version: runtime.version,
      files: [{ content: code }],
      stdin,
    }),
  })

  if (!res.ok) throw new Error(`Piston error: ${res.statusText}`)

  const data = await res.json()
  const run = data.run ?? {}

  return {
    stdout:   run.stdout ?? '',
    stderr:   run.stderr ?? '',
    output:   run.output ?? '',
    exitCode: run.code ?? 0,
  }
}
