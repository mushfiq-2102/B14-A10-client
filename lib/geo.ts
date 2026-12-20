import geo from "@/lib/bd-geo.json"

// District and upazila data from https://github.com/nuhil/bangladesh-geocode
const districtById = new Map(geo.districts.map((d) => [d.id, d.name]))

export const DISTRICTS: string[] = geo.districts
  .map((district) => district.name)
  .sort((a, b) => a.localeCompare(b))

export function upazilasOf(districtName: string): string[] {
  const district = geo.districts.find((item) => item.name === districtName)
  if (!district) return []

  return geo.upazilas
    .filter(
      (upazila) =>
        upazila.districtId === district.id && districtById.has(district.id)
    )
    .map((upazila) => upazila.name)
    .sort((a, b) => a.localeCompare(b))
}
