// Зображення, завантажені з Figma (imageRef → файл у src/assets/img)
const img = (ref) => new URL(`./img/${ref}.png`, import.meta.url).href;

export const images = {
  logo: img('0d969eabc4a35ab66e54daf12c887bd68b558b36'),
  placeholder: img('a07ba2553880bc7891a3db275d3a7ea42d034bc8'),

  // Home
  homeHero: img('e033efe3c179772778a3751b38661f5a1213b582'),
  feature1: img('547f3741b0016d1877713b71094f8fe50e0e8f92'),
  feature2: img('c4f0d043ca63a73c66a0c1a38a2d67fa7b1bfaed'),
  feature3: img('3a9b0ed410e45026df340269ad8a35b525e8cae2'),
  feature4: img('e2c547a3b1ece6477d6babdcabd12d7bce99267a'),
  feature5: img('af2fcbe51034ff4e252a767f3ef8c7159f57dea8'),
  feature6: img('de303a3ddc9dc2f58208dffaefb9e190b3ae876a'),
  feature7: img('22d5324c3b39eaa0b8dd429f7ef4ddca7b0f4e22'),
  works1: img('1ca596153928ea0090091017074e8677cc765a5b'),
  works2: img('098736b24160a4305f96a3b2edc33fc56b3a5338'),
  works3: img('965c677aba08a7fbf062d73fe4d9794893f32a40'),

  // Tuning & Detailing
  tuningHero: img('d4ac4b5cdb4f2f796798900bc3910bd8a0c40d84'),
  tuningWhy1: img('ae02096401897aa22bae783e16a9ae3042218b7c'),
  tuningWhy2: img('a07ba2553880bc7891a3db275d3a7ea42d034bc8'),
  tuningWhy3: img('7c5712c5ee7c842d752e24d1a2c1f0d7072b396d'),
  tuningService1: img('33bb758b11003d5a8e9165ed6ecea891f2bdc39e'),
  tuningService2: img('9794cbfd6f31c2d03e167e1e1690d0a2ae66ac9b'),
  tuningService3: img('bfd6bbf4ef64b56c1e62048ffb79149ff59cd7ba'),
  tuningWorkChip: img('dcab78f0f0060755e928cfaf1bbe3154814ff7df'),
  tuningWorkDetailing: img('5280a6c1907271c2ef847d6b0c1e16d2abd43251'),
  avatar1: img('c09c346bca845bb0f903ce04c505866a76ce6a32'),
  avatar2: img('036e29b2dc7a29de7c1158cbefa68756cbeb23fd'),
  avatar3: img('df329dd19a86d4432ca22063fb5da778006683c8'),
  avatar4: img('4c617b552a652a3db2d01794ff72316bc665284d'),

  // Auto Parts
  partOil: img('ba7e3658964923fa4bf4cc1bcb0212820a1c3bcb'),
  partBattery: img('85536798fae307836580c71cadab18cbbc9ddb3d'),
  partBrakes: img('f17355b00e7fc1347ff27e7baa3aa3bae075d505'),
  partFilters: img('afb6406759f1a915e6f0342b679a8515eb7d4803'),
  partPlugs: img('7d038359bbe7fd2c9f5491700b4d68a43e48ef70'),
  brandBosch: img('f2d7e084a6366bc71dde9c0d373ea802203c83f5'),
  brandMann: img('11f2b085060a4d4de16083c544de107f0df4dbfa'),
  brandMotul: img('72d9e700324a6768b10b3a2e06ba82a8cb0ba447'),
  brandTata: img('d68755f73fbacd63f163eeaa47c6b1048ea2d36e'),

  // Service - Tires
  tiresHero: img('04be776e7e0335a01ff04a1e40fc11260c65a5e8'),
  tires1: img('7672a713da711d7b32b316a900a19255da1df610'),
  tires2: img('5035efae2efa7ee43dc804f2223151a413942b64'),
  tires3: img('c9b0b521af5a57e77faf103adea9db35c7135313'),
  tires4: img('7531b0a61eb7be78e2e7c88c7c3cf72eaaaf335f'),
  tiresAvatar1: img('9e9e87b982a2aaab7f10e1b0d1debf84decdb21e'),
  tiresAvatar2: img('b9a7fce369dae04af58b1316ceff213c6a7669ba'),
  tiresAvatar3: img('35c3c05f5dbae74bfcdbfff6c32f26dced0077b3'),
  tiresAvatar4: img('bea85d3bd5437324823b8163c3682842af6b4777'),

  // Exterior Tuning - Electronics
  exteriorCard1: img('b0d1455b74910e05f8da4056a0d7f95e59acb504'),
  exteriorCard2: img('111f2a9b72dc224d8cbe3faf4ea7176a71df03ea'),
  exterior1: img('899eb9274e499dcb6afc5f1e3e93f95017fa35b2'),
  exterior2: img('cbcd7406748a23313d93528326870c7a5e8394bf'),
  exterior3: img('516cfd58a58e1eec15c2d6740a2888f1c2ba771d'),
};
