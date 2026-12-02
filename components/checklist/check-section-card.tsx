'use client'

import { CheckCheck } from 'lucide-react'
import type { CheckAnswer, CheckStatus } from '@/lib/checklist'
import { itemPhotoSlot, type FormKind, type ItemPhoto, type PhotoCheck } from '@/lib/checklist-equipment'
import { ItemPhotoControl } from '@/components/checklist/item-photo'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'

const STATUS_OK = 'aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground'
const STATUS_BAD =
  'aria-pressed:border-destructive aria-pressed:bg-destructive aria-pressed:text-destructive-foreground'
const STATUS_NA = 'aria-pressed:border-border aria-pressed:bg-secondary aria-pressed:text-secondary-foreground'

export interface PhotoContext {
  entryId: string
  kind: FormKind
  checklistId: string | null
  ensureSaved: () => Promise<string | null>
}

export function CheckSectionCard<T extends CheckAnswer>({
  title,
  description,
  items,
  readOnly,
  photo,
  onChange,
}: {
  title: string
  description?: string
  items: T[]
  readOnly: boolean
  photo?: PhotoContext
  onChange: (next: T[]) => void
}) {
  function setItem(id: string, patch: Partial<T>) {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)))
  }

  const hasEmpty = items.some((i) => i.status === '')

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col items-start gap-3">
          <div>
            <CardTitle className="text-base">{title}</CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
          </div>
          {!readOnly && hasEmpty && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onChange(items.map((item) => (item.status === '' ? { ...item, status: 'ok' } : item)))}
            >
              <CheckCheck data-icon="inline-start" aria-hidden="true" />
              Isi Kosong dengan OK
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <ol className="flex flex-col divide-y">
          {items.map((item, idx) => (
            <li
              key={item.id}
              className="flex flex-col gap-3 py-3.5 first:pt-0 last:pb-0 lg:flex-row lg:items-center lg:gap-4"
            >
              <p className="min-w-0 flex-1 text-sm font-medium text-foreground">
                <span className="mr-2 tabular-nums text-muted-foreground">{idx + 1}.</span>
                {item.label}
              </p>

              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center lg:shrink-0">
                <ToggleGroup
                  aria-label={`Status ${item.label}`}
                  variant="outline"
                  spacing={0}
                  value={item.status ? [item.status] : []}
                  onValueChange={(next) => {
                    if (!readOnly) setItem(item.id, { status: (next[0] ?? '') as CheckStatus } as Partial<T>)
                  }}
                >
                  <ToggleGroupItem value="ok" disabled={readOnly} className={cn('min-h-11 px-3 sm:min-h-9', STATUS_OK)}>
                    OK
                  </ToggleGroupItem>
                  <ToggleGroupItem
                    value="not_ok"
                    disabled={readOnly}
                    className={cn('min-h-11 px-3 sm:min-h-9', STATUS_BAD)}
                  >
                    Not OK
                  </ToggleGroupItem>
                  <ToggleGroupItem value="na" disabled={readOnly} className={cn('min-h-11 px-3 sm:min-h-9', STATUS_NA)}>
                    N/A
                  </ToggleGroupItem>
                </ToggleGroup>

                <Input
                  aria-label={`Keterangan ${item.label}`}
                  disabled={readOnly}
                  placeholder="Keterangan"
                  value={item.note}
                  onChange={(e) => setItem(item.id, { note: e.target.value } as Partial<T>)}
                  className="sm:w-56"
                />

                {photo && 'photo' in item && (
                  <ItemPhotoControl
                    label={item.label}
                    slot={itemPhotoSlot(photo.entryId, photo.kind, item.id)}
                    photo={(item as unknown as PhotoCheck).photo}
                    checklistId={photo.checklistId}
                    readOnly={readOnly}
                    ensureSaved={photo.ensureSaved}
                    onChange={(patch: Partial<ItemPhoto>) =>
                      setItem(item.id, {
                        photo: { ...(item as unknown as PhotoCheck).photo, ...patch },
                      } as unknown as Partial<T>)
                    }
                  />
                )}
              </div>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  )
}
