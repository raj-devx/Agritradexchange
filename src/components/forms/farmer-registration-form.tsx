"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  farmerSchema,
  type FarmerInput,
  type FarmerValues,
  UNITS,
  LANGUAGES,
} from "@/lib/validation";
import { CATEGORIES } from "@/lib/commodities";
import { INDIAN_STATES } from "@/lib/geo";
import { useLang } from "@/components/language-provider";
import { FARMER_T } from "@/lib/i18n";
import { FarmerConfirm } from "./farmer-confirm";
import { DECLARATION_VERSION, DECLARATION_CLAUSES } from "@/lib/declaration";
import { VoiceFill } from "@/components/voice-fill";
import { CropMediaUpload } from "@/components/crop-media-upload";
import type { MediaItem } from "@/lib/media";
import type { VoiceParsed } from "@/lib/voice-parse";
import {
  Field,
  Input,
  Select,
  SubmitButton,
  SuccessPanel,
  FormError,
} from "./fields";

const DECL_LANG = { en: "English", hi: "Hindi", gu: "Gujarati" } as const;

export function FarmerRegistrationForm() {
  const { lang } = useLang();
  const t = FARMER_T[lang];

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<FarmerInput, unknown, FarmerValues>({
    resolver: zodResolver(farmerSchema),
    defaultValues: {
      unit: "quintal",
      preferredLanguage: "Gujarati",
      consent: false,
    },
  });
  const [result, setResult] = useState<{ registrationNo: string; memberId?: string } | null>(
    null,
  );
  const [pendingValues, setPendingValues] = useState<FarmerValues | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [mediaEnabled, setMediaEnabled] = useState(false);
  const [mediaMissing, setMediaMissing] = useState(false);
  const [serverError, setServerError] = useState<string>();
  const [media, setMedia] = useState<MediaItem[]>([]);

  // Step 1 (form) -> step 2 (review + Farmer Declaration) -> POST
  function onSubmit(values: FarmerValues) {
    setServerError(undefined);
    if (mediaEnabled && media.length === 0) {
      setMediaMissing(true);
      document.getElementById("crop-media")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setMediaMissing(false);
    setPendingValues(values);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function confirmAndSubmit() {
    if (!pendingValues) return;
    setServerError(undefined);
    setSubmitting(true);
    try {
      const res = await fetch("/api/farmer-registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...pendingValues,
          media,
          declaration: { version: DECLARATION_VERSION, accepted: true, clauses: DECLARATION_CLAUSES.English.length },
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setServerError(data.error ?? t.f_errGeneric);
        return;
      }
      setResult({ registrationNo: data.registrationNo, memberId: data.memberId });
      setPendingValues(null);
      reset();
      window.dispatchEvent(new Event("atx:media-clear"));
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setServerError(t.f_errNetwork);
    } finally {
      setSubmitting(false);
    }
  }

  function applyVoice(p: VoiceParsed) {
    const opts = { shouldDirty: true, shouldValidate: true } as const;
    if (p.fullName) setValue("fullName", p.fullName, opts);
    if (p.mobile) setValue("mobile", p.mobile, opts);
    if (p.state) setValue("state", p.state, opts);
    if (p.district) setValue("district", p.district, opts);
    if (p.village) setValue("village", p.village, opts);
    if (p.cropCategory) setValue("cropCategory", p.cropCategory, opts);
    if (p.cropName) setValue("cropName", p.cropName, opts);
    if (p.expectedQuantity) setValue("expectedQuantity", p.expectedQuantity, opts);
    if (p.unit) setValue("unit", p.unit, opts);
    if (p.preferredLanguage) setValue("preferredLanguage", p.preferredLanguage, opts);
    if (p.village && !getValues("approxLocation")) {
      setValue("approxLocation", [p.village, p.district].filter(Boolean).join(", "), opts);
    }
  }

  if (result) {
    const shareMsg = `I just registered my produce on AgriTradeXchange — free registration, quality inspection, and direct buyer access! No mandi fees. Register yours too: https://agritradexchange.com/register/farmer`;
    return (
      <SuccessPanel
        title={t.f_successTitle}
        reference={result.registrationNo}
        memberId={result.memberId}
        dashboardHref="/farmer/dashboard"
        memberLabel="Your Farmer ID"
        memberNote="Keep this ID. It stays the same for every listing and every chat with us."
        shareText={shareMsg}
      >
        <p>{t.f_successBody}</p>
        <p className="mt-3 text-xs text-ink/50">
          {t.f_statusLabel}: <strong>{t.pipeline[0]}</strong>
        </p>
        <button
          onClick={() => setResult(null)}
          className="link-underline mt-6 pb-0.5 text-sm font-semibold text-leaf"
        >
          {t.f_registerAnother}
        </button>
      </SuccessPanel>
    );
  }

  return (
    <>
    {pendingValues && (
      <FarmerConfirm
        lang={DECL_LANG[lang]}
        values={pendingValues}
        mediaCount={media.length}
        pending={submitting}
        error={serverError}
        onBack={() => {
          setPendingValues(null);
          setServerError(undefined);
        }}
        onConfirm={confirmAndSubmit}
      />
    )}
    <form onSubmit={handleSubmit(onSubmit)} className={pendingValues ? "hidden" : "space-y-5"}>
      <VoiceFill onParsed={applyVoice} />
      <FormError message={serverError} />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t.f_fullName} required error={errors.fullName?.message}>
          <Input {...register("fullName")} placeholder={t.f_fullNamePh} />
        </Field>
        <Field
          label={t.f_mobile}
          required
          error={errors.mobile?.message}
          hint={t.f_mobileHint}
        >
          <Input
            {...register("mobile")}
            inputMode="numeric"
            placeholder={t.f_mobilePh}
          />
        </Field>
        <Field label={t.f_state} required error={errors.state?.message}>
          <Select {...register("state")} defaultValue="">
            <option value="" disabled>
              {t.f_stateSelect}
            </option>
            {INDIAN_STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </Field>
        <Field label={t.f_district} required error={errors.district?.message}>
          <Input {...register("district")} placeholder={t.f_districtPh} />
        </Field>
        <Field label={t.f_village} required error={errors.village?.message}>
          <Input {...register("village")} placeholder={t.f_villagePh} />
        </Field>
        <Field
          label={t.f_category}
          required
          error={errors.cropCategory?.message}
        >
          <Select {...register("cropCategory")} defaultValue="">
            <option value="" disabled>
              {t.f_categorySelect}
            </option>
            {CATEGORIES.map((c) => (
              <option key={c.key} value={c.key}>
                {c.label}
              </option>
            ))}
          </Select>
        </Field>
        <Field label={t.f_crop} required error={errors.cropName?.message}>
          <Input {...register("cropName")} placeholder={t.f_cropPh} />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field
            label={t.f_qty}
            required
            error={errors.expectedQuantity?.message}
          >
            <Input
              type="number"
              step="any"
              {...register("expectedQuantity")}
              placeholder="0"
            />
          </Field>
          <Field label={t.f_unit} required error={errors.unit?.message}>
            <Select {...register("unit")}>
              {UNITS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <Field
          label={t.f_harvest}
          error={errors.harvestDate?.message}
          hint={t.f_harvestHint}
        >
          <Input type="date" {...register("harvestDate")} />
        </Field>
        <Field
          label={t.f_location}
          required
          error={errors.approxLocation?.message}
        >
          <Input
            {...register("approxLocation")}
            placeholder={t.f_locationPh}
          />
        </Field>
        <Field
          label={t.f_lang}
          required
          error={errors.preferredLanguage?.message}
        >
          <Select {...register("preferredLanguage")}>
            {LANGUAGES.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <CropMediaUpload onChange={setMedia} onEnabled={setMediaEnabled} requiredError={mediaMissing ? t.f_media_required : undefined} />

      <label className="flex items-start gap-3 cursor-pointer rounded-xl border border-black/5 bg-cream/70 p-4 text-sm text-ink/80 transition-colors hover:border-leaf/30 hover:bg-cream">
        <input
          type="checkbox"
          {...register("consent")}
          className="mt-0.5 size-4 accent-leaf"
        />
        <span>{t.f_consent}</span>
      </label>
      {errors.consent && (
        <p className="animate-fade-up -mt-3 text-xs font-medium text-red-600">{errors.consent.message}</p>
      )}

      <SubmitButton pending={isSubmitting}>{t.f_submit}</SubmitButton>
    </form>
    </>
  );
}
