import io
import shutil
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.platypus import Flowable, HRFlowable, Paragraph, SimpleDocTemplate

ROOT = Path(__file__).resolve().parent.parent
PDF_PATH = ROOT / "Jitendra_Resume.pdf"
DOCX_PATH = ROOT / "Jitendra_Resume.docx"
PUBLIC_DIR = ROOT / "public" / "documents"
PUBLIC_DIR.mkdir(parents=True, exist_ok=True)

# Executive Single-Page Palette: Dark Navy headings + Crisp Black body text
NAVY = "#163A5F"
BLACK = "#111111"
CHARCOAL = "#3A3A3A"
DIVIDER = "#163A5F"
GMAIL_RED = "#C5221F"
LINKEDIN_BLUE = "#0A66C2"
GITHUB_DARK = "#24292F"

RESUME_DATA = {
    "personal": {
        "fullName": "Jitendra Kumar Verma",
        "role": "Full-Stack Developer | Software Engineer",
        "phone": "+91-9113123082",
        "phoneHref": "tel:+919113123082",
        "email": "jvjitendra.work@gmail.com",
        "linkedinLabel": "LinkedIn",
        "linkedinUrl": "https://www.linkedin.com/in/jvjitendra",
        "githubLabel": "GitHub",
        "githubUrl": "https://github.com/jvjitendra",
        "portfolioLabel": "Portfolio",
        "portfolioUrl": "https://jitendra-kumar-verma-portfolio.vercel.app/",
        "location": "Chandigarh, India",
    },
    "summary": (
        "Computer Science & Engineering graduate (<b>B.E. CSE</b>, <b>Chandigarh University</b>, <b>2023–2026</b>) and <b>Full-Stack Developer Intern at Marvedge</b> "
        "with hands-on experience engineering deterministic developer tools, client-side WebAssembly media utilities, "
        "and scalable full-stack web applications. Proficient in Python, TypeScript, JavaScript, FastAPI, Flask, "
        "React, Node.js, and PostgreSQL, with a strong focus on automated testing, security headers, and clean architecture."
    ),
    "skills": [
        ("Programming Languages", "Python, TypeScript, JavaScript (ES6+), Java, C++, SQL"),
        ("Frontend Development", "React, Vite, Tailwind CSS, HTML5, CSS3, Web Workers, Canvas API, Web Audio API"),
        ("Backend Development & APIs", "FastAPI, Flask, Node.js, Express, REST APIs, SQLAlchemy, Pydantic"),
        ("Databases", "PostgreSQL, MySQL, SQLite"),
        ("AI & Intelligent Applications", "Google Gemini API, Groq API, AST Parsing, Prompt Orchestration"),
        ("Testing & Quality Assurance", "Pytest, Vitest (JSDOM & Node), Automated Verification Gates"),
        ("Developer Tools, Git & Deployment", "Git, GitHub, Docker, Postman, Vercel"),
        ("Security & Performance", "Content Security Policy (CSP nonce & strict-dynamic), JWT Auth, AES/Fernet Encryption, WebAssembly (FFmpeg.wasm)"),
    ],
    "experience": {
        "company": "Marvedge",
        "role": "Full-Stack Developer Intern",
        "period": "<b>November 2026 – Present</b>",
        "bullets": [
            "Individual Contributions — MP4 to GIF Converter & GIF Compressor: Engineered client-side media processing utilities using WebAssembly and Canvas APIs, achieving <b>450.4 KB → 61.2 KB</b> (<b>~86%</b> smaller) in sample compression benchmarks.",
            "Individual Contributions — Favicon Generator: Built an in-browser multi-size favicon synthesis tool with instant preview and clean asset packaging without server-side uploads.",
            "Shared & Team Contributions — Core & Testing: Collaborated on the shared video processing core, WebAssembly/FFmpeg.wasm worker lifecycle management, and automated Vitest (JSDOM & Node) test suites.",
            "Shared & Team Contributions — Security & Workflow: Contributed to Git/GitHub feature workflows and strict Content Security Policy (CSP nonce & strict-dynamic) privacy-first headers.",
        ],
    },
    "projects": [
        {
            "title": "DevPilot — Deterministic AI Developer Workspace & Verification Engine",
            "liveUrl": "https://dev-pilot-ten.vercel.app",
            "githubUrl": "https://github.com/jvjitendra/DevPilot",
            "stack": "Python, FastAPI, React, TypeScript, AST Parser, Pytest, AES/Fernet Encryption",
            "bullets": [
                "Architected a <b>9-stage</b> deterministic AI developer workspace that parses local repository ASTs and plans bounded code modifications.",
                "Integrated isolated Pytest verification gates and enforced human-in-the-loop approval before applying workspace patches.",
                "Secured local provider credentials using AES/Fernet symmetric encryption and structured FastAPI endpoints.",
            ],
        },
        {
            "title": "TaskFlow — High-Focus Task Lifecycle & Priority Management Platform",
            "liveUrl": "https://task-manager-frontend-tau-lemon.vercel.app",
            "githubUrl": "https://github.com/jvjitendra/task-manager",
            "stack": "React, Node.js, Express, PostgreSQL, JWT Auth, REST API",
            "bullets": [
                "Developed a decoupled full-stack task management platform with server-side password hashing and stateless JWT authentication.",
                "Designed relational PostgreSQL schemas for priority lanes, status transitions, and optimistic UI updates.",
            ],
        },
        {
            "title": "Vaani AI Workspace — Multi-Modal Thought Canvas & Conversational Intelligence",
            "liveUrl": "https://vaani-ai-workspace-frontend.vercel.app/",
            "githubUrl": "https://github.com/jvjitendra/vaani-ai-workspace",
            "stack": "React, JavaScript, Tailwind CSS, Web Audio API, Gemini API, Vite",
            "bullets": [
                "Created a responsive AI workspace featuring dynamic prompt orchestration modes (Plan, Learn, Build, Research).",
                "Implemented real-time voice input capture via Web Audio API and streaming token rendering for low-latency interaction.",
            ],
        },
        {
            "title": "AI-Driven ID Verification & Card Synthesis",
            "liveUrl": None,
            "githubUrl": None,
            "stack": "Python, Pillow (PIL), QR Code, Regex, Data Validation, CLI",
            "bullets": [
                "Engineered an offline identity credential synthesis engine generating <b>300 DPI</b> institutional ID cards with <b>regex-validated schemas</b>.",
                "Embedded high-density QR verification payloads for deterministic <b>offline verification</b> and credential inspection.",
            ],
        },
    ],
    "education": [
        "B.E. in Computer Science & Engineering (LEET) — <b>Chandigarh University</b>, Gharuan, Punjab (<b>2023–2026</b>) | <b>CGPA 7.32/10</b> | <b>Class Representative (4 semesters)</b>, <b>Top 10 in batch</b>, <b>Zero backlogs</b>.",
        "Diploma in Engineering — <b>Aryan Institute of Engineering & Technology (AIET)</b>, Bhubaneswar (<b>2020–2023</b>) | <b>71.81%</b> | <b>Class Representative (all 6 semesters)</b>, <b>Top 5 in batch</b>.",
        "Class X (CBSE) — <b>Bharat Singh Public School</b>, Bokaro, Jharkhand | <b>CGPA 8.2/10</b> | <b>Gandhi House Captain & Head</b>, <b>Top 5 (Class 6–10)</b>.",
    ],
    "certifications": [
        "<b>Cloud Computing (Elite)</b> — NPTEL, IIT Kharagpur",
        "<b>Foundation of Cloud IoT & Edge Machine Learning (Elite)</b> — NPTEL, IIT Kanpur",
        "<b>Internet of Things: Design Concepts and Use Cases</b> — NITTTR Chandigarh / SWAYAM",
        "<b>Databases & SQL for Data Science with Python (Honours)</b> — Coursera",
        "<b>Introduction to Databases</b> — Meta, Coursera",
        "<b>Programming for Everybody (Python)</b> — University of Michigan, Coursera",
    ],
    "languages": "Hindi (Native), English (Fluent), Punjabi (Conversational), Odia (Conversational), Bengali (Understands)",
    "interests": "Travelling, Music, Reading, Adventure activities, Cooking",
}


class HeaderContactBar(Flowable):
    """
    Vector-icon single-line header bar with clickable hit-targets covering
    BOTH the icon and label for Phone, E-mail, LinkedIn, GitHub, Portfolio, and Location.
    """

    def __init__(self, data: dict, content_width: float):
        super().__init__()
        self.data = data
        self.content_width = content_width
        self.height = 14.5
        self.width = content_width

    def wrap(self, availWidth, availHeight):
        return (self.content_width, self.height)

    def _draw_grad(self, c, x: float, cy: float, s: float):
        c.saveState()
        c.setStrokeColor(HexColor(NAVY))
        c.setFillColor(HexColor(NAVY))
        c.setLineWidth(0.85)
        # Diamond cap top
        p = c.beginPath()
        p.moveTo(x + s * 0.5, cy + s * 0.34)
        p.lineTo(x + s * 0.94, cy + s * 0.12)
        p.lineTo(x + s * 0.5, cy - s * 0.10)
        p.lineTo(x + s * 0.06, cy + s * 0.12)
        p.close()
        c.drawPath(p, stroke=1, fill=1)
        # Cap base
        c.line(x + s * 0.24, cy - s * 0.02, x + s * 0.24, cy - s * 0.24)
        c.line(x + s * 0.76, cy - s * 0.02, x + s * 0.76, cy - s * 0.24)
        c.line(x + s * 0.24, cy - s * 0.24, x + s * 0.76, cy - s * 0.24)
        c.restoreState()

    def _draw_phone(self, c, x: float, cy: float, s: float):
        c.saveState()
        c.setStrokeColor(HexColor(NAVY))
        c.setLineWidth(0.85)
        c.roundRect(x + s * 0.22, cy - s * 0.42, s * 0.56, s * 0.84, 1.3, stroke=1, fill=0)
        c.line(x + s * 0.38, cy - s * 0.30, x + s * 0.62, cy - s * 0.30)
        c.restoreState()

    def _draw_mail(self, c, x: float, cy: float, s: float):
        c.saveState()
        w_box = s * 0.96
        h_box = s * 0.72
        y0 = cy - h_box * 0.5
        c.setFillColor(HexColor("#FFFFFF"))
        c.setStrokeColor(HexColor(GMAIL_RED))
        c.setLineWidth(0.95)
        c.roundRect(x, y0, w_box, h_box, 1.2, stroke=1, fill=1)
        p = c.beginPath()
        p.moveTo(x + 0.5, y0 + h_box - 0.6)
        p.lineTo(x + w_box * 0.5, y0 + h_box * 0.36)
        p.lineTo(x + w_box - 0.5, y0 + h_box - 0.6)
        c.drawPath(p, stroke=1, fill=0)
        c.restoreState()

    def _draw_linkedin(self, c, x: float, cy: float, s: float):
        c.saveState()
        y0 = cy - s * 0.45
        c.setFillColor(HexColor(LINKEDIN_BLUE))
        c.roundRect(x, y0, s * 0.92, s * 0.92, 1.5, stroke=0, fill=1)
        c.setFillColor(HexColor("#FFFFFF"))
        c.setFont("Helvetica-Bold", 6.2)
        c.drawCentredString(x + s * 0.46, y0 + s * 0.21, "in")
        c.restoreState()

    def _draw_github(self, c, x: float, cy: float, s: float):
        c.saveState()
        y0 = cy - s * 0.45
        c.setFillColor(HexColor(GITHUB_DARK))
        c.roundRect(x, y0, s * 0.92, s * 0.92, 1.5, stroke=0, fill=1)
        c.setFillColor(HexColor("#FFFFFF"))
        c.setFont("Helvetica-Bold", 5.6)
        c.drawCentredString(x + s * 0.46, y0 + s * 0.22, "GH")
        c.restoreState()

    def _draw_briefcase(self, c, x: float, cy: float, s: float):
        c.saveState()
        c.setStrokeColor(HexColor(NAVY))
        c.setFillColor(HexColor("#FFFFFF"))
        c.setLineWidth(0.85)
        body_x = x + s * 0.08
        body_y = cy - s * 0.34
        body_w = s * 0.84
        body_h = s * 0.56
        c.roundRect(x + s * 0.32, body_y + body_h - 0.3, s * 0.36, s * 0.22, 0.8, stroke=1, fill=0)
        c.roundRect(body_x, body_y, body_w, body_h, 1.1, stroke=1, fill=1)
        c.line(body_x, cy - s * 0.02, body_x + body_w, cy - s * 0.02)
        c.line(x + s * 0.50, cy - s * 0.02, x + s * 0.50, cy - s * 0.14)
        c.restoreState()

    def _draw_pin(self, c, x: float, cy: float, s: float):
        c.saveState()
        c.setFillColor(HexColor(NAVY))
        cx = x + s * 0.48
        p = c.beginPath()
        p.moveTo(cx, cy - s * 0.44)
        p.lineTo(cx - s * 0.30, cy + s * 0.04)
        p.curveTo(cx - s * 0.36, cy + s * 0.42, cx + s * 0.36, cy + s * 0.42, cx + s * 0.30, cy + s * 0.04)
        p.close()
        c.drawPath(p, stroke=0, fill=1)
        c.setFillColor(HexColor("#FFFFFF"))
        c.circle(cx, cy + s * 0.12, s * 0.13, stroke=0, fill=1)
        c.restoreState()

    def draw(self):
        c = self.canv
        p = self.data["personal"]

        font_name = "Helvetica-Bold"
        font_size = 7.9
        icon_size = 8.4
        icon_gap = 2.8
        sep = "  |  "
        sep_width = stringWidth(sep, "Helvetica", font_size)

        items = [
            {"kind": "grad", "label": "B.E. – Computer Science & Engineering", "url": None, "color": BLACK, "bold": False},
            {"kind": "phone", "label": p["phone"], "url": p["phoneHref"], "color": NAVY, "bold": False},
            {"kind": "mail", "label": "E-mail", "url": f"mailto:{p['email']}", "color": NAVY, "bold": True},
            {"kind": "linkedin", "label": p["linkedinLabel"], "url": p["linkedinUrl"], "color": NAVY, "bold": True},
            {"kind": "github", "label": p["githubLabel"], "url": p["githubUrl"], "color": NAVY, "bold": True},
            {"kind": "briefcase", "label": p["portfolioLabel"], "url": p["portfolioUrl"], "color": NAVY, "bold": True},
            {"kind": "pin", "label": p["location"], "url": None, "color": BLACK, "bold": False},
        ]

        total_w = 0.0
        for idx, it in enumerate(items):
            fn = font_name if it["bold"] else "Helvetica"
            it["font"] = fn
            it["text_w"] = stringWidth(it["label"], fn, font_size)
            it["block_w"] = icon_size + icon_gap + it["text_w"]
            total_w += it["block_w"]
            if idx < len(items) - 1:
                total_w += sep_width

        if total_w > self.content_width:
            scale = self.content_width / total_w
            font_size *= scale
            icon_size *= scale
            icon_gap *= scale
            sep_width = stringWidth(sep, "Helvetica", font_size)
            total_w = 0.0
            for idx, it in enumerate(items):
                it["text_w"] = stringWidth(it["label"], it["font"], font_size)
                it["block_w"] = icon_size + icon_gap + it["text_w"]
                total_w += it["block_w"]
                if idx < len(items) - 1:
                    total_w += sep_width

        cursor_x = (self.content_width - total_w) / 2.0
        baseline_y = 4.0
        center_y = baseline_y + 2.7

        for idx, it in enumerate(items):
            x_start = cursor_x
            if it["kind"] == "grad":
                self._draw_grad(c, cursor_x, center_y, icon_size)
            elif it["kind"] == "phone":
                self._draw_phone(c, cursor_x, center_y, icon_size)
            elif it["kind"] == "mail":
                self._draw_mail(c, cursor_x, center_y, icon_size)
            elif it["kind"] == "linkedin":
                self._draw_linkedin(c, cursor_x, center_y, icon_size)
            elif it["kind"] == "github":
                self._draw_github(c, cursor_x, center_y, icon_size)
            elif it["kind"] == "briefcase":
                self._draw_briefcase(c, cursor_x, center_y, icon_size)
            elif it["kind"] == "pin":
                self._draw_pin(c, cursor_x, center_y, icon_size)

            text_x = cursor_x + icon_size + icon_gap
            c.saveState()
            c.setFont(it["font"], font_size)
            c.setFillColor(HexColor(it["color"]))
            c.drawString(text_x, baseline_y, it["label"])

            if it["url"]:
                c.setStrokeColor(HexColor(it["color"]))
                c.setLineWidth(0.5)
                c.line(text_x, baseline_y - 1.2, text_x + it["text_w"], baseline_y - 1.2)
                c.linkURL(
                    it["url"],
                    (x_start - 1, 0, x_start + it["block_w"] + 1, self.height),
                    relative=1,
                )
            c.restoreState()

            cursor_x += it["block_w"]
            if idx < len(items) - 1:
                c.saveState()
                c.setFont("Helvetica", font_size)
                c.setFillColor(HexColor("#777777"))
                c.drawString(cursor_x, baseline_y, sep)
                c.restoreState()
                cursor_x += sep_width

        # Thin dark navy horizontal divider beneath header
        c.saveState()
        c.setStrokeColor(HexColor(DIVIDER))
        c.setLineWidth(0.75)
        c.line(0, 0.5, self.content_width, 0.5)
        c.restoreState()


def build_pdf(data: dict) -> None:
    doc = SimpleDocTemplate(
        str(PDF_PATH),
        pagesize=A4,
        leftMargin=12.5 * mm,
        rightMargin=12.5 * mm,
        topMargin=8.0 * mm,
        bottomMargin=7.5 * mm,
        title=f"{data['personal']['fullName']} - Resume",
        author=data["personal"]["fullName"],
        subject="Full-Stack Developer ATS Resume",
    )

    content_w = A4[0] - 25.0 * mm

    styles = {
        "name": ParagraphStyle(
            "ResumeName",
            fontName="Helvetica-Bold",
            fontSize=17.5,
            leading=19.5,
            alignment=TA_CENTER,
            textColor=HexColor(NAVY),
            spaceAfter=2.0,
        ),
        "role": ParagraphStyle(
            "ResumeRole",
            fontName="Helvetica-Bold",
            fontSize=8.8,
            leading=10.5,
            alignment=TA_CENTER,
            textColor=HexColor(CHARCOAL),
            spaceAfter=2.0,
        ),
        "section": ParagraphStyle(
            "SectionHeading",
            fontName="Helvetica-Bold",
            fontSize=9.0,
            leading=10.5,
            alignment=TA_LEFT,
            textColor=HexColor(NAVY),
            spaceBefore=4.5,
            spaceAfter=1.2,
            keepWithNext=True,
        ),
        "body": ParagraphStyle(
            "BodyText",
            fontName="Helvetica",
            fontSize=8.0,
            leading=10.2,
            alignment=TA_JUSTIFY,
            textColor=HexColor(BLACK),
            spaceAfter=1.5,
        ),
        "bullet": ParagraphStyle(
            "BulletItem",
            fontName="Helvetica",
            fontSize=7.9,
            leading=10.0,
            alignment=TA_LEFT,
            leftIndent=10,
            firstLineIndent=-7,
            textColor=HexColor(BLACK),
            spaceAfter=1.2,
        ),
        "proj_title": ParagraphStyle(
            "ProjectTitle",
            fontName="Helvetica-Bold",
            fontSize=8.4,
            leading=10.5,
            textColor=HexColor(BLACK),
            spaceBefore=2.2,
            spaceAfter=0.4,
            keepWithNext=True,
        ),
        "proj_sub": ParagraphStyle(
            "ProjectSub",
            fontName="Helvetica-Oblique",
            fontSize=7.6,
            leading=9.5,
            textColor=HexColor(CHARCOAL),
            spaceAfter=1.0,
            keepWithNext=True,
        ),
    }

    def add_section_heading(story_list, title: str):
        story_list.append(Paragraph(title.upper(), styles["section"]))
        story_list.append(
            HRFlowable(
                width="100%",
                thickness=0.8,
                color=HexColor(DIVIDER),
                spaceBefore=0,
                spaceAfter=2.5,
            )
        )

    story = []
    p = data["personal"]

    story.append(Paragraph(p["fullName"].upper(), styles["name"]))
    story.append(Paragraph(p["role"], styles["role"]))
    story.append(HeaderContactBar(data, content_w))

    # 1. Professional Summary
    add_section_heading(story, "Professional Summary")
    story.append(Paragraph(data["summary"], styles["body"]))

    # 2. Technical Skills
    add_section_heading(story, "Technical Skills")
    for category, items in data["skills"]:
        story.append(Paragraph(f"• <b>{category}:</b> {items}", styles["bullet"]))

    # 3. Professional Experience
    add_section_heading(story, "Professional Experience")
    exp = data["experience"]
    story.append(
        Paragraph(
            f"<b>{exp['company']}</b> | {exp['role']} ({exp['period']})",
            styles["proj_title"],
        )
    )
    for b in exp["bullets"]:
        if "—" in b and ":" in b:
            head, tail = b.split(":", 1)
            story.append(Paragraph(f"• <b>{head}:</b>{tail}", styles["bullet"]))
        else:
            story.append(Paragraph(f"• {b}", styles["bullet"]))

    # 4. Selected Projects
    add_section_heading(story, "Selected Projects")
    for proj in data["projects"]:
        links = []
        if proj.get("liveUrl"):
            links.append(f'<a href="{proj["liveUrl"]}" color="{LINKEDIN_BLUE}">Live Demo ↗</a>')
        if proj.get("githubUrl"):
            links.append(f'<a href="{proj["githubUrl"]}" color="{LINKEDIN_BLUE}">GitHub ↗</a>')
        link_suffix = f'  <font size="7.5" face="Helvetica">({" | ".join(links)})</font>' if links else ""
        story.append(Paragraph(f'{proj["title"]}{link_suffix}', styles["proj_title"]))
        story.append(Paragraph(f"Stack: {proj['stack']}", styles["proj_sub"]))
        for b in proj["bullets"]:
            story.append(Paragraph(f"• {b}", styles["bullet"]))

    # 5. Education
    add_section_heading(story, "Education")
    for edu in data["education"]:
        story.append(Paragraph(f"• {edu}", styles["bullet"]))

    # 6. Certifications
    add_section_heading(story, "Certifications")
    for cert in data["certifications"]:
        story.append(Paragraph(f"• {cert}", styles["bullet"]))

    # 7. Languages & Interests
    add_section_heading(story, "Languages & Interests")
    story.append(Paragraph(f"• <b>Languages:</b> {data['languages']}", styles["bullet"]))
    story.append(Paragraph(f"• <b>Interests:</b> {data['interests']}", styles["bullet"]))

    doc.build(story)


def set_paragraph_bottom_border(paragraph, color_hex: str = "163A5F", sz: str = "6"):
    pPr = paragraph._p.get_or_add_pPr()
    pBdr = OxmlElement("w:pBdr")
    bottom = OxmlElement("w:bottom")
    bottom.set(qn("w:val"), "single")
    bottom.set(qn("w:sz"), sz)
    bottom.set(qn("w:space"), "1")
    bottom.set(qn("w:color"), color_hex)
    pBdr.append(bottom)
    pPr.append(pBdr)


def add_docx_hyperlink(paragraph, url: str, text: str):
    part = paragraph.part
    r_id = part.relate_to(url, RT.HYPERLINK, is_external=True)
    hyperlink = OxmlElement("w:hyperlink")
    hyperlink.set(qn("r:id"), r_id)

    new_run = OxmlElement("w:r")
    rPr = OxmlElement("w:rPr")
    c = OxmlElement("w:color")
    c.set(qn("w:val"), "163A5F")
    rPr.append(c)
    u = OxmlElement("w:u")
    u.set(qn("w:val"), "single")
    rPr.append(u)
    sz = OxmlElement("w:sz")
    sz.set(qn("w:val"), "17")
    rPr.append(sz)
    new_run.append(rPr)

    t = OxmlElement("w:t")
    t.text = text
    new_run.append(t)
    hyperlink.append(new_run)
    paragraph._p.append(hyperlink)


def build_docx(data: dict) -> None:
    doc = Document()
    for section in doc.sections:
        section.page_width = Cm(21.0)
        section.page_height = Cm(29.7)
        section.left_margin = Cm(1.25)
        section.right_margin = Cm(1.25)
        section.top_margin = Cm(0.8)
        section.bottom_margin = Cm(0.8)

    p = data["personal"]
    title_p = doc.add_paragraph()
    title_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    title_p.paragraph_format.space_after = Pt(1)
    r = title_p.add_run(p["fullName"].upper())
    r.bold = True
    r.font.size = Pt(17)
    r.font.color.rgb = RGBColor(0x16, 0x3A, 0x5F)

    role_p = doc.add_paragraph()
    role_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    role_p.paragraph_format.space_after = Pt(2)
    r_role = role_p.add_run(p["role"])
    r_role.bold = True
    r_role.font.size = Pt(9)
    r_role.font.color.rgb = RGBColor(0x3A, 0x3A, 0x3A)

    contact_p = doc.add_paragraph()
    contact_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    contact_p.paragraph_format.space_after = Pt(4)
    contact_p.add_run("B.E. – Computer Science & Engineering  |  ")
    add_docx_hyperlink(contact_p, p["phoneHref"], p["phone"])
    contact_p.add_run("  |  ")
    add_docx_hyperlink(contact_p, f"mailto:{p['email']}", "E-mail")
    contact_p.add_run("  |  ")
    add_docx_hyperlink(contact_p, p["linkedinUrl"], p["linkedinLabel"])
    contact_p.add_run("  |  ")
    add_docx_hyperlink(contact_p, p["githubUrl"], p["githubLabel"])
    contact_p.add_run("  |  ")
    add_docx_hyperlink(contact_p, p["portfolioUrl"], p["portfolioLabel"])
    contact_p.add_run(f"  |  {p['location']}")
    set_paragraph_bottom_border(contact_p)

    def add_sec(title: str):
        hp = doc.add_paragraph()
        hp.paragraph_format.space_before = Pt(4)
        hp.paragraph_format.space_after = Pt(2)
        hr = hp.add_run(title.upper())
        hr.bold = True
        hr.font.size = Pt(9.5)
        hr.font.color.rgb = RGBColor(0x16, 0x3A, 0x5F)
        set_paragraph_bottom_border(hp)

    add_sec("Professional Summary")
    sp = doc.add_paragraph(data["summary"])
    sp.paragraph_format.space_after = Pt(2)
    for run in sp.runs:
        run.font.size = Pt(8.5)

    add_sec("Technical Skills")
    for cat, items in data["skills"]:
        bp = doc.add_paragraph()
        bp.paragraph_format.space_after = Pt(1)
        r1 = bp.add_run(f"• {cat}: ")
        r1.bold = True
        r1.font.size = Pt(8.5)
        r2 = bp.add_run(items)
        r2.font.size = Pt(8.5)

    add_sec("Professional Experience")
    exp = data["experience"]
    ep = doc.add_paragraph()
    ep.paragraph_format.space_after = Pt(1)
    er = ep.add_run(f"{exp['company']} | {exp['role']} ({exp['period']})")
    er.bold = True
    er.font.size = Pt(8.5)
    for b in exp["bullets"]:
        bp = doc.add_paragraph(f"• {b}")
        bp.paragraph_format.space_after = Pt(1)
        for run in bp.runs:
            run.font.size = Pt(8.5)

    add_sec("Selected Projects")
    for proj in data["projects"]:
        pp = doc.add_paragraph()
        pp.paragraph_format.space_after = Pt(0.5)
        pr = pp.add_run(proj["title"])
        pr.bold = True
        pr.font.size = Pt(8.5)
        proj_links = []
        if proj.get("liveUrl"):
            proj_links.append((proj["liveUrl"], "Live Demo ↗"))
        if proj.get("githubUrl"):
            proj_links.append((proj["githubUrl"], "GitHub ↗"))
        if proj_links:
            sep_open = pp.add_run("  (")
            sep_open.font.size = Pt(7.5)
            for idx, (u, lbl) in enumerate(proj_links):
                if idx > 0:
                    mid = pp.add_run(" | ")
                    mid.font.size = Pt(7.5)
                add_docx_hyperlink(pp, u, lbl)
            sep_close = pp.add_run(")")
            sep_close.font.size = Pt(7.5)
        sp_p = doc.add_paragraph(f"Stack: {proj['stack']}")
        sp_p.paragraph_format.space_after = Pt(0.5)
        for run in sp_p.runs:
            run.italic = True
            run.font.size = Pt(8)
        for b in proj["bullets"]:
            bp = doc.add_paragraph(f"• {b}")
            bp.paragraph_format.space_after = Pt(1)
            for run in bp.runs:
                run.font.size = Pt(8.5)

    add_sec("Education")
    for edu in data["education"]:
        bp = doc.add_paragraph(f"• {edu}")
        bp.paragraph_format.space_after = Pt(1)
        for run in bp.runs:
            run.font.size = Pt(8.5)

    add_sec("Certifications")
    for cert in data["certifications"]:
        bp = doc.add_paragraph(f"• {cert}")
        bp.paragraph_format.space_after = Pt(1)
        for run in bp.runs:
            run.font.size = Pt(8.5)

    add_sec("Languages & Interests")
    lp = doc.add_paragraph(f"• Languages: {data['languages']}")
    lp.paragraph_format.space_after = Pt(1)
    for run in lp.runs:
        run.font.size = Pt(8.5)
    ip = doc.add_paragraph(f"• Interests: {data['interests']}")
    ip.paragraph_format.space_after = Pt(1)
    for run in ip.runs:
        run.font.size = Pt(8.5)

    doc.save(str(DOCX_PATH))


def main():
    build_pdf(RESUME_DATA)
    build_docx(RESUME_DATA)
    shutil.copy2(PDF_PATH, PUBLIC_DIR / "Jitendra_Resume.pdf")
    shutil.copy2(DOCX_PATH, PUBLIC_DIR / "Jitendra_Resume.docx")
    print("Generated:", PDF_PATH, DOCX_PATH)


if __name__ == "__main__":
    main()
