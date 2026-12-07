// DATA ASLI dari file Anggota 1.
//  - regions-clean.csv         -> provinsi (38 baris). Satuan: JUMLAH PESERTA DIDIK (kolom total_peserta_didik)
//  - regional-aggregation.csv  -> kabupaten/kota (514 baris). Satuan: JUMLAH SEKOLAH (kolom total_sekolah)
// Catatan: dua dataset ini punya SATUAN BERBEDA, jangan dicampur dalam satu grafik.
// File ini hanya untuk demo. Di aplikasi akhir, data datang dari API (Anggota 2 dan 3).

export const JENJANG_LABELS = ["TK Sederajat", "KB Sederajat", "TPA", "SPS", "SD Sederajat", "SMP Sederajat", "SMA Sederajat", "SMK Sederajat", "SLB"];
export const JENJANG_SHORT = ["TK", "KB", "TPA", "SPS", "SD", "SMP", "SMA", "SMK", "SLB"];

export interface RegionRecord {
  name: string; // nama asli di CSV (dipakai untuk mencocokkan peta)
  label: string; // nama rapi untuk tampilan
  total: number; // total peserta didik
  jenjang: number[]; // urutan sama dengan JENJANG_LABELS
}

export const regions: RegionRecord[] = [
 {
  "name": "D.K.I. JAKARTA",
  "label": "DKI Jakarta",
  "total": 1890610,
  "jenjang": [
   106518,
   15201,
   1181,
   49089,
   850365,
   436880,
   232785,
   192224,
   6367
  ]
 },
 {
  "name": "JAWA BARAT",
  "label": "Jawa Barat",
  "total": 11746558,
  "jenjang": [
   693112,
   485323,
   3272,
   213920,
   5361962,
   2582937,
   1365058,
   1010808,
   30166
  ]
 },
 {
  "name": "JAWA TENGAH",
  "label": "Jawa Tengah",
  "total": 7830120,
  "jenjang": [
   807674,
   272315,
   13261,
   68347,
   3334787,
   1694767,
   790093,
   827571,
   21305
  ]
 },
 {
  "name": "D.I. YOGYAKARTA",
  "label": "DI Yogyakarta",
  "total": 785748,
  "jenjang": [
   88555,
   29590,
   5325,
   15190,
   296369,
   164717,
   92086,
   89005,
   4911
  ]
 },
 {
  "name": "JAWA TIMUR",
  "label": "Jawa Timur",
  "total": 8794599,
  "jenjang": [
   1074250,
   330038,
   6846,
   104449,
   3550279,
   1886558,
   1039354,
   779663,
   23162
  ]
 },
 {
  "name": "ACEH",
  "label": "Aceh",
  "total": 1445766,
  "jenjang": [
   119364,
   50641,
   2601,
   3565,
   646165,
   316122,
   246145,
   56124,
   5039
  ]
 },
 {
  "name": "SUMATERA UTARA",
  "label": "Sumatera Utara",
  "total": 3662617,
  "jenjang": [
   202775,
   100512,
   1027,
   6115,
   1672355,
   852925,
   539756,
   281743,
   5409
  ]
 },
 {
  "name": "SUMATERA BARAT",
  "label": "Sumatera Barat",
  "total": 1375795,
  "jenjang": [
   101313,
   31190,
   1963,
   6510,
   613765,
   310771,
   220077,
   83149,
   7057
  ]
 },
 {
  "name": "RIAU",
  "label": "Riau",
  "total": 1754793,
  "jenjang": [
   117994,
   38427,
   2020,
   1903,
   847766,
   390145,
   247674,
   105037,
   3827
  ]
 },
 {
  "name": "JAMBI",
  "label": "Jambi",
  "total": 895008,
  "jenjang": [
   62835,
   44892,
   1295,
   5028,
   414868,
   188238,
   128508,
   46853,
   2491
  ]
 },
 {
  "name": "SUMATERA SELATAN",
  "label": "Sumatera Selatan",
  "total": 2060382,
  "jenjang": [
   114627,
   81016,
   284,
   3250,
   983604,
   452570,
   295379,
   126418,
   3234
  ]
 },
 {
  "name": "LAMPUNG",
  "label": "Lampung",
  "total": 2039290,
  "jenjang": [
   167501,
   63105,
   1068,
   5117,
   931499,
   453491,
   260258,
   155011,
   2240
  ]
 },
 {
  "name": "KALIMANTAN BARAT",
  "label": "Kalimantan Barat",
  "total": 1260738,
  "jenjang": [
   50672,
   53105,
   519,
   1385,
   615517,
   288715,
   175502,
   73210,
   2113
  ]
 },
 {
  "name": "KALIMANTAN TENGAH",
  "label": "Kalimantan Tengah",
  "total": 680716,
  "jenjang": [
   73979,
   12282,
   793,
   1276,
   320687,
   143341,
   94284,
   32216,
   1858
  ]
 },
 {
  "name": "KALIMANTAN SELATAN",
  "label": "Kalimantan Selatan",
  "total": 994300,
  "jenjang": [
   112311,
   28739,
   1754,
   1097,
   437513,
   210965,
   139957,
   58744,
   3220
  ]
 },
 {
  "name": "KALIMANTAN TIMUR",
  "label": "Kalimantan Timur",
  "total": 987299,
  "jenjang": [
   71454,
   29444,
   1565,
   4219,
   465126,
   213495,
   115175,
   83779,
   3042
  ]
 },
 {
  "name": "SULAWESI UTARA",
  "label": "Sulawesi Utara",
  "total": 517184,
  "jenjang": [
   39441,
   12525,
   157,
   912,
   233169,
   110696,
   80256,
   38422,
   1606
  ]
 },
 {
  "name": "SULAWESI TENGAH",
  "label": "Sulawesi Tengah",
  "total": 760270,
  "jenjang": [
   73142,
   31357,
   135,
   835,
   344931,
   157260,
   112696,
   38236,
   1678
  ]
 },
 {
  "name": "SULAWESI SELATAN",
  "label": "Sulawesi Selatan",
  "total": 2130969,
  "jenjang": [
   188270,
   43405,
   812,
   6081,
   969754,
   470322,
   334488,
   112863,
   4974
  ]
 },
 {
  "name": "SULAWESI TENGGARA",
  "label": "Sulawesi Tenggara",
  "total": 739308,
  "jenjang": [
   77624,
   13292,
   54,
   240,
   326477,
   155450,
   132543,
   31230,
   2398
  ]
 },
 {
  "name": "MALUKU",
  "label": "Maluku",
  "total": 486224,
  "jenjang": [
   28475,
   23670,
   0,
   1728,
   220816,
   107502,
   83074,
   20080,
   879
  ]
 },
 {
  "name": "BALI",
  "label": "Bali",
  "total": 901583,
  "jenjang": [
   85413,
   7929,
   771,
   239,
   407832,
   201204,
   96629,
   98713,
   2853
  ]
 },
 {
  "name": "NUSA TENGGARA BARAT",
  "label": "Nusa Tenggara Barat",
  "total": 1498229,
  "jenjang": [
   135139,
   103729,
   557,
   7729,
   643664,
   306480,
   216672,
   80137,
   4122
  ]
 },
 {
  "name": "NUSA TENGGARA TIMUR",
  "label": "Nusa Tenggara Timur",
  "total": 1456828,
  "jenjang": [
   54451,
   80890,
   420,
   7502,
   666759,
   324900,
   230355,
   88090,
   3461
  ]
 },
 {
  "name": "PAPUA",
  "label": "Papua",
  "total": 257554,
  "jenjang": [
   10710,
   7171,
   64,
   1733,
   123505,
   58567,
   42018,
   13309,
   477
  ]
 },
 {
  "name": "BENGKULU",
  "label": "Bengkulu",
  "total": 486879,
  "jenjang": [
   41193,
   12037,
   1239,
   2089,
   221262,
   105219,
   75389,
   27003,
   1448
  ]
 },
 {
  "name": "MALUKU UTARA",
  "label": "Maluku Utara",
  "total": 358624,
  "jenjang": [
   22577,
   20458,
   0,
   452,
   154679,
   78214,
   64857,
   16565,
   822
  ]
 },
 {
  "name": "BANTEN",
  "label": "Banten",
  "total": 2993091,
  "jenjang": [
   173434,
   124275,
   599,
   16375,
   1444416,
   639631,
   328957,
   258265,
   7139
  ]
 },
 {
  "name": "KEPULAUAN BANGKA BELITUNG",
  "label": "Kepulauan Bangka Belitung",
  "total": 350881,
  "jenjang": [
   22285,
   10963,
   1163,
   1340,
   164731,
   79208,
   45611,
   24172,
   1408
  ]
 },
 {
  "name": "GORONTALO",
  "label": "Gorontalo",
  "total": 282419,
  "jenjang": [
   31181,
   13274,
   77,
   897,
   123515,
   57773,
   41355,
   13590,
   757
  ]
 },
 {
  "name": "KEPULAUAN RIAU",
  "label": "Kepulauan Riau",
  "total": 517298,
  "jenjang": [
   32298,
   7851,
   318,
   2736,
   244158,
   116559,
   69287,
   42295,
   1796
  ]
 },
 {
  "name": "PAPUA BARAT",
  "label": "Papua Barat",
  "total": 148251,
  "jenjang": [
   9028,
   4082,
   47,
   26,
   73794,
   32461,
   22345,
   6397,
   71
  ]
 },
 {
  "name": "SULAWESI BARAT",
  "label": "Sulawesi Barat",
  "total": 367849,
  "jenjang": [
   31636,
   19068,
   317,
   255,
   162395,
   77059,
   54229,
   21925,
   965
  ]
 },
 {
  "name": "KALIMANTAN UTARA",
  "label": "Kalimantan Utara",
  "total": 185697,
  "jenjang": [
   10445,
   9719,
   429,
   194,
   86728,
   40041,
   27262,
   10185,
   694
  ]
 },
 {
  "name": "PAPUA TENGAH",
  "label": "Papua Tengah",
  "total": 282510,
  "jenjang": [
   20712,
   2150,
   22,
   813,
   162601,
   51345,
   32698,
   11412,
   757
  ]
 },
 {
  "name": "PAPUA SELATAN",
  "label": "Papua Selatan",
  "total": 175011,
  "jenjang": [
   8641,
   2899,
   0,
   372,
   101949,
   34280,
   19505,
   7202,
   163
  ]
 },
 {
  "name": "PAPUA PEGUNUNGAN",
  "label": "Papua Pegunungan",
  "total": 241328,
  "jenjang": [
   4101,
   4202,
   34,
   1045,
   149401,
   49058,
   28868,
   4619,
   0
  ]
 },
 {
  "name": "PAPUA BARAT DAYA",
  "label": "Papua Barat Daya",
  "total": 132655,
  "jenjang": [
   7210,
   1561,
   0,
   96,
   66123,
   30039,
   18730,
   8663,
   233
  ]
 }
];

/** Format untuk ChoroplethMap */
export const regionRowsForMap = regions.map((r) => ({
  name: r.name,
  value: r.total,
  details: Object.fromEntries(JENJANG_SHORT.map((k, i) => [k, r.jenjang[i]])) as Record<string, number>,
}));

/** Format untuk BarChart / DonutChart */
export const provinceTotals = regions.map((r) => ({ name: r.label, value: r.total }));

/** 10 provinsi terbesar (urut menurun) */
export const topProvinces = [...regions].sort((a, b) => b.total - a.total).slice(0, 10);

/** Satu series per jenjang untuk StackedBarChart, memakai provinsi terbesar */
export const topProvinceLabels = topProvinces.map((r) => r.label);
export const topProvinceSeries = JENJANG_LABELS.map((name, i) => ({
  name,
  data: topProvinces.map((r) => r.jenjang[i]),
}));

/** Untuk HeatmapChart: baris = provinsi, kolom = jenjang */
export const heatmapRows = regions.map((r) => r.label);
export const heatmapMatrix = regions.map((r) => r.jenjang);

/** Kabupaten/kota: jumlah SEKOLAH (satuan berbeda dengan data provinsi di atas) */
export const kabupatenSchoolCount: { name: string; total: number }[] = [{"name":"KAB. BOGOR","total":9076},{"name":"KAB. GARUT","total":6918},{"name":"KAB. BANDUNG","total":5994},{"name":"KAB. SUKABUMI","total":5886},{"name":"KAB. TANGERANG","total":5184},{"name":"KAB. CIANJUR","total":5175},{"name":"KAB. JEMBER","total":4855},{"name":"KAB. BEKASI","total":4819},{"name":"KAB. MALANG","total":4770},{"name":"KOTA SURABAYA","total":4701},{"name":"KAB. TASIKMALAYA","total":4503},{"name":"KAB. LAMONGAN","total":4458},{"name":"KAB. SUMENEP","total":3699},{"name":"KAB. KARAWANG","total":3692},{"name":"KAB. DELI SERDANG","total":3688},{"name":"KAB. BOJONEGORO","total":3667},{"name":"KAB. PASURUAN","total":3509},{"name":"KAB. LOMBOK TIMUR","total":3487},{"name":"KAB. SIDOARJO","total":3445},{"name":"KOTA BEKASI","total":3424},{"name":"KOTA ADM. JAKARTA TIMUR","total":3381},{"name":"KAB. LOMBOK TENGAH","total":3376},{"name":"KAB. PROBOLINGGO","total":3343},{"name":"KAB. KEDIRI","total":3323},{"name":"KOTA MEDAN","total":3310},{"name":"KAB. SAMPANG","total":3303},{"name":"KAB. BANDUNG BARAT","total":3243},{"name":"KAB. CIREBON","total":3143},{"name":"KAB. GRESIK","total":3124},{"name":"KAB. BANYUWANGI","total":3106},{"name":"KAB. PAMEKASAN","total":3072},{"name":"KAB. SERANG","total":3070},{"name":"KAB. LEBAK","total":3041},{"name":"KOTA BANDUNG","total":3021},{"name":"KAB. CILACAP","total":2981},{"name":"KAB. PANDEGLANG","total":2912},{"name":"KAB. BREBES","total":2903},{"name":"KAB. SUBANG","total":2902},{"name":"KAB. INDRAMAYU","total":2882},{"name":"KAB. BANYUMAS","total":2874},{"name":"KOTA DEPOK","total":2861},{"name":"KAB. CIAMIS","total":2822},{"name":"KAB. JOMBANG","total":2814},{"name":"KAB. GROBOGAN","total":2809},{"name":"KAB. TUBAN","total":2726},{"name":"KAB. PATI","total":2662},{"name":"KOTA SEMARANG","total":2648},{"name":"KOTA ADM. JAKARTA BARAT","total":2626},{"name":"KAB. BANGKALAN","total":2609},{"name":"KAB. LANGKAT","total":2596},{"name":"KAB. MAGELANG","total":2579},{"name":"KAB. KLATEN","total":2578},{"name":"KAB. KEBUMEN","total":2541},{"name":"KOTA ADM. JAKARTA SELATAN","total":2536},{"name":"KAB. SUMEDANG","total":2518},{"name":"KAB. KUNINGAN","total":2467},{"name":"KAB. BLITAR","total":2458},{"name":"KAB. MOJOKERTO","total":2458},{"name":"KAB. JEPARA","total":2451},{"name":"KAB. LUMAJANG","total":2450},{"name":"KAB. NGANJUK","total":2432},{"name":"KAB. BONDOWOSO","total":2426},{"name":"KAB. LAMPUNG TENGAH","total":2366},{"name":"KAB. MAJALENGKA","total":2362},{"name":"KOTA TANGERANG","total":2301},{"name":"KAB. TEGAL","total":2276},{"name":"KAB. TULUNGAGUNG","total":2233},{"name":"KAB. LAMPUNG TIMUR","total":2216},{"name":"KAB. DEMAK","total":2203},{"name":"KAB. SLEMAN","total":2174},{"name":"KAB. PONOROGO","total":2148},{"name":"KAB. BANTUL","total":2128},{"name":"KAB. BOYOLALI","total":2108},{"name":"KAB. GUNUNGKIDUL","total":2103},{"name":"KOTA MAKASSAR","total":2075},{"name":"KAB. WONOGIRI","total":2073},{"name":"KOTA PALEMBANG","total":2057},{"name":"KAB. PEMALANG","total":2053},{"name":"KAB. BANJARNEGARA","total":2047},{"name":"KAB. SEMARANG","total":2041},{"name":"KOTA TANGERANG SELATAN","total":2019},{"name":"KAB. LAMPUNG SELATAN","total":2000},{"name":"KAB. BLORA","total":1989},{"name":"KAB. KAMPAR","total":1949},{"name":"KAB. NGAWI","total":1931},{"name":"KAB. KENDAL","total":1903},{"name":"KAB. PEKALONGAN","total":1900},{"name":"KAB. SIMALUNGUN","total":1887},{"name":"KAB. SRAGEN","total":1886},{"name":"KAB. KARANGANYAR","total":1855},{"name":"KAB. SITUBONDO","total":1853},{"name":"KOTA ADM. JAKARTA UTARA","total":1831},{"name":"KAB. BIMA","total":1808},{"name":"KAB. BONE","total":1806},{"name":"KAB. PURBALINGGA","total":1787},{"name":"KAB. LOMBOK BARAT","total":1705},{"name":"KAB. TEMANGGUNG","total":1688},{"name":"KAB. SUKOHARJO","total":1686},{"name":"KAB. BANYUASIN","total":1685},{"name":"KAB. PACITAN","total":1679},{"name":"KOTA BATAM","total":1676},{"name":"KAB. WONOSOBO","total":1667},{"name":"KAB. INDRAGIRI HILIR","total":1662},{"name":"KOTA MALANG","total":1619},{"name":"KAB. PURWAKARTA","total":1617},{"name":"KAB. PURWOREJO","total":1609},{"name":"KOTA PEKANBARU","total":1597},{"name":"KAB. TIMOR TENGAH SELATAN","total":1575},{"name":"KAB. BATANG","total":1555},{"name":"KAB. KUTAI KARTANEGARA","total":1551},{"name":"KAB. REMBANG","total":1549},{"name":"KAB. OGAN KOMERING ILIR","total":1535},{"name":"KAB. MAGETAN","total":1518},{"name":"KAB. TRENGGALEK","total":1518},{"name":"KAB. MADIUN","total":1511},{"name":"KAB. ASAHAN","total":1507},{"name":"KAB. ROKAN HILIR","total":1478},{"name":"KAB. KUDUS","total":1461},{"name":"KAB. GOWA","total":1456},{"name":"KAB. ACEH UTARA","total":1423},{"name":"KAB. MUSI BANYUASIN","total":1407},{"name":"KAB. SERDANG BEDAGAI","total":1407},{"name":"KAB. KULON PROGO","total":1405},{"name":"KOTA BOGOR","total":1393},{"name":"KAB. OGAN KOMERING ULU TIMUR","total":1391},{"name":"KAB. KUBU RAYA","total":1380},{"name":"KAB. POLEWALI MANDAR","total":1363},{"name":"KAB. KAPUAS","total":1355},{"name":"KAB. ROKAN HULU","total":1349},{"name":"KOTA BANDAR LAMPUNG","total":1344},{"name":"KAB. SUMBAWA","total":1341},{"name":"KAB. LAMPUNG UTARA","total":1310},{"name":"KAB. PARIGI MOUTONG","total":1310},{"name":"KOTA PADANG","total":1298},{"name":"KAB. KETAPANG","total":1281},{"name":"KAB. TANGGAMUS","total":1279},{"name":"KAB. BANJAR","total":1267},{"name":"KOTA TASIKMALAYA","total":1260},{"name":"KAB. KUPANG","total":1226},{"name":"KOTA SERANG","total":1223},{"name":"KAB. BENGKALIS","total":1210},{"name":"KAB. MALUKU TENGAH","total":1192},{"name":"KAB. SAMBAS","total":1158},{"name":"KAB. BANGGAI","total":1151},{"name":"KOTA ADM. JAKARTA PUSAT","total":1148},{"name":"KAB. AGAM","total":1124},{"name":"KAB. PESISIR SELATAN","total":1121},{"name":"KAB. MERANGIN","total":1109},{"name":"KAB. BULUKUMBA","total":1100},{"name":"KOTA BANJARMASIN","total":1089},{"name":"KOTA SAMARINDA","total":1084},{"name":"KAB. MUARA ENIM","total":1082},{"name":"KAB. BIREUEN","total":1079},{"name":"KAB. NIAS SELATAN","total":1074},{"name":"KAB. SIAK","total":1062},{"name":"KAB. LABUHANBATU","total":1061},{"name":"KAB. PESAWARAN","total":1047},{"name":"KAB. WAJO","total":1047},{"name":"KAB. SINTANG","total":1037},{"name":"KAB. ACEH TIMUR","total":1032},{"name":"KAB. SANGGAU","total":1026},{"name":"KAB. SAROLANGUN","total":1020},{"name":"KAB. WAY KANAN","total":1009},{"name":"KAB. GORONTALO","total":999},{"name":"KAB. SOLOK","total":999},{"name":"KAB. KOTAWARINGIN TIMUR","total":997},{"name":"KOTA DENPASAR","total":989},{"name":"KAB. BULELENG","total":987},{"name":"KAB. LANDAK","total":987},{"name":"KOTA JAMBI","total":984},{"name":"KAB. PANGANDARAN","total":979},{"name":"KAB. HALMAHERA SELATAN","total":977},{"name":"KAB. MANDAILING NATAL","total":973},{"name":"KAB. OGAN ILIR","total":970},{"name":"KOTA SURAKARTA","total":969},{"name":"KAB. BARITO KUALA","total":964},{"name":"KAB. PADANG PARIAMAN","total":958},{"name":"KAB. KUANTAN SINGINGI","total":957},{"name":"KAB. BATU BARA","total":942},{"name":"KAB. PIDIE","total":941},{"name":"KAB. DOMPU","total":938},{"name":"KOTA BALIKPAPAN","total":929},{"name":"KAB. LAHAT","total":926},{"name":"KAB. DONGGALA","total":923},{"name":"KAB. BUNGO","total":912},{"name":"KAB. PASAMAN BARAT","total":905},{"name":"KAB. LIMA PULUH KOTA","total":902},{"name":"KAB. TEBO","total":892},{"name":"KAB. TANAH DATAR","total":885},{"name":"KAB. MAMASA","total":883},{"name":"KAB. JENEPONTO","total":881},{"name":"KAB. MUARO JAMBI","total":881},{"name":"KAB. ALOR","total":880},{"name":"KAB. MUSI RAWAS","total":880},{"name":"KAB. BADUNG","total":877},{"name":"KAB. KONAWE SELATAN","total":869},{"name":"KAB. KERINCI","total":867},{"name":"KAB. ACEH BESAR","total":865},{"name":"KAB. SUMBA BARAT DAYA","total":862},{"name":"KAB. INDRAGIRI HULU","total":860},{"name":"KAB. MINAHASA","total":858},{"name":"KAB. MAROS","total":851},{"name":"KAB. SIKKA","total":851},{"name":"KAB. LUWU","total":846},{"name":"KAB. KAPUAS HULU","total":839},{"name":"KAB. KUTAI TIMUR","total":837},{"name":"KAB. SIGI","total":837},{"name":"KOTA CILEGON","total":836},{"name":"KOTA YOGYAKARTA","total":836},{"name":"KAB. PANGKAJENE DAN KEPULAUAN","total":835},{"name":"KAB. MUNA","total":833},{"name":"KAB. SINJAI","total":828},{"name":"KAB. MANGGARAI TIMUR","total":827},{"name":"KAB. TULANG BAWANG","total":823},{"name":"KAB. ACEH SELATAN","total":822},{"name":"KOTA MANADO","total":820},{"name":"KAB. PINRANG","total":816},{"name":"KAB. BATANGHARI","total":815},{"name":"KAB. TAPANULI TENGAH","total":815},{"name":"KAB. HALMAHERA UTARA","total":814},{"name":"KAB. FLORES TIMUR","total":808},{"name":"KAB. OGAN KOMERING ULU SELATAN","total":808},{"name":"KAB. PRINGSEWU","total":807},{"name":"KOTA PONTIANAK","total":807},{"name":"KAB. LABUHANBATU UTARA","total":800},{"name":"KAB. TANAH LAUT","total":800},{"name":"KAB. MAMUJU","total":792},{"name":"KAB. ENDE","total":786},{"name":"KAB. TAPANULI UTARA","total":786},{"name":"KOTA BENGKULU","total":777},{"name":"KAB. ACEH TENGGARA","total":776},{"name":"KAB. KOTABARU","total":774},{"name":"KAB. KONAWE","total":773},{"name":"KAB. HULU SUNGAI UTARA","total":767},{"name":"KAB. TABALONG","total":758},{"name":"KAB. TIMOR TENGAH UTARA","total":758},{"name":"KAB. HULU SUNGAI TENGAH","total":757},{"name":"KAB. TANJUNG JABUNG BARAT","total":756},{"name":"KAB. PASAMAN","total":753},{"name":"KOTA PALU","total":753},{"name":"KOTA MATARAM","total":751},{"name":"KAB. MANGGARAI","total":741},{"name":"KAB. TAKALAR","total":737},{"name":"KOTA CIMAHI","total":733},{"name":"KAB. TANAH BUMBU","total":731},{"name":"KAB. SIJUNJUNG","total":729},{"name":"KAB. HULU SUNGAI SELATAN","total":726},{"name":"KAB. LUWU UTARA","total":722},{"name":"KAB. OGAN KOMERING ULU","total":720},{"name":"KAB. SUMBA TIMUR","total":719},{"name":"KAB. TABANAN","total":719},{"name":"KAB. BENGKULU UTARA","total":716},{"name":"KAB. SERAM BAGIAN BARAT","total":714},{"name":"KAB. POSO","total":710},{"name":"KAB. SIDENRENG RAPPANG","total":709},{"name":"KAB. TANJUNG JABUNG TIMUR","total":702},{"name":"KAB. LABUHANBATU SELATAN","total":701},{"name":"KAB. MANGGARAI BARAT","total":700},{"name":"KAB. PELALAWAN","total":699},{"name":"KAB. KARANGASEM","total":698},{"name":"KAB. TANA TORAJA","total":689},{"name":"KAB. TAPANULI SELATAN","total":688},{"name":"KAB. PADANG LAWAS","total":687},{"name":"KAB. MEMPAWAH","total":672},{"name":"KAB. BOLAANG MONGONDOW","total":671},{"name":"KAB. PASER","total":662},{"name":"KAB. BENGKAYANG","total":661},{"name":"KAB. ACEH TENGAH","total":660},{"name":"KAB. KARO","total":659},{"name":"KAB. ENREKANG","total":658},{"name":"KAB. MELAWI","total":652},{"name":"KOTA CIREBON","total":652},{"name":"KOTA SUKABUMI","total":651},{"name":"KAB. GIANYAR","total":650},{"name":"KAB. PADANG LAWAS UTARA","total":640},{"name":"KAB. LOMBOK UTARA","total":638},{"name":"KOTA KUPANG","total":638},{"name":"KAB. ACEH TAMIANG","total":636},{"name":"KAB. KOTAWARINGIN BARAT","total":630},{"name":"KAB. LAMPUNG BARAT","total":623},{"name":"KOTA KENDARI","total":620},{"name":"KAB. SOPPENG","total":617},{"name":"KAB. DHARMASRAYA","total":611},{"name":"KOTA KEDIRI","total":607},{"name":"KAB. BALANGAN","total":605},{"name":"KAB. MINAHASA SELATAN","total":605},{"name":"KAB. JAYAWIJAYA","total":604},{"name":"KAB. BARRU","total":603},{"name":"KOTA BINJAI","total":601},{"name":"KAB. MINAHASA UTARA","total":600},{"name":"KAB. TOJO UNA UNA","total":594},{"name":"KAB. KEPULAUAN MERANTI","total":593},{"name":"KAB. KATINGAN","total":592},{"name":"KOTA AMBON","total":589},{"name":"KOTA PALANGKA RAYA","total":587},{"name":"KAB. TOLITOLI","total":586},{"name":"KAB. MALAKA","total":581},{"name":"KAB. KOLAKA","total":580},{"name":"KAB. DAIRI","total":576},{"name":"KOTA PEMATANGSIANTAR","total":573},{"name":"KAB. ACEH BARAT","total":572},{"name":"KAB. TULANG BAWANG BARAT","total":572},{"name":"KAB. KEPULAUAN SANGIHE","total":571},{"name":"KAB. MAJENE","total":568},{"name":"KAB. BOMBANA","total":566},{"name":"KOTA PEKALONGAN","total":566},{"name":"KAB. NABIRE","total":563},{"name":"KAB. LUWU TIMUR","total":558},{"name":"KOTA BANJARBARU","total":558},{"name":"KAB. KUTAI BARAT","total":557},{"name":"KAB. BERAU","total":547},{"name":"KAB. BENER MERIAH","total":546},{"name":"KAB. TOBA","total":546},{"name":"KAB. BONE BOLANGO","total":543},{"name":"KAB. MURUNG RAYA","total":543},{"name":"KAB. SEKADAU","total":541},{"name":"KAB. MERAUKE","total":535},{"name":"KAB. HUMBANG HASUNDUTAN","total":534},{"name":"KAB. BANTAENG","total":533},{"name":"KAB. SELUMA","total":532},{"name":"KAB. TORAJA UTARA","total":529},{"name":"KAB. BELU","total":522},{"name":"KAB. BANGKA","total":518},{"name":"KAB. MOROWALI","total":518},{"name":"KAB. NIAS UTARA","total":517},{"name":"KAB. BOALEMO","total":508},{"name":"KAB. MUKOMUKO","total":508},{"name":"KAB. TAPIN","total":508},{"name":"KAB. PULANG PISAU","total":505},{"name":"KAB. BARITO UTARA","total":501},{"name":"KAB. JEMBRANA","total":499},{"name":"KAB. POHUWATO","total":499},{"name":"KAB. SERAM BAGIAN TIMUR","total":498},{"name":"KAB. REJANG LEBONG","total":497},{"name":"KOTA PROBOLINGGO","total":497},{"name":"KAB. NUNUKAN","total":489},{"name":"KOTA BANDA ACEH","total":489},{"name":"KAB. BANGGAI KEPULAUAN","total":484},{"name":"KAB. MOROWALI UTARA","total":484},{"name":"KAB. MALUKU TENGGARA","total":482},{"name":"KOTA BANJAR","total":482},{"name":"KAB. BARITO SELATAN","total":480},{"name":"KAB. HALMAHERA BARAT","total":480},{"name":"KAB. KARIMUN","total":478},{"name":"KOTA TEGAL","total":478},{"name":"KAB. KAUR","total":476},{"name":"KAB. MESUJI","total":475},{"name":"KAB. BULUNGAN","total":474},{"name":"KAB. BENGKULU SELATAN","total":473},{"name":"KAB. BURU","total":473},{"name":"KAB. EMPAT LAWANG","total":467},{"name":"KAB. SERUYAN","total":467},{"name":"KAB. LEMBATA","total":464},{"name":"KAB. ACEH JAYA","total":461},{"name":"KAB. NGADA","total":459},{"name":"KAB. JAYAPURA","total":457},{"name":"KAB. SOLOK SELATAN","total":454},{"name":"KAB. NAGAN RAYA","total":448},{"name":"KAB. GUNUNG MAS","total":444},{"name":"KAB. PASANGKAYU","total":443},{"name":"KAB. BARITO TIMUR","total":442},{"name":"KAB. KEPULAUAN SELAYAR","total":442},{"name":"KOTA PASURUAN","total":442},{"name":"KAB. KEPULAUAN SULA","total":440},{"name":"KAB. NAGEKEO","total":438},{"name":"KAB. MUSI RAWAS UTARA","total":437},{"name":"KAB. MALUKU BARAT DAYA","total":433},{"name":"KOTA DUMAI","total":433},{"name":"KOTA SALATIGA","total":433},{"name":"KAB. PIDIE JAYA","total":430},{"name":"KAB. BUOL","total":428},{"name":"KAB. GORONTALO UTARA","total":428},{"name":"KAB. NIAS","total":425},{"name":"KAB. KEPULAUAN ARU","total":421},{"name":"KAB. MIMIKA","total":421},{"name":"KAB. ROTE NDAO","total":421},{"name":"KAB. ACEH BARAT DAYA","total":410},{"name":"KAB. MAMUJU TENGAH","total":407},{"name":"KAB. MANOKWARI","total":407},{"name":"KOTA PADANG SIDEMPUAN","total":403},{"name":"KAB. ACEH SINGKIL","total":400},{"name":"KAB. PENUKAL ABAB LEMATANG ILIR","total":400},{"name":"KAB. KEPULAUAN TALAUD","total":398},{"name":"KAB. SUMBAWA BARAT","total":397},{"name":"KAB. BUTON","total":396},{"name":"KOTA JAYAPURA","total":395},{"name":"KOTA TIDORE KEPULAUAN","total":395},{"name":"KAB. SAMOSIR","total":394},{"name":"KOTA BIMA","total":394},{"name":"KOTA BATU","total":393},{"name":"KAB. BANGKA BARAT","total":392},{"name":"KAB. BINTAN","total":392},{"name":"KAB. BIAK NUMFOR","total":390},{"name":"KAB. SIMEULUE","total":388},{"name":"KOTA MADIUN","total":386},{"name":"KAB. KOLAKA TIMUR","total":383},{"name":"KOTA LHOKSEUMAWE","total":383},{"name":"KAB. KOLAKA UTARA","total":382},{"name":"KOTA LUBUK LINGGAU","total":382},{"name":"KAB. SORONG","total":380},{"name":"KAB. BURU SELATAN","total":379},{"name":"KAB. KEPULAUAN TANIMBAR","total":375},{"name":"KAB. WAKATOBI","total":375},{"name":"KOTA GORONTALO","total":375},{"name":"KAB. MINAHASA TENGGARA","total":374},{"name":"KAB. BANGKA TENGAH","total":370},{"name":"KAB. PENAJAM PASER UTARA","total":370},{"name":"KOTA SINGKAWANG","total":368},{"name":"KOTA SUBULUSSALAM","total":365},{"name":"KAB. KEPULAUAN MENTAWAI","total":364},{"name":"KAB. PESISIR BARAT","total":363},{"name":"KAB. LAMANDAU","total":361},{"name":"KOTA METRO","total":360},{"name":"KOTA BITUNG","total":358},{"name":"KAB. SUMBA BARAT","total":354},{"name":"KAB. BANGLI","total":353},{"name":"KOTA PRABUMULIH","total":353},{"name":"KAB. KEPAHIANG","total":351},{"name":"KAB. MUNA BARAT","total":351},{"name":"KAB. BENGKULU TENGAH","total":349},{"name":"KOTA TEBING TINGGI","total":349},{"name":"KOTA BLITAR","total":348},{"name":"KAB. NIAS BARAT","total":344},{"name":"KOTA BONTANG","total":341},{"name":"KOTA TERNATE","total":339},{"name":"KAB. LINGGA","total":336},{"name":"KOTA LANGSA","total":336},{"name":"KAB. BOLAANG MONGONDOW UTARA","total":333},{"name":"KAB. BUTON TENGAH","total":331},{"name":"KOTA GUNUNGSITOLI","total":331},{"name":"KAB. PULAU TALIABU","total":330},{"name":"KOTA PAREPARE","total":328},{"name":"KAB. YAHUKIMO","total":327},{"name":"KOTA TANJUNG BALAI","total":325},{"name":"KAB. HALMAHERA TIMUR","total":324},{"name":"KOTA PANGKAL PINANG","total":324},{"name":"KOTA PAYAKUMBUH","total":324},{"name":"KAB. KLUNGKUNG","total":322},{"name":"KAB. MALINAU","total":321},{"name":"KAB. KONAWE UTARA","total":317},{"name":"KOTA MAGELANG","total":316},{"name":"KOTA SORONG","total":316},{"name":"KAB. PULAU MOROTAI","total":313},{"name":"KOTA TANJUNG PINANG","total":312},{"name":"KOTA BAU BAU","total":309},{"name":"KOTA SUNGAI PENUH","total":308},{"name":"KAB. SABU RAIJUA","total":307},{"name":"KAB. TELUK BINTUNI","total":306},{"name":"KOTA TARAKAN","total":306},{"name":"KAB. GAYO LUES","total":303},{"name":"KAB. SUMBA TENGAH","total":302},{"name":"KOTA PAGAR ALAM","total":301},{"name":"KAB. MAPPI","total":300},{"name":"KAB. NATUNA","total":300},{"name":"KOTA PALOPO","total":298},{"name":"KAB. BELITUNG","total":293},{"name":"KAB. FAK FAK","total":292},{"name":"KAB. BUTON UTARA","total":288},{"name":"KAB. KAYONG UTARA","total":288},{"name":"KOTA BUKITTINGGI","total":287},{"name":"KAB. BANGKA SELATAN","total":286},{"name":"KOTA PARIAMAN","total":283},{"name":"KAB. KEP. SIAU TAGULANDANG BIARO","total":281},{"name":"KOTA MOJOKERTO","total":280},{"name":"KAB. LEBONG","total":279},{"name":"KAB. KEPULAUAN YAPEN","total":274},{"name":"KAB. BANGGAI LAUT","total":268},{"name":"KAB. ASMAT","total":264},{"name":"KAB. BUTON SELATAN","total":256},{"name":"KAB. BELITUNG TIMUR","total":255},{"name":"KAB. BOLAANG MONGONDOW SELATAN","total":252},{"name":"KAB. RAJA AMPAT","total":249},{"name":"KAB. BOLAANG MONGONDOW TIMUR","total":246},{"name":"KAB. LANNY JAYA","total":240},{"name":"KAB. SORONG SELATAN","total":235},{"name":"KAB. PANIAI","total":229},{"name":"KAB. HALMAHERA TENGAH","total":228},{"name":"KOTA SAWAHLUNTO","total":226},{"name":"KOTA TUAL","total":225},{"name":"KAB. KEEROM","total":222},{"name":"KOTA KOTAMOBAGU","total":214},{"name":"KAB. PEGUNUNGAN BINTANG","total":206},{"name":"KAB. PAKPAK BHARAT","total":205},{"name":"KAB. BOVEN DIGOEL","total":203},{"name":"KOTA TOMOHON","total":198},{"name":"KAB. KEPULAUAN ANAMBAS","total":196},{"name":"KAB. KAIMANA","total":190},{"name":"KAB. SUKAMARA","total":187},{"name":"KAB. SARMI","total":180},{"name":"KOTA SOLOK","total":178},{"name":"KAB. MAMBERAMO RAYA","total":163},{"name":"KAB. TOLIKARA","total":160},{"name":"KOTA SIBOLGA","total":160},{"name":"KOTA PADANG PANJANG","total":159},{"name":"KAB. KONAWE KEPULAUAN","total":158},{"name":"KAB. TELUK WONDAMA","total":148},{"name":"KAB. MAHAKAM ULU","total":146},{"name":"KAB. TAMBRAUW","total":137},{"name":"KAB. PEGUNUNGAN ARFAK","total":133},{"name":"KAB. WAROPEN","total":129},{"name":"KAB. SUPIORI","total":119},{"name":"KAB. DEIYAI","total":116},{"name":"KAB. MAYBRAT","total":116},{"name":"KAB. MANOKWARI SELATAN","total":114},{"name":"KAB. YALIMO","total":110},{"name":"KAB. DOGIYAI","total":108},{"name":"KOTA SABANG","total":106},{"name":"KAB. TANA TIDUNG","total":100},{"name":"KAB. PUNCAK","total":78},{"name":"KAB. PUNCAK JAYA","total":67},{"name":"KAB. INTAN JAYA","total":66},{"name":"KAB. MAMBERAMO TENGAH","total":65},{"name":"KAB. ADM. KEP. SERIBU","total":63},{"name":"KAB. NDUGA","total":49}];
export const topKabupaten = kabupatenSchoolCount.slice(0, 10).map((k) => ({ name: k.name, value: k.total }));
