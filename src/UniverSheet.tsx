import React, { useEffect, useRef } from 'react';
import { createUniver, LocaleType, mergeLocales } from '@univerjs/presets';
import { UniverSheetsCorePreset } from '@univerjs/preset-sheets-core';

// 英語ロケール（UIの言語設定用）
import enUS from '@univerjs/preset-sheets-core/locales/ja-JP';

// Univerの必須CSSをインポート
import '@univerjs/preset-sheets-core/lib/index.css';

export const UniverSheet: React.FC = () => {
  // 描画先のDOMを参照するためのref
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // 1. Univerインスタンスの作成と設定
    const { univerAPI } = createUniver({
      locale: LocaleType.EN_US,
      locales: {
        [LocaleType.EN_US]: mergeLocales(enUS),
      },
      presets: [
        UniverSheetsCorePreset({
          container: containerRef.current,
        }),
      ],
    });

    // 2. 空のワークブック（Excelファイルに相当）を作成して表示
    univerAPI.createWorkbook({
      name: 'My React Sheet',
    });

    // 3. クリーンアップ関数（コンポーネント破棄時にメモリリークを防ぐ）
    return () => {
      univerAPI.dispose();
    };
  }, []);

  // 表計算を描画する領域（高さを指定しないと潰れるので注意）
  return <div ref={containerRef} style={{ width: '100%', height: '100vh' }} />;
};

export default UniverSheet;
