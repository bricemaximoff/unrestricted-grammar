/* ================= EDIT THIS BLOCK ================= */
const SITE_CONFIG = {
  defaultLang: "en",                              // "en" or "id"
  youtubeUrl: "PASTE_YOUR_YOUTUBE_LINK_HERE",     // watch?v=ID, youtu.be/ID or shorts/ID
  student: {
    name: "Andi Ahmad Zaidun Dhiyaulhaq",
    nim: "D121251001",
    className: "Class A",
    studyProgram: "Informatics Engineering",
    university: "Universitas Hasanuddin",
    course: "Formal Language and Automata Theory",
    project: "Unrestricted Grammar"
  }
};
/* =================================================== */

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const m = (x) => `<code>${x}</code>`;
const mb = (x) => `<div class="math">${x}</div>`;

/* ---------- Bilingual content ---------- */
const L = {
en: {
  nav: ["Home","Overview","Chomsky Hierarchy","Production Rules","Turing Machine","Video","About","Quiz"],
  heroTag: "FORMAL LANGUAGE & AUTOMATA THEORY", heroTitle: "Unrestricted Grammar",
  heroSub: "Understanding Type-0 Grammar in the Chomsky Hierarchy.",
  heroBody: `<p>Unrestricted Grammar, also known as <b>Type-0 Grammar</b> or <b>Phrase-Structure Grammar</b>, is the most general grammar type in the Chomsky Hierarchy. It generates languages through production rules with very few structural restrictions.</p><p>Technically, it is equivalent in expressive power to <b>Turing Machines</b>, which makes it central to theoretical computer science.</p>`,
  btnExplore: "Explore the concepts", btnWatch: "Watch the video",
  h2: "What is Unrestricted Grammar?", h2chars: "Important characteristics",
  s2: `<h3>A. Definition</h3><p>An unrestricted grammar is a formal grammar that generates strings by applying production rules. It is "unrestricted" because, compared with Type-1, Type-2 and Type-3 grammars, its rules have almost no structural restrictions. This does <b>not</b> mean anything goes: the left-hand side must be non-empty and contain at least one nonterminal.</p>
  <h3>B. Formal definition</h3>${mb("G = (N, Σ, P, S)")}<ul><li>${m("N")}: finite set of nonterminal symbols (can be rewritten).</li><li>${m("Σ")}: finite set of terminal symbols (appear in final strings).</li><li>${m("P")}: finite set of production rules.</li><li>${m("S ∈ N")}: the start symbol.</li></ul><p>${m("V = N ∪ Σ")} is the complete grammar alphabet.</p>
  <h3>C. General production rule</h3>${mb("α → β")}<p>${m("α ∈ V⁺")} and α contains at least one nonterminal; ${m("β ∈ V*")}. Here α is the left-hand side (non-empty, may have several symbols) and β the right-hand side (terminals, nonterminals, both, or the empty string ε).</p>
  <h3>D. Valid and invalid rules</h3>`,
  s2chars: `<ol><li>The left-hand side may contain several symbols.</li><li>The left-hand side must contain at least one nonterminal.</li><li>The right-hand side may be any finite sequence of grammar symbols.</li><li>Rules may increase string length.</li><li>Rules may decrease string length.</li><li>Rules may preserve string length.</li><li>Rules may produce the empty string.</li><li>The generated languages are exactly the <b>recursively enumerable</b> languages.</li></ol>`,
  rules: [
    ["AB → c", 1, "The left-hand side has two nonterminals (A and B); the right-hand side is one terminal. Valid Type-0 rule."],
    ["A → ε", 1, "A nonterminal may be rewritten as the empty string."],
    ["ab → c", 0, "The left-hand side has only terminals and no nonterminal."],
    ["ε → A", 0, "The left-hand side is empty, which is not permitted."]],
  valid: "VALID", invalid: "INVALID",
  h3: "Chomsky Hierarchy", h3tbl: "Comparison table",
  s3: `<p>This section answers: <i>how does Unrestricted Grammar differ from the other three grammar types?</i> Noam Chomsky classified grammars by the restrictions on their production rules; more restrictions mean less expressive power.</p>${mb("Type 3 ⊆ Type 2 ⊆ Type 1 ⊆ Type 0")}<p>Select a type below.</p>`,
  types: [
    `<h3>Type 3 — Regular Grammar</h3><p>The most restricted type. Right-linear rules: ${m("A → aB")}, ${m("A → a")}. (Left-linear grammars are an alternative convention, but never mix both in one grammar.) The left-hand side is exactly one nonterminal.</p><p>Example language: ${m("{aᵐbⁿ | m, n ≥ 0}")}.</p><p><b>Automaton:</b> Finite Automaton (DFA/NFA). It reads the input symbol by symbol and changes state via its transition function, with a finite number of states and no stack.</p>`,
    `<h3>Type 2 — Context-Free Grammar</h3><p>A single nonterminal is replaced regardless of context: ${m("A → γ")}, γ any string of terminals and nonterminals (possibly ε). Example: ${m("S → aSb")}, ${m("S → ε")} generates ${m("{aⁿbⁿ | n ≥ 0}")}: ε, ab, aabb, aaabbb.</p><p><b>Automaton:</b> Pushdown Automaton (PDA): a finite automaton plus a stack. For aⁿbⁿ, push a symbol per a and pop one per b; the stack provides the counting memory a finite automaton lacks.</p>`,
    `<h3>Type 1 — Context-Sensitive Grammar</h3><p>Replacement depends on context: ${m("uAv → uγv")}, γ non-empty; the context u, v is unchanged. Equivalently, rules are non-contracting (|α| ≤ |β|), with the usual exception ${m("S → ε")} when S never appears on a right-hand side. Illustration: ${m("aA → ab")} (A becomes b when preceded by a).</p><p>Example language: ${m("{aⁿbⁿcⁿ | n ≥ 1}")}.</p><p><b>Automaton:</b> Linear Bounded Automaton (LBA): a Turing Machine whose usable tape is bounded linearly by the input length.</p>`,
    `<h3>Type 0 — Unrestricted Grammar</h3><p>Rules ${m("α → β")}: the left-hand side is non-empty and contains at least one nonterminal; the right-hand side is any finite string, including ε. Example: ${m("AB → c")} replaces two symbols by one, shrinking the string, which Type 1 forbids.</p><p>Rules may increase, preserve or decrease length. Generated languages: recursively enumerable.</p><p><b>Automaton:</b> Turing Machine.</p>`],
  tbl: `<table><tr><th>Feature</th><th>Type 3</th><th>Type 2</th><th>Type 1</th><th>Type 0</th></tr>
  <tr><td>Grammar</td><td>Regular</td><td>Context-Free</td><td>Context-Sensitive</td><td>Unrestricted</td></tr>
  <tr><td>Production rule</td><td>A → aB / A → a</td><td>A → γ</td><td>uAv → uγv</td><td>α → β</td></tr>
  <tr><td>Main restriction</td><td>Linear form</td><td>Single nonterminal on LHS</td><td>Non-contracting</td><td>LHS contains ≥1 nonterminal</td></tr>
  <tr><td>Automaton</td><td>FA</td><td>PDA</td><td>LBA</td><td>TM</td></tr>
  <tr><td>Memory</td><td>Finite states</td><td>Stack</td><td>Bounded tape</td><td>General-purpose tape</td></tr>
  <tr><td>Language example</td><td>aᵐbⁿ</td><td>aⁿbⁿ</td><td>aⁿbⁿcⁿ</td><td>Recursively enumerable</td></tr></table>`,
  s3end: `${mb("L(Type 3) ⊊ L(Type 2) ⊊ L(Type 1) ⊊ L(Type 0)")}<ul><li>Every regular language is context-free.</li><li>Every context-free language is context-sensitive.</li><li>Every context-sensitive language is recursively enumerable.</li><li>The reverse inclusions do not hold in general.</li></ul><div class="call"><b>Grammar vs. language.</b> A grammar's type is determined by its production rules, not only by the language it generates. A Type-0 grammar may well generate a regular language.</div><div class="call"><b>Advanced.</b> The halting problem language is recursively enumerable but undecidable, showing Type-0 languages are not confined to the context-sensitive (decidable) ones.</div>`,
  h4: "How Production Rules Work",
  s4: `<h3>A. Definition</h3><p>A production rule says how a sequence of symbols may be replaced by another. It applies when α occurs as a substring of the current sentential form:</p>${mb("uαv ⇒ uβv")}<p>u is what precedes α, v what follows, β is the replacement. ${m("⇒")} is one derivation step; ${m("⇒*")} is zero or more steps.</p>
  <h3>B. Step-by-step example</h3><p>${m("N = {S, A, B}")}, ${m("Σ = {x, c, y}")}, start symbol S, and ${m("P = { S → xABy, AB → c }")}.</p><ol><li>Start with ${m("S")}; apply ${m("S → xABy")} to get ${m("xABy")}.</li><li>Find the substring ${m("AB")}; apply ${m("AB → c")} to get ${m("xcy")}.</li></ol>${mb("S ⇒ xABy ⇒ xcy")}<h3>C. Why is it unrestricted?</h3><p>${m("AB → c")} has two symbols on the left and shortens the string. However, the language here is just ${m("{xcy}")}, which a more restricted grammar could also generate: classification belongs to the rule structure, not only to the language's complexity.</p><h3>D. Interactive simulator</h3>`,
  s4end: `<h3>E. The generated language</h3>${mb("L(G) = {w ∈ Σ* | S ⇒* w}")}<ul><li><b>Sentential form:</b> may contain terminals and nonterminals.</li><li><b>Sentence:</b> contains only terminals.</li><li><b>Language:</b> the set of all sentences derivable from S.</li></ul>`,
  sim: {form:"Current sentential form", rule:"Applied rule", start:"Start symbol", next:"Next", prev:"Previous", reset:"Reset", all:"Show all steps", final:"Final terminal string", step:"Step"},
  h5: "Turing Machines and Recognition",
  s5: `<div class="call"><b>YES.</b> Type-0 Grammar is equivalent in computational power to a Turing Machine, and Turing Machines recognize exactly the recursively enumerable languages.</div>
  <h3>A. Definition</h3><p>A Turing Machine is an abstract model of computation introduced by Alan Turing, with four parts:</p><ul><li><b>Tape:</b> unbounded row of cells, each holding a symbol; it is the machine's memory. The input is written first; unused cells are blank.</li><li><b>Read/write head:</b> reads the current cell, writes a symbol, and moves left or right (some conventions allow staying).</li><li><b>Finite control:</b> stores the current state and, from state and scanned symbol, decides the action.</li><li><b>Transition function</b> (below).</li></ul>
  ${mb("M = (Q, Σ, Γ, δ, q₀, q_accept, q_reject)")}<ul><li>Q: finite set of states; Σ: input alphabet; Γ: tape alphabet (Σ ⊂ Γ, includes blank).</li><li>q₀: initial state; q_accept, q_reject: accepting and rejecting states.</li></ul>${mb("δ: Q × Γ → Q × Γ × {L, R}")}<p>δ gives the next state, the symbol to write and the head direction.</p>
  <h3>B. How a TM recognizes a language</h3><ol><li>The input is placed on the tape.</li><li>The head starts at the first symbol, in state q₀.</li><li>The control applies δ repeatedly, changing the configuration.</li><li>Entering q_accept: the input is accepted.</li><li>Entering q_reject: the input is rejected.</li><li>Otherwise it may run forever without halting.</li></ol>
  <h3>C. Grammar ⇔ Turing Machine</h3>${mb("Type-0 Grammar ⇔ Turing Machine, L(G) = L(M)")}<p>A grammar <i>generates</i> strings; a Turing Machine <i>recognizes</i> them. The equivalence says TMs recognize exactly the languages of unrestricted grammars.</p>
  <h3>D. The recognition construction</h3><p>Given G and input w, a TM systematically enumerates derivations from S, exploring finite derivation sequences fairly so every finite derivation is eventually considered. If it finds ${m("S ⇒* w")} with w all terminals, it accepts.</p><ul><li><b>Case 1: w ∈ L(G).</b> A derivation exists and is eventually found: accept.</li><li><b>Case 2: w ∉ L(G).</b> No derivation exists; the machine may search forever and is not guaranteed to halt.</li></ul><p>Hence Type-0 languages are called recursively enumerable, or semi-decidable.</p>
  <h3>E. Recognizer vs. decider</h3><p>A <b>recognizer</b> accepts every string in the language but may loop on strings outside it. A <b>decider</b> always halts, accepting or rejecting every input. Not every recursively enumerable language is decidable.</p><h3>F. Guided demonstration</h3>`,
  tm: {warn:"Illustrative recognizer for the example grammar (S ⇒ xABy ⇒ xcy), input xcy. It is NOT a universal Type-0 decision procedure: a general recognizer may never halt on non-members.", state:"State", read:"Read", write:"Write", move:"Move", next:"Next", reset:"Reset", acc:"ACCEPTED: xcy ∈ L(G)", cfg:"Configuration", note:["Start: input written on tape, head on first cell.","Checks that the first terminal x matches the derivation prefix.","Checks c, the result of applying AB → c.","Checks y, the suffix; S ⇒ xABy ⇒ xcy fits.","Blank reached: the whole input is consumed."]},
  s5end: `<p>Tape cells, head position, current state, read/write action, movement and acceptance are shown above.</p>`,
  h6: "Video Explanation", vid: {label:"VIDEO LESSON", title:"Understanding Unrestricted Grammar", desc:"A video explanation of Type-0 grammar, its production rules and the Turing Machine connection.", btn:"Watch on YouTube", none:"Video link not configured yet", off:"Coming soon"},
  h7: "About the Author", au: {label:"STUDENT PROJECT", fields:["Full Name","Student ID (NIM)","Class","Study Program","University","Course","Project"], desc:"Educational website on Unrestricted Grammar for the Formal Language & Automata Theory course."},
  h8: "Quiz", quiz: {q:"Question", of:"of", next:"Next", finish:"See result", right:"Correct! ", wrong:"Incorrect. ", score:"Your score", correct:"Correct", incorrect:"Incorrect", restart:"Restart"},
  h9: "Glossary", h10: "References",
  refs: `<ol><li>Chomsky, N. (1956). Three models for the description of language. <i>IRE Transactions on Information Theory</i>, 2(3), 113–124.</li><li>Sipser, M. <i>Introduction to the Theory of Computation</i> (3rd ed.). Cengage Learning, 2012.</li><li>Hopcroft, J. E., Motwani, R., &amp; Ullman, J. D. <i>Introduction to Automata Theory, Languages, and Computation</i> (3rd ed.). Pearson, 2006.</li><li>Linz, P. <i>An Introduction to Formal Languages and Automata</i> (6th ed.). Jones &amp; Bartlett Learning, 2016.</li></ol><p>These cover the Chomsky Hierarchy, grammars, production rules, Turing Machines, recursively enumerable languages and decidability.</p>`,
  foot: "All rights reserved.", top: "Back to top"
},
id: {
  nav: ["Beranda","Ikhtisar","Hierarki Chomsky","Aturan Produksi","Mesin Turing","Video","Tentang","Kuis"],
  heroTag: "TEORI BAHASA FORMAL & AUTOMATA", heroTitle: "Tata Bahasa Tak Terbatas",
  heroSub: "Memahami Tata Bahasa Tipe-0 (Unrestricted Grammar) dalam Hierarki Chomsky.",
  heroBody: `<p>Tata Bahasa Tak Terbatas (Unrestricted Grammar), juga disebut <b>Tata Bahasa Tipe-0</b> atau <b>Phrase-Structure Grammar</b>, adalah jenis tata bahasa paling umum dalam Hierarki Chomsky. Tata bahasa ini menghasilkan bahasa melalui aturan produksi dengan batasan struktural yang sangat sedikit.</p><p>Secara teknis, daya ekspresinya setara dengan <b>Mesin Turing (Turing Machine)</b>, sehingga sangat penting dalam ilmu komputer teoretis.</p>`,
  btnExplore: "Jelajahi konsep", btnWatch: "Tonton video",
  h2: "Apa itu Tata Bahasa Tak Terbatas?", h2chars: "Karakteristik penting",
  s2: `<h3>A. Definisi</h3><p>Tata bahasa tak terbatas adalah tata bahasa formal yang menghasilkan string dengan menerapkan aturan produksi. Disebut "tak terbatas" karena dibandingkan dengan Tipe-1, Tipe-2, dan Tipe-3, aturannya hampir tidak memiliki batasan struktural. Ini <b>tidak</b> berarti segalanya boleh: sisi kiri harus tidak kosong dan memuat setidaknya satu nonterminal.</p>
  <h3>B. Definisi formal</h3>${mb("G = (N, Σ, P, S)")}<ul><li>${m("N")}: himpunan berhingga simbol nonterminal (dapat ditulis ulang).</li><li>${m("Σ")}: himpunan berhingga simbol terminal (muncul pada string akhir).</li><li>${m("P")}: himpunan berhingga aturan produksi (Production Rules).</li><li>${m("S ∈ N")}: simbol awal (start symbol).</li></ul><p>${m("V = N ∪ Σ")} adalah alfabet lengkap tata bahasa.</p>
  <h3>C. Aturan produksi umum</h3>${mb("α → β")}<p>${m("α ∈ V⁺")} dan α memuat setidaknya satu nonterminal; ${m("β ∈ V*")}. α adalah sisi kiri (tidak kosong, boleh banyak simbol) dan β sisi kanan (terminal, nonterminal, keduanya, atau string kosong ε).</p>
  <h3>D. Contoh aturan valid dan tidak valid</h3>`,
  s2chars: `<ol><li>Sisi kiri boleh memuat banyak simbol.</li><li>Sisi kiri harus memuat setidaknya satu nonterminal.</li><li>Sisi kanan boleh berupa barisan berhingga simbol tata bahasa apa pun.</li><li>Aturan dapat memperpanjang string.</li><li>Aturan dapat memperpendek string.</li><li>Aturan dapat mempertahankan panjang string.</li><li>Aturan dapat menghasilkan string kosong.</li><li>Bahasa yang dihasilkan tepat berupa Bahasa yang Dapat Dikenali Secara Rekursif (Recursively Enumerable Language).</li></ol>`,
  rules: [
    ["AB → c", 1, "Sisi kiri memuat dua nonterminal (A dan B); sisi kanan satu terminal. Aturan Tipe-0 yang valid."],
    ["A → ε", 1, "Sebuah nonterminal boleh ditulis ulang menjadi string kosong."],
    ["ab → c", 0, "Sisi kiri hanya berisi terminal dan tidak ada nonterminal."],
    ["ε → A", 0, "Sisi kiri kosong, hal ini tidak diperbolehkan."]],
  valid: "VALID", invalid: "TIDAK VALID",
  h3: "Hierarki Chomsky", h3tbl: "Tabel perbandingan",
  s3: `<p>Bagian ini menjawab: <i>apa perbedaan Tata Bahasa Tak Terbatas dengan tiga tata bahasa lainnya?</i> Noam Chomsky mengklasifikasikan tata bahasa berdasarkan batasan aturan produksinya; semakin banyak batasan, semakin kecil daya ekspresinya.</p>${mb("Type 3 ⊆ Type 2 ⊆ Type 1 ⊆ Type 0")}<p>Pilih sebuah tipe di bawah.</p>`,
  types: [
    `<h3>Tipe 3 — Tata Bahasa Reguler (Regular Grammar)</h3><p>Tipe paling terbatas. Aturan right-linear: ${m("A → aB")}, ${m("A → a")}. (Left-linear adalah konvensi alternatif, tetapi keduanya tidak boleh dicampur dalam satu tata bahasa.) Sisi kiri tepat satu nonterminal.</p><p>Contoh bahasa: ${m("{aᵐbⁿ | m, n ≥ 0}")}.</p><p><b>Automaton:</b> Automata Berhingga (Finite Automaton, DFA/NFA). Mesin membaca input simbol demi simbol dan berpindah state melalui fungsi transisi, dengan jumlah state berhingga dan tanpa stack.</p>`,
    `<h3>Tipe 2 — Tata Bahasa Bebas Konteks (Context-Free Grammar)</h3><p>Satu nonterminal diganti tanpa bergantung konteks: ${m("A → γ")}, γ string terminal dan nonterminal apa pun (boleh ε). Contoh: ${m("S → aSb")}, ${m("S → ε")} menghasilkan ${m("{aⁿbⁿ | n ≥ 0}")}: ε, ab, aabb, aaabbb.</p><p><b>Automaton:</b> Automata Tumpukan (Pushdown Automaton, PDA): automata berhingga ditambah stack. Untuk aⁿbⁿ, push satu simbol per a dan pop satu per b; stack menyediakan memori penghitung yang tidak dimiliki automata berhingga.</p>`,
    `<h3>Tipe 1 — Tata Bahasa Peka Konteks (Context-Sensitive Grammar)</h3><p>Penggantian bergantung pada konteks: ${m("uAv → uγv")}, γ tidak kosong; konteks u, v tidak berubah. Secara ekuivalen, aturan bersifat non-contracting (|α| ≤ |β|), dengan pengecualian lazim ${m("S → ε")} bila S tidak muncul di sisi kanan mana pun. Ilustrasi: ${m("aA → ab")} (A menjadi b bila didahului a).</p><p>Contoh bahasa: ${m("{aⁿbⁿcⁿ | n ≥ 1}")}.</p><p><b>Automaton:</b> Linear Bounded Automaton (LBA): Mesin Turing dengan pita yang dapat dipakai dibatasi secara linear oleh panjang input.</p>`,
    `<h3>Tipe 0 — Tata Bahasa Tak Terbatas (Unrestricted Grammar)</h3><p>Aturan ${m("α → β")}: sisi kiri tidak kosong dan memuat setidaknya satu nonterminal; sisi kanan string berhingga apa pun, termasuk ε. Contoh: ${m("AB → c")} mengganti dua simbol dengan satu sehingga string memendek, yang dilarang pada Tipe 1.</p><p>Aturan boleh memperpanjang, mempertahankan, atau memperpendek string. Bahasa yang dihasilkan: rekursif enumerable.</p><p><b>Automaton:</b> Mesin Turing (Turing Machine).</p>`],
  tbl: `<table><tr><th>Fitur</th><th>Tipe 3</th><th>Tipe 2</th><th>Tipe 1</th><th>Tipe 0</th></tr>
  <tr><td>Tata bahasa</td><td>Reguler</td><td>Bebas Konteks</td><td>Peka Konteks</td><td>Tak Terbatas</td></tr>
  <tr><td>Aturan produksi</td><td>A → aB / A → a</td><td>A → γ</td><td>uAv → uγv</td><td>α → β</td></tr>
  <tr><td>Batasan utama</td><td>Bentuk linear</td><td>Satu nonterminal di sisi kiri</td><td>Non-contracting</td><td>Sisi kiri memuat ≥1 nonterminal</td></tr>
  <tr><td>Automaton</td><td>FA</td><td>PDA</td><td>LBA</td><td>TM</td></tr>
  <tr><td>Memori</td><td>State berhingga</td><td>Stack</td><td>Pita terbatas</td><td>Pita serba guna</td></tr>
  <tr><td>Contoh bahasa</td><td>aᵐbⁿ</td><td>aⁿbⁿ</td><td>aⁿbⁿcⁿ</td><td>Rekursif enumerable</td></tr></table>`,
  s3end: `${mb("L(Type 3) ⊊ L(Type 2) ⊊ L(Type 1) ⊊ L(Type 0)")}<ul><li>Setiap bahasa reguler adalah bebas konteks.</li><li>Setiap bahasa bebas konteks adalah peka konteks.</li><li>Setiap bahasa peka konteks adalah rekursif enumerable.</li><li>Kebalikannya secara umum tidak berlaku.</li></ul><div class="call"><b>Tata bahasa vs. bahasa.</b> Tipe suatu tata bahasa ditentukan oleh aturan produksinya, bukan hanya bahasa yang dihasilkannya. Tata bahasa Tipe-0 bisa saja menghasilkan bahasa reguler.</div><div class="call"><b>Lanjutan.</b> Bahasa masalah berhenti (halting problem) adalah rekursif enumerable tetapi tak dapat diputuskan (undecidable), sehingga bahasa Tipe-0 tidak terbatas pada bahasa peka konteks (yang decidable).</div>`,
  h4: "Cara Kerja Aturan Produksi",
  s4: `<h3>A. Definisi</h3><p>Aturan produksi menyatakan bagaimana suatu barisan simbol dapat diganti dengan barisan simbol lain. Aturan berlaku bila α muncul sebagai substring dari bentuk kalimat (sentential form) saat ini:</p>${mb("uαv ⇒ uβv")}<p>u adalah bagian sebelum α, v bagian sesudahnya, β string pengganti. ${m("⇒")} adalah satu langkah derivasi; ${m("⇒*")} adalah nol atau lebih langkah.</p>
  <h3>B. Contoh langkah demi langkah</h3><p>${m("N = {S, A, B}")}, ${m("Σ = {x, c, y}")}, simbol awal S, dan ${m("P = { S → xABy, AB → c }")}.</p><ol><li>Mulai dari ${m("S")}; terapkan ${m("S → xABy")} menjadi ${m("xABy")}.</li><li>Cari substring ${m("AB")}; terapkan ${m("AB → c")} menjadi ${m("xcy")}.</li></ol>${mb("S ⇒ xABy ⇒ xcy")}<h3>C. Mengapa tak terbatas?</h3><p>${m("AB → c")} memiliki dua simbol di sisi kiri dan memperpendek string. Namun bahasa pada contoh ini hanya ${m("{xcy}")}, yang juga dapat dihasilkan tata bahasa lebih terbatas: klasifikasi melekat pada struktur aturan, bukan semata kompleksitas bahasanya.</p><h3>D. Simulator interaktif</h3>`,
  s4end: `<h3>E. Bahasa yang dihasilkan</h3>${mb("L(G) = {w ∈ Σ* | S ⇒* w}")}<ul><li><b>Bentuk kalimat (sentential form):</b> boleh memuat terminal dan nonterminal.</li><li><b>Kalimat (sentence):</b> hanya berisi terminal.</li><li><b>Bahasa:</b> himpunan semua kalimat yang dapat diturunkan dari S.</li></ul>`,
  sim: {form:"Bentuk kalimat saat ini", rule:"Aturan yang diterapkan", start:"Simbol awal", next:"Berikutnya", prev:"Sebelumnya", reset:"Atur ulang", all:"Tampilkan semua langkah", final:"String terminal akhir", step:"Langkah"},
  h5: "Mesin Turing dan Pengenalan Bahasa",
  s5: `<div class="call"><b>YA.</b> Tata Bahasa Tipe-0 setara dalam daya komputasi dengan Mesin Turing (Turing Machine), dan Mesin Turing mengenali tepat bahasa rekursif enumerable.</div>
  <h3>A. Definisi</h3><p>Mesin Turing adalah model abstrak komputasi yang diperkenalkan Alan Turing, dengan empat bagian:</p><ul><li><b>Pita (tape):</b> deretan sel tak terbatas, tiap sel menyimpan satu simbol; inilah memori mesin. Input ditulis lebih dulu; sel tak terpakai berisi blank.</li><li><b>Kepala baca/tulis:</b> membaca sel saat ini, menulis simbol, dan bergerak ke kiri atau kanan (beberapa konvensi mengizinkan diam).</li><li><b>Kendali berhingga (finite control):</b> menyimpan state saat ini dan, dari state serta simbol terbaca, menentukan aksi.</li><li><b>Fungsi transisi</b> (di bawah).</li></ul>
  ${mb("M = (Q, Σ, Γ, δ, q₀, q_accept, q_reject)")}<ul><li>Q: himpunan state berhingga; Σ: alfabet input; Γ: alfabet pita (Σ ⊂ Γ, memuat blank).</li><li>q₀: state awal; q_accept, q_reject: state menerima dan menolak.</li></ul>${mb("δ: Q × Γ → Q × Γ × {L, R}")}<p>δ menentukan state berikutnya, simbol yang ditulis, dan arah gerak kepala.</p>
  <h3>B. Cara Mesin Turing mengenali bahasa</h3><ol><li>Input diletakkan pada pita.</li><li>Kepala mulai di simbol pertama pada state q₀.</li><li>Kendali menerapkan δ berulang kali sehingga konfigurasi berubah.</li><li>Masuk q_accept: input diterima.</li><li>Masuk q_reject: input ditolak.</li><li>Jika tidak, mesin bisa berjalan selamanya tanpa berhenti.</li></ol>
  <h3>C. Tata Bahasa ⇔ Mesin Turing</h3>${mb("Type-0 Grammar ⇔ Turing Machine, L(G) = L(M)")}<p>Tata bahasa <i>menghasilkan</i> string; Mesin Turing <i>mengenali</i> string. Kesetaraan ini berarti Mesin Turing mengenali tepat bahasa dari tata bahasa tak terbatas.</p>
  <h3>D. Konstruksi pengenalan</h3><p>Diberikan G dan input w, Mesin Turing menyebutkan derivasi dari S secara sistematis dan adil sehingga setiap derivasi berhingga akhirnya diperiksa. Jika ditemukan ${m("S ⇒* w")} dengan w seluruhnya terminal, mesin menerima.</p><ul><li><b>Kasus 1: w ∈ L(G).</b> Derivasi ada dan akhirnya ditemukan: diterima.</li><li><b>Kasus 2: w ∉ L(G).</b> Tidak ada derivasi; mesin dapat mencari tanpa henti dan tidak dijamin berhenti.</li></ul><p>Karena itu bahasa Tipe-0 disebut rekursif enumerable atau semi-decidable.</p>
  <h3>E. Recognizer vs. decider</h3><p><b>Recognizer</b> menerima setiap string dalam bahasa tetapi dapat berputar tanpa henti pada string di luar bahasa. <b>Decider</b> selalu berhenti, menerima atau menolak setiap input. Tidak setiap bahasa rekursif enumerable dapat diputuskan (decidable).</p><h3>F. Demonstrasi terpandu</h3>`,
  tm: {warn:"Recognizer ilustratif untuk tata bahasa contoh (S ⇒ xABy ⇒ xcy), input xcy. Ini BUKAN prosedur keputusan Tipe-0 yang universal: recognizer umum mungkin tidak pernah berhenti pada string bukan anggota.", state:"State", read:"Baca", write:"Tulis", move:"Gerak", next:"Berikutnya", reset:"Atur ulang", acc:"DITERIMA: xcy ∈ L(G)", cfg:"Konfigurasi", note:["Awal: input tertulis di pita, kepala di sel pertama.","Memeriksa terminal pertama x sesuai awalan derivasi.","Memeriksa c, hasil penerapan AB → c.","Memeriksa y, akhiran; S ⇒ xABy ⇒ xcy cocok.","Blank tercapai: seluruh input telah dibaca."]},
  s5end: `<p>Sel pita, posisi kepala, state saat ini, aksi baca/tulis, arah gerak, dan hasil penerimaan ditampilkan di atas.</p>`,
  h6: "Video Penjelasan", vid: {label:"VIDEO PEMBELAJARAN", title:"Understanding Unrestricted Grammar", desc:"Video penjelasan tata bahasa Tipe-0, aturan produksinya, dan kaitannya dengan Mesin Turing.", btn:"Tonton di YouTube", none:"Tautan video belum diatur", off:"Segera hadir"},
  h7: "Tentang Penulis", au: {label:"PROYEK MAHASISWA", fields:["Nama Lengkap","NIM","Kelas","Program Studi","Universitas","Mata Kuliah","Proyek"], desc:"Situs edukasi tentang Tata Bahasa Tak Terbatas untuk mata kuliah Teori Bahasa Formal & Automata."},
  h8: "Kuis", quiz: {q:"Soal", of:"dari", next:"Berikutnya", finish:"Lihat hasil", right:"Benar! ", wrong:"Salah. ", score:"Skor Anda", correct:"Benar", incorrect:"Salah", restart:"Ulangi"},
  h9: "Glosarium", h10: "Referensi",
  refs: `<ol><li>Chomsky, N. (1956). Three models for the description of language. <i>IRE Transactions on Information Theory</i>, 2(3), 113–124.</li><li>Sipser, M. <i>Introduction to the Theory of Computation</i> (edisi ke-3). Cengage Learning, 2012.</li><li>Hopcroft, J. E., Motwani, R., &amp; Ullman, J. D. <i>Introduction to Automata Theory, Languages, and Computation</i> (edisi ke-3). Pearson, 2006.</li><li>Linz, P. <i>An Introduction to Formal Languages and Automata</i> (edisi ke-6). Jones &amp; Bartlett Learning, 2016.</li></ol><p>Buku-buku ini mencakup Hierarki Chomsky, tata bahasa, aturan produksi, Mesin Turing, bahasa rekursif enumerable, dan decidability.</p>`,
  foot: "Hak cipta dilindungi.", top: "Kembali ke atas"
}};

/* ---------- Quiz: a = index of correct option ---------- */
const QUIZ = [
 {a:1,en:["Which statement best describes an Unrestricted Grammar?","One whose rules have a single nonterminal on the left","A Type-0 grammar: rules α → β where α is non-empty with at least one nonterminal and β ∈ V*","One that generates only finite languages","One with no start symbol","Correct: Type-0 rules only require a non-empty left side containing a nonterminal."],
  id:["Pernyataan mana yang paling tepat tentang Tata Bahasa Tak Terbatas?","Aturannya memiliki satu nonterminal di sisi kiri","Tata bahasa Tipe-0: aturan α → β dengan α tidak kosong dan memuat minimal satu nonterminal, β ∈ V*","Hanya menghasilkan bahasa berhingga","Tidak memiliki simbol awal","Benar: aturan Tipe-0 hanya mensyaratkan sisi kiri tidak kosong yang memuat nonterminal."]},
 {a:2,en:["In G = (N, Σ, P, S), what is P?","The set of terminal symbols","The start symbol","The finite set of production rules","The set of machine states","P is the finite set of production rules."],
  id:["Pada G = (N, Σ, P, S), apa itu P?","Himpunan simbol terminal","Simbol awal","Himpunan berhingga aturan produksi","Himpunan state mesin","P adalah himpunan berhingga aturan produksi."]},
 {a:1,en:["What must the left-hand side of a Type-0 rule contain?","Only terminals","At least one nonterminal","Exactly one nonterminal","It may be empty","The left side must be non-empty and contain at least one nonterminal; it may have several symbols."],
  id:["Apa yang harus dimuat sisi kiri aturan Tipe-0?","Hanya terminal","Minimal satu nonterminal","Tepat satu nonterminal","Boleh kosong","Sisi kiri harus tidak kosong dan memuat minimal satu nonterminal; boleh banyak simbol."]},
 {a:2,en:["Which is a valid Type-0 production rule?","ab → c (a, b terminals)","ε → A","AB → c","None of these","AB → c has nonterminals on the left, so it is valid. The others have no nonterminal or an empty left side."],
  id:["Manakah aturan produksi Tipe-0 yang valid?","ab → c (a, b terminal)","ε → A","AB → c","Tidak ada","AB → c memiliki nonterminal di sisi kiri sehingga valid. Lainnya tanpa nonterminal atau sisi kiri kosong."]},
 {a:3,en:["Which inclusion chain is correct?","L(Type 0) ⊊ L(Type 1) ⊊ L(Type 2) ⊊ L(Type 3)","L(Type 1) ⊊ L(Type 3) ⊊ L(Type 2) ⊊ L(Type 0)","All four classes are equal","L(Type 3) ⊊ L(Type 2) ⊊ L(Type 1) ⊊ L(Type 0)","Each more restricted class is properly contained in the next, up to Type 0."],
  id:["Rantai inklusi mana yang benar?","L(Type 0) ⊊ L(Type 1) ⊊ L(Type 2) ⊊ L(Type 3)","L(Type 1) ⊊ L(Type 3) ⊊ L(Type 2) ⊊ L(Type 0)","Keempat kelas sama","L(Type 3) ⊊ L(Type 2) ⊊ L(Type 1) ⊊ L(Type 0)","Kelas yang lebih terbatas termuat sejati dalam kelas berikutnya hingga Tipe 0."]},
 {a:2,en:["Which automaton corresponds to Type 1 (context-sensitive) languages?","Finite Automaton","Pushdown Automaton","Linear Bounded Automaton","Turing Machine","Type 1 ↔ LBA; Type 3 ↔ FA; Type 2 ↔ PDA; Type 0 ↔ TM."],
  id:["Automaton mana yang berkorespondensi dengan bahasa Tipe 1 (peka konteks)?","Automata Berhingga","Automata Tumpukan","Linear Bounded Automaton","Mesin Turing","Tipe 1 ↔ LBA; Tipe 3 ↔ FA; Tipe 2 ↔ PDA; Tipe 0 ↔ TM."]},
 {a:0,en:["With P = {S → xABy, AB → c}, which string is derived from S?","xcy","xABy","xAcy","xcxy","S ⇒ xABy ⇒ xcy."],
  id:["Dengan P = {S → xABy, AB → c}, string mana yang diturunkan dari S?","xcy","xABy","xAcy","xcxy","S ⇒ xABy ⇒ xcy."]},
 {a:1,en:["Which lists the components of a Turing Machine?","A stack, an input buffer and a queue","A tape, a read/write head, a finite control and a transition function","Only a finite set of states","Two stacks and a counter","A TM has a tape, a head, a finite control and δ."],
  id:["Manakah daftar komponen Mesin Turing?","Stack, buffer input, dan antrean","Pita, kepala baca/tulis, kendali berhingga, dan fungsi transisi","Hanya himpunan state berhingga","Dua stack dan sebuah penghitung","Mesin Turing memiliki pita, kepala, kendali berhingga, dan δ."]},
 {a:2,en:["What does it mean that a language is recursively enumerable?","Some TM halts on every input and decides it","It is context-free","Some TM accepts exactly its strings, but may loop on non-members","It is finite","A recognizer exists, but halting on non-members is not guaranteed."],
  id:["Apa arti bahasa rekursif enumerable?","Ada Mesin Turing yang selalu berhenti dan memutuskannya","Bahasa tersebut bebas konteks","Ada Mesin Turing yang menerima tepat string anggotanya, tetapi dapat berputar pada bukan anggota","Bahasa tersebut berhingga","Recognizer ada, tetapi tidak dijamin berhenti pada bukan anggota."]},
 {a:3,en:["What distinguishes a decider from a recognizer?","A decider uses a stack","A decider has no tape","A recognizer always halts","A decider halts on every input, accepting or rejecting","Not every recursively enumerable language is decidable."],
  id:["Apa pembeda decider dari recognizer?","Decider memakai stack","Decider tidak punya pita","Recognizer selalu berhenti","Decider berhenti pada setiap input, menerima atau menolak","Tidak setiap bahasa rekursif enumerable dapat diputuskan."]}
];

const GLOSS = {
 en: [["Terminal","A symbol that appears in final strings and cannot be rewritten."],["Nonterminal","A symbol that can be rewritten by production rules."],["Production Rule","A rule α → β replacing a substring α with β."],["Derivation","A sequence of steps ⇒ applying production rules."],["Sentential Form","Any string of terminals and nonterminals derivable from S."],["Formal Language","A set of strings over an alphabet."],["Chomsky Hierarchy","Classification of grammars into Types 0–3 by rule restrictions."],["Finite Automaton","Machine with finitely many states and no auxiliary memory; recognizes regular languages."],["Pushdown Automaton","Finite automaton with a stack; recognizes context-free languages."],["Linear Bounded Automaton","Turing Machine restricted to tape linear in input length; recognizes context-sensitive languages."],["Turing Machine","Model with an unbounded tape, head, finite control and transition function."],["Recursively Enumerable Language","Language accepted by some Turing Machine; exactly the Type-0 languages."],["Decidable Language","Language for which a Turing Machine halts on every input with the correct answer."]],
 id: [["Terminal","Simbol yang muncul pada string akhir dan tidak dapat ditulis ulang."],["Nonterminal","Simbol yang dapat ditulis ulang oleh aturan produksi."],["Aturan Produksi (Production Rule)","Aturan α → β yang mengganti substring α dengan β."],["Derivasi (Derivation)","Barisan langkah ⇒ yang menerapkan aturan produksi."],["Bentuk Kalimat (Sentential Form)","String terminal dan nonterminal apa pun yang dapat diturunkan dari S."],["Bahasa Formal (Formal Language)","Himpunan string atas suatu alfabet."],["Hierarki Chomsky","Klasifikasi tata bahasa menjadi Tipe 0–3 berdasarkan batasan aturan."],["Automata Berhingga (Finite Automaton)","Mesin dengan state berhingga tanpa memori tambahan; mengenali bahasa reguler."],["Automata Tumpukan (Pushdown Automaton)","Automata berhingga dengan stack; mengenali bahasa bebas konteks."],["Linear Bounded Automaton","Mesin Turing dengan pita linear terhadap panjang input; mengenali bahasa peka konteks."],["Mesin Turing (Turing Machine)","Model dengan pita tak terbatas, kepala, kendali berhingga, dan fungsi transisi."],["Bahasa yang Dapat Dikenali Secara Rekursif (Recursively Enumerable Language)","Bahasa yang diterima suatu Mesin Turing; tepat bahasa Tipe-0."],["Bahasa Decidable (Decidable Language)","Bahasa yang Mesin Turing-nya selalu berhenti pada setiap input dengan jawaban benar."]]
};

/* ---------- State ---------- */
let lang = localStorage.getItem("lang") || SITE_CONFIG.defaultLang;
if (!L[lang]) lang = "en";
let typeIdx = 3, simStep = 0, tmStep = 0, qi = 0, qAns = [];
const SIM = [["S", "", 0, 1], ["xABy", "S → xABy", 0, 4], ["xcy", "AB → c", 1, 1]];
const TM = [["q0","x","q1","R"],["q1","c","q2","R"],["q2","y","q3","R"],["q3","␣","q_accept","—"]];
const TAPE = ["x","c","y","␣","␣"];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---------- Renderers ---------- */
function renderTypes() {
  const names = ["Type 3","Type 2","Type 1","Type 0"];
  $("#typeTabs").innerHTML = names.map((n, i) => `<button role="tab" aria-selected="${i === typeIdx}" class="${i === typeIdx ? "on" : ""}" data-t="${i}">${n}</button>`).join("");
  $("#typeBody").innerHTML = L[lang].types[typeIdx];
  $$("#typeTabs button").forEach((b) => b.onclick = () => { typeIdx = +b.dataset.t; renderTypes(); });
}
function renderRules() {
  $("#ruleCards").innerHTML = L[lang].rules.map(([r, ok, e]) => `<div class="card"><span class="badge ${ok ? "ok" : "no"}">${ok ? L[lang].valid : L[lang].invalid}</span><p class="mono" style="font-size:1.4rem;margin:.4em 0">${r}</p><p>${e}</p></div>`).join("");
}
function renderSim() {
  const t = L[lang].sim, [f, r, s, n] = SIM[simStep];
  const form = simStep === 0 ? `<mark>${f}</mark>` : esc(f.slice(0, s)) + `<mark>${esc(f.slice(s, s + n))}</mark>` + esc(f.slice(s + n));
  const all = SIM.map((x, i) => `${i ? "⇒ " : ""}${x[0]}`).join(" ");
  $("#sim").innerHTML = `<p>${t.step} ${simStep} / ${SIM.length - 1}</p><p>${t.form}:</p><div class="form">${form}</div>
  <p>${t.rule}: <code>${r || t.start + ": S"}</code></p>
  <div class="row"><button id="sPrev" ${simStep === 0 ? "disabled" : ""}>${t.prev}</button><button id="sNext" ${simStep === 2 ? "disabled" : ""}>${t.next}</button><button id="sReset">${t.reset}</button><button id="sAll">${t.all}</button></div>
  <p id="sOut">${simStep === 2 ? `${t.final}: <code>xcy</code>` : ""}</p>`;
  $("#sPrev").onclick = () => { simStep--; renderSim(); };
  $("#sNext").onclick = () => { simStep++; renderSim(); };
  $("#sReset").onclick = () => { simStep = 0; renderSim(); };
  $("#sAll").onclick = () => { simStep = 2; renderSim(); $("#sOut").innerHTML = `<code>${all}</code><br>${t.final}: <code>xcy</code>`; };
}
function renderTM() {
  const t = L[lang].tm, done = tmStep >= TM.length, cur = TM[Math.min(tmStep, TM.length - 1)];
  const head = done ? 3 : tmStep, state = done ? "q_accept" : cur[0];
  $("#tmDemo").innerHTML = `<div class="call">${t.warn}</div>
  <div class="tape" aria-label="tape">${TAPE.map((c, i) => `<div class="cell ${i === head ? "h" : ""}">${c}</div>`).join("")}</div><br>
  <p>${t.state}: <code>${state}</code> ${done ? "" : `| ${t.read}: <code>${cur[1]}</code> | ${t.write}: <code>${cur[1]}</code> | ${t.move}: <code>${cur[3]}</code> | δ(${cur[0]}, ${cur[1]}) = (${cur[2]}, ${cur[1]}, ${cur[3]})`}</p>
  <p>${t.note[Math.min(tmStep, 4)]}</p>${done ? `<p><span class="badge ok">${t.acc}</span></p>` : ""}
  <div class="row"><button id="tNext" ${done ? "disabled" : ""}>${t.next}</button><button id="tReset">${t.reset}</button></div>`;
  $("#tNext").onclick = () => { tmStep++; renderTM(); };
  $("#tReset").onclick = () => { tmStep = 0; renderTM(); };
}
function ytId(u) {
  try {
    const x = new URL(u), h = x.hostname.replace(/^(www|m)\./, ""); let id = null;
    if (h === "youtu.be") id = x.pathname.split("/")[1];
    else if (h === "youtube.com") {
      if (x.pathname === "/watch") id = x.searchParams.get("v");
      else if (x.pathname.startsWith("/shorts/")) id = x.pathname.split("/")[2];
    }
    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch (e) { return null; }
}
function renderVideo() {
  const v = L[lang].vid, id = ytId(SITE_CONFIG.youtubeUrl), url = id ? SITE_CONFIG.youtubeUrl : null;
  const inner = `${id ? `<img src="https://img.youtube.com/vi/${id}/hqdefault.jpg" alt="${v.title}" loading="lazy">` : `<div class="ph">${v.none}</div>`}<span class="play" aria-hidden="true">▶</span>`;
  const thumb = url ? `<a class="thumb" href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${v.btn}">${inner}</a>` : `<div class="thumb" aria-label="${v.none}">${inner}</div>`;
  const btn = url ? `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${v.btn} ↗</a>` : `<span class="btn off">${v.off}</span>`;
  $("#videoBox").innerHTML = `<div class="card">${thumb}<p class="tag" style="margin-top:16px">${v.label}</p><h3 style="margin-top:.4em">${v.title}</h3><p>${v.desc}</p>${btn}</div>`;
}
function renderAuthor() {
  const a = L[lang].au, s = SITE_CONFIG.student;
  const vals = [s.name, s.nim, s.className, s.studyProgram, s.university, s.course, s.project];
  const ini = (s.name || "?").split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  $("#authorBox").innerHTML = `<div class="card prof"><div class="avatar" aria-hidden="true">${esc(ini)}</div><div style="flex:1;min-width:240px"><p class="tag">${a.label}</p><h3 style="margin-top:.3em">${esc(s.name)}</h3><dl>${a.fields.map((f, i) => `<dt>${f}</dt><dd>${esc(vals[i])}</dd>`).join("")}</dl><p>${a.desc}</p></div></div>`;
}
function renderQuiz() {
  const t = L[lang].quiz, box = $("#quizBox");
  if (qi >= QUIZ.length) {
    const ok = qAns.filter((x, i) => x === QUIZ[i].a).length;
    box.innerHTML = `<h3 style="margin-top:0">${t.score}: ${ok} / ${QUIZ.length}</h3><p>${t.correct}: ${ok} | ${t.incorrect}: ${QUIZ.length - ok}</p><button id="qRe">${t.restart}</button>`;
    $("#qRe").onclick = () => { qi = 0; qAns = []; renderQuiz(); };
    return;
  }
  const q = QUIZ[qi][lang], ans = qAns[qi];
  box.innerHTML = `<p class="mono">${t.q} ${qi + 1} ${t.of} ${QUIZ.length}</p><h3 style="margin-top:0">${q[0]}</h3>` +
    [1, 2, 3, 4].map((k) => {
      const i = k - 1, cls = ans === undefined ? "" : i === QUIZ[qi].a ? "right" : i === ans ? "wrong" : "";
      return `<button class="opt ${cls}" data-i="${i}" ${ans !== undefined ? "disabled" : ""}>${String.fromCharCode(65 + i)}. ${q[k]}</button>`;
    }).join("") +
    (ans !== undefined ? `<div class="call"><b>${ans === QUIZ[qi].a ? t.right : t.wrong}</b>${q[5]}</div><button id="qNext">${qi === QUIZ.length - 1 ? t.finish : t.next}</button>` : "");
  $$("#quizBox .opt").forEach((b) => b.onclick = () => { qAns[qi] = +b.dataset.i; renderQuiz(); });
  if (ans !== undefined) $("#qNext").onclick = () => { qi++; renderQuiz(); };
}
function renderGloss() {
  $("#glossBox").innerHTML = GLOSS[lang].map(([t, d]) => `<details><summary>${t}</summary><p>${d}</p></details>`).join("");
}
function renderFooter() {
  const s = SITE_CONFIG.student, id = ytId(SITE_CONFIG.youtubeUrl), T = L[lang];
  $("#footer").innerHTML = `<p><b>${T.heroTitle}</b> · Formal Language &amp; Automata Theory</p>
  <p>${T.nav.map((n, i) => `<a href="#${["home","overview","hierarchy","rules","tm","video","about","quiz"][i]}">${n}</a>`).join("")}</p>
  <p>${esc(s.name)} · ${esc(s.nim)} · ${esc(s.className)} · ${esc(s.studyProgram)} · ${esc(s.university)}</p>
  ${id ? `<p><a href="${esc(SITE_CONFIG.youtubeUrl)}" target="_blank" rel="noopener noreferrer">YouTube ↗</a></p>` : ""}
  <p>© ${new Date().getFullYear()} ${esc(s.name)}. ${T.foot}</p>`;
}

/* ---------- Language + init ---------- */
const IDS = ["home","overview","hierarchy","rules","tm","video","about","quiz"];
function applyLang() {
  const T = L[lang];
  document.documentElement.lang = lang;
  $$("[data-k]").forEach((el) => { if (T[el.dataset.k] !== undefined) el.innerHTML = T[el.dataset.k]; });
  $("#menu").innerHTML = T.nav.map((n, i) => `<a href="#${IDS[i]}">${n}</a>`).join("");
  $$("#menu a").forEach((a) => a.onclick = () => $("#menu").classList.remove("open"));
  $$(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  $("#toTop").setAttribute("aria-label", T.top);
  renderTypes(); renderRules(); renderSim(); renderTM(); renderVideo(); renderAuthor(); renderQuiz(); renderGloss(); renderFooter();
  observe();
}
function observe() {
  const links = $$("#menu a");
  if (window._io) window._io.disconnect();
  window._io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  IDS.forEach((i) => window._io.observe(document.getElementById(i)));
}
$$(".lang button").forEach((b) => b.onclick = () => { lang = b.dataset.lang; localStorage.setItem("lang", lang); applyLang(); });
$("#menuBtn").onclick = () => { const o = $("#menu").classList.toggle("open"); $("#menuBtn").setAttribute("aria-expanded", o); };
$("#toTop").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
addEventListener("scroll", () => {
  const h = document.documentElement, p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
  $("#progress").style.width = (p * 100) + "%";
  $("#toTop").style.display = h.scrollTop > 600 ? "block" : "none";
}, { passive: true });
applyLang();
