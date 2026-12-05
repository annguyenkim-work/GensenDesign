/* ==========================================================================
   Gensen Global — Pure Vanilla JavaScript (Zero External Libraries)
   Handles: Product Catalog, Certifications Dossier, Mobile Navigation,
            Smooth Consultation Prefill, Form Validation & Scroll Animations
   ========================================================================== */

const PRODUCTS = [
  {
    id: 'kirara',
    name: 'Vật liệu hoàn thiện nội thất đa năng Kirara',
    subtitle: 'Đá khoáng & San hô hóa thạch đảo Yonaguni',
    category: 'interior',
    categoryLabel: 'Vật liệu hoàn thiện nội thất',
    origin: 'Okinawa & Aichi, Nhật Bản',
    summary:
      'Vật liệu hoàn thiện tường và trần sinh thái 100% từ san hô hóa thạch Yonaguni và đá Danto, chủ động cân bằng độ ẩm, phân hủy TVOC và bảo vệ không gian kín khỏi nấm mốc.',
    description:
      'Kirara là dòng vật liệu phủ hoàn thiện nội thất cao cấp của Nhật Bản được chế tác từ san hô hóa thạch tự nhiên đảo Yonaguni kết hợp cùng khoáng đá Danto tỉnh Aichi. Cấu trúc vi lỗ rỗng tự nhiên giúp bức tường "biết thở", hấp thụ độ ẩm dư thừa trong mùa mưa nồm, khử mùi sinh hoạt, phân hủy khí độc Formaldehyde/TVOC và đạt chuẩn không cháy NM-4781.',
    image: '/src/assets/images/product_kirara_material_1796023539993.jpg',
    visualType: 'photo',
    featured: true,
    keyMetrics: [
      { label: 'Phát thải Formaldehyde', value: 'F☆☆☆☆' },
      { label: 'Chống cháy MLIT', value: 'NM-4781' },
      { label: 'Kháng nấm mốc', value: 'JIS Z 2911 A' },
      { label: 'Phân hủy TVOC', value: 'JIS A 1901' },
    ],
    ingredients: [
      'San hô hóa thạch tự nhiên từ đảo Yonaguni (Okinawa, Nhật Bản)',
      'Đá khoáng Danto tinh tuyển từ tỉnh Aichi (Nhật Bản)',
      'Khoáng chất vô cơ không chứa dung môi hữu cơ độc hại',
    ],
    applications: [
      'Phòng ngủ trẻ nhỏ, người cao tuổi và gia đình ưu tiên sức khỏe',
      'Biệt thự, căn hộ cao cấp ven biển có độ ẩm cao',
      'Phòng khám, spa trị liệu, khách sạn và khu nghỉ dưỡng',
    ],
    certificationIds: ['f-four-star', 'mlit-nm-4781', 'jis-z-2911', 'jis-z-2801', 'jis-a-1901'],
  },
  {
    id: 'kirara-liquid',
    name: 'Kirara Liquid',
    subtitle: 'Dung dịch khử mùi và làm sạch không khí chuyên sâu',
    category: 'air',
    categoryLabel: 'Khử mùi & Làm sạch không khí',
    origin: 'Nhật Bản',
    summary:
      'Dung dịch khoáng chất sinh học dạng phun mịn giúp trung hòa tận gốc mùi khó chịu và diệt khuẩn không khí đạt 99,9%, không gây kích ứng và không để lại hương liệu hóa học.',
    description:
      'Kirara Liquid ứng dụng công nghệ khoáng tự nhiên từ Nhật Bản giúp phân rã phân tử gây mùi (mùi nội thất mới, khói thuốc, ẩm mốc, mùi thực phẩm, thú cưng) thay vì che lấp bằng hương liệu. Sản phẩm an toàn khi sử dụng thường xuyên tại phòng khám, khoang ô tô, phòng ngủ và khu vực có trẻ nhỏ.',
    image: '/src/assets/images/product_kirara_liquid_1796023541118.jpg',
    visualType: 'photo',
    featured: false,
    keyMetrics: [
      { label: 'Hiệu quả diệt khuẩn', value: '99,9%' },
      { label: 'Cơ chế khử mùi', value: 'Phân rã gốc mùi' },
      { label: 'Hương liệu hóa học', value: '0%' },
    ],
    ingredients: [
      'Chiết xuất khoáng chất tự nhiên tinh khiết chuẩn Nhật Bản',
      'Nước tinh lọc không cồn công nghiệp, không chất tạo mùi nhân tạo',
    ],
    applications: [
      'Phòng khám nha khoa, bệnh viện tư nhân và không gian y tế',
      'Nội thất ô tô gia đình và xe dịch vụ cao cấp',
      'Phòng khách, phòng ngủ, nhà bếp và căn hộ mới bàn giao',
    ],
    certificationIds: ['jis-z-2801', 'jfrl-safety'],
  },
  {
    id: 'gko',
    name: 'G.K.O — Chuyên dụng xử lý nấm mốc',
    subtitle: 'Phá vỡ cấu trúc bào tử & ngăn tái phát dài lâu',
    category: 'mold',
    categoryLabel: 'Xử lý nấm mốc chuyên sâu',
    origin: 'Nhật Bản',
    summary:
      'Giải pháp công nghệ Nhật Bản thẩm thấu sâu vào lớp tường, phá vỡ màng bảo vệ tế bào nấm mốc và vi khuẩn (khử trùng 99,9%), kéo dài thời gian bảo vệ bề mặt.',
    description:
      'Khác với các chất tẩy rửa thông thường chỉ làm mờ vết mốc trên bề mặt, G.K.O tác động trực tiếp vào rễ và lớp vỏ bảo vệ của bào tử nấm mốc ẩn sâu trong kết cấu tường, trần thạch cao và khu vực ẩm ướt. Là bước xử lý nền lý tưởng trước khi hoàn thiện bằng vật liệu Kirara hoặc bảo trì công trình hiện hữu.',
    image: '/src/assets/images/product_gko_mold_1796023542992.jpg',
    visualType: 'photo',
    featured: false,
    keyMetrics: [
      { label: 'Hiệu quả khử trùng', value: '99,9%' },
      { label: 'Tiêu chuẩn kháng mốc', value: 'JIS Z 2911 A' },
      { label: 'Phạm vi tác động', value: 'Tận gốc bào tử' },
    ],
    ingredients: [
      'Hợp chất xử lý nấm mốc thế hệ mới công nghệ Nhật Bản',
      'Công thức tối ưu giảm mùi hắc, thân thiện bề mặt vật liệu xây dựng',
    ],
    applications: [
      'Tường nhà ẩm mốc do khí hậu nhiệt đới và mùa mưa miền Trung',
      'Khu vực nhà tắm, tầng hầm, kho lưu trữ, hành lang khách sạn',
      'Xử lý nền tường trước khi thi công hoàn thiện vật liệu nội thất mới',
    ],
    certificationIds: ['jis-z-2911', 'jis-z-2801', 'jfrl-safety'],
  },
  {
    id: 'donan',
    name: 'Donan — Cân bằng chất khoáng',
    subtitle: 'Giải pháp khoáng chất tự nhiên cho môi trường sống',
    category: 'wellness',
    categoryLabel: 'Chăm sóc & Cân bằng sống xanh',
    origin: 'Nhật Bản',
    summary:
      'Sản phẩm hỗ trợ cân bằng khoáng chất tự nhiên từ Nhật Bản, đồng hành cùng hệ sinh thái Gensen Global nhằm duy trì môi trường sinh hoạt lành mạnh mỗi ngày.',
    description:
      'Donan bổ sung mắt xích quan trọng trong triết lý sống thuần khiết của Gensen Global: sử dụng nguồn khoáng chất tự nhiên giàu vi lượng để điều hòa và nâng cao chất lượng môi trường sinh hoạt hằng ngày cho gia đình hiện đại.',
    image: '',
    visualType: 'mineral-svg',
    featured: false,
    keyMetrics: [
      { label: 'Nguồn gốc', value: 'Khoáng tự nhiên' },
      { label: 'Xuất xứ', value: 'Nhật Bản' },
      { label: 'Độ lành tính', value: 'An toàn gia đình' },
    ],
    ingredients: [
      'Tổ hợp khoáng chất tự nhiên được tuyển chọn và kiểm soát chất lượng tại Nhật Bản',
      'Không phụ gia bảo quản tổng hợp gây hại sức khỏe',
    ],
    applications: [
      'Chăm sóc không gian sinh hoạt gia đình theo phong cách tối giản Nhật Bản',
      'Kết hợp đồng bộ cùng giải pháp không khí sạch Kirara',
    ],
    certificationIds: ['jfrl-safety'],
  },
  {
    id: 'kirala',
    name: 'Xà phòng thủ công Kirala',
    subtitle: 'Handmade thiên nhiên dịu nhẹ từ Nhật Bản',
    category: 'wellness',
    categoryLabel: 'Chăm sóc & Cân bằng sống xanh',
    origin: 'Nhật Bản',
    summary:
      'Xà phòng thủ công sản xuất theo quy trình tỉ mỉ tại Nhật Bản, giữ trọn dưỡng chất tự nhiên, làm sạch dịu nhẹ và thân thiện với làn da nhạy cảm.',
    description:
      'Xà phòng handmade Kirala được chế tác thủ công với thành phần thiên nhiên lành tính, loại bỏ chất tẩy rửa mạnh và hương liệu nhân tạo. Phù hợp cho cả gia đình, đặc biệt là trẻ nhỏ và người có làn da dễ kích ứng.',
    image: '',
    visualType: 'botanical-svg',
    featured: false,
    keyMetrics: [
      { label: 'Quy trình', value: 'Thủ công Nhật Bản' },
      { label: 'Thành phần', value: 'Chiết xuất tự nhiên' },
      { label: 'Phù hợp', value: 'Mọi loại da' },
    ],
    ingredients: [
      'Dầu thực vật và dưỡng chất thiên nhiên nguyên chất',
      'Không paraben, không chất tạo bọt sunfat khắc nghiệt',
    ],
    applications: [
      'Chăm sóc da mặt và cơ thể hằng ngày cho gia đình',
      'Quà tặng doanh nghiệp và tiện ích phòng nghỉ khách sạn cao cấp',
    ],
    certificationIds: ['jfrl-safety'],
  },
];

const CERTIFICATIONS = [
  {
    id: 'f-four-star',
    code: 'F☆☆☆☆',
    title: 'Chứng nhận Cấp độ Phát thải Formaldehyde Cao nhất',
    category: 'An toàn không khí trong nhà',
    issuerVi: 'Hiệp hội Vật liệu Hoàn thiện Kiến trúc Nhật Bản (NSK)',
    issuerJp: '日本建築仕上材工業会 (NSK)',
    keyResult: 'Phát thải < 0,005 mg/m²·h',
    summary:
      'Đạt hạng F-Four Star (F☆☆☆☆) — cấp độ an toàn cao nhất theo Luật Tiêu chuẩn Xây dựng Nhật Bản, cho phép thi công không giới hạn diện tích trong phòng kín.',
    method: 'Kiểm định tốc độ phát thải Formaldehyde trong buồng đo tiêu chuẩn Nhật Bản (JIS A 1901).',
    benchmark: 'Ngưỡng tối đa F☆☆☆☆: ≤ 0,005 mg/m²·h',
    measuredOutcome: 'Không phát hiện phát thải độc hại — Đạt chuẩn F☆☆☆☆ tuyệt đối',
    applicableProducts: ['Vật liệu hoàn thiện nội thất đa năng Kirara'],
    scopes: ['kirara'],
    validNote: 'Cấp phép sử dụng không giới hạn diện tích cho nhà ở, trường học và bệnh viện tại Nhật Bản.',
  },
  {
    id: 'mlit-nm-4781',
    code: 'MLIT NM-4781',
    title: 'Chứng nhận Vật liệu Không cháy & Chống cháy lan',
    category: 'An toàn phòng cháy chữa cháy',
    issuerVi: 'Bộ Đất đai, Hạ tầng, Giao thông và Du lịch Nhật Bản (MLIT)',
    issuerJp: '国土交通省 不燃材料認定 第NM-4781号',
    keyResult: 'Không bắt lửa · Không sinh khí độc',
    summary:
      'Chứng nhận số NM-4781 do Bộ trưởng Bộ Đất đai, Hạ tầng, Giao thông và Du lịch Nhật Bản cấp, xác nhận vật liệu vô cơ không cháy và không phát sinh khói độc khi gặp nhiệt độ cao.',
    method: 'Thử nghiệm gia nhiệt bức xạ tiêu chuẩn không cháy theo Điều 2, Luật Tiêu chuẩn Xây dựng Nhật Bản.',
    benchmark: 'Không cháy bùng, tổng nhiệt lượng tỏa ra ≤ 8 MJ/m² trong 20 phút',
    measuredOutcome: 'Đạt chứng nhận Vật liệu Không cháy chính thức mã số NM-4781',
    applicableProducts: ['Vật liệu hoàn thiện nội thất đa năng Kirara'],
    scopes: ['kirara'],
    validNote: 'Đáp ứng tiêu chuẩn khắt khe cho công trình công cộng, khách sạn, phòng khám và chung cư cao tầng.',
  },
  {
    id: 'jis-z-2911',
    code: 'JIS Z 2911 A',
    title: 'Tiêu chuẩn Công nghiệp Nhật Bản về Kháng nấm mốc',
    category: 'Kiểm soát vi sinh & Nấm mốc',
    issuerVi: 'Ủy ban Tiêu chuẩn Công nghiệp Nhật Bản (JISC)',
    issuerJp: '日本産業規格 JIS Z 2911 (かび抵抗性試験)',
    keyResult: 'Cấp độ kháng mốc cao nhất',
    summary:
      'Xác nhận khả năng ức chế sự phát triển của các chủng nấm mốc phổ biến trong môi trường nóng ẩm trên bề mặt vật liệu hoàn thiện và sau xử lý chuyên dụng.',
    method: 'Nuôi cấy đa chủng bào tử nấm mốc (Aspergillus, Penicillium, Cladosporium...) trong điều kiện ẩm cao liên tục 28 ngày.',
    benchmark: 'Không hình thành khuẩn lạc nấm mốc trên vùng mẫu kiểm định',
    measuredOutcome: 'Đạt chuẩn JIS Z 2911 hạng A — Ức chế toàn diện sự sinh trưởng bào tử mốc',
    applicableProducts: ['Vật liệu hoàn thiện nội thất Kirara', 'Giải pháp xử lý nấm mốc G.K.O'],
    scopes: ['kirara', 'gko'],
    validNote: 'Đặc biệt phù hợp với khí hậu nhiệt đới gió mùa và độ ẩm cao ven biển tại Việt Nam.',
  },
  {
    id: 'jis-z-2801',
    code: 'JIS Z 2801',
    title: 'Tiêu chuẩn Công nghiệp Nhật Bản về Hoạt tính Kháng khuẩn',
    category: 'Kháng khuẩn & Vệ sinh y tế',
    issuerVi: 'Ủy ban Tiêu chuẩn Công nghiệp Nhật Bản (JISC)',
    issuerJp: '日本産業規格 JIS Z 2801 (抗菌加工製品)',
    keyResult: 'Hiệu quả diệt khuẩn ≥ 99,9%',
    summary:
      'Kiểm chứng khả năng tiêu diệt và ức chế vi khuẩn gây hại (E.coli, tụ cầu vàng Staphylococcus aureus) tiếp xúc trên bề mặt xử lý và trong không gian kín.',
    method: 'Phương pháp tiếp xúc màng thử nghiệm tiêu chuẩn JIS Z 2801 (tương đương ISO 22196) trong 24 giờ.',
    benchmark: 'Giá trị hoạt tính kháng khuẩn R ≥ 2,0 (giảm ≥ 99%)',
    measuredOutcome: 'Đạt hiệu quả khử khuẩn lên đến 99,9% (R > 3,0)',
    applicableProducts: ['Vật liệu hoàn thiện nội thất Kirara', 'Kirara Liquid', 'Giải pháp xử lý nấm mốc G.K.O'],
    scopes: ['kirara', 'kirara-liquid', 'gko'],
    validNote: 'Được tin dùng tại phòng khám nha khoa, khu vực chăm sóc sức khỏe và phòng trẻ nhỏ.',
  },
  {
    id: 'jis-a-1901',
    code: 'JIS A 1901',
    title: 'Tiêu chuẩn Kiểm định Phân hủy & Kiểm soát TVOC',
    category: 'Thanh lọc hợp chất hữu cơ bay hơi',
    issuerVi: 'Ủy ban Tiêu chuẩn Công nghiệp Nhật Bản (JISC)',
    issuerJp: '日本産業規格 JIS A 1901 (小形チャンバー法)',
    keyResult: 'Hấp thụ & Phân hủy chủ động TVOC',
    summary:
      'Đo lường bằng buồng khí tiêu chuẩn nhỏ (Small Chamber Method), khẳng định khả năng hấp thụ và phân hủy các hợp chất hữu cơ dễ bay hơi (TVOC) phát sinh từ đồ gỗ và sơn công nghiệp.',
    method: 'Đo nồng độ khí Formaldehyde, Toluene, Xylene, Ethylbenzene và Styrene bằng sắc ký khí GC/MS.',
    benchmark: 'Dưới ngưỡng khuyến nghị an toàn của Bộ Y tế, Lao động và Phúc lợi Nhật Bản',
    measuredOutcome: 'Giảm rõ rệt nồng độ TVOC & mùi nội thất mới ngay sau khi hoàn thiện',
    applicableProducts: ['Vật liệu hoàn thiện nội thất đa năng Kirara'],
    scopes: ['kirara'],
    validNote: 'Giúp loại bỏ hội chứng "Nhà mới" (Sick House Syndrome) cho gia đình dọn vào ở sớm.',
  },
  {
    id: 'jfrl-safety',
    code: 'JP-LAB 99.9%',
    title: 'Kiểm nghiệm An toàn Sinh học & Dịu nhẹ Không kích ứng',
    category: 'An toàn tiếp xúc & Hô hấp',
    issuerVi: 'Trung tâm Kiểm nghiệm Độc lập tại Nhật Bản',
    issuerJp: '日本国内公的試験機関 安全性試験',
    keyResult: 'An toàn hô hấp · Không kích ứng da',
    summary:
      'Các dòng dung dịch làm sạch không khí Kirara Liquid, xử lý nấm mốc G.K.O và sản phẩm chăm sóc sống xanh được kiểm định nghiêm ngặt về độ lành tính sinh học khi sử dụng trong môi trường có người và thú cưng.',
    method: 'Đánh giá độc tính cấp tính, độ kích ứng da/mắt và dư lượng hóa chất bay hơi theo quy chuẩn kiểm định Nhật Bản.',
    benchmark: 'Không chứa kim loại nặng, không dư lượng dung môi bay hơi gây hại',
    measuredOutcome: 'Đạt chứng nhận an toàn cho không gian sinh hoạt gia đình và cơ sở y tế',
    applicableProducts: ['Kirara Liquid', 'Giải pháp G.K.O', 'Donan', 'Xà phòng thủ công Kirala'],
    scopes: ['kirara-liquid', 'gko'],
    validNote: 'Cho phép sử dụng thường xuyên trong phòng ngủ, phòng khám và không gian có trẻ em, thú cưng.',
  },
];

const REQUEST_TYPE_LABELS = {
  sample: 'Nhận mẫu thử vật liệu Kirara & báo giá',
  certs: 'Nhận trọn bộ hồ sơ chứng nhận (PDF)',
  mold: 'Khảo sát & xử lý nấm mốc G.K.O',
  partner: 'Hợp tác Kiến trúc sư / Đại lý',
};

const state = {
  productFilter: 'all',
  certFilter: 'all',
  requestType: 'sample',
};

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function attachImageFallbacks(root = document) {
  const images = root.querySelectorAll('img.resilient-img');
  images.forEach((img) => {
    if (img.dataset.fallbackBound === 'true') return;
    img.dataset.fallbackBound = 'true';
    img.addEventListener('error', () => {
      const title = img.dataset.fallbackTitle || img.alt || 'Gensen Global';
      const subtitle = img.dataset.fallbackSubtitle || 'Giải pháp không khí & vật liệu Nhật Bản';
      const fallback = document.createElement('div');
      fallback.className = 'img-fallback';
      fallback.innerHTML = `
        <p class="img-fallback-title">${escapeHtml(title)}</p>
        <p class="img-fallback-sub">${escapeHtml(subtitle)}</p>
      `;
      img.replaceWith(fallback);
    });
  });
}

function buildArtworkMarkup(type) {
  if (type === 'mineral-svg') {
    return `
      <div class="artwork-card">
        <svg viewBox="0 0 400 260" class="artwork-svg" aria-hidden="true">
          <line x1="0" y1="65" x2="400" y2="65" stroke="#34E0B2" stroke-opacity="0.14" stroke-width="1" />
          <line x1="0" y1="195" x2="400" y2="195" stroke="#34E0B2" stroke-opacity="0.14" stroke-width="1" />
          <line x1="260" y1="0" x2="260" y2="260" stroke="#34E0B2" stroke-opacity="0.14" stroke-width="1" />
          <circle cx="260" cy="130" r="68" stroke="#34E0B2" stroke-opacity="0.45" stroke-width="1.2" fill="none" />
          <circle cx="260" cy="130" r="32" fill="#34E0B2" fill-opacity="0.12" />
        </svg>
        <div class="artwork-top">
          <span>GENSEN // MINERAL 04</span>
          <span>JAPAN LAB</span>
        </div>
        <div class="artwork-bottom">
          <p class="artwork-title">Cân bằng vi lượng tự nhiên</p>
          <p class="artwork-sub">KHOÁNG CHẤT TINH KHIẾT · AN TOÀN SINH HOẠT</p>
        </div>
      </div>
    `;
  }

  return `
    <div class="artwork-card artwork-card-botanical">
      <svg viewBox="0 0 400 260" class="artwork-svg" aria-hidden="true">
        <rect x="210" y="34" width="136" height="192" stroke="#34E0B2" stroke-opacity="0.32" stroke-width="1.2" fill="#34E0B2" fill-opacity="0.06" />
        <line x1="40" y1="220" x2="350" y2="40" stroke="#34E0B2" stroke-opacity="0.4" stroke-width="1.2" />
      </svg>
      <div class="artwork-top">
        <span>HANDMADE // KIRALA 05</span>
        <span>JAPAN</span>
      </div>
      <div class="artwork-bottom">
        <p class="artwork-title">Xà phòng thủ công thiên nhiên</p>
        <p class="artwork-sub">DỊU NHẸ CHO DA NHẠY CẢM · CHẾ TÁC NHẬT BẢN</p>
      </div>
    </div>
  `;
}

function renderProducts(isFilterChange = false) {
  const container = document.getElementById('product-grid');
  if (!container) return;

  const list =
    state.productFilter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === state.productFilter);

  container.innerHTML = list
    .map((product, index) => {
      const isHeroFeature = state.productFilter === 'all' && product.featured;
      if (isHeroFeature) {
        return `
          <article class="product-card-featured" data-anim="zoom-in" style="--stagger: 0;">
            <div class="product-featured-media">
              <img
                src="${escapeHtml(product.image)}"
                alt="${escapeHtml(product.name)}"
                referrerpolicy="no-referrer"
                data-fallback-title="${escapeHtml(product.name)}"
                data-fallback-subtitle="${escapeHtml(product.subtitle)}"
                class="resilient-img"
              />
            </div>
            <div class="product-featured-body">
              <div>
                <p class="meta-line">
                  <span class="meta-accent">FLAGSHIP // ${escapeHtml(product.categoryLabel)}</span>
                  <span aria-hidden="true">·</span>
                  <span>${escapeHtml(product.origin)}</span>
                </p>
                <h3 class="card-title-lg">${escapeHtml(product.name)}</h3>
                <p class="card-text">${escapeHtml(product.summary)}</p>
                <dl class="metric-grid-2">
                  ${product.keyMetrics
                    .map(
                      (m) => `
                        <div>
                          <dt class="metric-label">${escapeHtml(m.label)}</dt>
                          <dd class="metric-val">${escapeHtml(m.value)}</dd>
                        </div>
                      `
                    )
                    .join('')}
                </dl>
              </div>
              <div class="product-featured-footer">
                <button type="button" class="link-btn link-btn-light" data-open-product="${escapeHtml(product.id)}">
                  <span>Xem thông số &amp; chứng nhận</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="icon-sm" aria-hidden="true">
                    <path d="M7 17L17 7M9 7h8v8" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </button>
                <button type="button" class="btn btn-jade" data-consult-trigger="${escapeHtml(product.name)}">
                  Nhận mẫu thử Kirara
                </button>
              </div>
            </div>
          </article>
        `;
      }

      const mediaHtml =
        product.visualType === 'photo'
          ? `
            <img
              src="${escapeHtml(product.image)}"
              alt="${escapeHtml(product.name)}"
              referrerpolicy="no-referrer"
              data-fallback-title="${escapeHtml(product.name)}"
              data-fallback-subtitle="${escapeHtml(product.subtitle)}"
              class="resilient-img"
            />
          `
          : buildArtworkMarkup(product.visualType);

      return `
        <article class="product-card" data-anim="card-lift" style="--stagger: ${(index % 2) + 1};">
          <div>
            <div class="product-card-media">${mediaHtml}</div>
            <div class="product-card-body">
              <p class="meta-line">
                <span class="meta-accent">${escapeHtml(product.categoryLabel)}</span>
                <span aria-hidden="true">·</span>
                <span>${escapeHtml(product.origin)}</span>
              </p>
              <h3 class="card-title-md">${escapeHtml(product.name)}</h3>
              <p class="card-text">${escapeHtml(product.summary)}</p>
              <div class="metric-row">
                ${product.keyMetrics
                  .map(
                    (m) => `
                      <div>
                        <span class="metric-label">${escapeHtml(m.label)}</span>
                        <span class="metric-val">${escapeHtml(m.value)}</span>
                      </div>
                    `
                  )
                  .join('')}
              </div>
            </div>
          </div>
          <div class="product-card-footer">
            <button type="button" class="link-btn link-btn-dark" data-open-product="${escapeHtml(product.id)}">
              <span>Chi tiết sản phẩm</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="icon-sm" aria-hidden="true">
                <path d="M7 17L17 7M9 7h8v8" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <button type="button" class="link-btn-sm" data-consult-trigger="${escapeHtml(product.name)}">
              Báo giá →
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  attachImageFallbacks(container);
  observeRevealElements(container, isFilterChange);
}

function renderCertifications(isFilterChange = false) {
  const container = document.getElementById('cert-grid');
  if (!container) return;

  const list =
    state.certFilter === 'all'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.scopes.includes(state.certFilter));

  container.innerHTML = list
    .map((cert, index) => {
      const productsSummary = cert.applicableProducts.join(' · ');
      return `
        <article class="cert-card" data-anim="fade-up" style="--stagger: ${index % 3};">
          <div>
            <div class="cert-card-top">
              <div>
                <p class="cert-code">${escapeHtml(cert.code)}</p>
                <p class="cert-category">${escapeHtml(cert.category)}</p>
              </div>
              <div class="cert-icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="icon-sm">
                  <path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z" stroke-linejoin="round" />
                  <path d="M9.5 12.2l1.8 1.8 3.6-3.8" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>
            </div>

            <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
            <p class="cert-summary">${escapeHtml(cert.summary)}</p>

            <dl class="cert-dl">
              <div>
                <dt>Cơ quan cấp / Ban hành</dt>
                <dd class="cert-issuer-vi">${escapeHtml(cert.issuerVi)}</dd>
                <dd class="cert-issuer-jp">${escapeHtml(cert.issuerJp)}</dd>
              </div>
              <div>
                <dt>Kết quả xác thực</dt>
                <dd class="cert-result">${escapeHtml(cert.keyResult)}</dd>
              </div>
            </dl>
          </div>

          <div class="cert-card-footer">
            <span class="cert-products-note" title="${escapeHtml(productsSummary)}">${escapeHtml(productsSummary)}</span>
            <button type="button" class="cert-inspect-btn" data-open-cert="${escapeHtml(cert.id)}">
              <span>Hồ sơ</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="icon-xs" aria-hidden="true">
                <path d="M7 17L17 7M9 7h8v8" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  observeRevealElements(container, isFilterChange);
}

/* ==========================================================================
   Modal Inspection (Products & Japanese Certifications)
   ========================================================================== */

function openModal(eyebrow, title, bodyHtml, footerHtml) {
  const modal = document.getElementById('app-modal');
  const eyebrowEl = document.getElementById('modal-eyebrow');
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');
  const footerEl = document.getElementById('modal-footer');
  if (!modal || !eyebrowEl || !titleEl || !bodyEl || !footerEl) return;

  eyebrowEl.textContent = eyebrow;
  titleEl.textContent = title;
  bodyEl.innerHTML = bodyHtml;
  footerEl.innerHTML = footerHtml;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('app-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const linkedCerts = CERTIFICATIONS.filter((c) => product.certificationIds.includes(c.id));
  const bodyHtml = `
    <p class="modal-desc">${escapeHtml(product.description)}</p>
    <div class="modal-two-col">
      <div>
        <h4 class="modal-subhead">Thành phần &amp; công nghệ chính</h4>
        <ul class="modal-check-list">
          ${product.ingredients.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
      </div>
      <div>
        <h4 class="modal-subhead">Không gian ứng dụng khuyên dùng</h4>
        <ul class="modal-check-list">
          ${product.applications.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
      </div>
    </div>
    ${
      linkedCerts.length
        ? `
          <div>
            <h4 class="modal-subhead">Chứng nhận &amp; tiêu chuẩn kiểm định liên quan</h4>
            <div class="modal-cert-links">
              ${linkedCerts
                .map(
                  (cert) => `
                    <button type="button" class="modal-cert-btn" data-open-cert="${escapeHtml(cert.id)}">
                      <span class="modal-cert-code">${escapeHtml(cert.code)} →</span>
                      <span class="modal-cert-name">${escapeHtml(cert.title)}</span>
                    </button>
                  `
                )
                .join('')}
            </div>
          </div>
        `
        : ''
    }
  `;

  const footerHtml = `
    <span class="muted-note" style="margin-top:0;">Xuất xứ ${escapeHtml(product.origin)}</span>
    <div class="modal-footer-actions">
      <button type="button" class="btn btn-ghost" data-close-modal="true">Đóng</button>
      <button type="button" class="btn btn-primary" data-consult-trigger="${escapeHtml(product.name)}" data-close-modal="true">
        Nhận tư vấn &amp; báo giá sản phẩm này
      </button>
    </div>
  `;

  openModal(`${product.categoryLabel} · Xuất xứ ${product.origin}`, product.name, bodyHtml, footerHtml);
}

function openCertModal(certId) {
  const cert = CERTIFICATIONS.find((c) => c.id === certId);
  if (!cert) return;

  const bodyHtml = `
    <div class="dossier-card">
      <div class="dossier-top">
        <div>
          <p class="metric-label">Đơn vị kiểm định / Cấp chứng nhận</p>
          <p style="font-size:0.9rem;font-weight:600;margin-top:2px;">${escapeHtml(cert.issuerVi)}</p>
          <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--color-ink-muted);margin-top:2px;">${escapeHtml(cert.issuerJp)}</p>
        </div>
        <div>
          <p class="metric-label">Kết luận kiểm định</p>
          <p style="font-size:0.9rem;font-weight:600;color:var(--color-jade);margin-top:2px;">✓ ${escapeHtml(cert.keyResult)}</p>
        </div>
      </div>

      <dl class="dossier-dl">
        <div>
          <dt>Phương pháp thử nghiệm</dt>
          <dd>${escapeHtml(cert.method)}</dd>
        </div>
        <div>
          <dt>Ngưỡng quy chuẩn áp dụng</dt>
          <dd style="font-family:var(--font-mono);font-size:0.8rem;">${escapeHtml(cert.benchmark)}</dd>
        </div>
        <div class="dossier-span-2">
          <dt>Kết quả ghi nhận thực tế</dt>
          <dd style="font-weight:600;">${escapeHtml(cert.measuredOutcome)}</dd>
        </div>
      </dl>
    </div>
    <div>
      <p style="font-size:0.875rem;font-weight:600;">Áp dụng cho dòng sản phẩm:</p>
      <p style="font-size:0.875rem;color:var(--color-ink-muted);margin-top:4px;">${escapeHtml(cert.applicableProducts.join(' · '))}</p>
      <p class="muted-note" style="margin-top:6px;">${escapeHtml(cert.validNote)}</p>
    </div>
  `;

  const certLabel = `Hồ sơ chứng nhận ${cert.code} — ${cert.title}`;
  const footerHtml = `
    <span class="muted-note" style="margin-top:0;">Cung cấp bản sao chứng nhận phục vụ nghiệm thu công trình.</span>
    <div class="modal-footer-actions">
      <button type="button" class="btn btn-ghost" data-close-modal="true">Đóng</button>
      <button type="button" class="btn btn-primary" data-consult-trigger="${escapeHtml(certLabel)}" data-close-modal="true">
        Yêu cầu bản sao PDF
      </button>
    </div>
  `;

  openModal(`${cert.code} · ${cert.category}`, cert.title, bodyHtml, footerHtml);
}

/* ==========================================================================
   Consultation Form Prefill & Client-Side Validation
   ========================================================================== */

function selectRequestType(typeKey) {
  state.requestType = typeKey;
  document.querySelectorAll('#request-type-grid .request-type-btn').forEach((btn) => {
    btn.classList.toggle('is-selected', btn.dataset.requestType === typeKey);
  });
}

function prefillAndScrollToConsult(subject) {
  const form = document.getElementById('consult-form');
  const successBox = document.getElementById('consult-success');
  const notesEl = document.getElementById('consult-notes');
  const productSelect = document.getElementById('consult-product');

  if (!form) {
    const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
    window.location.href = `/lien-he.html${query}#lien-he`;
    return;
  }

  if (successBox) {
    form.classList.remove('hidden');
    successBox.classList.add('hidden');
  }

  if (subject) {
    const lower = subject.toLowerCase();
    if (lower.includes('chứng nhận') || lower.includes('pdf') || lower.includes('jis')) {
      selectRequestType('certs');
    } else if (lower.includes('g.k.o') || lower.includes('nấm mốc')) {
      selectRequestType('mold');
    } else if (lower.includes('đại lý') || lower.includes('kiến trúc sư')) {
      selectRequestType('partner');
    } else {
      selectRequestType('sample');
    }

    if (productSelect instanceof HTMLSelectElement) {
      const matched = PRODUCTS.find(
        (p) =>
          lower.includes(p.name.toLowerCase()) ||
          (p.id === 'kirara' && lower.includes('kirara') && !lower.includes('liquid')) ||
          (p.id === 'kirara-liquid' && lower.includes('liquid')) ||
          (p.id === 'gko' && lower.includes('g.k.o'))
      );
      if (matched) {
        productSelect.value = matched.name;
      }
    }

    if (notesEl instanceof HTMLTextAreaElement) {
      notesEl.value = `Quan tâm: ${subject}`;
    }
  }

  document.getElementById('lien-he')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(errorId);
  if (!input || !errorEl) return;

  if (message) {
    input.classList.add('has-error');
    errorEl.textContent = message;
    errorEl.classList.remove('hidden');
  } else {
    input.classList.remove('has-error');
    errorEl.textContent = '';
    errorEl.classList.add('hidden');
  }
}

function initForm() {
  const form = document.getElementById('consult-form');
  const successBox = document.getElementById('consult-success');
  const resetBtn = document.getElementById('reset-form-btn');
  const nameInput = document.getElementById('consult-name');
  const phoneInput = document.getElementById('consult-phone');
  const emailInput = document.getElementById('consult-email');
  const productSelect = document.getElementById('consult-product');

  if (!form || !successBox) return;

  nameInput?.addEventListener('input', () => setFieldError('consult-name', 'error-name', ''));
  phoneInput?.addEventListener('input', () => setFieldError('consult-phone', 'error-phone', ''));
  emailInput?.addEventListener('input', () => setFieldError('consult-email', 'error-email', ''));

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fullName = nameInput instanceof HTMLInputElement ? nameInput.value.trim() : '';
    const phone = phoneInput instanceof HTMLInputElement ? phoneInput.value.trim() : '';
    const email = emailInput instanceof HTMLInputElement ? emailInput.value.trim() : '';
    const selectedProduct = productSelect instanceof HTMLSelectElement ? productSelect.value : '';

    let isValid = true;
    if (!fullName || fullName.length < 2) {
      setFieldError('consult-name', 'error-name', 'Vui lòng nhập họ tên để chuyên viên tiện xưng hô.');
      isValid = false;
    }

    const cleanPhone = phone.replace(/[\s.-]/g, '');
    if (!/^(0|\+84)[0-9]{9,10}$/.test(cleanPhone)) {
      setFieldError('consult-phone', 'error-phone', 'Vui lòng nhập số điện thoại Việt Nam hợp lệ (ví dụ: 0934 856 858).');
      isValid = false;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError('consult-email', 'error-email', 'Địa chỉ email chưa đúng định dạng.');
      isValid = false;
    }

    if (!isValid) return;

    const headingEl = document.getElementById('success-heading');
    const msgEl = document.getElementById('success-message');
    const reqLabel = REQUEST_TYPE_LABELS[state.requestType] || REQUEST_TYPE_LABELS.sample;

    if (headingEl) {
      headingEl.textContent = `Đã tiếp nhận yêu cầu tư vấn của ${fullName}`;
    }
    if (msgEl) {
      msgEl.innerHTML = `Chuyên viên Gensen Global sẽ liên hệ qua số <strong>${escapeHtml(phone)}</strong> trong thời gian sớm nhất để hỗ trợ mục <strong>${escapeHtml(reqLabel)}</strong> (${escapeHtml(selectedProduct)}).`;
    }

    form.classList.add('hidden');
    successBox.classList.remove('hidden');
  });

  resetBtn?.addEventListener('click', () => {
    if (form instanceof HTMLFormElement) form.reset();
    setFieldError('consult-name', 'error-name', '');
    setFieldError('consult-phone', 'error-phone', '');
    setFieldError('consult-email', 'error-email', '');
    selectRequestType('sample');
    successBox.classList.add('hidden');
    form.classList.remove('hidden');
  });
}

/* ==========================================================================
   Bootstrap, Interactions & Scroll Reveal
   ========================================================================== */

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const panel = document.getElementById('mobile-nav-panel');
  if (!btn || !panel) return;

  const iconMenu = btn.querySelector('.icon-menu');
  const iconClose = btn.querySelector('.icon-close');

  const setOpen = (isOpen) => {
    panel.classList.toggle('hidden', !isOpen);
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    btn.setAttribute('aria-label', isOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng');
    iconMenu?.classList.toggle('hidden', isOpen);
    iconClose?.classList.toggle('hidden', !isOpen);
  };

  btn.addEventListener('click', () => {
    setOpen(panel.classList.contains('hidden'));
  });

  panel.addEventListener('click', (event) => {
    const target = event.target;
    if (target instanceof HTMLElement && (target.closest('a') || target.closest('button'))) {
      setOpen(false);
    }
  });
}

function initInteractions() {
  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const productFilterBtn = target.closest('[data-product-filter]');
    if (productFilterBtn instanceof HTMLElement) {
      state.productFilter = productFilterBtn.dataset.productFilter || 'all';
      document.querySelectorAll('#product-filter-tabs .filter-tab').forEach((tab) => {
        const active = tab === productFilterBtn;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      renderProducts(true);
      return;
    }

    const certFilterBtn = target.closest('[data-cert-filter]');
    if (certFilterBtn instanceof HTMLElement) {
      state.certFilter = certFilterBtn.dataset.certFilter || 'all';
      document.querySelectorAll('#cert-filter-tabs .filter-tab').forEach((tab) => {
        const active = tab === certFilterBtn;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      renderCertifications(true);
      return;
    }

    const reqTypeBtn = target.closest('[data-request-type]');
    if (reqTypeBtn instanceof HTMLElement && reqTypeBtn.dataset.requestType) {
      selectRequestType(reqTypeBtn.dataset.requestType);
      return;
    }

    const openProdBtn = target.closest('[data-open-product]');
    if (openProdBtn instanceof HTMLElement && openProdBtn.dataset.openProduct) {
      openProductModal(openProdBtn.dataset.openProduct);
      return;
    }

    const openCertBtn = target.closest('[data-open-cert]');
    if (openCertBtn instanceof HTMLElement && openCertBtn.dataset.openCert) {
      openCertModal(openCertBtn.dataset.openCert);
      return;
    }

    const closeModalBtn = target.closest('[data-close-modal]');
    const consultTrigger = target.closest('[data-consult-trigger]');

    if (closeModalBtn) closeModal();

    if (consultTrigger instanceof HTMLElement) {
      prefillAndScrollToConsult(consultTrigger.dataset.consultTrigger || '');
      return;
    }

    if (target.id === 'app-modal') closeModal();
  });

  document.getElementById('modal-close-btn')?.addEventListener('click', closeModal);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
  });
}

let revealObserver = null;

function ensureRevealObserver() {
  if (revealObserver) return revealObserver;
  if (!('IntersectionObserver' in window)) return null;

  revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.05,
      rootMargin: '0px 0px -24px 0px',
    }
  );
  return revealObserver;
}

function observeRevealElements(root = document, immediate = false) {
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const elements = root.querySelectorAll('[data-anim]');
  if (!elements.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = ensureRevealObserver();
  elements.forEach((el) => {
    if (el.classList.contains('is-visible')) return;
    const rect = el.getBoundingClientRect();
    if (immediate || (rect.top < window.innerHeight * 0.96 && rect.bottom > 0)) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          el.classList.add('is-visible');
        });
      });
    } else if (observer) {
      observer.observe(el);
    }
  });
}

function initActiveNavLink() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav .nav-link').forEach((link) => {
    const href = (link.getAttribute('href') || '').split('/').pop() || '';
    const isMatch = href === path || (path === '' && href === 'index.html');
    link.classList.toggle('is-current', isMatch);
  });
}

function initQueryPrefill() {
  const params = new URLSearchParams(window.location.search);
  const subject = params.get('subject');
  if (subject && document.getElementById('consult-form')) {
    prefillAndScrollToConsult(subject);
  }
}

function initApp() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  initActiveNavLink();
  initMobileMenu();
  initInteractions();
  initForm();
  renderProducts(false);
  renderCertifications(false);
  attachImageFallbacks(document);
  observeRevealElements(document, false);
  initQueryPrefill();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
