const fs = require('fs');
const path = require('path');

/**
 * Usage:
 *   node scripts/export_docx.js <input.json> <output.docx>
 *
 * input.json schema:
 * {
 *   "title": "主标题",
 *   "lead": "导语正文",
 *   "sections": [
 *     {
 *       "heading": "小标题",
 *       "paragraphs": ["段落1", "段落2"],
 *       "image": { "path": "path/to/img.jpg", "caption": "图1 说明" } // optional
 *     }
 *   ]
 * }
 */
function main() {
  const [, , inputPath, outputPath] = process.argv;
  if (!inputPath || !outputPath) {
    console.error('Usage: node scripts/export_docx.js <input.json> <output.docx>');
    process.exit(1);
  }

  let docx;
  try {
    docx = require('docx');
  } catch {
    console.error('Missing "docx" package. Run `npm install` in the skill directory first.');
    process.exit(1);
  }

  const { Document, Packer, Paragraph, TextRun, ImageRun, AlignmentType } = docx;
  const data = JSON.parse(fs.readFileSync(inputPath, 'utf8'));

  const getImageSize = (buf, ext) => {
    if (ext === 'png') {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    }
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xff) break;
      const marker = buf[i + 1];
      if (marker >= 0xc0 && marker <= 0xc3) {
        return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
      }
      i += 2 + buf.readUInt16BE(i + 2);
    }
    return { width: 1080, height: 720 };
  };

  const pText = (text) =>
    new Paragraph({
      spacing: { after: 180, line: 360 },
      indent: { firstLine: 420 },
      children: [new TextRun({ text, font: '微软雅黑', size: 22, color: '222222' })],
    });

  const pHeading = (text) =>
    new Paragraph({
      spacing: { before: 280, after: 140 },
      children: [new TextRun({ text, font: '微软雅黑', size: 26, bold: true, color: '1A365D' })],
    });

  const children = [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 320 },
      children: [new TextRun({ text: data.title, font: '微软雅黑', size: 34, bold: true, color: '1A365D' })],
    }),
    pText(data.lead),
  ];

  for (const sec of data.sections || []) {
    if (sec.heading) children.push(pHeading(sec.heading));
    for (const p of sec.paragraphs || []) {
      children.push(pText(p));
    }
    if (sec.image && sec.image.path && fs.existsSync(sec.image.path)) {
      const buf = fs.readFileSync(sec.image.path);
      const rawExt = path.extname(sec.image.path).toLowerCase().replace('.', '');
      const type = rawExt === 'png' ? 'png' : 'jpg';
      const size = getImageSize(buf, type);
      const targetW = 520;
      const targetH = Math.round((targetW * size.height) / size.width);
      children.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 160, after: 80 },
          children: [new ImageRun({ data: buf, transformation: { width: targetW, height: targetH }, type })],
        })
      );
      if (sec.image.caption) {
        children.push(
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 220 },
            children: [new TextRun({ text: sec.image.caption, font: '微软雅黑', size: 18, color: '666666' })],
          })
        );
      }
    }
  }

  const doc = new Document({
    sections: [
      {
        properties: { page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
        children,
      },
    ],
  });

  Packer.toBuffer(doc).then((buf) => {
    fs.writeFileSync(outputPath, buf);
    console.log('Exported:', outputPath, 'bytes:', buf.length);
  });
}

main();
