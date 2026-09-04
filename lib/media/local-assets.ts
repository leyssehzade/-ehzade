import type { StaticImageData } from "next/image"

import aboutImage from "@/images/about-hakkimda.webp"
import brandLogo from "@/images/sehzade.webp"
import asset0 from "@/images/urunler/asil masa 1.jpg"
import asset1 from "@/images/urunler/asil masa 2.jpg"
import asset2 from "@/images/urunler/asil masa 3.jpg"
import asset3 from "@/images/urunler/asil sandalye.jpg"
import asset4 from "@/images/urunler/ASLI TAKIM.jpg"
import asset5 from "@/images/urunler/ATLAS TAKIM.jpg"
import asset6 from "@/images/urunler/begonya masa 1.jpg"
import asset7 from "@/images/urunler/begonya masa 2.jpg"
import asset8 from "@/images/urunler/begonya masa 3.jpg"
import asset9 from "@/images/urunler/BEGONYA sandalye.jpg"
import asset10 from "@/images/urunler/BULUT TAKIM.jpg"
import asset11 from "@/images/urunler/dolap asli.jpg"
import asset12 from "@/images/urunler/dolap atlas.jpg"
import asset13 from "@/images/urunler/dolap bulut.jpg"
import asset14 from "@/images/urunler/dolap eylul.jpg"
import asset15 from "@/images/urunler/dolap nefes.jpg"
import asset16 from "@/images/urunler/dolap ozlem.jpg"
import asset17 from "@/images/urunler/dolap tuna.jpg"
import asset18 from "@/images/urunler/dolap zeyd.jpg"
import asset19 from "@/images/urunler/EYLUL TAKIM.jpg"
import asset20 from "@/images/urunler/han masa 1.jpg"
import asset21 from "@/images/urunler/han masa 2.jpg"
import asset22 from "@/images/urunler/han masa 3.jpg"
import asset23 from "@/images/urunler/han sandalye.jpg"
import asset24 from "@/images/urunler/komodin asli.jpg"
import asset25 from "@/images/urunler/komodin atlas.jpg"
import asset26 from "@/images/urunler/komodin bulut.jpg"
import asset27 from "@/images/urunler/komodin eylul.jpg"
import asset28 from "@/images/urunler/komodin nefes.jpg"
import asset29 from "@/images/urunler/komodin ozlem.jpg"
import asset30 from "@/images/urunler/komodin tuna.jpg"
import asset31 from "@/images/urunler/komodin zeyd.jpg"
import asset32 from "@/images/urunler/LUMI sandalye.jpg"
import asset33 from "@/images/urunler/lumi masa 1.jpg"
import asset34 from "@/images/urunler/lumi masa 2.jpg"
import asset35 from "@/images/urunler/lumi masa 3.jpg"
import asset36 from "@/images/urunler/MILAS sandalye.jpg"
import asset37 from "@/images/urunler/milas masa 1.jpg"
import asset38 from "@/images/urunler/milas masa 2.jpg"
import asset39 from "@/images/urunler/milas masa 3.jpg"
import asset40 from "@/images/urunler/naturel masa 1.jpg"
import asset41 from "@/images/urunler/naturel masa 2.jpg"
import asset42 from "@/images/urunler/naturel masa 3.jpg"
import asset43 from "@/images/urunler/NATUREL SANDALYE.jpg"
import asset44 from "@/images/urunler/NEFES TAKIM.jpg"
import asset45 from "@/images/urunler/neva masa 1.jpg"
import asset46 from "@/images/urunler/neva masa 2.jpg"
import asset47 from "@/images/urunler/neva masa 3.jpg"
import asset48 from "@/images/urunler/neva sandalye.jpg"
import asset49 from "@/images/urunler/OZLEM TAKIM.jpg"
import asset50 from "@/images/urunler/pc asli.jpg"
import asset51 from "@/images/urunler/pc atlas.jpg"
import asset52 from "@/images/urunler/pc bulut.jpg"
import asset53 from "@/images/urunler/pc eylul.jpg"
import asset54 from "@/images/urunler/pc nefes.jpg"
import asset55 from "@/images/urunler/pc ozlem.jpg"
import asset56 from "@/images/urunler/pc tuna.jpg"
import asset57 from "@/images/urunler/pc zeyd.jpg"
import asset58 from "@/images/urunler/rana masa 1.jpg"
import asset59 from "@/images/urunler/rana masa 2.jpg"
import asset60 from "@/images/urunler/rana masa 3.jpg"
import asset61 from "@/images/urunler/rana sandalye.jpg"
import asset62 from "@/images/urunler/sifonyer asli.jpg"
import asset63 from "@/images/urunler/sifonyer atlas.jpg"
import asset64 from "@/images/urunler/sifonyer bulut.jpg"
import asset65 from "@/images/urunler/sifonyer eylul.jpg"
import asset66 from "@/images/urunler/sifonyer nefes.jpg"
import asset67 from "@/images/urunler/sifonyer ozlem.jpg"
import asset68 from "@/images/urunler/sifonyer tuna.jpg"
import asset69 from "@/images/urunler/sifonyer zeyd.jpg"
import asset70 from "@/images/urunler/TUNA TAKIM.jpg"
import asset71 from "@/images/urunler/viona masa 1.jpg"
import asset72 from "@/images/urunler/viona masa 2.jpg"
import asset73 from "@/images/urunler/viona masa 3.jpg"
import asset74 from "@/images/urunler/viona sandalye.jpg"
import asset75 from "@/images/urunler/zenit masa 1.jpg"
import asset76 from "@/images/urunler/zenit masa 2.jpg"
import asset77 from "@/images/urunler/zenit masa 3.jpg"
import asset78 from "@/images/urunler/ZEYD TAKIM.jpg"
import individualAsset0 from "@/images/urunler/tekil-alacati-1.jpg"
import individualAsset1 from "@/images/urunler/tekil-alacati-2.jpg"
import individualAsset2 from "@/images/urunler/tekil-atlantik-3-kapili-1.jpg"
import individualAsset3 from "@/images/urunler/tekil-atlantik-3-kapili-2.jpg"
import individualAsset4 from "@/images/urunler/tekil-atlantik-4-kapili-1.jpg"
import individualAsset5 from "@/images/urunler/tekil-atlantik-4-kapili-2.jpg"
import individualAsset6 from "@/images/urunler/tekil-atlantik-5-kapili-1.jpg"
import individualAsset7 from "@/images/urunler/tekil-atlantik-5-kapili-2.jpg"
import individualAsset8 from "@/images/urunler/tekil-atlantik-6-kapili-1.jpg"
import individualAsset9 from "@/images/urunler/tekil-atlantik-6-kapili-2.jpg"
import individualAsset10 from "@/images/urunler/tekil-atlas-1.jpg"
import individualAsset11 from "@/images/urunler/tekil-atlas-2.jpg"
import individualAsset12 from "@/images/urunler/tekil-barcelona-3-kapili-1.jpg"
import individualAsset13 from "@/images/urunler/tekil-barcelona-3-kapili-2.jpg"
import individualAsset14 from "@/images/urunler/tekil-barcelona-4-kapili-1.jpg"
import individualAsset15 from "@/images/urunler/tekil-barcelona-4-kapili-2.jpg"
import individualAsset16 from "@/images/urunler/tekil-barcelona-5-kapili-1.jpg"
import individualAsset17 from "@/images/urunler/tekil-barcelona-5-kapili-2.jpg"
import individualAsset18 from "@/images/urunler/tekil-ege-1.jpg"
import individualAsset19 from "@/images/urunler/tekil-ege-2.jpg"
import individualAsset20 from "@/images/urunler/tekil-ege-3.jpg"
import individualAsset21 from "@/images/urunler/tekil-evrim-1.jpg"
import individualAsset22 from "@/images/urunler/tekil-evrim-2.jpg"
import individualAsset23 from "@/images/urunler/tekil-harbiye-1.jpg"
import individualAsset24 from "@/images/urunler/tekil-harbiye-2.jpg"
import individualAsset25 from "@/images/urunler/tekil-igde-1.jpg"
import individualAsset26 from "@/images/urunler/tekil-igde-2.jpg"
import individualAsset27 from "@/images/urunler/tekil-ihlamur-1.jpg"
import individualAsset28 from "@/images/urunler/tekil-ihlamur-2.jpg"
import individualAsset29 from "@/images/urunler/tekil-iklim-1.jpg"
import individualAsset30 from "@/images/urunler/tekil-ladin-1.jpg"
import individualAsset31 from "@/images/urunler/tekil-mango-1.jpg"
import individualAsset32 from "@/images/urunler/tekil-mango-2.jpg"
import individualAsset33 from "@/images/urunler/tekil-mango-3.jpg"
import individualAsset34 from "@/images/urunler/tekil-manolya-1.jpg"
import individualAsset35 from "@/images/urunler/tekil-manolya-2.jpg"
import individualAsset36 from "@/images/urunler/tekil-mira-3-kapili-1.jpg"
import individualAsset37 from "@/images/urunler/tekil-mira-3-kapili-2.jpg"
import individualAsset38 from "@/images/urunler/tekil-mira-4-kapili-1.jpg"
import individualAsset39 from "@/images/urunler/tekil-mira-4-kapili-2.jpg"
import individualAsset40 from "@/images/urunler/tekil-mira-5-1.jpg"
import individualAsset41 from "@/images/urunler/tekil-mira-5-2.jpg"
import individualAsset42 from "@/images/urunler/tekil-mira-6-kapili-1.jpg"
import individualAsset43 from "@/images/urunler/tekil-mira-6-kapili-2.jpg"
import individualAsset44 from "@/images/urunler/tekil-nefes-1.jpg"
import individualAsset45 from "@/images/urunler/tekil-nefes-2.jpg"
import individualAsset46 from "@/images/urunler/tekil-nur-3-kapili-1.jpg"
import individualAsset47 from "@/images/urunler/tekil-nur-3-kapili-2.jpg"
import individualAsset48 from "@/images/urunler/tekil-nur-4-kapili-1.jpg"
import individualAsset49 from "@/images/urunler/tekil-nur-4-kapili-2.jpg"
import individualAsset50 from "@/images/urunler/tekil-nur-5-kapili-1.jpg"
import individualAsset51 from "@/images/urunler/tekil-nur-5-kapili-2.jpg"
import individualAsset52 from "@/images/urunler/tekil-nur-6-kapili-1.jpg"
import individualAsset53 from "@/images/urunler/tekil-nur-6-kapili-2.jpg"
import individualAsset54 from "@/images/urunler/tekil-payas-1.jpg"
import individualAsset55 from "@/images/urunler/tekil-payas-2.jpg"
import individualAsset56 from "@/images/urunler/tekil-ruzgar-1.jpg"
import individualAsset57 from "@/images/urunler/tekil-ruzgar-2.jpg"
import individualAsset58 from "@/images/urunler/tekil-ruzgar-3.jpg"
import individualAsset59 from "@/images/urunler/tekil-ruzgar-4.jpg"
import individualAsset60 from "@/images/urunler/tekil-safak-1.jpg"
import individualAsset61 from "@/images/urunler/tekil-safak-2.jpg"
import individualAsset62 from "@/images/urunler/tekil-selvi-1.jpg"
import individualAsset63 from "@/images/urunler/tekil-selvi-2.jpg"
import heroMain from "@/images/urunler/hero-main.jpeg"
import yatak_odasi_aladag from "@/images/urunler/aladağ.jpeg"
import yatak_odasi_alena from "@/images/urunler/alena.jpeg"
import yatak_odasi_altay from "@/images/urunler/altay.jpeg"
import yatak_odasi_armoni from "@/images/urunler/armoni.jpeg"
import yatak_odasi_atlantik from "@/images/urunler/atlantik.jpeg"
import yatak_odasi_ayisigi from "@/images/urunler/ayışığı.jpeg"
import yatak_odasi_babil from "@/images/urunler/babil.jpeg"
import yatak_odasi_bahar from "@/images/urunler/bahar.jpeg"
import yatak_odasi_bozkir from "@/images/urunler/bozkır.jpeg"
import yatak_odasi_cezayir from "@/images/urunler/cezayir.jpeg"
import yatak_odasi_deniz from "@/images/urunler/deniz.jpeg"
import yatak_odasi_duru from "@/images/urunler/duru.jpeg"
import yatak_odasi_efsun from "@/images/urunler/efsun.jpeg"
import yatak_odasi_elisa from "@/images/urunler/elisa.jpeg"
import yatak_odasi_firuze from "@/images/urunler/firuze.jpeg"
import yatak_odasi_gala from "@/images/urunler/gala.jpeg"
import yatak_odasi_goksu from "@/images/urunler/göksü.jpeg"
import yatak_odasi_guney from "@/images/urunler/güney.jpeg"
import yatak_odasi_icon from "@/images/urunler/icon.jpeg"
import yatak_odasi_lizbon from "@/images/urunler/lizbon.jpeg"
import yatak_odasi_loft from "@/images/urunler/loft.jpeg"
import yatak_odasi_lotus from "@/images/urunler/lotus.jpeg"
import yatak_odasi_lova from "@/images/urunler/lova.jpeg"
import yatak_odasi_marsilya from "@/images/urunler/marsilya.jpeg"
import yatak_odasi_melisa from "@/images/urunler/melisa.jpeg"
import yatak_odasi_mila from "@/images/urunler/mila.jpeg"
import yatak_odasi_milenyum from "@/images/urunler/milenyum.jpeg"
import yatak_odasi_milano from "@/images/urunler/MİLANO.jpeg"
import yatak_odasi_nahita from "@/images/urunler/NAHİTA.jpeg"
import yatak_odasi_nevada from "@/images/urunler/nevada.jpeg"
import yatak_odasi_nova from "@/images/urunler/nova.jpeg"
import yatak_odasi_okaliptus from "@/images/urunler/okaliptus.jpeg"
import yatak_odasi_olimpos from "@/images/urunler/olimpos.jpeg"
import yatak_odasi_osmanli from "@/images/urunler/osmanli.jpeg"
import yatak_odasi_paris from "@/images/urunler/paris.jpeg"
import yatak_odasi_pirlanta from "@/images/urunler/pırlanta.jpeg"
import yatak_odasi_rana from "@/images/urunler/rana.jpeg"
import yatak_odasi_temmuz from "@/images/urunler/temmuz.jpeg"
import yatak_odasi_truva from "@/images/urunler/truva.jpeg"
import yatak_odasi_valentin from "@/images/urunler/valentin.jpeg"
import yatak_odasi_velora from "@/images/urunler/velora.jpeg"
import yatak_odasi_vera from "@/images/urunler/vera.jpeg"
import yatak_odasi_zirve from "@/images/urunler/zirve.jpeg"
import yatak_odasi_uskudar from "@/images/urunler/üsküdar.jpeg"
import yatak_odasi_isil from "@/images/urunler/ışıl.jpeg"

const LOCAL_ASSETS: Record<string, StaticImageData> = {
  "images/urunler/asil masa 1.jpg": asset0,
  "images/urunler/asil masa 2.jpg": asset1,
  "images/urunler/asil masa 3.jpg": asset2,
  "images/urunler/asil sandalye.jpg": asset3,
  "images/urunler/ASLI TAKIM.jpg": asset4,
  "images/urunler/ATLAS TAKIM.jpg": asset5,
  "images/urunler/begonya masa 1.jpg": asset6,
  "images/urunler/begonya masa 2.jpg": asset7,
  "images/urunler/begonya masa 3.jpg": asset8,
  "images/urunler/BEGONYA sandalye.jpg": asset9,
  "images/urunler/BULUT TAKIM.jpg": asset10,
  "images/urunler/dolap asli.jpg": asset11,
  "images/urunler/dolap atlas.jpg": asset12,
  "images/urunler/dolap bulut.jpg": asset13,
  "images/urunler/dolap eylul.jpg": asset14,
  "images/urunler/dolap nefes.jpg": asset15,
  "images/urunler/dolap ozlem.jpg": asset16,
  "images/urunler/dolap tuna.jpg": asset17,
  "images/urunler/dolap zeyd.jpg": asset18,
  "images/urunler/EYLUL TAKIM.jpg": asset19,
  "images/urunler/han masa 1.jpg": asset20,
  "images/urunler/han masa 2.jpg": asset21,
  "images/urunler/han masa 3.jpg": asset22,
  "images/urunler/han sandalye.jpg": asset23,
  "images/urunler/komodin asli.jpg": asset24,
  "images/urunler/komodin atlas.jpg": asset25,
  "images/urunler/komodin bulut.jpg": asset26,
  "images/urunler/komodin eylul.jpg": asset27,
  "images/urunler/komodin nefes.jpg": asset28,
  "images/urunler/komodin ozlem.jpg": asset29,
  "images/urunler/komodin tuna.jpg": asset30,
  "images/urunler/komodin zeyd.jpg": asset31,
  "images/urunler/LUMI sandalye.jpg": asset32,
  "images/urunler/lumi masa 1.jpg": asset33,
  "images/urunler/lumi masa 2.jpg": asset34,
  "images/urunler/lumi masa 3.jpg": asset35,
  "images/urunler/MILAS sandalye.jpg": asset36,
  "images/urunler/milas masa 1.jpg": asset37,
  "images/urunler/milas masa 2.jpg": asset38,
  "images/urunler/milas masa 3.jpg": asset39,
  "images/urunler/naturel masa 1.jpg": asset40,
  "images/urunler/naturel masa 2.jpg": asset41,
  "images/urunler/naturel masa 3.jpg": asset42,
  "images/urunler/NATUREL SANDALYE.jpg": asset43,
  "images/urunler/NEFES TAKIM.jpg": asset44,
  "images/urunler/neva masa 1.jpg": asset45,
  "images/urunler/neva masa 2.jpg": asset46,
  "images/urunler/neva masa 3.jpg": asset47,
  "images/urunler/neva sandalye.jpg": asset48,
  "images/urunler/OZLEM TAKIM.jpg": asset49,
  "images/urunler/pc asli.jpg": asset50,
  "images/urunler/pc atlas.jpg": asset51,
  "images/urunler/pc bulut.jpg": asset52,
  "images/urunler/pc eylul.jpg": asset53,
  "images/urunler/pc nefes.jpg": asset54,
  "images/urunler/pc ozlem.jpg": asset55,
  "images/urunler/pc tuna.jpg": asset56,
  "images/urunler/pc zeyd.jpg": asset57,
  "images/urunler/rana masa 1.jpg": asset58,
  "images/urunler/rana masa 2.jpg": asset59,
  "images/urunler/rana masa 3.jpg": asset60,
  "images/urunler/rana sandalye.jpg": asset61,
  "images/urunler/sifonyer asli.jpg": asset62,
  "images/urunler/sifonyer atlas.jpg": asset63,
  "images/urunler/sifonyer bulut.jpg": asset64,
  "images/urunler/sifonyer eylul.jpg": asset65,
  "images/urunler/sifonyer nefes.jpg": asset66,
  "images/urunler/sifonyer ozlem.jpg": asset67,
  "images/urunler/sifonyer tuna.jpg": asset68,
  "images/urunler/sifonyer zeyd.jpg": asset69,
  "images/urunler/TUNA TAKIM.jpg": asset70,
  "images/urunler/viona masa 1.jpg": asset71,
  "images/urunler/viona masa 2.jpg": asset72,
  "images/urunler/viona masa 3.jpg": asset73,
  "images/urunler/viona sandalye.jpg": asset74,
  "images/urunler/zenit masa 1.jpg": asset75,
  "images/urunler/zenit masa 2.jpg": asset76,
  "images/urunler/zenit masa 3.jpg": asset77,
  "images/urunler/ZEYD TAKIM.jpg": asset78,
  "images/urunler/tekil-alacati-1.jpg": individualAsset0,
  "images/urunler/tekil-alacati-2.jpg": individualAsset1,
  "images/urunler/tekil-atlantik-3-kapili-1.jpg": individualAsset2,
  "images/urunler/tekil-atlantik-3-kapili-2.jpg": individualAsset3,
  "images/urunler/tekil-atlantik-4-kapili-1.jpg": individualAsset4,
  "images/urunler/tekil-atlantik-4-kapili-2.jpg": individualAsset5,
  "images/urunler/tekil-atlantik-5-kapili-1.jpg": individualAsset6,
  "images/urunler/tekil-atlantik-5-kapili-2.jpg": individualAsset7,
  "images/urunler/tekil-atlantik-6-kapili-1.jpg": individualAsset8,
  "images/urunler/tekil-atlantik-6-kapili-2.jpg": individualAsset9,
  "images/urunler/tekil-atlas-1.jpg": individualAsset10,
  "images/urunler/tekil-atlas-2.jpg": individualAsset11,
  "images/urunler/tekil-barcelona-3-kapili-1.jpg": individualAsset12,
  "images/urunler/tekil-barcelona-3-kapili-2.jpg": individualAsset13,
  "images/urunler/tekil-barcelona-4-kapili-1.jpg": individualAsset14,
  "images/urunler/tekil-barcelona-4-kapili-2.jpg": individualAsset15,
  "images/urunler/tekil-barcelona-5-kapili-1.jpg": individualAsset16,
  "images/urunler/tekil-barcelona-5-kapili-2.jpg": individualAsset17,
  "images/urunler/tekil-ege-1.jpg": individualAsset18,
  "images/urunler/tekil-ege-2.jpg": individualAsset19,
  "images/urunler/tekil-ege-3.jpg": individualAsset20,
  "images/urunler/tekil-evrim-1.jpg": individualAsset21,
  "images/urunler/tekil-evrim-2.jpg": individualAsset22,
  "images/urunler/tekil-harbiye-1.jpg": individualAsset23,
  "images/urunler/tekil-harbiye-2.jpg": individualAsset24,
  "images/urunler/tekil-igde-1.jpg": individualAsset25,
  "images/urunler/tekil-igde-2.jpg": individualAsset26,
  "images/urunler/tekil-ihlamur-1.jpg": individualAsset27,
  "images/urunler/tekil-ihlamur-2.jpg": individualAsset28,
  "images/urunler/tekil-iklim-1.jpg": individualAsset29,
  "images/urunler/tekil-ladin-1.jpg": individualAsset30,
  "images/urunler/tekil-mango-1.jpg": individualAsset31,
  "images/urunler/tekil-mango-2.jpg": individualAsset32,
  "images/urunler/tekil-mango-3.jpg": individualAsset33,
  "images/urunler/tekil-manolya-1.jpg": individualAsset34,
  "images/urunler/tekil-manolya-2.jpg": individualAsset35,
  "images/urunler/tekil-mira-3-kapili-1.jpg": individualAsset36,
  "images/urunler/tekil-mira-3-kapili-2.jpg": individualAsset37,
  "images/urunler/tekil-mira-4-kapili-1.jpg": individualAsset38,
  "images/urunler/tekil-mira-4-kapili-2.jpg": individualAsset39,
  "images/urunler/tekil-mira-5-1.jpg": individualAsset40,
  "images/urunler/tekil-mira-5-2.jpg": individualAsset41,
  "images/urunler/tekil-mira-6-kapili-1.jpg": individualAsset42,
  "images/urunler/tekil-mira-6-kapili-2.jpg": individualAsset43,
  "images/urunler/tekil-nefes-1.jpg": individualAsset44,
  "images/urunler/tekil-nefes-2.jpg": individualAsset45,
  "images/urunler/tekil-nur-3-kapili-1.jpg": individualAsset46,
  "images/urunler/tekil-nur-3-kapili-2.jpg": individualAsset47,
  "images/urunler/tekil-nur-4-kapili-1.jpg": individualAsset48,
  "images/urunler/tekil-nur-4-kapili-2.jpg": individualAsset49,
  "images/urunler/tekil-nur-5-kapili-1.jpg": individualAsset50,
  "images/urunler/tekil-nur-5-kapili-2.jpg": individualAsset51,
  "images/urunler/tekil-nur-6-kapili-1.jpg": individualAsset52,
  "images/urunler/tekil-nur-6-kapili-2.jpg": individualAsset53,
  "images/urunler/tekil-payas-1.jpg": individualAsset54,
  "images/urunler/tekil-payas-2.jpg": individualAsset55,
  "images/urunler/tekil-ruzgar-1.jpg": individualAsset56,
  "images/urunler/tekil-ruzgar-2.jpg": individualAsset57,
  "images/urunler/tekil-ruzgar-3.jpg": individualAsset58,
  "images/urunler/tekil-ruzgar-4.jpg": individualAsset59,
  "images/urunler/tekil-safak-1.jpg": individualAsset60,
  "images/urunler/tekil-safak-2.jpg": individualAsset61,
  "images/urunler/tekil-selvi-1.jpg": individualAsset62,
  "images/urunler/tekil-selvi-2.jpg": individualAsset63,
  "images/urunler/aladağ.jpeg": yatak_odasi_aladag,
  "images/urunler/alena.jpeg": yatak_odasi_alena,
  "images/urunler/altay.jpeg": yatak_odasi_altay,
  "images/urunler/armoni.jpeg": yatak_odasi_armoni,
  "images/urunler/atlantik.jpeg": yatak_odasi_atlantik,
  "images/urunler/ayışığı.jpeg": yatak_odasi_ayisigi,
  "images/urunler/babil.jpeg": yatak_odasi_babil,
  "images/urunler/bahar.jpeg": yatak_odasi_bahar,
  "images/urunler/bozkır.jpeg": yatak_odasi_bozkir,
  "images/urunler/cezayir.jpeg": yatak_odasi_cezayir,
  "images/urunler/deniz.jpeg": yatak_odasi_deniz,
  "images/urunler/duru.jpeg": yatak_odasi_duru,
  "images/urunler/efsun.jpeg": yatak_odasi_efsun,
  "images/urunler/elisa.jpeg": yatak_odasi_elisa,
  "images/urunler/firuze.jpeg": yatak_odasi_firuze,
  "images/urunler/gala.jpeg": yatak_odasi_gala,
  "images/urunler/göksü.jpeg": yatak_odasi_goksu,
  "images/urunler/güney.jpeg": yatak_odasi_guney,
  "images/urunler/icon.jpeg": yatak_odasi_icon,
  "images/urunler/lizbon.jpeg": yatak_odasi_lizbon,
  "images/urunler/loft.jpeg": yatak_odasi_loft,
  "images/urunler/lotus.jpeg": yatak_odasi_lotus,
  "images/urunler/lova.jpeg": yatak_odasi_lova,
  "images/urunler/marsilya.jpeg": yatak_odasi_marsilya,
  "images/urunler/melisa.jpeg": yatak_odasi_melisa,
  "images/urunler/mila.jpeg": yatak_odasi_mila,
  "images/urunler/milenyum.jpeg": yatak_odasi_milenyum,
  "images/urunler/MİLANO.jpeg": yatak_odasi_milano,
  "images/urunler/NAHİTA.jpeg": yatak_odasi_nahita,
  "images/urunler/nevada.jpeg": yatak_odasi_nevada,
  "images/urunler/nova.jpeg": yatak_odasi_nova,
  "images/urunler/okaliptus.jpeg": yatak_odasi_okaliptus,
  "images/urunler/olimpos.jpeg": yatak_odasi_olimpos,
  "images/urunler/osmanli.jpeg": yatak_odasi_osmanli,
  "images/urunler/paris.jpeg": yatak_odasi_paris,
  "images/urunler/pırlanta.jpeg": yatak_odasi_pirlanta,
  "images/urunler/rana.jpeg": yatak_odasi_rana,
  "images/urunler/temmuz.jpeg": yatak_odasi_temmuz,
  "images/urunler/truva.jpeg": yatak_odasi_truva,
  "images/urunler/valentin.jpeg": yatak_odasi_valentin,
  "images/urunler/velora.jpeg": yatak_odasi_velora,
  "images/urunler/vera.jpeg": yatak_odasi_vera,
  "images/urunler/zirve.jpeg": yatak_odasi_zirve,
  "images/urunler/üsküdar.jpeg": yatak_odasi_uskudar,
  "images/urunler/ışıl.jpeg": yatak_odasi_isil,
}

/** Local-only resolver boundary; replace this implementation with R2/Images later. */
export function resolveLocalMediaAsset(
  sourcePath: string,
): StaticImageData | string | null {
  return LOCAL_ASSETS[sourcePath] ?? null
}

export { aboutImage, brandLogo, heroMain }
