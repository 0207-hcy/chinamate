from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.shared import Inches, Mm, Pt, RGBColor
from PIL import Image


VISUALS = Path(__file__).resolve().parent
DESTINATION = VISUALS.parent / '华伴 ChinaMate 页面视觉稿 V1.docx'
SCREENS = [
    ('首页：已生成计划', '查看抵达倒计时、准备进度和建议优先处理的任务。'),
    ('建档 1：选择语言', '选择界面语言，查看三步建档进度。'),
    ('建档 2：来源信息', '填写国籍、申请地和学习阶段。'),
    ('建档 3：目的地与日期', '确认城市、学校和预计抵达日期，生成准备计划。'),
    ('任务列表', '按状态浏览准备事项，查看任务步骤或办理方式。'),
    ('任务详情：办理步骤', '核对适用条件和准备清单，再查看办理方式。'),
    ('独立 AI 助手', '通过悬浮按钮打开助手，沿用当前任务的上下文。'),
    ('我的', '查看个人资料、任务进度及常用设置。'),
    ('个人资料', '编辑来华资料和抵达日期。'),
    ('设置与数据管理', '管理界面语言、站内提醒和本地资料。'),
    ('通知中心', '查看未读提醒并进入关联任务。'),
    ('探索中国', '按生活场景浏览饮食、出行和实用中文。'),
    ('探索详情：点餐场景', '查看菜品示例，学习点餐表达或展示给店员。'),
    ('证据库', '查看来源摘要与核验状态，区分社区经验和学校信息。'),
    ('独立中文教学', '查看中文、拼音、释义和分句提示。'),
    ('探索详情：出行与目的地', '查看示意路线和目的地卡片，准备问路表达。'),
    ('首页：首次访问', '了解计划覆盖的事项，开始建档。'),
    ('弹层：办理方式预览', '查看目的机构、准备事项和未来办理入口。'),
    ('任务详情：高风险待确认', '识别缺少的信息，补充后再判断适用性。'),
    ('展示卡：给店员看', '放大显示可直接出示的中文表达。'),
    ('弹层：完成确认', '核对完成标准，由用户确认任务状态。'),
    ('异常状态：建档断网', '保留建档资料，提示恢复连接后重试。'),
]


def style_text(document, name, size, color, *, bold=False, before=0, after=0):
    style = document.styles[name]
    style.font.name = 'Calibri'
    style.font.size = Pt(size)
    style.font.bold = bold
    style.font.color.rgb = RGBColor.from_string(color)
    fonts = style.element.get_or_add_rPr().rFonts
    fonts.set(qn('w:eastAsia'), 'Microsoft YaHei')
    for attribute in ('asciiTheme', 'hAnsiTheme', 'eastAsiaTheme', 'cstheme'):
        fonts.attrib.pop(qn(f'w:{attribute}'), None)
    fmt = style.paragraph_format
    fmt.space_before = Pt(before)
    fmt.space_after = Pt(after)
    fmt.line_spacing = 1.10
    fmt.left_indent = Pt(0)
    fmt.right_indent = Pt(0)


def graphic(document, path, alt, width, height):
    with Image.open(path) as source:
        ratio = source.width / source.height
    placed_width = min(width, height * ratio)
    paragraph = document.add_paragraph()
    paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
    paragraph.paragraph_format.line_spacing = 1.0
    paragraph.paragraph_format.space_after = Pt(0)
    picture = paragraph.add_run().add_picture(str(path), width=Inches(placed_width))
    picture._inline.docPr.set('descr', alt)
    return paragraph


def build():
    document = Document()
    section = document.sections[0]
    section.page_width = Mm(210)
    section.page_height = Mm(297)
    section.left_margin = Mm(17)
    section.right_margin = Mm(17)
    section.top_margin = Mm(16)
    section.bottom_margin = Mm(14)
    document.core_properties.title = '华伴 ChinaMate 页面视觉稿'
    document.core_properties.subject = '页面冻结 v0.4 视觉评审'
    document.core_properties.author = 'ChinaMate 华伴'

    style_text(document, 'Normal', 11, '39574C', after=4)
    style_text(document, 'Title', 32, '153A30', bold=True, after=9)
    style_text(document, 'Subtitle', 12, '355A4D', after=11)
    style_text(document, 'Heading 1', 21, '153A30', bold=True, after=5)
    style_text(document, 'Caption', 10, '39574C', after=12)

    graphic(document, VISUALS / 'assets' / 'cm-logo.png', '华伴 CM 品牌标志', 1.0, 1.0)
    heading = document.add_paragraph('华伴 ChinaMate\n页面视觉稿', 'Title')
    heading.alignment = WD_ALIGN_PARAGRAPH.CENTER
    heading.paragraph_format.space_before = Pt(11)
    subtitle = document.add_paragraph('磨砂玻璃视觉方案　冻结稿 v0.4　22 个设计画面', 'Subtitle')
    subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
    graphic(document, VISUALS / 'overview.png', '首页、任务、探索、我的四个主页面总览', 6.9, 5.4)
    cover_note = document.add_paragraph('四个主页面采用英文界面，逐页标题使用中文。', 'Caption')
    cover_note.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cover_note.paragraph_format.space_before = Pt(8)
    scope = document.add_paragraph('画面包含演示数据。标有「未来实现功能」的外接能力为设计预览。')
    scope.alignment = WD_ALIGN_PARAGRAPH.CENTER

    paths = sorted((VISUALS / 'screens').glob('*.png'))
    assert len(paths) == len(SCREENS)
    for number, ((name, description), path) in enumerate(zip(SCREENS, paths), start=1):
        assert path.name.startswith(f'{number:02d}-'), path
        heading = document.add_paragraph(f'{number:02d}  {name}', 'Heading 1')
        heading.paragraph_format.page_break_before = True
        graphic(document, path, f'{name}的华伴手机页面视觉稿', 4.0, 8.80)
        caption = document.add_paragraph(description, 'Caption')
        caption.alignment = WD_ALIGN_PARAGRAPH.CENTER
        caption.paragraph_format.space_before = Pt(8)

    document.save(DESTINATION)
    verified = Document(DESTINATION)
    assert len(verified.inline_shapes) == 24
    assert sum(p.style.name == 'Heading 1' for p in verified.paragraphs) == 22
    print(DESTINATION)


if __name__ == '__main__':
    build()
