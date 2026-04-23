'use client'
import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { useAccount } from 'wagmi'
import { COURSE_REGISTRY_ADDRESS } from '@/lib/contracts/addresses'
import abi from '@/lib/contracts/CourseRegistry.abi.json'

export function useIsEnrolled(courseSlug: string) {
  const { address } = useAccount()
  return useReadContract({
    address: COURSE_REGISTRY_ADDRESS,
    abi,
    functionName: 'isEnrolled',
    args: [address ?? '0x0000000000000000000000000000000000000000', courseSlug],
    query: { enabled: !!address },
  })
}

export function useHasCertificate(courseSlug: string) {
  const { address } = useAccount()
  return useReadContract({
    address: COURSE_REGISTRY_ADDRESS,
    abi,
    functionName: 'hasCertificate',
    args: [address ?? '0x0000000000000000000000000000000000000000', courseSlug],
    query: { enabled: !!address },
  })
}

export function useGetCertificate(studentAddress: `0x${string}` | undefined, courseSlug: string) {
  return useReadContract({
    address: COURSE_REGISTRY_ADDRESS,
    abi,
    functionName: 'getCertificate',
    args: [studentAddress ?? '0x0000000000000000000000000000000000000000', courseSlug],
    query: { enabled: !!studentAddress },
  })
}

export function useEnrolledCourses(studentAddress?: `0x${string}`) {
  return useReadContract({
    address: COURSE_REGISTRY_ADDRESS,
    abi,
    functionName: 'getEnrolledCourses',
    args: [studentAddress ?? '0x0000000000000000000000000000000000000000'],
    query: { enabled: !!studentAddress },
  })
}

export function useTotalCertificates() {
  return useReadContract({
    address: COURSE_REGISTRY_ADDRESS,
    abi,
    functionName: 'totalCertificates',
    query: { refetchInterval: 15_000 },
  })
}

export function useEnrollCourse() {
  const { writeContract, data: hash, isPending, error } = useWriteContract()
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash })

  const enroll = (courseSlug: string) => {
    writeContract({
      address: COURSE_REGISTRY_ADDRESS,
      abi,
      functionName: 'enrollCourse',
      args: [courseSlug],
    })
  }

  return { enroll, isPending, isConfirming, isSuccess, error }
}

export function useClaimCertificate() {
  const { writeContract, data: hash, isPending, error } = useWriteContract()
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash })

  const claim = (courseSlug: string) => {
    writeContract({
      address: COURSE_REGISTRY_ADDRESS,
      abi,
      functionName: 'claimCertificate',
      args: [courseSlug],
    })
  }

  return { claim, isPending, isConfirming, isSuccess, error }
}
