'use client'

import { usePathname } from 'next/navigation'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import React from 'react'

const ROUTE_LABELS: Record<string, string> = {
  monitoring: 'Monitoring Toko',
  'sesi-rekaman': 'Sesi Rekaman',
  checklist: 'Checklist Pengukuran',
  baru: 'Buat Baru',
  perangkat: 'Perangkat',
  laporan: 'Laporan',
  excel: 'Excel Kustom',
  email: 'Pengaturan Email',
}

const UUID_SEGMENT = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function BreadcrumbNav() {
  const pathname = usePathname()
  const segments = pathname.split('/').filter(Boolean)

  const finalCrumbs =
    segments.length === 0
      ? [{ label: 'Dashboard', href: '/', isLast: true }]
      : [
          { label: 'Dashboard', href: '/', isLast: false },
          ...segments.map((seg, i) => ({
            label:
              ROUTE_LABELS[seg] ??
              (segments[i - 1] === 'checklist' && UUID_SEGMENT.test(seg)
                ? 'Detail Checklist'
                : seg
                    .replace(/-/g, ' ')
                    .replace(/\b\w/g, (c) => c.toUpperCase())),
            href: '/' + segments.slice(0, i + 1).join('/'),
            isLast: i === segments.length - 1,
          })),
        ]

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {finalCrumbs.map((crumb, i) => (
          <React.Fragment key={crumb.href}>
            {i > 0 && <BreadcrumbSeparator className="max-sm:hidden" />}
            <BreadcrumbItem className={crumb.isLast ? undefined : 'max-sm:hidden'}>
              {crumb.isLast ? (
                <BreadcrumbPage>
                  {crumb.label}
                </BreadcrumbPage>
              ) : (
                <BreadcrumbLink href={crumb.href}>
                  {crumb.label}
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
