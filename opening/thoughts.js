// One idea per entry. Each translation uses the same topic and explicit
// line breaks so the text clears the hand-drawn sides of the bubble.
const bearThoughts = [
  {
    zh: ['想读得快一点？','读文字的时候，我顺手','记下图片的位置。'],
    en: ['My shortcut? I read','text and image positions','in a single pass.'],
    ja: ['速く読むコツ？','文字と画像の位置を','一度に読み取るよ。']
  },
  {
    zh: ['整页 OCR 挺占内存。','默认一次最多','处理 4 页就好。'],
    en: ['Full-page OCR eats RAM.','By default I do at most','four pages at a time.'],
    ja: ['OCR はメモリを使うね。','初期設定では一度に','最大 4 ページまでだよ。']
  },
  {
    zh: ['没有表题？','我找找网格线，','再看哪几列对得齐。'],
    en: ['No table caption?','I look for grid lines','and cells that line up.'],
    ja: ['表に題名がない？','罫線とセルの並びを','見てみよう。']
  },
  {
    zh: ['两幅图挨得好近！','先看哪条图注','只可能配一张图。'],
    en: ['Which caption goes','where? I start with one','that fits just one image.'],
    ja: ['どっちの図の説明？','候補が一つしかない','説明から合わせよう。']
  },
  {
    zh: ['伪代码缩进几格？','我先绕过行号，','再看指令从哪儿开始。'],
    en: ['Pseudocode indents?','I skip the line number','and find the first word.'],
    ja: ['疑似コードの字下げは？','行番号を飛ばして','命令の先頭を探すよ。']
  },
  {
    zh: ['看到 References 了！','这节的条目得跟','正文分开放。'],
    en: ['A References heading!','I keep those entries','apart from the body.'],
    ja: ['References を発見！','この節の文献は','本文と分けておこう。']
  },
  {
    zh: ['作者名旁的小数字','可不能丢！还得靠它','找到对应的机构呢。'],
    en: ['That tiny number by','an author’s name links','them to an affiliation.'],
    ja: ['著者名の横の小さな数字、','所属先と照らし合わせる','大事な手がかりだよ。']
  },
  {
    zh: ['两栏靠得这么近，','要是横着读，','可就串行啦！'],
    en: ['Two columns? I’ll read','down the left one before','I hop over to the right.'],
    ja: ['二段組みだね。','左の段を読み終えてから','右の段に移るよ。']
  },
  {
    zh: ['这行字又出现了！','每页都在最上面，','会不会是页眉呢？'],
    en: ['That line again?','Same spot at the top…','Could it be a header?'],
    ja: ['また同じ行だ。','毎ページの上にあるし、','ヘッダーかな？']
  },
  {
    zh: ['扫描页上找不到文字？','让 Mac 在本地','做一次 OCR 吧。'],
    en: ['No text layer on','this scan? Time to run','OCR right on this Mac.'],
    ja: ['スキャン画像だけ？','この Mac で OCR を','試してみよう。']
  },
  {
    zh: ['一个表头跨了三列？','我在 Markdown 里用','HTML 保留合并单元格。'],
    en: ['One header, three columns.','A little HTML keeps them','together in Markdown.'],
    ja: ['見出しが 3 列にまたがる！','Markdown に HTML を','入れて結合を残そう。']
  },
  // Local v0.1.9 measurements in docs/benchmark.md and the README.
  {
    zh: ['在 M2 Pro 上，','FedBAT 的 22 页转 JSON','中位耗时 0.389 秒！'],
    en: ['FedBAT to JSON on M2 Pro','took a median of 0.389 s','for all 22 pages!'],
    ja: ['M2 Pro で FedBAT の','全 22 ページを JSON に。','中央値は 0.389 秒！']
  },
  {
    zh: ['数字有没有读错？','FedBAT 表 1 里抽查的','12 个数都对上了！'],
    en: ['Did I read that right?','All 12 values checked in','FedBAT Table 1 matched!'],
    ja: ['数字は合ってるかな？','FedBAT の表 1 で調べた','12 個は全部一致！']
  },
  {
    zh: ['并行读会有差别吗？','测了 117 页，JSON','一个字节都没变！'],
    en: ['Parallel or serial?','Same JSON, byte for byte,','on all 117 test pages!'],
    ja: ['並列で読んでも同じ？','試した 117 ページでは','JSON がバイト単位で一致！']
  }
];
