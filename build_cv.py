from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.lib.colors import HexColor
from pathlib import Path
import json,re,ast
dist=Path(__file__).parent/'dist'
src=(dist/'site.js').read_text(encoding='utf-8-sig')
projects,honors,activities=[ast.literal_eval(re.search(r'const '+k+r' = (\[.*?\n\]);',src,re.S)[1]) for k in ['projects','honors','activities']]
pubs,papers=[json.loads(x) for x in re.findall(r'= (\[.*?\n\]);',(dist/'papers.js').read_text(encoding='utf-8-sig'),re.S)]
c=Canvas(str(dist/'Tianxu-Lan-CV.pdf'),pagesize=A4)
c.setTitle('Tianxu Lan | Curriculum Vitae')
c.setAuthor('Tianxu Lan')
ink='#102F48'
teal='#096F71'
gray='#445768'
x=43
right=A4[0]-x
def text(s,font='Times-Roman',size=11,col=ink,gap=0,step=None,left=x):
 global y
 c.setFillColor(HexColor(col))
 c.setFont(font,size)
 for ln in simpleSplit(s,font,size,right-left):
  c.drawString(left,y,ln)
  y-=step or size*1.2
 y-=gap
def rule(yp):
 c.setLineWidth(.6)
 c.setStrokeColor(HexColor('#C3D6D9'))
 c.line(x,yp,right,yp)
def page(n):
 global y
 y=791
 rule(48)
 c.setFont('Helvetica',9)
 c.setFillColor(HexColor(gray))
 c.drawString(x,31,'Tianxu Lan    /    Curriculum Vitae                                      December 2026')
 c.drawRightString(right,31,str(n)+'   /   3')
def end():
 print('bottom',y)
 c.showPage()
def section(s):
 global y
 y-=10
 text(s,'Times-Bold',15,teal,gap=4)
 rule(y+15)
def item(s):
 global y
 c.setFillColor(HexColor(teal))
 c.circle(x+3,y+3,1.65,fill=1,stroke=0)
 text(s,size=11.2,gap=5,left=x+14)
page(1)
text('Tianxu Lan','Times-Bold',28,gap=1)
text('China Institute for Studies in Energy Policy, Xiamen University','Helvetica',11,teal,gap=2)
text('lantianxu@stu.xmu.edu.cn     |     Energy transition, risk management and supply chains','Helvetica',10,gray)
section('Education')
text('Xiamen University   /   Technology Economics and Management','Times-Bold',11.8)
text('Ph.D. studies, 2023–present   ·   Master’s studies, 2021–2023   ·   Advisor: Professor Boqiang Lin',gap=5)
text('Xiamen University   /   Undergraduate studies in Accounting, 2017–2021',gap=2)
section('Publications and accepted papers')
for p in pubs:
 start=y+10
 text(p['title'],'Times-Bold',12.1,step=15.2,gap=3)
 text(p['authors']+'    |    '+p['journal']+'    |    '+p['ref'],'Helvetica',9.7,gray,gap=14)
 if p['doi']:c.linkURL('https://doi.org/'+p['doi'],(x,y+18,right,start),relative=0)
end()
page(2)
text('Working papers','Times-Bold',23)
for n,name in enumerate(['Energy transition','Risk management','Supply chains','Power systems']):
 section(name)
 for p in papers:
  if p['topic']==n:item(p['title'])
end()
page(3)
text('Projects and academic activities','Times-Bold',23)
for name,group in [('Research projects as a contributor',projects[:4]),('Consulting projects as a contributor',projects[4:])]:
 section(name)
 for p in group:
  text(p[0],'Times-Bold',11.5,gap=2)
  text(p[2],'Helvetica',9.7,gray,gap=13)
section('Honors and awards at Xiamen University')
for a,b,d in honors:item(a+('  ('+d+')' if d else ''))
section('Academic activities')
for a,b in activities:item(a)
end()
c.save()

