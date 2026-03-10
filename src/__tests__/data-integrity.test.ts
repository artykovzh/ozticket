import { mockBlocks } from "@/data/blocks";
import { mockPeople } from "@/data/people";

describe("mockBlocks", () => {
  it("should have 10 block entries", () => {
    expect(mockBlocks).toHaveLength(10);
  });

  it("should have sequential block numbers in descending order", () => {
    for (let i = 0; i < mockBlocks.length - 1; i++) {
      expect(mockBlocks[i].number).toBeGreaterThan(mockBlocks[i + 1].number);
    }
  });

  it("should have valid block structure", () => {
    for (const block of mockBlocks) {
      expect(block.epoch).toBeDefined();
      expect(block.hash).toBeTruthy();
      expect(block.producer).toBeTruthy();
      expect(block.number).toBeGreaterThan(0);
      expect(block.block_time).toBeGreaterThan(0);
      expect(block.number_of_transactions).toBeGreaterThanOrEqual(0);
    }
  });
});

describe("mockPeople", () => {
  it("should have 5 person entries", () => {
    expect(mockPeople).toHaveLength(5);
  });

  it("should have valid person structure", () => {
    for (const person of mockPeople) {
      expect(person.name.firstName).toBeTruthy();
      expect(person.name.lastName).toBeTruthy();
      expect(person.address).toBeTruthy();
      expect(person.city).toBeTruthy();
      expect(person.state).toBeTruthy();
    }
  });
});
