// Cerita Pendek Terbaik untuk Animasi AI — u-coral-stork-91
// Satu cerita orisinal berbahasa Indonesia, ditulis ke $MAKEFUN_OUTPUT_DIR/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const story = `Di ujung dermaga, Nara menyimpan suara-suara yang hilang di dalam toples kaca. Tawa kakek yang tertelan angin. Lagu nina bobo ibu yang jatuh dari jendela. Suara ombak pertama musim hujan. Setiap malam, Nara menempelkan telinganya ke toples-toples itu, mendengarkan kota kecilnya bernapas.

Suatu malam, laut mendadak bisu. Ombak datang tanpa suara. Nelayan-nelayan pulang dengan jala kosong dan wajah bingung, karena bahkan suara langkah mereka sendiri hilang ditelan kabut.

Nara tahu apa yang harus dilakukan. Ia memanjat mercusuar, membuka semua toples sekaligus, dan melemparkan isinya ke angin. Tawa, lagu, dan ombak berhamburan seperti kunang-kunang, kembali ke pemiliknya masing-masing.

Sejak malam itu, setiap suara di kota kecil itu terdengar sedikit lebih nyaring — dan setiap kali Nara membuka toples baru, ada saja suara yang pulang sendiri ke pemiliknya.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");
