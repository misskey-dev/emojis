import { emojiStartCodePointRanges } from './data.js';

/** Code points below this value are looked up in a bitmap (16 KiB); the rest use binary search. */
const BITMAP_LIMIT = 0x20000;

// Built inside a pure IIFE so that bundlers can drop it when only `emojiRegex` is imported.
const emojiStartBitmap = /* @__PURE__ */ (() => {
    const bitmap = new Uint32Array(BITMAP_LIMIT >>> 5);
    for (let i = 0; i < emojiStartCodePointRanges.length; i += 2) {
        const end = Math.min(emojiStartCodePointRanges[i + 1], BITMAP_LIMIT - 1);
        for (let cp = emojiStartCodePointRanges[i]; cp <= end; cp++) {
            bitmap[cp >>> 5] |= 1 << (cp & 31);
        }
    }
    return bitmap;
})();

/**
 * Returns whether `codePoint` can be the first code point of an `emojiRegex` match.
 *
 * If this returns `false`, `emojiRegex` never matches at that position,
 * so it can be used as a cheap pre-filter before running the regex.
 * (`true` does not guarantee a match.)
 */
export function isEmojiStartCodePoint(codePoint: number): boolean {
    if (codePoint < BITMAP_LIMIT) {
        return codePoint >= 0 && (emojiStartBitmap[codePoint >>> 5] & (1 << (codePoint & 31))) !== 0;
    }
    let lo = 0;
    let hi = (emojiStartCodePointRanges.length >> 1) - 1;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (codePoint < emojiStartCodePointRanges[mid << 1]) {
            hi = mid - 1;
        } else if (codePoint > emojiStartCodePointRanges[(mid << 1) + 1]) {
            lo = mid + 1;
        } else {
            return true;
        }
    }
    return false;
}

/**
 * Returns whether an `emojiRegex` match can start at `text[index]`.
 *
 * If this returns `false`, `emojiRegex` never matches at that position,
 * so it can be used as a cheap pre-filter before running the regex.
 * (`true` does not guarantee a match.)
 */
export function mayStartEmojiAt(text: string, index: number): boolean {
    const codePoint = text.codePointAt(index);
    return codePoint !== undefined && isEmojiStartCodePoint(codePoint);
}
