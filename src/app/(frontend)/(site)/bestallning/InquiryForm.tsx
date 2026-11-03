'use client'

import { useActionState, useEffect, useRef, useState } from 'react'
import { FurnitureIcon } from '@/components/icons/FurnitureIcon'
import { Button } from '@/components/ui/Button'
import type { FieldName } from '@/lib/inquiry'
import {
  ACCEPTED_ATTACHMENT_TYPES,
  MAX_ATTACHMENT_BYTES,
  MAX_ATTACHMENT_MB,
} from '@/lib/inquiryLimits'
import type { FurnitureType, WoodType } from '@/payload-types'
import { sendInquiry } from './actions'

export type InquiryFormProps = {
  furnitureTypes: Pick<FurnitureType, 'id' | 'name' | 'icon' | 'slug'>[]
  woodTypes: Pick<WoodType, 'id' | 'name' | 'slug'>[]
  /** Förval från länkar som "Beställ i ek" */
  prefill?: { furnitureType?: number; woodPreference?: number }
}

const labelClass = 'mb-2 block text-xs font-bold uppercase tracking-eyebrow text-ink-soft'
const inputClass =
  'w-full border bg-white px-4 py-3 text-ink placeholder:text-ink-soft/60 focus:border-ink focus:outline-none aria-[invalid=true]:border-red-700'

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null
  return (
    <p id={id} className="mt-2 text-sm text-red-800">
      {error}
    </p>
  )
}

export function InquiryForm({ furnitureTypes, woodTypes, prefill = {} }: InquiryFormProps) {
  const [state, formAction, pending] = useActionState(sendInquiry, { status: 'idle' })
  const errors = state.status === 'error' ? state.errors : {}
  const values = state.status === 'error' ? state.values : undefined

  const [ownTree, setOwnTree] = useState(false)
  const [fileError, setFileError] = useState<string>()
  // Spamskydd: tiden då formuläret visades sätts i webbläsaren (inte vid förrenderingen),
  // och servern avvisar formulär som skickas för snabbt. Behålls om formuläret återställs.
  const startedAt = useRef(0)
  const setStartedAt = (input: HTMLInputElement | null) => {
    if (!input) return
    if (!startedAt.current) startedAt.current = Date.now()
    input.value = String(startedAt.current)
  }

  const thanks = useRef<HTMLDivElement>(null)
  const summary = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (state.status === 'success') thanks.current?.focus()
    if (state.status === 'error') summary.current?.focus()
  }, [state])

  if (state.status === 'success') {
    return (
      <div ref={thanks} tabIndex={-1} role="status" className="bg-sand px-8 py-14 outline-none">
        <h2 className="text-title">Tack för din förfrågan!</h2>
        <p className="mt-5 max-w-prose leading-relaxed text-ink-soft">
          Vi har tagit emot den och återkommer så snart vi kan med förslag, pris och leveranstid. En
          bekräftelse med det du skrev är skickad till din e-post.
        </p>
      </div>
    )
  }

  const describedBy = (name: FieldName) => (errors[name] ? `${name}-error` : undefined)
  const field = (name: FieldName) => ({
    id: name,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': describedBy(name),
  })
  const selectedType = values?.furnitureType ? Number(values.furnitureType) : prefill.furnitureType
  const selectedWood = values ? values.woodPreference : prefill.woodPreference?.toString()

  return (
    // React nollställer formuläret efter varje försök – key fyller i det kunden skrev igen
    <form
      key={state.status === 'error' ? state.attempt : 'start'}
      action={formAction}
      noValidate
      className="space-y-10"
    >
      {state.status === 'error' && (
        <div
          ref={summary}
          tabIndex={-1}
          role="alert"
          className="border-l-2 border-red-700 bg-red-50 px-5 py-4 text-sm text-red-900 outline-none"
        >
          {state.message}
        </div>
      )}

      {/* Spamskydd – dolt för människor */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Lämna tomt
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input ref={setStartedAt} type="hidden" name="startedAt" />

      <fieldset aria-describedby={describedBy('furnitureType')}>
        <legend className={labelClass}>Vad är du ute efter? *</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {furnitureTypes.map((type) => (
            <label key={type.id} className="cursor-pointer">
              <input
                type="radio"
                name="furnitureType"
                value={type.id}
                defaultChecked={selectedType === type.id}
                className="peer sr-only"
              />
              <span className="flex h-full flex-col items-center gap-3 border border-line bg-white px-3 py-6 text-center text-sm transition-colors peer-checked:border-ink peer-checked:bg-sand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brass hover:border-ink">
                <FurnitureIcon name={type.icon} className="h-8 w-8 text-brass-text" />
                {type.name}
              </span>
            </label>
          ))}
        </div>
        <FieldError id="furnitureType-error" error={errors.furnitureType} />
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Ditt namn *
          </label>
          <input
            {...field('name')}
            type="text"
            autoComplete="name"
            required
            defaultValue={values?.name}
            className={`${inputClass} border-line`}
          />
          <FieldError id="name-error" error={errors.name} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            E-post *
          </label>
          <input
            {...field('email')}
            type="email"
            autoComplete="email"
            required
            placeholder="namn@exempel.se"
            defaultValue={values?.email}
            className={`${inputClass} border-line`}
          />
          <FieldError id="email-error" error={errors.email} />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Telefonnummer
          </label>
          <input
            {...field('phone')}
            type="tel"
            autoComplete="tel"
            defaultValue={values?.phone}
            className={`${inputClass} border-line`}
          />
          <FieldError id="phone-error" error={errors.phone} />
        </div>
        <div>
          <label htmlFor="location" className={labelClass}>
            Ort
          </label>
          <input
            {...field('location')}
            type="text"
            autoComplete="address-level2"
            placeholder="Var bor du?"
            defaultValue={values?.location}
            className={`${inputClass} border-line`}
          />
          <FieldError id="location-error" error={errors.location} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="dimensions" className={labelClass}>
            Mått (ungefärliga)
          </label>
          <input
            {...field('dimensions')}
            type="text"
            placeholder="T.ex. 200 × 100 cm"
            defaultValue={values?.dimensions}
            className={`${inputClass} border-line`}
          />
          <FieldError id="dimensions-error" error={errors.dimensions} />
        </div>
      </div>

      <fieldset aria-describedby={describedBy('woodPreference')}>
        <legend className={labelClass}>Önskat träslag</legend>
        <div className="flex flex-wrap gap-2">
          {[
            ...woodTypes.map((wood) => ({ value: String(wood.id), label: wood.name })),
            { value: '', label: 'Vet inte än' },
          ].map((option) => (
            <label key={option.value || 'unknown'} className="cursor-pointer">
              <input
                type="radio"
                name="woodPreference"
                value={option.value}
                defaultChecked={(selectedWood ?? '') === option.value}
                className="peer sr-only"
              />
              <span className="block border border-line bg-white px-4 py-2 text-sm transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-cream peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brass hover:border-ink">
                {option.label}
              </span>
            </label>
          ))}
        </div>
        <FieldError id="woodPreference-error" error={errors.woodPreference} />
      </fieldset>

      <div className="border border-line bg-white px-5 py-5">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="ownTree"
            checked={ownTree}
            onChange={(event) => setOwnTree(event.target.checked)}
            aria-controls="own-tree-fields"
            className="mt-1 h-4 w-4 accent-ink"
          />
          <span>
            <span className="font-bold">Jag har ett eget träd</span>
            <span className="block text-sm text-ink-soft">
              Ett träd som ska fällas eller som du vill ta till vara på – vi kan såga upp det på
              plats med vårt mobila sågverk.
            </span>
          </span>
        </label>
        <div id="own-tree-fields" hidden={!ownTree} className="mt-5 grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="ownTreeLocation" className={labelClass}>
              Var står trädet?
            </label>
            <input
              {...field('ownTreeLocation')}
              type="text"
              placeholder="T.ex. på gårdsplanen i Ljungby"
              defaultValue={values?.ownTreeLocation}
              className={`${inputClass} border-line`}
            />
            <FieldError id="ownTreeLocation-error" error={errors.ownTreeLocation} />
          </div>
          <div>
            <label htmlFor="ownTreeSpecies" className={labelClass}>
              Trädslag
            </label>
            <input
              {...field('ownTreeSpecies')}
              type="text"
              placeholder="T.ex. ek"
              defaultValue={values?.ownTreeSpecies}
              className={`${inputClass} border-line`}
            />
            <FieldError id="ownTreeSpecies-error" error={errors.ownTreeSpecies} />
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Beskriv ditt önskemål *
        </label>
        <textarea
          {...field('message')}
          required
          rows={6}
          placeholder="Berätta gärna om träslag, form, användning, särskilda detaljer eller annat som är viktigt för dig."
          defaultValue={values?.message}
          className={`${inputClass} border-line`}
        />
        <FieldError id="message-error" error={errors.message} />
      </div>

      <div>
        <label htmlFor="attachment" className={labelClass}>
          Bifoga skiss eller inspirationsbild (valfritt)
        </label>
        <input
          {...field('attachment')}
          aria-invalid={errors.attachment || fileError ? true : undefined}
          aria-describedby={errors.attachment || fileError ? 'attachment-error' : 'attachment-hint'}
          type="file"
          accept={ACCEPTED_ATTACHMENT_TYPES}
          onChange={(event) => {
            const file = event.target.files?.[0]
            if (file && file.size > MAX_ATTACHMENT_BYTES) {
              setFileError(`Filen får vara högst ${MAX_ATTACHMENT_MB} MB`)
              event.target.value = ''
            } else {
              setFileError(undefined)
            }
          }}
          className="block w-full text-sm text-ink-soft file:mr-4 file:border file:border-ink file:bg-transparent file:px-4 file:py-2 file:text-xs file:font-bold file:tracking-eyebrow file:text-ink file:uppercase hover:file:bg-ink hover:file:text-cream"
        />
        {errors.attachment || fileError ? (
          <FieldError id="attachment-error" error={errors.attachment ?? fileError} />
        ) : (
          <p id="attachment-hint" className="mt-2 text-sm text-ink-soft">
            Bild eller PDF, högst {MAX_ATTACHMENT_MB} MB.
            {state.status === 'error' && ' Välj filen igen om du hade bifogat en.'}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <Button type="submit" disabled={pending}>
          {pending ? 'Skickar …' : 'Skicka förfrågan'}
        </Button>
        <p className="text-sm text-ink-soft">Vi återkommer så snart vi kan.</p>
      </div>
    </form>
  )
}
