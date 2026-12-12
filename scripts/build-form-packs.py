"""Build free preparation PDFs; official application forms stay on government sites."""

from pathlib import Path
from html import escape
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, ListFlowable, ListItem
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "forms"
OUTPUT.mkdir(parents=True, exist_ok=True)

pdfmetrics.registerFont(TTFont("Noto", "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf"))
pdfmetrics.registerFont(TTFont("NotoBold", "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf"))

PACKS = {
    "aashirwad-scheme-punjab": {
        "title": "Aashirwad Scheme - application preparation pack",
        "form": "https://punjab.gov.in/wp-content/uploads/2020/05/Aashirwad-Scheme.pdf",
        "portal": "https://ashirwad.punjab.gov.in/",
        "note": "This government form dates from 2017 and mentions an older benefit amount. See the application portal for today's steps and details.",
        "checklist": ["Punjab residence evidence", "Bride's date-of-birth evidence", "Applicable caste or category certificate", "Income declaration or certificate", "BPL record where applicable", "Marriage details and bank information requested by the portal"],
    },
    "construction-worker-scholarship-punjab": {
        "title": "BOCW scholarship - application preparation pack",
        "form": "https://punjab.gov.in/wp-content/uploads/2020/05/Application-for-Scholarship-Scheme-Form-No-34.pdf",
        "portal": "https://bocw.punjab.gov.in/",
        "note": "Form 34 dates from 2017. See the BOCW Board for the current submission method and certificate list.",
        "checklist": ["Active construction worker registration and contribution details", "Current admission certificate from the institution", "Previous class or semester pass certificate", "Hostel certificate if claiming hostel assistance", "Student identity and photograph", "Beneficiary bank details"],
    },
    "construction-worker-shagun-scheme-punjab": {
        "title": "BOCW Shagun - application preparation pack",
        "form": "https://bocw.punjab.gov.in/userfiles/file/shagun%20Form%2035%20updated.pdf",
        "portal": "https://bocw.punjab.gov.in/",
        "note": "The BOCW Board can confirm where to submit Form 35 and which documents to attach.",
        "checklist": ["Active BOCW registration and contributions", "Marriage registration certificate", "Bride's photo and date-of-birth proof", "Marriage photograph", "Local authority confirmation when required", "Beneficiary bank details"],
    },
    "construction-worker-maternity-benefit-punjab": {
        "title": "BOCW maternity benefit - application preparation pack",
        "form": "https://punjab.gov.in/wp-content/uploads/2020/05/Application-for-Maternity-Benefit-scheme-Form-No-46.pdf",
        "portal": "https://bocw.punjab.gov.in/",
        "note": "Form 46 dates from 2017. See the BOCW Board for current benefit and submission details.",
        "checklist": ["Child's registered birth certificate", "Village Sarpanch certificate where required", "BOCW registration and contributions", "Applicant identity", "Bank account, branch and IFSC details"],
    },
    "construction-worker-tools-kit-punjab": {
        "title": "BOCW Tool Kit Scheme - application preparation pack",
        "form": "https://punjab.gov.in/wp-content/uploads/2020/05/Tools-Kit-Scheme-Form-No-47.pdf",
        "portal": "https://bocw.punjab.gov.in/",
        "note": "Form 47 dates from 2017. See the BOCW Board for current training and reimbursement details.",
        "checklist": ["Active BOCW registration and contribution details", "Skill training or RPL completion evidence", "Bills or invoices for eligible tools", "Description and purchase date of tools", "Applicant identity and bank details"],
    },
    "national-family-benefit-scheme-punjab": {
        "title": "National Family Benefit Scheme - preparation pack",
        "form": "https://punjab.gov.in/wp-content/uploads/2020/05/NationalFamilyBenefitScheme.pdf",
        "portal": "https://connect.punjab.gov.in/",
        "note": "This government form dates from 2017. The District Social Security Officer can confirm the form and application route used today.",
        "checklist": ["Registered death certificate of the primary earner", "BPL family record", "Beneficiary identity and residence evidence", "Family relationship and age details", "Completed declaration if currently requested", "Bank details for benefit payment"],
    },
}

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name="PackTitle", fontName="NotoBold", fontSize=16, leading=22, textColor=colors.HexColor("#0b3c25"), spaceAfter=12))
styles.add(ParagraphStyle(name="PackSection", fontName="NotoBold", fontSize=11, leading=16, textColor=colors.HexColor("#17663a"), spaceBefore=15, spaceAfter=7))
styles.add(ParagraphStyle(name="PackBody", fontName="Noto", fontSize=9.5, leading=15, spaceAfter=7))
styles.add(ParagraphStyle(name="PackFine", fontName="Noto", fontSize=8, leading=12, textColor=colors.HexColor("#58665d"), spaceBefore=10))
styles.add(ParagraphStyle(name="PackFooter", fontName="Noto", fontSize=8, leading=12, alignment=TA_CENTER, textColor=colors.HexColor("#58665d")))

for slug, pack in PACKS.items():
    output = OUTPUT / f"{slug}-preparation-pack.pdf"
    doc = SimpleDocTemplate(str(output), pagesize=A4, leftMargin=22*mm, rightMargin=22*mm, topMargin=20*mm, bottomMargin=20*mm, title=pack["title"], author="PunjabSchemes.com")
    story = [
        Paragraph("PunjabSchemes.com | Free preparation resource", styles["PackFine"]),
        Spacer(1, 6*mm),
        Paragraph(escape(pack["title"]), styles["PackTitle"]),
        Paragraph("Use this checklist to get your documents ready. The links below take you to the free government form and application information.", styles["PackBody"]),
        Paragraph("Official government application form", styles["PackSection"]),
        Paragraph(f'<link href="{escape(pack["form"])}" color="#17663a"><u>Open the free official PDF on the government website</u></link>', styles["PackBody"]),
        Paragraph("Current application or verification route", styles["PackSection"]),
        Paragraph(f'<link href="{escape(pack["portal"])}" color="#17663a"><u>Open the official portal or welfare board</u></link>', styles["PackBody"]),
        Paragraph("Before you apply", styles["PackSection"]),
        ListFlowable([ListItem(Paragraph(escape(item), styles["PackBody"])) for item in pack["checklist"]], bulletType="bullet", leftIndent=15),
        Paragraph("Check the official service for its latest document list and bring originals if requested.", styles["PackFine"]),
        Paragraph("About the form", styles["PackSection"]),
        Paragraph(escape(pack["note"]), styles["PackBody"]),
        Spacer(1, 10*mm),
        Paragraph("Links checked: 12 December 2026. The government portal or responsible office has the latest instructions.", styles["PackFine"]),
        Paragraph("Free checklist from PunjabSchemes.com | Official forms are free on government websites", styles["PackFooter"]),
    ]
    doc.build(story)
    print(output.relative_to(ROOT))
