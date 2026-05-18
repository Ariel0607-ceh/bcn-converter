// ============================================================
// COPTIC NUMERALS CONVERTER - TypeScript Port (Revised)
// FIXED: Feminine marker only applies to literal 1-9, 10, 20
// NOT to magnitude particles (thousands, millions, hundreds)
// ============================================================

export type Gender = "masc" | "fem" | "all";
export type OutputFormat = "all" | "symbols" | "symbols_ordinal" | "symbols_all" | "cardinal" | "ordinal" | "names_all";

export interface ConversionResults {
  "Symbolic Cardinal (Masc)"?: string;
  "Symbolic Cardinal (Fem)"?: string;
  "Symbolic Ordinal (Masc)"?: string;
  "Symbolic Ordinal (Fem)"?: string;
  "Cardinal Name (Masc)"?: string;
  "Cardinal Name (Fem)"?: string;
  "Ordinal Name (Masc)"?: string;
  "Ordinal Name (Fem)"?: string;
}

// Base Coptic letters for digits 1-9
const copticDigitsM: Record<number, string> = {
  1: "ⲁ", 2: "ⲃ", 3: "ⲅ", 4: "ⲇ", 5: "ⲉ",
  6: "ⲋ", 7: "ⲍ", 8: "ⲏ", 9: "ⲑ"
};

// Feminine forms: ONLY for literal units 1-9
const copticDigitsF: Record<number, string> = {
  1: "ⲁϯ", 2: "ⲃϯ", 3: "ⲅϯ", 4: "ⲇϯ", 5: "ⲉϯ",
  6: "ⲋϯ", 7: "ⲍϯ", 8: "ⲏϯ", 9: "ⲑϯ"
};

// Tens 10-90: ONLY 10 and 20 have feminine forms
const copticTensM: Record<number, string> = {
    10: "ⲓ", 20: "ⲕ", 30: "ⲗ", 40: "ⲙ", 50: "ⲛ",
    60: "ⲝ", 70: "ⲟ", 80: "ⲡ", 90: "ϥ"
};

const copticTensF: Record<number, string> = {
  10: "ⲓϯ", 20: "ⲕϯ", 30: "ⲗ", 40: "ⲙ", 50: "ⲛ",
  60: "ⲝ", 70: "ⲟ", 80: "ⲡ", 90: "ϥ"
};

// Hundreds 100-900: NO gender distinction ever
const copticHundreds: Record<number, string> = {
  100: "ⲣ", 200: "ⲥ", 300: "ⲧ", 400: "ⲩ", 500: "ⲫ",
  600: "ⲭ", 700: "ⲯ", 800: "ⲱ", 900: "ϣ"
};

function buildMapping(baseMapping: Record<number, string>, barLevel: number): Record<number, string> {
  const result: Record<number, string> = {};
  for (const [k, v] of Object.entries(baseMapping)) {
    result[parseInt(k)] = `${v}${barLevel}`;
  }
  return result;
}

// ============================================================
// PART 1: SYMBOLIC NUMERAL SYSTEM (Corrected)
// ============================================================

function _numberToCopticSymbols(number: number, gender: "masc" | "fem" = "masc", ordinal: boolean = false): string {
  if (!(1 <= number && number <= 999999999)) {
    return "Warning: Number out of range (1-999,999,999)";
  }

  // Build masculine groups (used for ALL thousands and millions)
  const groupsMasc = [
    {
      units: buildMapping(copticDigitsM, 1),
      tens: buildMapping(copticTensM, 1),
      hundreds: buildMapping(copticHundreds, 1)
    },
    {
      units: buildMapping(copticDigitsM, 2),
      tens: buildMapping(copticTensM, 2),
      hundreds: buildMapping(copticHundreds, 2)
    },
    {
      units: buildMapping(copticDigitsM, 3),
      tens: buildMapping(copticTensM, 3),
      hundreds: buildMapping(copticHundreds, 3)
    }
  ];

  // Feminine group: ONLY for units place (group 0)
  const groupsFem = [
    {
      units: buildMapping(copticDigitsF, 1),
      tens: buildMapping(copticTensF, 1),
      hundreds: buildMapping(copticHundreds, 1)
    },
    groupsMasc[1],  // thousands always masculine
    groupsMasc[2]   // millions always masculine
  ];

  const useFem = gender === "fem";
  const groups = useFem ? groupsFem : groupsMasc;

  function convertGroupValue(value: number, groupIdx: number): string {
    const g = groups[groupIdx];
    if (value >= 100) {
      return g.hundreds[value] || "";
    } else if (value >= 10) {
      return g.tens[value] || "";
    } else {
      return g.units[value] || "";
    }
  }

  const parts: string[] = [];
  let remaining = number;

  // Millions group (index 2, bar level 3) - ALWAYS masculine
  const millions = Math.floor(remaining / 1000000);
  if (millions > 0) {
    const g = groupsMasc[2]; // Always use masculine for millions
    if (millions >= 100) {
      parts.push(g.hundreds[Math.floor(millions / 100) * 100] || "");
    }
    if ((millions % 100) >= 10) {
      parts.push(g.tens[Math.floor((millions % 100) / 10) * 10] || "");
    }
    if ((millions % 10) > 0) {
      parts.push(g.units[millions % 10] || "");
    }
    remaining %= 1000000;
  }

  // Thousands group (index 1, bar level 2) - ALWAYS masculine
  const thousands = Math.floor(remaining / 1000);
  if (thousands > 0) {
    const g = groupsMasc[1]; // Always use masculine for thousands
    if (thousands >= 100) {
      parts.push(g.hundreds[Math.floor(thousands / 100) * 100] || "");
    }
    if ((thousands % 100) >= 10) {
      parts.push(g.tens[Math.floor((thousands % 100) / 10) * 10] || "");
    }
    if ((thousands % 10) > 0) {
      parts.push(g.units[thousands % 10] || "");
    }
    remaining %= 1000;
  }

  // Units group (index 0, bar level 1) - This is where gender applies!
  if (remaining >= 100) {
    parts.push(convertGroupValue(Math.floor(remaining / 100) * 100, 0));
  }
  if ((remaining % 100) >= 10) {
    parts.push(convertGroupValue(Math.floor((remaining % 100) / 10) * 10, 0));
  }
  if ((remaining % 10) > 0) {
    parts.push(convertGroupValue(remaining % 10, 0));
  }

  let result = parts.join("");

  // Apply ordinal prefix
  if (ordinal) {
    result = `ⲙⲁϩ ${result}`;
  }

  return result;
}

export { _numberToCopticSymbols as numberToCopticSymbols };

// ============================================================
// PART 2: LINGUISTIC NAME SYSTEM (Corrected)
// ============================================================

function getCopticCardinal(n: number, gender: "masc" | "fem" = "masc"): string {
  const unitsM: Record<number, string> = {
    1: "ⲟⲩⲁⲓ", 2: "ⲥⲛⲁⲩ", 3: "ϣⲟⲙⲧ", 4: "ϥⲧⲱⲟⲩ", 
    5: "ϯⲟⲩ", 6: "ⲥⲟⲟⲩ", 7: "ϣⲁϣϥ", 8: "ϣⲙⲏⲛ", 9: "ⲯⲓⲧ"
  };
  const unitsF: Record<number, string> = {
    1: "ⲟⲩⲓ", 2: "ⲥⲛⲟⲩϯ", 3: "ϣⲟⲙϯ", 4: "ϥⲧⲟⲉ", 
    5: "ⲧⲓⲉ", 6: "ⲥⲟⲉ", 7: "ϣⲁϣϥⲓ", 8: "ϣⲙⲏⲛⲓ", 9: "ⲯⲓϯ"
  };

  const tens10_20: Record<number, Record<string, string>> = {
    10: { masc: "ⲙⲏⲧ", fem: "ⲙⲏϯ" },
    20: { masc: "ϫⲱⲧ", fem: "ϫⲱϯ" }
  };

  const tensNeutral: Record<number, string> = {
    30: "ⲙⲁⲡ", 40: "ϩⲙⲉ", 50: "ⲧⲉⲟⲩⲓ", 60: "ⲥⲉ", 
    70: "ϣⲃⲉ", 80: "ϧⲁⲙⲛⲉ", 90: "ⲡⲓⲥⲧⲉⲟⲩⲓ"
  };

  function process(num: number, gen: "masc" | "fem"): string {
    const uDict = gen === "masc" ? unitsM : unitsF;
    if (num === 0) return "";

    // Basic units 1-9
    if (uDict[num]) return uDict[num];

    // Basic tens 10 and 20
    if (tens10_20[num]) return tens10_20[num][gen];

    // 11-19: construct form 'met-' + gendered unit
    if (11 <= num && num <= 19) {
      return `ⲙⲉⲧ${uDict[num % 10]}`;
    }

    // Tens 21-99
    if (num < 100) {
      const tenVal = Math.floor(num / 10) * 10;
      const tenPart = tenVal === 20 ? tens10_20[20][gen] : tensNeutral[tenVal];
      const unitPart = (num % 10 !== 0) ? uDict[num % 10] : "";
      return `${tenPart} ${unitPart}`.trim();
    }

    // Hundreds (100-999): hundreds particle ALWAYS masculine/neutral
    if (num < 1000) {
      const prefix = num < 200 ? "ϣⲉ" : `${unitsM[Math.floor(num / 100)]} ⲛϣⲉ`;
      const rem = num % 100;
      if (rem > 0) {
        return `${prefix} ⲛⲉⲙ ${process(rem, gen)}`;
      }
      return prefix;
    }

    // Thousands (1,000-999,999): ALWAYS masculine/neutral
    if (num < 1000000) {
      const prefix = num < 2000 ? "ϣⲟ" : `${process(Math.floor(num / 1000), "masc")} ⲛϣⲟ`;
      const rem = num % 1000;
      if (rem > 0) {
        const conn = rem < 100 ? " ⲛⲉⲙ " : " ";
        return `${prefix}${conn}${process(rem, gen)}`;
      }
      return prefix;
    }

    // Millions (1,000,000-999,999,999): ALWAYS masculine/neutral
    if (num < 1000000000) {
      const prefix = num < 2000000 ? "ϣⲟⲛϣⲟ" : `${process(Math.floor(num / 1000000), "masc")} ⲛϣⲟⲛϣⲟ`;
      const rem = num % 1000000;
      if (rem > 0) {
        return `${prefix} ${process(rem, gen)}`;
      }
      return prefix;
    }

    return "";
  }

  return process(n, gender);
}

function getCopticOrdinal(n: number, gender: "masc" | "fem" = "masc"): string {
  if (n === 1) {
    return gender === "masc" ? "ϩⲟⲩⲓⲧ" : "ϩⲟⲩⲓϯ";
  }
  return `ⲙⲁϩ ${getCopticCardinal(n, gender)}`;
}

// ============================================================
// PART 3: UNIFIED CONVERTER INTERFACE
// ============================================================

export function convertNumber(
  number: number,
  outputFormat: OutputFormat = "all",
  gender: Gender = "all"
): ConversionResults | string {
  if (!(1 <= number && number <= 999999999)) {
    return "Error: Number out of range (1-999,999,999)";
  }

  const results: ConversionResults = {};

  // Helper to determine which genders to compute
  const computeMasc = gender === "masc" || gender === "all";
  const computeFem = gender === "fem" || gender === "all";

  // Symbolic outputs
  if (["symbols", "symbols_all", "all"].includes(outputFormat)) {
    if (computeMasc) results["Symbolic Cardinal (Masc)"] = _numberToCopticSymbols(number, "masc", false);
    if (computeFem) results["Symbolic Cardinal (Fem)"] = _numberToCopticSymbols(number, "fem", false);
  }

  if (["symbols_ordinal", "symbols_all", "all"].includes(outputFormat)) {
    if (computeMasc) results["Symbolic Ordinal (Masc)"] = _numberToCopticSymbols(number, "masc", true);
    if (computeFem) results["Symbolic Ordinal (Fem)"] = _numberToCopticSymbols(number, "fem", true);
  }

  // Linguistic outputs
  if (["cardinal", "all", "names_all"].includes(outputFormat)) {
    if (computeMasc) results["Cardinal Name (Masc)"] = getCopticCardinal(number, "masc");
    if (computeFem) results["Cardinal Name (Fem)"] = getCopticCardinal(number, "fem");
  }

  if (["ordinal", "all", "names_all"].includes(outputFormat)) {
    if (computeMasc) results["Ordinal Name (Masc)"] = getCopticOrdinal(number, "masc");
    if (computeFem) results["Ordinal Name (Fem)"] = getCopticOrdinal(number, "fem");
  }

  return results;
}

// Export raw display version (keeping bar numbers for clarity)
export function renderSymbolicDisplay(text: string): string {
  return text;
}

// Pre-computed reference data for 1-100
export function generateReferenceData(): Array<{
  number: number;
  mascSymbol: string;
  femSymbol: string;
  mascName: string;
  femName: string;
}> {
  const data: Array<{
    number: number;
    mascSymbol: string;
    femSymbol: string;
    mascName: string;
    femName: string;
  }> = [];

  for (let i = 1; i <= 100; i++) {
    const mascSym = _numberToCopticSymbols(i, "masc", false);
    const femSym = _numberToCopticSymbols(i, "fem", false);
    const mascName = getCopticCardinal(i, "masc");
    const femName = getCopticCardinal(i, "fem");

    data.push({
      number: i,
      mascSymbol: mascSym,
      femSymbol: femSym,
      mascName: mascName,
      femName: femName
    });
  }

  return data;
}

// Milestone numbers: 200, 300, 400, 500, 600, 700, 800, 900,
//                    1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000,
//                    10000, 20000, 30000, 40000, 50000, 60000, 70000, 80000, 90000,
//                    100000, 200000, 300000, 400000, 500000, 600000, 700000, 800000, 900000,
//                    1000000, 2000000, 3000000, 4000000, 5000000, 6000000, 7000000, 8000000, 9000000,
//                    10000000, ..., 90000000,
//                    100000000, ..., 900000000
function generateMilestoneNumbers(): number[] {
  const milestones: number[] = [];
  
  // Hundreds: 200-900
  for (let h = 2; h <= 9; h++) milestones.push(h * 100);
  
  // Thousands: 1000-9000
  for (let t = 1; t <= 9; t++) milestones.push(t * 1000);
  
  // Ten-thousands: 10000-90000
  for (let t = 1; t <= 9; t++) milestones.push(t * 10000);
  
  // Hundred-thousands: 100000-900000
  for (let t = 1; t <= 9; t++) milestones.push(t * 100000);
  
  // Millions: 1000000-9000000
  for (let m = 1; m <= 9; m++) milestones.push(m * 1000000);
  
  // Ten-millions: 10000000-90000000
  for (let m = 1; m <= 9; m++) milestones.push(m * 10000000);
  
  // Hundred-millions: 100000000-900000000
  for (let m = 1; m <= 9; m++) milestones.push(m * 100000000);
  
  return milestones;
}

export const milestoneNumbers = generateMilestoneNumbers();

export function generateMilestoneData(): Array<{
  number: number;
  mascSymbol: string;
  femSymbol: string;
  mascName: string;
  femName: string;
}> {
  return milestoneNumbers.map(num => ({
    number: num,
    mascSymbol: _numberToCopticSymbols(num, "masc", false),
    femSymbol: _numberToCopticSymbols(num, "fem", false),
    mascName: getCopticCardinal(num, "masc"),
    femName: getCopticCardinal(num, "fem")
  }));
}

export function toLatexSymbolic(text: string): string {
  if (!text) return text;

  // Retain ordinal prefix exactly as-is (plain text, not LaTeX)
  let prefix = "";
  let body = text;
  if (body.startsWith("ⲙⲁϩ ")) {
    prefix = "ⲙⲁϩ ";
    body = body.slice(4);
  }

  // Wrap Coptic chars in \text{} so KaTeX renders them in text font
  const latexBody = body.replace(
    /([ⲁⲃⲅⲇⲉⲋⲍⲏⲑⲓⲕⲗⲙⲛⲝⲟⲡϥⲣⲥⲧⲩⲫⲭⲯⲱϣϯ]+)([1-3])/g,
    (_match, chars: string, level: string) => {
      const nestLevel = parseInt(level, 10);
      let result = `\\text{${chars}}`;
      for (let i = 0; i < nestLevel; i++) {
        result = `\\overline{${result}}`;
      }
      return result;
    }
  );

  return prefix + latexBody;
}

export function toHtmlSymbolic(text: string): string {
  if (!text) return text;

  let prefix = "";
  let body = text;
  if (body.startsWith("ⲙⲁϩ ")) {
    prefix = "ⲙⲁϩ ";
    body = body.slice(4);
  }

  const htmlBody = body.replace(
    /([ⲁⲃⲅⲇⲉⲋⲍⲏⲑⲓⲕⲗⲙⲛⲝⲟⲡϥⲣⲥⲧⲩⲫⲭⲯⲱϣϯ]+)([1-3])/g,
    (_match, chars: string, level: string) => {
      const l = parseInt(level, 10);
      // DOM order: l3 (top) → l2 → l1 (closest to letter) → char (bottom)
      // In normal flow this stacks from top to bottom, so char ends up on the baseline
      return `<span class="coptic-ol coptic-ol${l}"><span class="ol-l3"></span><span class="ol-l2"></span><span class="ol-l1"></span><span class="ol-char">${chars}</span></span>`;
    }
  );

  // No whitespace between spans so bars connect seamlessly
  return `<span class="coptic-latex-group">${prefix}${htmlBody}</span>`;
}
