'use client'
import { useAccount } from 'wagmi'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { motion } from 'framer-motion'
import { useEnrolledCourses, useHasCertificate, useEnrollCourse, useClaimCertificate, useTotalCertificates } from '@/hooks/useCourseRegistry'
import { courses } from '@/data/courses'

function CourseRow({ slug, studentAddress }: { slug: string; studentAddress: `0x${string}` }) {
  const course = courses.find(c => c.slug === slug)
  const { data: hasCert, refetch: refetchCert } = useHasCertificate(slug)
  const { claim, isPending: isClaiming, isConfirming, isSuccess } = useClaimCertificate()

  const handleClaim = async () => {
    claim(slug)
  }

  if (isSuccess && !hasCert) refetchCert()

  return (
    <div className="flex items-center justify-between bg-white/5 rounded-xl p-4 border border-white/10">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{course?.icon ?? '📚'}</span>
        <div>
          <p className="font-semibold text-white">{course?.title ?? slug}</p>
          <p className="text-sm text-gray-400">{course?.level ?? ''}</p>
        </div>
      </div>
      <div>
        {hasCert ? (
          <span className="flex items-center gap-2 text-green-400 font-semibold text-sm bg-green-400/10 px-3 py-1 rounded-full">
            ✓ Certificado obtenido
          </span>
        ) : (
          <button
            onClick={handleClaim}
            disabled={isClaiming || isConfirming}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            {isClaiming ? 'Firmando...' : isConfirming ? 'Confirmando...' : 'Reclamar certificado'}
          </button>
        )}
      </div>
    </div>
  )
}

function EnrollSection() {
  const { enroll, isPending, isConfirming, isSuccess } = useEnrollCourse()
  const { address } = useAccount()
  const { data: enrolled, refetch } = useEnrolledCourses(address)

  const enrolledSet = new Set(enrolled as string[] | undefined)
  const available = courses.filter(c => !enrolledSet.has(c.slug))

  if (isSuccess) refetch()

  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-4">Inscribirse en un curso</h2>
      {available.length === 0 ? (
        <p className="text-gray-400 text-sm">Ya estás inscrito en todos los cursos disponibles.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {available.map(course => (
            <div key={course.slug} className="flex items-center justify-between bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-center gap-3">
                <span className="text-xl">{course.icon}</span>
                <p className="font-medium text-white text-sm">{course.title}</p>
              </div>
              <button
                onClick={() => enroll(course.slug)}
                disabled={isPending || isConfirming}
                className="text-xs bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold px-3 py-1.5 rounded-lg transition-colors"
              >
                {isPending ? '...' : isConfirming ? '...' : 'Inscribirse'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function CertificatesPage() {
  const { address, isConnected } = useAccount()
  const { data: enrolledRaw } = useEnrolledCourses(address)
  const { data: totalRaw } = useTotalCertificates()

  const enrolled = enrolledRaw as string[] | undefined
  const total = totalRaw as bigint | undefined

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 pt-24 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10 text-center">
          <h1 className="text-4xl font-black text-white mb-3">
            🎓 Certificados Blockchain
          </h1>
          <p className="text-gray-400 text-lg">
            Completa cursos y obtén certificados verificables en la blockchain.
          </p>
          {total !== undefined && (
            <p className="text-indigo-400 text-sm mt-2">
              {total.toString()} certificados emitidos en total
            </p>
          )}
        </motion.div>

        {!isConnected ? (
          <div className="flex flex-col items-center gap-4 py-16">
            <p className="text-gray-400 text-lg">Conecta tu wallet para ver tus certificados</p>
            <ConnectButton />
          </div>
        ) : (
          <div className="space-y-10">
            {enrolled && enrolled.length > 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
                <h2 className="text-xl font-bold text-white mb-4">Mis cursos inscritos</h2>
                <div className="space-y-3">
                  {enrolled.map(slug => (
                    <CourseRow key={slug} slug={slug} studentAddress={address!} />
                  ))}
                </div>
              </motion.div>
            )}

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              <EnrollSection />
            </motion.div>
          </div>
        )}
      </div>
    </main>
  )
}
