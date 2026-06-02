import shutil
import os

src = r"F:\FOR DONITA\happy graduation\original sound - xxgirls02_musicaldown.com_1779109565.mp3"
dst_dir = r"f:\FOR DONITA\for-donita-flowers\music"
dst = os.path.join(dst_dir, "music.mp3")

if not os.path.exists(dst_dir):
    os.makedirs(dst_dir)

shutil.copy2(src, dst)
print("Copied to", dst)
