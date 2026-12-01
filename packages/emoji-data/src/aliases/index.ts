import { additionalEmojiSequencesByUnicode } from '../../scripts/emoji-regex-generator/data.js';

function codePointsToString(codePoints: string): string {
    return String.fromCodePoint(...codePoints.split('-').map((v) => parseInt(v, 16)));
}

/** 正規形 (fully-qualified) → 過去に使われてきた別名 */
export const legacyUnicodeEmojiAliases: Readonly<Record<string, readonly string[]>> = Object.freeze(
    Object.fromEntries(
        Object.entries(additionalEmojiSequencesByUnicode).map(([canonical, aliases]) => [
            codePointsToString(canonical),
            Object.freeze(aliases.map(codePointsToString)),
        ]),
    ),
);
