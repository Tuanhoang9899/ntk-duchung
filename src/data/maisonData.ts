import heroHenVoiGioDong from '../assets/images/hero_hen_voi_gio_dong_1798173320860.jpg';
import heroAoDaiDiSan from '../assets/images/hero_ao_dai_di_san_1798173320246.jpg';
import lookChanBongDoSon from '../assets/images/look_chan_bong_do_son_1798173322060.jpg';
import lookChanBongNgocBich from '../assets/images/look_chan_bong_ngoc_bich_1798173323237.jpg';
import lookAoDaiHoaTiet from '../assets/images/look_ao_dai_hoa_tiet_1798173323753.jpg';
import atelierCraft from '../assets/images/atelier_savoir_faire_craft_1798173325437.jpg';

export type LookCategory = 'all' | 'chan-bong' | 'ao-dai' | 'couture';

export interface HeroSlide {
  id: string;
  index: string;
  season: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetCategory: LookCategory;
  image: string;
  imageAlt: string;
  imagePosition: string;
}

export interface CoutureLook {
  id: string;
  lookNumber: string;
  name: string;
  collection: string;
  season: string;
  category: Exclude<LookCategory, 'all'>;
  categoryLabel: string;
  material: string;
  craftHours: string;
  silhouette: string;
  story: string;
  image: string;
  imageAlt: string;
  aspectClass?: string;
}

export interface SavoirFaireChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  metricValue: string;
  metricLabel: string;
  secondaryValue: string;
  secondaryLabel: string;
  image: string;
  imageAlt: string;
}

export interface JournalEntry {
  id: string;
  publication: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const IMAGES = {
  heroHenVoiGioDong,
  heroAoDaiDiSan,
  lookChanBongDoSon,
  lookChanBongNgocBich,
  lookAoDaiHoaTiet,
  atelierCraft,
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'hen-voi-gio-dong',
    index: '01',
    season: 'Thu Đông 2026 · Vietnam International Fashion Week',
    title: 'Hẹn Với Gió Đông',
    subtitle:
      'Bản giao hưởng giữa ký ức áo chần bông Hà Nội xưa và cấu trúc tạo khối Haute Couture đương đại trên nền nhung the, tơ tằm và sắc đỏ son.',
    ctaLabel: 'Khám Phá Lookbook',
    targetCategory: 'chan-bong',
    image: IMAGES.heroHenVoiGioDong,
    imageAlt: 'Thiết kế áo chần bông đỏ son phối nhung đen trong bộ sưu tập Hẹn Với Gió Đông của NTK Đức Hùng',
    imagePosition: 'object-[50%_22%]',
  },
  {
    id: 'ao-dai-di-san',
    index: '02',
    season: 'Di Sản Thủ Công · Hà Nội Atelier',
    title: 'Áo Dài Nhung The & Chỉ Vàng',
    subtitle:
      'Giữ trọn thần thái uy nghi của tà áo dài Việt Nam nguyên bản, thăng hoa qua nghệ thuật thêu tay thủ công trên chất liệu nhung tuyển chọn.',
    ctaLabel: 'Xem Bộ Sưu Tập Áo Dài',
    targetCategory: 'ao-dai',
    image: IMAGES.heroAoDaiDiSan,
    imageAlt: 'Áo dài nhung xanh đen thêu chỉ vàng thủ công của NTK Đức Hùng giữa kiến trúc đá tự nhiên',
    imagePosition: 'object-[50%_24%]',
  },
  {
    id: 'savoir-faire-atelier',
    index: '03',
    season: 'Maison Đức Hùng · Từ Năm 1986',
    title: 'Nghệ Thuật Chần Bông Thủ Công',
    subtitle:
      'Mỗi đường kim mũi chỉ đều được nghệ nhân khâu tay tỉ mỉ suốt hơn 120 giờ, đánh thức vẻ đẹp tinh xảo của di sản thủ công Bắc Bộ.',
    ctaLabel: 'Khám Phá Thủ Công',
    targetCategory: 'couture',
    image: IMAGES.atelierCraft,
    imageAlt: 'Nghệ nhân Atelier Đức Hùng thực hiện kỹ thuật chần bông thủ công trên nền nhung đỏ son',
    imagePosition: 'object-center',
  },
];

export const HERITAGE_METRICS = [
  { value: '40 Năm', label: 'Hành Trình Sáng Tạo (1986 – 2026)' },
  { value: '120+ Giờ', label: 'Thủ Công Hoàn Thiện Mỗi Thiết Kế' },
  { value: '100%', label: 'Tơ Tằm, Nhung The & Chần Bông Tay' },
  { value: 'Hà Nội', label: 'Private Atelier & Bespoke Salon' },
];

export const COUTURE_LOOKS: CoutureLook[] = [
  {
    id: 'look-01',
    lookNumber: 'Look 01',
    name: 'Áo Khoác Chần Bông Đỏ Son Hoa 4D',
    collection: 'Hẹn Với Gió Đông',
    season: 'Thu Đông 2026',
    category: 'chan-bong',
    categoryLabel: 'Áo Chần Bông',
    material: 'Lụa tơ tằm chần bông tay, hoa trà lụa 4D, quần lụa ngà',
    craftHours: '135 giờ thủ công',
    silhouette: 'Phom chiết eo cấu trúc kết hợp cổ đứng tối giản và quần ống suông mềm mại',
    story:
      'Tái hiện sắc đỏ son đặc trưng của sơn mài và lễ hội Bắc Bộ trên phom dáng áo chần bông hiện đại. Ba đóa hoa trà đắp nổi 4D tại vai phải được tạo hình thủ công từ 48 cánh lụa nhuộm chuyển sắc.',
    image: IMAGES.lookChanBongDoSon,
    imageAlt: 'Look 01 — Áo khoác chần bông đỏ son đính hoa trà 4D phối quần lụa ngà',
  },
  {
    id: 'look-02',
    lookNumber: 'Look 02',
    name: 'Áo Choàng Nhung Đen Chần Quả Trám',
    collection: 'Có Một Mùa Đông Như Thế',
    season: 'Thu Đông 2024',
    category: 'couture',
    categoryLabel: 'Haute Couture',
    material: 'Nhung đen thượng hạng, lót lụa đồng cổ, bông tơ tự nhiên',
    craftHours: '160 giờ thủ công',
    silhouette: 'Áo choàng cape quá khổ kiến trúc, cổ dựng cao uy quyền',
    story:
      'Lấy cảm hứng từ những đêm đông sâu lắng của phố cổ Hà Nội, thiết kế áo choàng nhung đen sử dụng kỹ thuật chần quả trám tỉ lệ lớn, để lộ lớp lót lụa màu đồng ấm áp theo từng chuyển động sải bước.',
    image: IMAGES.lookChanBongNgocBich,
    imageAlt: 'Look 02 — Áo choàng cape nhung đen chần quả trám lót lụa màu đồng cổ',
  },
  {
    id: 'look-03',
    lookNumber: 'Look 03',
    name: 'Áo Dài Bạch Liên Tơ Tằm & Organza',
    collection: 'Di Sản Áo Dài Việt',
    season: 'Xuân Hè 2026',
    category: 'ao-dai',
    categoryLabel: 'Áo Dài Di Sản',
    material: 'Lụa Hà Đông nguyên bản, tơ organza mờ, chỉ bạc thêu tay',
    craftHours: '148 giờ thủ công',
    silhouette: 'Phom áo dài truyền thống chiết ly mềm, tay loe nhẹ xuyên thấu',
    story:
      'Vẻ đẹp thuần khiết của hoa sen trắng mùa hạ được khắc họa bằng kỹ thuật thêu nổi ba chiều kết hợp đính kết tinh giản, tạo độ bắt sáng thanh tao dưới ánh nắng tự nhiên.',
    image: IMAGES.lookAoDaiHoaTiet,
    imageAlt: 'Look 03 — Áo dài trắng ngà lụa Hà Đông phối organza thêu hoa sen trắng nổi',
  },
  {
    id: 'look-04',
    lookNumber: 'Look 04',
    name: 'Măng Tô Chần Bông Cẩm Chướng Đêm Đông',
    collection: 'Hẹn Với Gió Đông',
    season: 'Thu Đông 2026',
    category: 'couture',
    categoryLabel: 'Haute Couture',
    material: 'Nhung the dệt hoa nổi, lụa tơ tằm đen tuyền, chỉ thêu đồng sắc',
    craftHours: '190 giờ thủ công',
    silhouette: 'Măng tô dáng chữ A vạt dài kết hợp tay áo loe cấu trúc kịch tính',
    story:
      'Thiết kế mở màn ấn tượng trên sàn diễn Tuần lễ Thời trang Quốc tế Việt Nam — kết tinh cảm quan sân khấu sâu sắc của NSƯT Đức Hùng với ngôn ngữ thời trang cao cấp đương đại.',
    image: IMAGES.heroHenVoiGioDong,
    imageAlt: 'Look 04 — Măng tô chần bông đỏ thẫm phối nhung đen dáng chữ A cấu trúc',
  },
  {
    id: 'look-05',
    lookNumber: 'Look 05',
    name: 'Áo Dài Lễ Phục Nhung Lam Thêu Chỉ Vàng',
    collection: 'Kinh Kỳ Nguyệt Ảnh',
    season: 'Di Sản Bespoke',
    category: 'ao-dai',
    categoryLabel: 'Áo Dài Di Sản',
    material: 'Nhung tơ tằm xanh lam đậm, chỉ kim tuyến vàng cổ thêu thủ công',
    craftHours: '210 giờ thủ công',
    silhouette: 'Áo dài cổ cao trang nghiêm kèm tà choàng lễ phục dài 2,4 mét',
    story:
      'Dành riêng cho những sự kiện văn hóa đối ngoại và dạ tiệc trang trọng. Họa tiết cổ điển được thêu tay đối xứng suốt 6 tuần liên tục tại xưởng may đo riêng của NTK Đức Hùng.',
    image: IMAGES.heroAoDaiDiSan,
    imageAlt: 'Look 05 — Áo dài lễ phục nhung xanh đen thêu hoa văn chỉ vàng cổ có tà dài',
  },
  {
    id: 'look-06',
    lookNumber: 'Look 06',
    name: 'Kỹ Thuật Chần Bông Thủ Công Độc Bản',
    collection: 'Dệt Nắng Đông',
    season: 'Lưu Trữ Atelier',
    category: 'chan-bong',
    categoryLabel: 'Áo Chần Bông',
    material: 'Nhung đỏ thẫm, chỉ tơ vàng thủ công, bông tơ tằm ép mỏng',
    craftHours: '120 giờ thủ công',
    silhouette: 'Phát triển rập đo trực tiếp trên số đo riêng từng khách hàng',
    story:
      'Từng ô chần quả trám được căn chỉnh chính xác đến từng milimet bằng phấn may truyền thống trước khi khâu tay hoàn toàn, giữ độ phồng nhẹ, ấm áp nhưng vẫn ôm trọn đường nét thanh thoát.',
    image: IMAGES.atelierCraft,
    imageAlt: 'Look 06 — Cận cảnh kỹ thuật chần bông thủ công trên nhung đỏ tại Atelier Đức Hùng',
  },
];

export const SAVOIR_FAIRE_CHAPTERS: SavoirFaireChapter[] = [
  {
    id: 'chan-bong',
    number: '01',
    title: 'Nghệ Thuật Chần Bông Bắc Bộ',
    subtitle: 'Từ ký ức mùa đông Hà Nội đến sàn diễn Haute Couture',
    description:
      'NTK Đức Hùng là người tiên phong nâng tầm chiếc áo chần bông dân gian thành di sản thời trang cao cấp. Lớp bông tơ tự nhiên siêu nhẹ được chần tay giữa hai bề mặt nhung the và lụa tơ tằm, tạo nên phom dáng đứng vững nhưng mềm mại tựa hơi thở.',
    metricValue: '120 – 190',
    metricLabel: 'Giờ khâu chần thủ công cho mỗi thiết kế',
    secondaryValue: '3 Lớp',
    secondaryLabel: 'Nhung the · Bông tơ tự nhiên · Lót lụa',
    image: IMAGES.atelierCraft,
    imageAlt: 'Cận cảnh nghệ nhân chần bông bằng tay trên nền vải nhung đỏ son',
  },
  {
    id: 'hoa-4d',
    number: '02',
    title: 'Đắp Nổi 4D & Sắc Màu Sân Khấu',
    subtitle: 'Dấu ấn "Phù thủy của sắc màu" từ nền tảng nghệ thuật truyền thống',
    description:
      'Xuất thân từ nghệ thuật sân khấu và gắn bó với văn hóa Hà Nội từ năm 1986, Đức Hùng xử lý bảng màu tương phản đầy tự sự: đỏ son, đen tuyền, vàng đồng và trắng ngà. Từng cánh hoa lụa được cắt nhiệt, tạo gân và đính kết 4D hoàn toàn bằng tay.',
    metricValue: '48+ Cánh',
    metricLabel: 'Lụa nhuộm thủ công tạo nên một cụm hoa 4D',
    secondaryValue: '1986',
    secondaryLabel: 'Năm khởi đầu hành trình sáng tạo tại Hà Nội',
    image: IMAGES.lookChanBongDoSon,
    imageAlt: 'Chi tiết hoa trà 4D đính kết thủ công trên áo khoác chần bông đỏ son',
  },
  {
    id: 'ao-dai',
    number: '03',
    title: 'Áo Dài Nguyên Bản & Lụa Tơ Tằm',
    subtitle: 'Tôn vinh vóc dáng và khí chất phụ nữ Việt',
    description:
      'Không phá vỡ cấu trúc cốt lõi của tà áo dài truyền thống, mỗi thiết kế của Nhà mốt tập trung vào độ rủ tinh tế của lụa Hà Đông, nhung the và nghệ thuật thêu tay thủ công — mang lại sự uy nghi nhưng vẫn nhẹ nhàng, đương đại.',
    metricValue: '24 Số Đo',
    metricLabel: 'Chuẩn mực dựng rập may đo Bespoke tại salon',
    secondaryValue: '3 Lần Thử',
    secondaryLabel: 'Tinh chỉnh phom trực tiếp cùng NTK Đức Hùng',
    image: IMAGES.lookAoDaiHoaTiet,
    imageAlt: 'Áo dài lụa Hà Đông thêu tay hoa sen trắng tinh xảo',
  },
];

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'vifw-hen-voi-gio-dong',
    publication: 'Runway Review · VIFW',
    date: 'Tháng 11, 2026',
    readTime: '4 phút đọc',
    title: '“Hẹn Với Gió Đông”: Khi áo chần bông Hà Nội đối thoại cùng thế hệ đương đại',
    excerpt:
      'Trên sàn diễn Tuần lễ Thời trang Quốc tế Việt Nam, NTK Đức Hùng mang đến bản trường ca mùa đông đầy cảm xúc với kỹ thuật chần bông thủ công và sự giao thoa ấn tượng cùng thế hệ người mẫu trẻ.',
    body: [
      'Giữa không gian ánh sáng sâu thẳm của Tuần lễ Thời trang Quốc tế Việt Nam Thu Đông, những thiết kế đầu tiên trong bộ sưu tập “Hẹn Với Gió Đông” của NTK – NSƯT Đức Hùng xuất hiện như một lát cắt ký ức sống động về mùa đông Bắc Bộ.',
      'Vẫn trung thành với “đặc sản” áo chần bông đã làm nên thương hiệu suốt nhiều thập kỷ, nhưng lần này Đức Hùng mở rộng biên độ sáng tạo bằng các phom dáng cách tân mạnh mẽ: từ áo khoác dáng lửng chiết eo sắc sảo, áo choàng cape phủ đất cho đến những cụm hoa trà 4D nở rộ trên nền đỏ son và nhung đen.',
      'Điều làm nên sức hút bền bỉ của Maison Đức Hùng không nằm ở sự phô trương kỹ xảo, mà ở cảm xúc chân thành dành cho chất liệu bản địa. Từng mét lụa tơ tằm, nhung the đều giữ được độ ấm tự nhiên, giúp trang phục bước từ sàn diễn thẳng vào đời sống đương đại với tinh thần sang trọng và tự hào văn hóa.',
    ],
    image: IMAGES.heroHenVoiGioDong,
    imageAlt: 'Sàn diễn bộ sưu tập Hẹn Với Gió Đông của NTK Đức Hùng',
    featured: true,
  },
  {
    id: 'co-mot-mua-dong-nhu-the',
    publication: 'Editorial · Thời Trang & Di Sản',
    date: 'Tháng 12, 2024',
    readTime: '3 phút đọc',
    title: '“Có Một Mùa Đông Như Thế” và dấu ấn thủ công vượt thời gian của Đức Hùng',
    excerpt:
      'Sự kết hợp giữa chất liệu nhung the cao cấp, đường chần quả trám tinh xảo và bảng màu tương phản đã tạo nên khoảnh khắc khó quên của mùa thời trang Thu Đông Hà Nội.',
    body: [
      'Tiếp nối thành công vang dội từ bộ sưu tập “Dệt Nắng Đông”, NTK Đức Hùng giới thiệu “Có Một Mùa Đông Như Thế” với hơn 30 thiết kế chần bông thủ công được thực hiện xuyên suốt nhiều tháng tại xưởng Atelier Hà Nội.',
      'Mỗi thiết kế là một nghiên cứu tỉ mỉ về tỷ lệ giữa độ phồng mềm mại của lớp bông tơ và đường cắt dứt khoát mang tinh thần kiến trúc. Khi di chuyển dưới ánh đèn sân khấu, bề mặt nhung đen bắt sáng sâu thẳm, tương phản tinh tế với lớp lót lụa ánh đồng ấm áp.',
      'Bộ sưu tập một lần nữa khẳng định vị thế của Đức Hùng như người kể chuyện bằng sắc màu và chất liệu truyền thống hàng đầu của thời trang Việt Nam.',
    ],
    image: IMAGES.lookChanBongNgocBich,
    imageAlt: 'Thiết kế áo choàng nhung đen chần bông trong bộ sưu tập Có Một Mùa Đông Như Thế',
  },
  {
    id: 'ao-dai-va-nhung-the',
    publication: 'Monograph · Nghệ Thuật Áo Dài',
    date: 'Tháng 04, 2026',
    readTime: '5 phút đọc',
    title: 'Giữ trọn hồn cốt tà Áo Dài Việt qua bốn thập kỷ sáng tạo',
    excerpt:
      'Từ những tà áo dài nhung lễ phục thêu chỉ vàng đến phom dáng lụa Hà Đông trắng ngà, tư duy xử lý phom dáng của NTK Đức Hùng luôn đặt vẻ đẹp thanh nhã của người mặc làm trung tâm.',
    body: [
      'Bắt đầu sự nghiệp thiết kế từ năm 1986, NTK Đức Hùng luôn giữ một nguyên tắc bất biến với áo dài: tôn trọng phom dáng nguyên bản và để chất liệu lên tiếng.',
      'Tại không gian Private Atelier ở Hà Nội, mỗi khách hàng đặt may áo dài đều được trải qua quy trình lấy 24 số đo chuẩn xác và lựa chọn trực tiếp giữa các cuộn lụa tơ tằm Hà Đông, nhung the và bản vẽ hoa văn thêu tay độc bản.',
      'Chính sự kiên định với kỹ thuật thủ công truyền thống đã giúp những tà áo dài mang tên Đức Hùng hiện diện bền bỉ trong những dịp trọng đại nhất của các nghệ sĩ, chính khách và những người yêu văn hóa Việt.',
    ],
    image: IMAGES.heroAoDaiDiSan,
    imageAlt: 'Áo dài nhung xanh đen thêu chỉ vàng của NTK Đức Hùng',
  },
  {
    id: 'det-nang-dong-archive',
    publication: 'Archive · Kho Lưu Trữ 2022',
    date: 'Tháng 11, 2022',
    readTime: '3 phút đọc',
    title: 'Nhìn lại “Dệt Nắng Đông”: Cột mốc đưa áo chần bông trở lại tâm điểm',
    excerpt:
      'Lần đầu tiên trên sàn diễn Thu Đông quốc tế tại Hà Nội, hình ảnh chiếc áo chần bông thân thuộc được hồi sinh bằng ngôn ngữ màu sắc táo bạo và tính ứng dụng cao.',
    body: [
      'Năm 2022 đánh dấu cột mốc đáng nhớ khi NTK Đức Hùng lần đầu mang bộ sưu tập “Dệt Nắng Đông” lên sàn diễn Tuần lễ Thời trang Quốc tế Việt Nam Thu Đông tại Hà Nội.',
      'Bằng cách tiết chế độ dày của lớp bông chần và kết hợp cùng quần lụa ống suông, chân váy xếp ly và sắc màu rực rỡ, “Dệt Nắng Đông” đã xóa tan định kiến về một trang phục chỉ dành cho ký ức xưa cũ, mở ra làn sóng yêu thích áo chần bông trong giới trẻ.',
    ],
    image: IMAGES.lookChanBongDoSon,
    imageAlt: 'Áo chần bông đỏ son phối quần lụa ngà từ di sản Dệt Nắng Đông',
  },
];
