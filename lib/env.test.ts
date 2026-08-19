import { afterEach, describe, expect, it, vi } from "vitest"

import { getDataSource } from "./env"

afterEach(() => {
  vi.unstubAllEnvs()
})

describe("getDataSource", () => {
  it("allows an explicitly selected memory repository in production", () => {
    vi.stubEnv("NODE_ENV", "production")
    vi.stubEnv("DATA_SOURCE", "memory")

    expect(getDataSource()).toBe("memory")
  })

  it("requires an explicit data source in production", () => {
    vi.stubEnv("NODE_ENV", "production")
    vi.stubEnv("DATA_SOURCE", undefined)

    expect(() => getDataSource()).toThrow(
      "DATA_SOURCE wajib diatur pada production."
    )
  })

  it("requires database URLs when Prisma is selected", () => {
    vi.stubEnv("NODE_ENV", "production")
    vi.stubEnv("DATA_SOURCE", "prisma")
    vi.stubEnv("DATABASE_URL", undefined)
    vi.stubEnv("DIRECT_URL", undefined)

    expect(() => getDataSource()).toThrow(
      "DATABASE_URL dan DIRECT_URL wajib tersedia pada mode prisma."
    )
  })
})
