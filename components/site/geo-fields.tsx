"use client"

import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { DISTRICTS, upazilasOf } from "@/lib/geo"

interface GeoFieldsProps {
  idPrefix: string
  district: string
  upazila: string
  onChange: (value: { district: string; upazila: string }) => void
  districtLabel?: string
  upazilaLabel?: string
  required?: boolean
}

/** Dependent District -> Upazila selects. Changing the district clears the upazila. */
export function GeoFields({
  idPrefix,
  district,
  upazila,
  onChange,
  districtLabel = "District",
  upazilaLabel = "Upazila",
  required = true,
}: GeoFieldsProps) {
  const upazilas = upazilasOf(district)

  return (
    <>
      <div className="space-y-2">
        <Label htmlFor={`${idPrefix}-district`}>{districtLabel}</Label>
        <Select
          id={`${idPrefix}-district`}
          value={district}
          required={required}
          onChange={(event) =>
            onChange({ district: event.target.value, upazila: "" })
          }
        >
          <option value="">Select district</option>
          {DISTRICTS.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${idPrefix}-upazila`}>{upazilaLabel}</Label>
        <Select
          id={`${idPrefix}-upazila`}
          value={upazila}
          required={required}
          disabled={!district}
          onChange={(event) =>
            onChange({ district, upazila: event.target.value })
          }
        >
          <option value="">
            {district ? "Select upazila" : "Select a district first"}
          </option>
          {upazilas.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </Select>
      </div>
    </>
  )
}
