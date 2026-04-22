import { NextRequest, NextResponse } from 'next/server'
import { executeCode } from '@/lib/piston'

export async function POST(req: NextRequest) {
  try {
    const { lang, code, stdin } = await req.json()
    if (!lang || !code) {
      return NextResponse.json({ error: 'lang y code son requeridos' }, { status: 400 })
    }
    const result = await executeCode(lang, code, stdin ?? '')
    return NextResponse.json(result)
  } catch (e: any) {
    return NextResponse.json({ error: e.message, stdout: '', stderr: e.message, exitCode: 1 }, { status: 500 })
  }
}
