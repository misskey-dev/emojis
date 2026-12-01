// https://github.com/jdecked/twemoji-parser/blob/86a9fee704df4bd418d60d3ee42288ad1afdaed8/src/scala/config/src/main/resources/config/emoji.yml
// をJSONに変換し、以下を実行
// jq '.[].items[]? | select(.type? // "" | contains("text-default")) | .unicode' emoji.json

export const forceTreatAsTextDefault = [
    '265f',
    'a9',
    'ae',
    '2122',
];

/**
 * 後方互換性のための特別対応用（エイリアスとして扱う）
 *
 * - キー: 正規形 (fully-qualified) のコードポイント列 (twemoji-parser の emoji.yml の unicode と同じ表記)
 * - 値: 過去に使われてきた別名のコードポイント列
 */
export const additionalEmojiSequencesByUnicode: Readonly<Record<string, readonly string[]>> = {
    // eye in speech bubble
    // https://github.com/jdecked/twemoji/issues/151, https://github.com/jdecked/twemoji-parser/pull/10
    '1f441-fe0f-200d-1f5e8-fe0f': [
        // unqualified。Twemoji の画像ファイル名で、Twemoji Parser 17.0.1 以前はこの形で全体にマッチしていた
        '1f441-200d-1f5e8',
        // minimally-qualified
        '1f441-fe0f-200d-1f5e8',
        // unqualified
        '1f441-200d-1f5e8-fe0f',
    ],
};
