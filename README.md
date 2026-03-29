# OutSystems Architect's Playbook

**非公式のコミュニティ学習ポータルです。**
パフォーマンス設計からアジャイル手法（ODM）、そして運用監視まで——シニアアーキテクトへと進化するためのシステム・ライフサイクル教本もどき。

---

## ⚠️ Disclaimer（免責事項）

本サイトは **個人が学習目的で作成した非公式のコンテンツ** です。OutSystems社とは一切関係ありません。

- 記載内容は執筆時点の情報に基づいており、**最新の仕様・機能とは異なる場合があります**
- 全然網羅できてないです
- 誤りや古い情報が含まれている可能性があります。正確な仕様や最新のベストプラクティスは、必ず公式ドキュメントをご確認ください

👉 **[OutSystems Success Portal（公式）](https://success.outsystems.com/)**

本コンテンツを参照したことによるいかなる損害・トラブルについても、作者は責任を負いません。

---

## 何が学べるの？

| セクション | 内容 |
|---|---|
| Architecture Rules | O11の4層モデル・ODCのApp/Library分割・循環参照の禁忌 |
| Performance | Aggregate最適化・BPT非同期設計 |
| Security | Expand Inline と EncodeSql()・SQLインジェクション対策 |
| Coding Conventions | 公開アクションのDescription記述・命名規則 |
| UI/UX | Web Block再利用・Live Style Guide・Forge利用戦略 |
| Testing | テストピラミッド・BDDFramework・3 Amigosセッション |
| CI/CD & Governance | LifeTime / ODC Pipeline・AI Mentor Studio |
| Operations | ログ・監視・スケーリング設計 |
| 用語集 | O11 vs ODC 比較・実務でよく使う用語を網羅 |

---

## 使い方

サーバー不要の静的HTML/CSS/JSです。クローンして `index.html` をブラウザで開くだけ。

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
open index.html
```

GitHub Pagesで公開する場合は `Settings > Pages` からブランチを指定するだけです。

---

## クイズ問題を追加するには

`questions.js` の `questionsData` 配列に以下の形式で追加してPRを送ってください。

```javascript
{
    topic: "カテゴリ（例：Security）",
    question: "問題文",
    codeSnippet: "コードブロック（不要なら null）",
    choices: ["Aの選択肢", "Bの選択肢", "Cの選択肢", "Dの選択肢"],
    correctAnswer: 2, // 正解のインデックス（0=A, 1=B, 2=C...）
    explanation: "なぜそれがベストプラクティスなのかの解説",
    sourceUrl: "参考になる Success Portal の URL"
}
```

---

## ライセンス

MIT License — 自由に使ってください。ただし上記の免責事項はご理解の上でどうぞ。
