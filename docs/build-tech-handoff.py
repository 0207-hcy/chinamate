import re
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Mm, Pt, RGBColor
from PIL import Image


ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / '03-技术交付解析.md'
OUTPUT = ROOT / '华伴 ChinaMate 技术交付解析 V1.docx'


def plain(text):
    text = re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', text)
    return text.replace('`', '').replace('**', '')


def set_font(style, size, color, bold=False):
    style.font.name = 'Calibri'
    style.font.size = Pt(size)
    style.font.color.rgb = RGBColor.from_string(color)
    style.font.bold = bold
    style.element.get_or_add_rPr().rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
    style.paragraph_format.line_spacing = 1.12
    style.paragraph_format.space_after = Pt(6)


def add_table(document, rows):
    table = document.add_table(rows=0, cols=len(rows[0]))
    table.style = 'Table Grid'
    for index, values in enumerate(rows):
        cells = table.add_row().cells
        for cell, value in zip(cells, values):
            p = cell.paragraphs[0]
            p.paragraph_format.space_after = Pt(4)
            p.paragraph_format.space_before = Pt(4)
            p.paragraph_format.line_spacing = 1.1
            run = p.add_run(plain(value))
            run.font.size = Pt(9)
            run.bold = index == 0
            cell.vertical_alignment = 0
            if index == 0:
                shade = OxmlElement('w:shd')
                shade.set(qn('w:fill'), 'E3EFE6')
                cell._tc.get_or_add_tcPr().append(shade)
        props = table.rows[-1]._tr.get_or_add_trPr()
        avoid_split = OxmlElement('w:cantSplit')
        props.append(avoid_split)
        if index == 0:
            props.append(OxmlElement('w:tblHeader'))
    document.add_paragraph().paragraph_format.space_after = Pt(0)


def build():
    document = Document()
    section = document.sections[0]
    section.page_width = Mm(210)
    section.page_height = Mm(297)
    section.left_margin = section.right_margin = Mm(18)
    section.top_margin = Mm(18)
    section.bottom_margin = Mm(16)
    section.header_distance = section.footer_distance = Mm(8)
    for name, size, bold in [('Normal', 10.5, False), ('Title', 25, True), ('Heading 1', 18, True), ('Heading 2', 13, True), ('Heading 3', 11, True)]:
        set_font(document.styles[name], size, '183D30', bold)
    for border in document.styles['Title'].element.xpath('./w:pPr/w:pBdr/w:bottom'):
        border.set(qn('w:val'), 'nil')
    header = section.header.paragraphs[0]
    header.text = 'ChinaMate 华伴　技术交付解析 V1'
    header.runs[0].font.size = Pt(8)
    footer = section.footer.paragraphs[0]
    footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
    footer.add_run('技术评审稿　')
    field = OxmlElement('w:fldSimple')
    field.set(qn('w:instr'), 'PAGE')
    footer._p.append(field)
    document.core_properties.title = '华伴 ChinaMate 技术交付解析 V1'
    document.core_properties.author = 'ChinaMate 华伴'

    lines = SOURCE.read_text(encoding='utf-8').splitlines()
    index = 0
    while index < len(lines):
        line = lines[index]
        if not line.strip():
            index += 1
            continue
        if line.startswith('|'):
            rows = []
            while index < len(lines) and lines[index].startswith('|'):
                values = [cell.strip() for cell in lines[index].strip().strip('|').split('|')]
                if not all(re.fullmatch(r':?-+:?', cell) for cell in values):
                    rows.append(values)
                index += 1
            add_table(document, rows)
            continue
        match = re.fullmatch(r'!\[([^\]]*)\]\(([^)]+)\)', line)
        if match:
            path = (ROOT / match.group(2)).resolve()
            with Image.open(path) as image:
                ratio = image.width / image.height
            paragraph = document.add_paragraph()
            paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
            picture = paragraph.add_run().add_picture(str(path), width=Inches(min(6.7, 3.0 * ratio)))
            picture._inline.docPr.set('descr', match.group(1))
        elif line.startswith('# '):
            document.add_paragraph(plain(line[2:]), 'Title')
        elif line.startswith('## '):
            p = document.add_paragraph(plain(line[3:]), 'Heading 1')
            p.paragraph_format.page_break_before = True
        elif line.startswith('### '):
            document.add_paragraph(plain(line[4:]), 'Heading 2')
        elif line.startswith('- '):
            document.add_paragraph(plain(line[2:]), 'List Bullet')
        elif re.match(r'^\d+\. ', line):
            document.add_paragraph(plain(re.sub(r'^\d+\. ', '', line)), 'List Number')
        else:
            document.add_paragraph(plain(line))
        index += 1
    # Keep the document title with the first section on the opening page.
    first = next(p for p in document.paragraphs if p.style.name == 'Heading 1')
    first.paragraph_format.page_break_before = False
    document.save(OUTPUT)
    check = Document(OUTPUT)
    assert len(check.tables) >= 10
    assert len(check.inline_shapes) == 3
    print(OUTPUT)
    print(f'{len(check.tables)} tables, {len(check.inline_shapes)} illustrations')


if __name__ == '__main__':
    build()
