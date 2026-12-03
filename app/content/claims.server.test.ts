import { describe, expect, it } from "vitest";

import { loadClaimsRegister, parseClaimsRegister } from "./claims.server";

const header =
  "| ID | Pages | Claim | Proof needed | Status | Closes it |\n|---|---|---|---|---|---|";

describe("parseClaimsRegister", () => {
  it("reads each row's status", () => {
    const register = parseClaimsRegister(
      [
        header,
        "| C-0001 | `home` | A claim | Proof | open | Connor |",
        "| C-0002 | `home` | Another | Proof | proven | Connor |",
        "| C-0003 | `home` | A third | Proof | cut | Connor |",
      ].join("\n"),
    );
    expect([...register]).toEqual([
      ["C-0001", "open"],
      ["C-0002", "proven"],
      ["C-0003", "cut"],
    ]);
  });

  it("keeps escaped pipes inside a cell", () => {
    const register = parseClaimsRegister(
      `${header}\n| C-0001 | x | A \\| B | Proof | cut | Connor |`,
    );
    expect(register.get("C-0001")).toBe("cut");
  });

  it("rejects a status that isn't open, proven, or cut", () => {
    expect(() =>
      parseClaimsRegister(`${header}\n| C-0001 | x | A | Proof | done | Connor |`),
    ).toThrow(/C-0001 has status "done"/);
  });

  it("rejects an ID listed twice", () => {
    const row = "| C-0001 | x | A | Proof | open | Connor |";
    expect(() => parseClaimsRegister(`${header}\n${row}\n${row}`)).toThrow(/listed twice/);
  });
});

describe("loadClaimsRegister", () => {
  it("reads the real register", () => {
    const register = loadClaimsRegister();
    expect(register.size).toBeGreaterThan(190);
    expect(register.get("C-0057")).toBeDefined();
  });
});
