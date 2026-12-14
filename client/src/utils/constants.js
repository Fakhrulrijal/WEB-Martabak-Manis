export const DESA_SEKARAN = [
  'Sekaran',
  'Miru',
  'Siman',
  'Kendal',
  'Kebalan Kulon',
  'Kebalan Pelang',
  'Bulutengger',
  'Karang',
  'Jugo',
  'Kudikan',
  'Manyar',
  'Moro',
  'Ngarum',
  'Porodeso',
  'Sungegeneng',
  'Titik',
  'Trosono',
  'Besur',
  'Bugel',
  'Latek',
  'Kembangan',
];

export const ORDER_STATUSES = [
  'Menunggu Konfirmasi',
  'Pesanan Dikonfirmasi',
  'Sedang Dibuat',
  'Siap Dikirim',
  'Dalam Perjalanan',
  'Pesanan Selesai',
  'Dibatalkan',
];

export const TRACKING_STAGES = [
  {
    status: 'Menunggu Konfirmasi',
    icon: 'schedule',
    description: 'Pesanan diterima oleh sistem toko dan masuk ke antrean dasbor admin.',
  },
  {
    status: 'Pesanan Dikonfirmasi',
    icon: 'verified',
    description: 'Toko telah menyetujui pesanan dan meneruskannya ke dapur.',
  },
  {
    status: 'Sedang Dibuat',
    icon: 'skillet',
    description: 'Martabak manis Anda sedang dipanggang hangat dengan topping pilihan.',
  },
  {
    status: 'Siap Dikirim',
    icon: 'inventory_2',
    description: 'Pesanan sudah dikemas rapi dan menunggu pengantaran.',
  },
  {
    status: 'Dalam Perjalanan',
    icon: 'delivery_dining',
    description: 'Pesanan sedang diantarkan menuju alamat tujuan di Kecamatan Sekaran.',
  },
  {
    status: 'Pesanan Selesai',
    icon: 'task_alt',
    description: 'Martabak manis telah diterima oleh pemesan. Selamat menikmati!',
  },
];

export const DEFAULT_COORDS = {
  latitude: -7.0156,
  longitude: 112.2642,
};

export const STITCH_IMAGES = {
  hero: 'https://lh3.googleusercontent.com/aida/ALJJyrAxPx428dPe5ReR50-do7wG1n0LkG_ggz76y4c1QS340BuX5yeALUp7GB-KbTWT6ho4TDB6B_D9phqgCv7IihFOGx4SKyvuPIDTtSY8he9qMr21i0fY5MdpOT8dnoz6H_QvKdKVXkmxK7zFgVUkEakYerXVMUZ12AmbBpZ0lT26jNn-iF2QHm0C62X3LdQdJ2NdQ-oaOfcXN8yEwPRzxADBZ7litBbdigFcP3Emy32YBtyhk59SJfrc',
  catNonKombinasi:
    'https://lh3.googleusercontent.com/aida/ALJJyrAYYRXCAnkeBrCxJWHbNXS0caXJNTnS1KiJWHwySguEWOeqaRZ5vYJi6j6T4_GceJmLsbdA5N97N2ox_CyftqQG2yR8NZZ-QHOXc3DITj6jOGIQ3gdqV09sxtHijLCu_Q_lgEfVKQjoILNSOB7WeGL_5rjZaaTD-NZndEwkF4BGPGmbAjSGO6s3v0q6Sfl27uTVo7mL6HZaVXJmMmTlXi7K5NjCgnl3xCEefrYsNCGuDZ2ZNBeXLlsOY9LD',
  catKombinasi:
    'https://lh3.googleusercontent.com/aida/ALJJyrACm-p-9q1VdWhX5twqoq4GVtM61enCjzD3Y7qwQRt9dWiie3NqMixEaJ96NxiTqrkn2Y-r8hUacDglzvj0LUbK9zH6O00Om3AKNjqe5eJ4WDxOyIrHA5PHajmepb0dSQ8GuDT59OQMlH5wy4xa13JiL0O6-79h6la96FME-ItBO-8I2Bo9T15z7e7TN-C8SHgOladliF02b795Q4xfX5pE64X95hsciU1vasCCvIXSgTRSFmU8ps4',
  cokelatKlasik:
    'https://lh3.googleusercontent.com/aida/ALJJyrAlM8EMjM_iM7ulXc1pI5D-tL6o_O8MAu-V9pdU2Yk790IAzlO77trrPF6ZZUXJuq2duOUUXzH_8VzyJt_NWv2VGq-3EFR93WcJHrDj0Pcz-5qIvseiD4XnYZ1hKqdZx406U36TLk7rMi6fqRbpby2-D554Jk10Y2VfNFHls5A_QzNBLBMFxZdkuwkLIoU82r3ZQuwusMOsoOBruJBLRhb7OoF48TUq8KRsH3mGXqJ-WEw5Pl6OHQ',
  kejuSusu:
    'https://lh3.googleusercontent.com/aida/ALJJyrD10xuDwjkaLX3RehNMERG_XP2Wm3vOYtxKtUuQU27yOVnTUs1UGBMXOezPCVnoafsFOQe0q9HnmCFGEo7r75DUALoiZqdH-YGHHeaomGT-AVDmrp31xgpAnh4cUyL2-LFm2JG08yrr8nfEs3lxQhE2PEnVTalJOLGvQwwIwKhTZrIt8wy-WWkotOLPP88wE4FSPLwKBZ6BFK-WHjvf-aLwQL5qponsXWyVsEupm0RCh70p',
  kacangWijen:
    'https://lh3.googleusercontent.com/aida/ALJJyrDYNCvOnrvo6szhCv2wj_CkhxdpTMrYGm3SqBLKUyPZ3RLyTfdoH-MG3a9hjDELOM8HQ_Xd6v7S0gJOezOZVEmY56T0u-IcIcXzi3QBS_YzamJIo0aDqzf9yfY2lqAhFkxT1DdAaVw5REb9yTS74M1B24Y4lpbof28s2ufZ1Z4v4DjXeGZUZsYUTy5ykHdHEvS4sGwDKF2zgkglBUyk1evAyc7QJltuePMtitIY2C7hkolxVrE',
  cokelatKacang:
    'https://lh3.googleusercontent.com/aida/ALJJyrD85oLB9OysAA5rgyUVPoggLfnSihjHFiJk9bCWuXD_rX49JmaNBoxcuGXav39zkIP1btippx1ghUJNdCW72r-wg7odtYF_zsBanY-ND_F3nbSh5HFOiyCPiodlrjt3L4NPMzPlZhpob9Wn-hPHuGwix6X55pSGjTgK5W4yV1usJK4Oa75eO53lAxjPtlMXmvBo_tP0k7Hm7hRMkfH-yGvkLSRECntIsXyJtsZJ6ruAxsDB35O-1pZNjjt6teJL',
  kejuCokelat:
    'https://lh3.googleusercontent.com/aida/ALJJyrAI82yT2ZZlUTj514gfzBPe3PztDDSbpRTfLC_B9RTNxnq5y2d50xdn2FufvlNAxbMX-Ycg47MXdQ9J898GAA6hJ75c2i0QnNHrbRhoaBe7rs6ppMKQQV2AFIbWrzOXtLJV9O7t7-TWCIe2cUf74Shc8KIPK9Yh13kvWihRV60hSKlik8ERlClQRss4d4HU6VtDASzYEzTYaDKBW1SauAfyL1PlJRLVMf-eCBFKE_Z0KsFdqGnb_Etb3Y3Ypw',
  pandanKeju:
    'https://lh3.googleusercontent.com/aida/ALJJyrAKZA9YR7Icw0GRmlQ6czJ4vRbbYhx3XR1sX7JWiakA7tchzvgI_8O5wZ73wKhREKJqxGzCM84ssmp5HB88rTbUQVRhmXfpEesTc5ZMIv-O0KSXXg-hEb9adXnnV6Zio1a4lng9eiWy-Kj6700G6azEqsmwWGTE8FhjU3VbMEtXl4wQt6XCgK8QQfBCqMtU_Nyo1brnQKY-AKAuHia7Hv5tFMuJwAbge8D-F2KzCBKubDB_DOgCCHH7o5Zm',
  jagungKeju:
    'https://lh3.googleusercontent.com/aida/ALJJyrCPd2tNatj6hM92yopBHQAL-IFdfoyG9ZGTR3VnW4JxDo19kjj2feSFFvPLvWnXQtw_KUKy2YZ5c_43sG7NIPSA9EzOJT5DiCt7mD6iospBJOhH78Vcj34b7EZ8K3QMuGBjxmVAZLo77Gvbf6ESGqrFJiJul7ep6wRMf9sIvcNvEJ_YLkKQjXB7UFepsxExw02rAriWO7_c2uxb3u0Y3j_OctY6xkf1XEkbvLf9fB9_IXFfxB0oHsAwXvvA',
  redVelvetKeju:
    'https://lh3.googleusercontent.com/aida/ALJJyrC92CScKp2mbVGbdmBb9E_ubnL9m3so2y67XnGP_NQwiigD_dfQ-uv2DPffyjm5FmxcehFJ70WdDrsr5wbqN7vT_SyqhPqnu-cuz-HtevE9d6sih_p5ZZ1PhjH3mvyzMbCqbR-L5rKr7lFNaTU5RV4EDExkJTw8evfJ3ipinR8s0MX9W84oyj3xkedf9xYm2pwH0AYJV2NeP8NeB_rSU3ZH3LwERaah134YaRpYh-nlX3h0izDT6WiJaqg',
  spesialKomplit:
    'https://lh3.googleusercontent.com/aida/ALJJyrBHZdz5owjLanf23-_v4u84bIX9km8ITPCjIRfY5NzjblbPG4qxcvl3EQXS5nZU7q13Bhs0ZrQ6oVUSkuoVNbXYJ04lCPyRWINZjTlP776I-81AVdlycjtwckY3O-UFaEdhEZOoeMu0Re7X1TGqKSuRHFFaQwlx5ZcHa1okvDk17Iiuuko9UiTMr_PwtUYNVJEloAYOGX6XJ9z9VuZLvpYoMvTARuW269w305GcFMTlroI7PhAVkg',
};

export const PRODUCT_IMAGE_PRESETS = [
  { label: 'Martabak Cokelat Klasik', url: STITCH_IMAGES.cokelatKlasik },
  { label: 'Martabak Keju Susu', url: STITCH_IMAGES.kejuSusu },
  { label: 'Martabak Kacang Wijen', url: STITCH_IMAGES.kacangWijen },
  { label: 'Martabak Cokelat Kacang', url: STITCH_IMAGES.cokelatKacang },
  { label: 'Martabak Keju Cokelat', url: STITCH_IMAGES.kejuCokelat },
  { label: 'Martabak Pandan Keju', url: STITCH_IMAGES.pandanKeju },
  { label: 'Martabak Jagung Keju', url: STITCH_IMAGES.jagungKeju },
  { label: 'Martabak Red Velvet Keju', url: STITCH_IMAGES.redVelvetKeju },
  { label: 'Martabak Spesial Komplit', url: STITCH_IMAGES.spesialKomplit },
];
