import sys,glob
from PIL import Image
names=sys.argv[2:]
out=sys.argv[1]
ims=[Image.open(n).resize((432,768)) for n in names]
cols=min(len(ims),4); rows=(len(ims)+cols-1)//cols
sheet=Image.new('RGB',(cols*432,rows*768),(20,20,20))
for i,im in enumerate(ims): sheet.paste(im,((i%cols)*432,(i//cols)*768))
sheet.save(out,quality=88)
