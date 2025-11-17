/**
 * Converts a decimal degree value to Degrees and Decimal Minutes (DMM) format.
 * @param dd The decimal degree value.
 * @param type The type of coordinate, 'lat' for latitude or 'lon' for longitude.
 * @returns The coordinate in DMM format as a string.
 */
export function convertDecimalToDMM(dd: number, type: 'lat' | 'lon'): string {
  const absolute = Math.abs(dd);
  const degrees = Math.floor(absolute);
  const minutes = (absolute - degrees) * 60;
  
  // As per user request: 35,55.7689N (4 decimal places for minutes)
  const minutesRounded = minutes.toFixed(4);

  let direction = '';
  if (type === 'lat') {
    direction = dd >= 0 ? 'N' : 'S';
  } else {
    direction = dd >= 0 ? 'E' : 'W';
  }

  // Format: DD,MM.mmmm(N/S/E/W), e.g., '36,3.6139N'
  return `${degrees},${minutesRounded}${direction}`;
}
