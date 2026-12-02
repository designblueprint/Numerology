export const descriptions = {
  1: { title: "The initiator", text: "A number associated with beginnings, independence, and the courage to choose your own direction. Consider where a small first step could create momentum." },
  2: { title: "The harmonizer", text: "Often linked with cooperation, patience, and sensitivity to what is happening between people. Consider where listening can be as active as doing." },
  3: { title: "The expressionist", text: "A number connected with communication, imagination, and creative energy. Consider what you might say or make if you gave yourself room to experiment." },
  4: { title: "The builder", text: "Often associated with steadiness, structure, and care for the details. Consider which simple routine would make something important easier to sustain." },
  5: { title: "The explorer", text: "A number linked with curiosity, adaptability, and learning through experience. Consider where a little novelty could bring fresh perspective." },
  6: { title: "The nurturer", text: "Often connected with care, responsibility, and creating a sense of belonging. Consider how to offer support while leaving space for your own needs." },
  7: { title: "The seeker", text: "A number associated with reflection, study, and looking beneath the surface. Consider which question deserves your undivided attention." },
  8: { title: "The steward", text: "Often linked with ambition, practical influence, and how resources are used. Consider what success means on your terms." },
  9: { title: "The humanist", text: "A number connected with compassion, perspective, and bringing things to a meaningful close. Consider what you are ready to complete or release." },
  11: { title: "The inspirer", text: "In numerology, 11 is often treated as a master number tied to intuition and inspiration. You can also read it as 2: cooperation and balance." },
  22: { title: "The architect", text: "In numerology, 22 is often treated as a master number about turning ideas into practical form. You can also read it as 4: patience and foundations." },
  33: { title: "The teacher", text: "In numerology, 33 is often treated as a master number connected with compassion and service. You can also read it as 6: care and responsibility." },
};

export function reduceNumber(number, keepMaster = true) {
  let result = Number(number);
  while (result > 9 && !(keepMaster && [11, 22, 33].includes(result))) {
    result = String(result).split("").reduce((sum, digit) => sum + Number(digit), 0);
  }
  return result;
}
function digitSum(value) { return String(value).replace(/\D/g, "").split("").reduce((sum, digit) => sum + Number(digit), 0); }
export function createReport(dateString, now = new Date()) {
  const [year, month, day] = dateString.split("-").map(Number);
  if (!year || !month || !day || Number.isNaN(new Date(`${dateString}T12:00:00`).getTime())) throw new Error("Invalid birth date");
  const currentYear = now.getFullYear();
  return {
    lifePath: reduceNumber(digitSum(dateString)),
    birthday: reduceNumber(day, false),
    personalYear: reduceNumber(digitSum(`${month}${day}${currentYear}`), false),
    year: currentYear,
    descriptions,
  };
}
export function formatBirthDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);
  return Number.isNaN(date.getTime()) ? dateString : date.toLocaleDateString("en", { month: "long", day: "numeric", year: "numeric" });
}
