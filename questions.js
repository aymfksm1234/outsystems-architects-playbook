/**
 * DevQuest: OutSystems Best Practice Interactive
 * Quiz Data Store
 */

const questionsData = [
    {
        topic: "Performance & Data Fetching",
        question: "Aggregateを使用して全レコードではなく先頭の10件だけを取得したい場合、パフォーマンスとリソース消費の最適化のために行うべき[最も正しい]アプローチはどれですか？",
        codeSnippet: null,
        choices: [
            "Max. Recordsプロパティに「10」を設定する。",
            "AggregateをListFilterで全件処理し、最初の10件を抽出する。",
            "StartIndexに10を設定し、オンデマンドで取得する。",
            "Advanced SQLを使用して 'WHERE ROWNUM <= 10' を記述する。"
        ],
        correctAnswer: 0,
        explanation: "Aggregateの「Max. Records」プロパティに値を設定すると、OutSystemsのプラットフォームは自動的にSQLクエリのフェッチ件数（TOPやLIMIT）を生成時最適化します。メモリとデータベースの負荷を最小限に抑えるベストプラクティスです。",
        sourceUrl: "https://success.outsystems.com/Documentation/Best_Practices/Performance_and_Monitoring/Performance_Best_Practices_-_Queries"
    },
    {
        topic: "Security",
        question: "Advanced SQLにおいて、動的な検索条件（IN句のリストや動的カラムなど）を実現するため `Expand Inline` を有効化しました。SQLインジェクションを防ぐための必須の対策は何ですか？",
        codeSnippet: "SELECT {User}.[Id], {User}.[Name]\nFROM {User}\nWHERE {User}.[Name] IN (@NameList) /* @NameList has Expand Inline = Yes */",
        choices: [
            "入力変数 @NameList の Data Type を Text ではなく Identifier に変更する。",
            "HTML Sanitizer Forgeコンポーネントで入力をクレンジングする。",
            "事前に EncodeSql() 関数を使用して、ユーザー入力文字列をサニタイズ（エスケープ）してから変数に渡す。",
            "RoleをAdministratorに限定し、一般ユーザーは実行不能にする。"
        ],
        correctAnswer: 2,
        explanation: "Expand Inlineプロパティを「Yes」に設定した場合、プラットフォームは標準のパラメータ化クエリによる防御を行いません。そのため、動的に文字列を埋め込む際は、必ず `EncodeSql()` 関数（Sanitization API）を使用してシングルクォートなどをエスケープし、SQLインジェクションを防ぐ必要があります。",
        sourceUrl: "https://success.outsystems.com/Documentation/Best_Practices/Security/Building_dynamic_SQL_statements_the_right_way"
    },
    {
        topic: "Architecture Canvas (O11 / ODC Principles)",
        question: "アーキテクチャ・キャンバスにおける依存関係の3つの基本ルールのうち、アンチパターン（違反）となるものはどれですか？",
        codeSnippet: null,
        choices: [
            "End-UserモジュールがCoreモジュールを参照する。",
            "Coreモジュール同士が互いに直接参照し合う（循環参照）。",
            "CoreモジュールがFoundationモジュールを参照する。",
            "End-Userモジュール群が、共通のブランディング・テーマを含むFoundationモジュールを参照する。"
        ],
        correctAnswer: 1,
        explanation: "キャンバスの基本ルールとして「No circular dependencies（循環参照の禁止）」があります。また、「上位レイヤーモジュールへの参照禁止（No upward references）」「Side referencesの制限」も重要です。循環参照はパブリッシュの遅延やランタイムエラーの温床となります。",
        sourceUrl: "https://success.outsystems.com/Documentation/Best_Practices/Architecture/Validating_your_application_architecture"
    },
    {
        topic: "UI / UX Reusability",
        question: "同じUIパターン（例：社員のプロフィールカードとアイコン）を複数の画面で使い回すことにしました。保守性を高める最も適切な実装方法はどれですか？",
        codeSnippet: null,
        choices: [
            "各画面で同じUIウィジェット群をCopy & Pasteする。",
            "プロフィール表示用のスクリーンを作成し、IFRAMEウィジェットで各画面に埋め込む。",
            "入力パラメータ（EmployeeId等）を持つWeb Block (または ODC Block) を作成し、必要な画面に配置する。",
            "CSSだけで見た目を統一し、データ取得ロジックは各画面のPreparation(OnInitialize)で個別に書く。"
        ],
        correctAnswer: 2,
        explanation: "「Block（Web Block）」は、UIとロジック（データ取得・イベント通知など）をカプセル化し、複数の画面で再利用するためのOutSystemsの基本要素です。これにより、DRY原則（Don't Repeat Yourself）を守り、修正時の工数を劇的に減らすことができます。",
        sourceUrl: "https://success.outsystems.com/Documentation/11/Developing_an_Application/Design_UI/Reuse_UI/Blocks"
    },
    {
        topic: "Performance (BPT / Events)",
        question: "ユーザーが注文処理（Order）を確定した際、時間のかかる2つの処理（PDF帳票の生成と外部APIでの決済確定）を実行する必要があります。画面の待ち時間を減らす（UX向上）ための最良のアプローチは？",
        codeSnippet: null,
        choices: [
            "Screen Action(Client Action)内で、同期的に両方のServer Actionを続けて呼び出す。",
            "Process (BPT)イベントをトリガーし、非同期でPDF生成と決済をバックグラウンド処理する。",
            "Session変数にフラグを立てておき、ユーザーが次の画面に遷移した直後にTimerを起動する。",
            "JavaScriptの setTimeout() でServer Action呼び出しを遅延させる。"
        ],
        correctAnswer: 1,
        explanation: "時間のかかる、かつ即時性を厳密に要求されない重い処理は、BPT（Business Process Technology）やLight BPTを使って非同期のプロセス・イベントとして切り離すことで、ユーザーへのレスポンスを素早く返し、タイムアウトを防ぐことができます。（ODCでもEventとTimerが類似の役割を果たします。）",
        sourceUrl: "https://success.outsystems.com/Documentation/Best_Practices/Performance_and_Monitoring/Performance_Best_Practices_-_Logic"
    },
    {
        topic: "Coding Standards",
        question: "保守性を高めるため、他のモジュール・アプリへ公開（Public = Yes）する「Server Action」に対して、必ず行うべき[最も重要視される]ドキュメント化のルールはどれですか？",
        codeSnippet: null,
        choices: [
            "Outputパラメータを必ず1つ以上設定する。",
            "すべてのInputパラメータの「Is Mandatory」をNoにして柔軟性を持たせる。",
            "Descriptionプロパティに、アクションの目的と使い方を必ず記述する。",
            "アクション名に必ず「Public_」というプレフィックスを付ける。"
        ],
        correctAnswer: 2,
        explanation: "公開設定された要素の「Description（説明）」プロパティは、他チームが「Manage Dependencies（依存関係の管理）」ダイアログを通じて利用モジュールを探す際に、プロンプトのヘルプドキュメントとして表示されます。これを記述することで実装時の使い方での迷いを減らし、他チームへの問い合わせコストを削減できます。",
        sourceUrl: "https://success.outsystems.com/Documentation/Best_Practices/Development_Guidelines/OutSystems_Coding_Conventions"
    }
];
