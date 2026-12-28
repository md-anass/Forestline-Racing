// Photo textures and HDR skies (Poly Haven, CC0), bundled so the game also runs by double-clicking index.html
import sd from '../assets/snow_02_diff_1k.jpg'; import sn from '../assets/snow_02_nor_gl_1k.jpg'; import sa from '../assets/snow_02_arm_1k.jpg';
import rd from '../assets/rock_face_03_diff_1k.jpg'; import rn from '../assets/rock_face_03_nor_gl_1k.jpg'; import ra from '../assets/rock_face_03_arm_1k.jpg';
import ad from '../assets/asphalt_02_diff_1k.jpg'; import an from '../assets/asphalt_02_nor_gl_1k.jpg'; import aa from '../assets/asphalt_02_arm_1k.jpg';
import bd from '../assets/pine_bark_diff_1k.jpg'; import bn from '../assets/pine_bark_nor_gl_1k.jpg'; import ba from '../assets/pine_bark_arm_1k.jpg';
import noon from '../assets/kloofendal_48d_partly_cloudy_puresky_2k.hdr'; import dusk from '../assets/belfast_sunset_puresky_2k.hdr';
window.ASSETS = { snow: [sd, sn, sa], rock: [rd, rn, ra], asphalt: [ad, an, aa], bark: [bd, bn, ba], hdr: { noon, dusk } };
