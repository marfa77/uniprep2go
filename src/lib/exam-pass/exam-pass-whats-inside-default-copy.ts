/** English Exam Pass "What's inside" bullets — honest mock session vs live bank size. */

export function examPassMocksBullet(mockSize?: number, bankSize?: number): string {
  if (bankSize && mockSize && bankSize > mockSize) {
    return `Full timed mocks (${mockSize} questions, drawn from a ${bankSize}-question bank) with unlimited retakes`;
  }
  if (bankSize && mockSize) {
    return `Full timed mocks (${mockSize} questions) with unlimited retakes for this exam`;
  }
  return `Full timed mocks${mockSize ? ` (${mockSize} questions)` : ""} with unlimited retakes for this exam`;
}

export function examPassFlipsBullet(bankSize?: number): string {
  if (bankSize) {
    return `On-site question flips across all ${bankSize} questions`;
  }
  return "On-site question flips for this exam's bank";
}