export type Solution = {
  slug: "residential" | "commercial";
  name: string;
  title: string;
  intro: string;
  meta: string;
  needs: [situation: string, help: string][];
  categories: string[];
};

export const solutions: Solution[] = [
  {
    slug: "residential",
    name: "For your home",
    title: "Comfort that does not depend on the grid",
    intro: "Power cuts spoil food, stop fans and leave the house dark. A solar and battery system can keep the things your household relies on running.",
    meta: "Solar solutions for homes: backup for lights, fans, refrigeration and more. Talk to SMARTTECHLICS in Ikorodu, Lagos.",
    needs: [
      ["Evenings without light", "Backup for lighting, fans and the television."],
      ["Food spoiling in outages", "Systems sized to run a fridge or freezer."],
      ["Fuel, noise and fumes from a generator", "Solar with storage can reduce how often you need it."],
      ["Water when the power is off", "Planning for a pumping machine, including its starting load."],
    ],
    categories: ["solar-panels", "inverters", "batteries", "solar-generators"],
  },
  {
    slug: "commercial",
    name: "For your business",
    title: "Keep working when the power goes",
    intro: "Every outage can mean idle staff, lost sales or damaged stock. Planning backup around essential equipment helps your operations continue.",
    meta: "Solar solutions for shops, offices and businesses. Plan backup around essential equipment with SMARTTECHLICS in Ikorodu, Lagos.",
    needs: [
      ["Sales and service interrupted", "Backup for point-of-sale, lights, fans and internet."],
      ["Office work stopping", "Power for computers, networking and essential equipment."],
      ["Stock that must stay cold", "Systems planned around freezers and refrigeration."],
      ["Premises dark at night", "Solar floodlights and street lights for outside areas."],
    ],
    categories: ["inverters", "batteries", "solar-panels", "floodlights"],
  },
];
