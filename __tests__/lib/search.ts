import { describe, expect, it } from "@jest/globals"
import {
  filterLocations,
  getCityName,
  getCountryName,
} from "../../src/lib/search"

const locations = {
  continents: [
    {
      code: "AF",
      name: "Africa",
      countries: [
        {
          iso2: "EG",
          name: "Egypt",
          cities: [{ geo_id: "360630", name: "Cairo" }],
        },
        {
          iso2: "ET",
          name: "Ethiopia",
          cities: [{ geo_id: "344979", name: "Addis Ababa" }],
        },
      ],
    },
  ],
}

describe("filterLocations", () => {
  it("returns original without a filter term", () => {
    expect(filterLocations(locations)("")).toEqual(locations)
  })
  it("returns continents when term is part of their name", () => {
    const { continents } = filterLocations(locations)("af")
    expect(continents[0].name).toEqual("Africa")
  })
  it("returns continents when term is part of one of its countries name", () => {
    const { continents } = filterLocations(locations)("egy")
    expect(continents[0].name).toEqual("Africa")
    expect(continents[0].countries).toHaveLength(1)
    expect(continents[0].countries[0].name).toEqual("Egypt")
  })
  it("returns continents when term is part of one of its countries cities name", () => {
    const { continents } = filterLocations(locations)("air")
    expect(continents[0].name).toEqual("Africa")
    expect(continents[0].countries).toHaveLength(1)
    expect(continents[0].countries[0].name).toEqual("Egypt")
    expect(continents[0].countries[0].cities).toHaveLength(1)
    expect(continents[0].countries[0].cities[0].name).toEqual("Cairo")
  })
})

describe("getCityName", () => {
  it("should get the name for city Cairo", () => {
    expect(getCityName(locations, "360630")).toEqual("Cairo")
  })
})

describe("getCountryName", () => {
  it("should get the name for country Ethopia", () => {
    expect(getCountryName(locations, "ET")).toEqual("Ethiopia")
  })
})
