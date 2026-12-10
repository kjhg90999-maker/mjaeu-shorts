import sys, glob
from PIL import Image
N = sys.argv[1]; ts = sys.argv[2].split(','); cols = int(sys.argv[3]) if len(sys.argv)>3 else 4
ims = [Image.open(f'/home/claude/eps/snap/ep{N}_{float(t):05.1f}.jpg').resize((405,720)) for t in ts]
rows = (len(ims)+cols-1)//cols
S = Image.new('RGB',(405*cols,720*rows),(30,30,30))
for i,im in enumerate(ims): S.paste(im,((i%cols)*405,(i//cols)*720))
S.save(f'/home/claude/eps/snap/sheet_{N}.jpg', quality=82)
