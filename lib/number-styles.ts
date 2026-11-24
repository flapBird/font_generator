import { convertToFancyText } from './fonts';
import { segmentGraphemes } from './unicode';

export const numberStyles = [
  ['bold', 'Bold'], ['doubleStruck', 'Double-struck'], ['monospace', 'Monospace'],
  ['fullwidth', 'Fullwidth'], ['superscript', 'Superscript'], ['subscript', 'Subscript'], ['circled', 'Circled'],
].map(([id, name]) => ({ id, name, digits: Array.from(convertToFancyText('0123456789', id)) }));

export function styleNumber(text: string, digits: string[]) {
  return segmentGraphemes(text).map(char => /^[0-9]$/.test(char) ? digits[Number(char)] : char).join('');
}
