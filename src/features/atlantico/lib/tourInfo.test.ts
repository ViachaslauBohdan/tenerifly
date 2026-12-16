import { describe, expect, it } from "vitest";
import { tourDepartures, tourFaq, tourInfoText } from "./tourInfo";
import type { AtlanticoEventDetails, AtlanticoTourDetails } from "@/features/atlantico/types";

const tour = {
  id: "340",
  code: "340",
  name: "Teide Half Day",
  faq: "Included: Transport.<br />Not Included: Food.\n\n\tDuration: 4-5 hours&nbsp;",
  childAge: "2 - 11",
  infantAge: "0 - 1",
} as AtlanticoTourDetails;

const events = [
  { id: "1", code: "1", name: "from the South", times: ["-", "08:00", "-", "-", "08:00", "-", "-"], desc: "<div>Pick-up in the South Zone.</div>" },
  { id: "2", code: "2", name: "La Laguna (NO DISPONIBLE)", times: ["09:00", "-", "-", "-", "-", "-", "-"] },
  { id: "3", code: "3", name: "North", times: ["-", "-", "-", "08:-00", "-", "-", "-"] },
] as AtlanticoEventDetails[];

describe("tourInfo", () => {
  it("turns supplier HTML into plain text", () => {
    expect(tourInfoText(tour)).toBe("Included: Transport.\nNot Included: Food.\n\nDuration: 4-5 hours");
  });

  it("lists bookable departures with Monday-based weekdays and skips unavailable or malformed ones", () => {
    expect(tourDepartures(events, "en")).toEqual([
      { label: "from the South", slots: ["Tue 08:00", "Fri 08:00"], note: "Pick-up in the South Zone." },
    ]);
  });

  it("builds FAQ answers only from available data", () => {
    const faq = tourFaq(tour, events, "en");
    expect(faq.map((item) => item.question)).toEqual([
      "When does this excursion depart?",
      "Where is the pick-up?",
      "What ages count as children and infants?",
      "What is included and what should I know?",
    ]);
    expect(faq[0].answer).toBe("from the South: Tue 08:00, Fri 08:00");
    expect(faq[2].answer).toBe("Children: 2 - 11 years; Infants: 0 - 1 years");
  });

  it("returns no FAQ when the supplier sends nothing", () => {
    expect(tourFaq({ id: "1", code: "1", name: "X" } as AtlanticoTourDetails, [], "ru")).toEqual([]);
  });

  it("formats disallowed infant ages without appending years", () => {
    const faq = tourFaq(
      { id: "74", code: "74", name: "Cable Car", childAge: "3-13", infantAge: "NO" } as AtlanticoTourDetails,
      [],
      "ru"
    );
    expect(faq[0].answer).toBe("Дети: 3-13 лет; Младенцы: Не допускаются");
  });
});
