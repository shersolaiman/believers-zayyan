from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

out='/home/ubuntu/believerz/docs/Believers_Zayyan_Product_Catalog.docx'
doc=Document()
sec=doc.sections[0]; sec.top_margin=Inches(.65); sec.bottom_margin=Inches(.65); sec.left_margin=Inches(.75); sec.right_margin=Inches(.75)
style=doc.styles['Normal']; style.font.name='Noto Sans Bengali'; style.font.size=Pt(10); style.font.color.rgb=RGBColor(40,52,67)
style._element.rPr.rFonts.set(qn('w:eastAsia'),'Noto Sans Bengali')
for name,size,color in [('Title',27,'172C46'),('Heading 1',17,'172C46'),('Heading 2',12,'8B713D')]:
 s=doc.styles[name]; s.font.name='Noto Sans Bengali'; s.font.size=Pt(size); s.font.bold=True; s.font.color.rgb=RGBColor.from_string(color); s._element.rPr.rFonts.set(qn('w:eastAsia'),'Noto Sans Bengali')
p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER
r=p.add_run('BELIEVERS ZAYYAN'); r.bold=True; r.font.size=Pt(12); r.font.color.rgb=RGBColor(139,113,61)
t=doc.add_heading('পুরুষদের শাল — পণ্য ক্যাটালগ',0); t.alignment=WD_ALIGN_PARAGRAPH.CENTER
p=doc.add_paragraph('দশটি ক্যালিগ্রাফি ও আরবেস্ক-অনুপ্রাণিত ডিজাইন | রেফারেন্স: Sign of Modesty mens-shawl landing page'); p.alignment=WD_ALIGN_PARAGRAPH.CENTER
p=doc.add_paragraph('')
table=doc.add_table(rows=1, cols=2); table.alignment=WD_TABLE_ALIGNMENT.CENTER; table.style='Light Shading Accent 1'
for c,txt in zip(table.rows[0].cells,['পণ্যের বিবরণ','তথ্য']): c.text=txt
specs=[('অফার মূল্য','১,১৫০৳ / শাল'),('তুলনামূলক মূল্য','১,৭৯০৳'),('মাপ','৩৫ × ৯০ ইঞ্চি'),('কাপড়','তাঁতে বোনা আড়ং-মিক্স কটন'),('পেমেন্ট','ক্যাশ অন ডেলিভারি'),('ডেলিভারি','ঢাকা শহরে ৮০৳; ঢাকার বাইরে ১৩০৳'),('নকশা সংক্রান্ত নোট','রেফারেন্সে বর্ণিত: কুরআনের আয়াত বা হাদিসের লেখা ব্যবহার করা হয়নি।')]
for a,b in specs:
 row=table.add_row().cells; row[0].text=a; row[1].text=b
for row in table.rows:
 for c in row.cells: c.vertical_alignment=WD_CELL_VERTICAL_ALIGNMENT.CENTER
products=[('CS-01','দ্য গ্রেস অব সবর','The Grace of Sabr'),('CS-02','দ্য গ্রেস অব সবর','The Grace of Sabr'),('CS-03','দ্য গ্রেস অব সবর','The Grace of Sabr'),('CS-04','রোজান-এ-তাজ','Rozan e Taj'),('CS-05','দিওয়ানে শায়েরী','Diwan e Shayari'),('CS-06','স্পিরিট অব আল-কুডস','Spirit of Al-Quds'),('CS-07','দ্য অ্যারাবেস্ক ফ্লো','The Arabesque Flow'),('CS-08','দ্য অ্যারাবেস্ক ফ্লো','The Arabesque Flow'),('CS-09','রাহে মুসাফির','Rahe Musafir'),('CS-10','রোজান-এ-তাজ','Rozan e Taj')]
doc.add_heading('ডিজাইনসমূহ',level=1)
for sku,bn,en in products:
 doc.add_heading(f'{sku} — {bn}',level=2)
 doc.add_paragraph(f'{en} নকশার ৩৫ × ৯০ ইঞ্চির তাঁতে বোনা আড়ং-মিক্স কটন শাল। ক্যালিগ্রাফি/শায়েরী ও অলংকরণধর্মী নকশার এই সংস্করণে আরামদায়ক বুনন এবং পরিমিত স্টাইলকে প্রাধান্য দেওয়া হয়েছে। মূল্য ১,১৫০৳ (তুলনামূলক মূল্য ১,৭৯০৳)।')
doc.add_heading('স্টক ও অপারেশন নোট',level=1)
doc.add_paragraph('প্রাথমিক ইনভেন্টরি শূন্য রাখা হয়েছে, কারণ রেফারেন্স পৃষ্ঠায় প্রকৃত মজুতের সংখ্যা দেওয়া ছিল না। বিক্রির আগে প্রতিটি SKU-র বাস্তব stock admin panel-এ হালনাগাদ করতে হবে।')
doc.add_paragraph('এই নথিতে source landing page-এর পণ্যের তথ্য গুছিয়ে উপস্থাপন করা হয়েছে; fabric performance বা care নির্দেশনা সম্পর্কে উৎসে নিশ্চিত তথ্য নেই, তাই তা যোগ করা হয়নি।')
footer=sec.footer.paragraphs[0]; footer.alignment=WD_ALIGN_PARAGRAPH.CENTER; footer.add_run('Believers Zayyan | Product reference and operations copy')
doc.save(out)
print(out)
