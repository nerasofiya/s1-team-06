import { describe, it, expect } from "vitest";
import { filterMenuByName } from "../features.js";

const sampleMenu = [
  { id: "1", name: "Nasi Lemak Ayam" },
  { id: "2", name: "Teh Tarik Ais" },
  { id: "3", name: "Ayam Gepuk" },
];

describe("filterMenuByName", () => {
  it("returns matching items when the query matches", () => {
    expect(filterMenuByName(sampleMenu, "Teh")).toEqual([
      { id: "2", name: "Teh Tarik Ais" },
    ]);
  });

  it("returns an empty array when there is no match", () => {
    expect(filterMenuByName(sampleMenu, "Burger")).toEqual([]);
  });

  it("matches regardless of upper or lower case", () => {
    expect(filterMenuByName(sampleMenu, "aYaM")).toEqual([
      { id: "1", name: "Nasi Lemak Ayam" },
      { id: "3", name: "Ayam Gepuk" },
    ]);
  });

  it("returns all items when the query is blank", () => {
    expect(filterMenuByName(sampleMenu, "   ")).toEqual(sampleMenu);
  });
});
