// =====================================================================
//  NỘI DUNG CHỮ CỦA WEB ULIS CONNECT
//  Sửa chữ trên web = sửa ở file này. Giữ nguyên dấu nháy ' ' và dấu phẩy.
//  Nguồn: file "Ý kiến" của nhóm + bản "Đề xuất ý tưởng" (mục 6).
//  Không ghi MSSV, SĐT thành viên, tên diễn giả chưa mời (khách dặn 11/12/2026).
// =====================================================================

export const projectInfo = {
  title: 'ULIS Connect',
  brandShort: 'U-Podcast',
  slogan: 'Mỗi tiếng nói, một kết nối.',
  tagline: 'Lắng nghe – Chia sẻ – Kết nối',
  heroIntro:
    'Có những điều bạn muốn nói nhưng chưa biết bắt đầu từ đâu. Có những câu chuyện bạn muốn kể nhưng chưa tìm được người lắng nghe. U\u2060-\u2060Podcast ở đây để cùng bạn chia sẻ.',
  group: 'Nhóm 14 – Lớp Công nghệ thông tin và truyền thông (ULIS - VNU)',
  location: {
    studio: 'Tầng 3 – Tòa A6, Trường Đại học Ngoại ngữ – ĐHQGHN',
    address: 'Số 2 Phạm Văn Đồng, Cầu Giấy, Hà Nội',
  },
  leader: {
    name: 'Phùng Lê Hiền Anh',
    role: 'Nhóm trưởng',
    email: 'hienanhphungle@gmail.com',
    phone: '0826 464 068',
    phoneHref: 'tel:0826464068',
  },
  partners: [
    'Trung tâm Tư vấn & Phát triển cá nhân (UPC)',
    'Khoa Tâm lý – Giáo dục khai phóng',
    'Đoàn Thanh niên – Hội Sinh viên ULIS',
  ],
};

// "Miêu tả dự án" — thay cho thanh phát "Số 01" ở đầu trang (khách xác nhận 11/12).
// audio: đường dẫn file trong public/audio/, để '' khi chưa có.
export const projectIntro = {
  id: 'intro',
  kind: 'intro',
  badge: 'Miêu tả dự án',
  title: 'ULIS Connect là gì? — Lời giới thiệu từ nhóm',
  coverImg: './assets/team-group.webp',
  audio: '',
  paragraphs: [
    'Có những câu chuyện vẫn luôn được giữ lại trong lòng, không phải vì chúng ta không muốn sẻ chia, mà đôi khi chỉ vì chưa tìm được một nơi đủ tin tưởng để giãi bày. Hành trình đại học không chỉ gắn liền với những bài học trên giảng đường hay những dấu mốc đáng nhớ, mà còn là quá trình mỗi người đối diện với áp lực, những lựa chọn và thử thách trên con đường trưởng thành. Trong nhịp sống học đường với nhiều đổi thay, việc có một không gian để chia sẻ và trao đổi những vấn đề cá nhân cũng trở thành một nhu cầu đáng được quan tâm.',
    'Xuất phát từ mong muốn đó, ULIS CONNECT ra đời với mô hình phòng thu Podcast, mang đến một không gian riêng tư và an toàn để sinh viên chia sẻ những câu chuyện, khó khăn trong học tập và cuộc sống. Thông qua những cuộc trò chuyện, mỗi người có thể lắng nghe những góc nhìn khác nhau, tìm kiếm lời khuyên hữu ích và nhận được sự đồng cảm. Qua đó, dự án mong muốn góp phần xây dựng một cộng đồng ULIS gắn kết, nơi sinh viên cởi mở chia sẻ và thấu hiểu lẫn nhau.',
  ],
};

export const aboutContent = {
  title: 'A LITTLE SPACE, A BIG CONNECTION.',
  subtitle: 'LẮNG NGHE – CHIA SẺ – KẾT NỐI',
  intro:
    'ULIS CONNECT được xây dựng với mong muốn tạo ra một không gian kết nối an toàn, bảo mật, nơi sinh viên ULIS có thể chia sẻ những vấn đề trong cuộc sống, được lắng nghe, nhận những lời khuyên phù hợp và tìm thấy sự đồng cảm từ cộng đồng.',
  quote: 'Lắng nghe để thấu hiểu, kết nối để sẻ chia.',
};

// Thành viên — vai trò giữ như bản cũ (khách xác nhận 11/12).
// photo: '' = chưa có ảnh → hiện chữ viết tắt.
export const members = [
  { name: 'Phạm Trần Trung Anh', major: 'NN&VH Đức', role: 'Biên tập & Kỹ thuật âm thanh', photo: '' },
  { name: 'Phan Bảo Phương Anh', major: 'NN&VH Anh', role: 'Sáng tạo nội dung & Host', photo: './assets/team/phan-bao-phuong-anh.webp' },
  { name: 'Phạm Vân Anh', major: 'NN&VH Anh', role: 'Hậu cần & Kết nối khách mời', photo: '' },
  { name: 'Phùng Lê Hiền Anh', major: 'NN&VH Anh', role: 'Trưởng nhóm – Quản lý dự án', photo: './assets/team/phung-le-hien-anh.webp', isLeader: true },
  { name: 'Tạ Phương Anh', major: 'NN&VH Anh', role: 'Thiết kế & Truyền thông thị giác', photo: '' },
  { name: 'Trần Dương Việt Anh', major: 'NN&VH Nhật Bản', role: 'Quản trị nền tảng & Khảo sát', photo: './assets/team/tran-duong-viet-anh.webp' },
  { name: 'Phạm Tú Anh', major: 'NN&VH Trung', role: 'Đối ngoại & Bảo trợ chuyên môn', photo: './assets/team/pham-tu-anh.webp' },
];

export const coreValues = [
  {
    key: 'listen',
    title: 'Lắng nghe',
    subtitle: 'Lắng nghe những câu chuyện',
    desc: 'Chăm chú lắng nghe mọi tâm tư, áp lực học đường mà không vội vàng phán xét.',
    more: 'Mỗi lá thư gửi về Hòm thư lắng nghe đều được nhóm đọc kỹ. Những câu chuyện được bạn đồng ý sẽ trở thành chất liệu cho các số podcast — để người kể biết rằng mình đã được nghe thấy.',
  },
  {
    key: 'share',
    title: 'Chia sẻ',
    subtitle: 'Chia sẻ suy nghĩ, tâm tư',
    desc: 'Cơ chế ẩn danh an toàn để mỗi ULISer mạnh dạn giãi bày điều khó nói.',
    more: 'Bạn có thể gửi tâm sự, câu hỏi hoặc đề xuất mà không cần để lại tên. Nếu muốn được phản hồi riêng, bạn chỉ cần để lại email — hoàn toàn không bắt buộc.',
  },
  {
    key: 'connect',
    title: 'Kết nối',
    subtitle: 'Tăng cường gắn kết cộng đồng',
    desc: 'Kết nối sinh viên với nhau, với chuyên gia tâm lý UPC và thầy cô Khoa TL-GDKP.',
    more: 'Ngoài podcast trực tuyến, ULIS Connect tổ chức các buổi trò chuyện, giao lưu trực tiếp và trải nghiệm phòng thu tại Tầng 3 – Tòa A6 để sinh viên gặp gỡ những người bạn đồng điệu.',
  },
];

// Số liệu — lấy từ mục 6 bản Đề xuất (khảo sát 70 sinh viên ULIS).
export const surveyStats = {
  source: 'Nguồn: Khảo sát 70 sinh viên ULIS.',
  highlights: [
    { value: '91,4%', label: 'xem học tập là một nguồn gây áp lực.' },
    { value: '67,2%', label: 'thường xuyên cần được lắng nghe, chia sẻ khi chịu áp lực.' },
  ],
  charts: [
    { title: 'Câu 1: "Tôi thường xuyên gặp áp lực/căng thẳng trong cuộc sống đại học"', note: '65,7% đồng ý hoặc hoàn toàn đồng ý', img: './assets/survey-pressure.webp' },
    { title: 'Câu 2: Những khía cạnh khiến sinh viên thường xuyên thấy áp lực', note: 'Học tập 91,4% · Công việc/định hướng tương lai 85,7% · Vấn đề bản thân 58,6%', img: './assets/survey-causes.webp' },
    { title: 'Nhu cầu được lắng nghe và chia sẻ cảm xúc khi gặp áp lực', note: '67,2% thường xuyên hoặc rất thường xuyên', img: './assets/survey-listening-need.webp' },
    { title: 'Mức độ sẵn sàng nghe podcast của ULIS Connect', note: '47,1% khá sẵn sàng hoặc rất sẵn sàng · 50% tuỳ chủ đề và cách thể hiện', img: './assets/survey-podcast-readiness.webp' },
  ],
};

export const benefitsList = [
  {
    id: 1,
    tag: '01 · An toàn & riêng tư',
    title: 'Không gian an toàn & Bảo mật',
    description: 'Tự do bộc bạch các áp lực trong học tập, công việc và cuộc sống với lựa chọn gửi ẩn danh.',
    more: 'Khi gửi tâm sự, bạn chọn "Ẩn danh" là xong — không cần tên, không cần email. Nội dung chỉ nhóm thực hiện dự án đọc được và chỉ được nhắc đến trên sóng khi bạn đồng ý.',
    highlight: 'Ẩn danh nếu bạn chọn',
    theme: 'rosy',
  },
  {
    id: 2,
    tag: '02 · Thấu cảm',
    title: 'Được lắng nghe & Thấu hiểu không phán xét',
    description: 'Nơi mọi cảm xúc yếu lòng đều được trân trọng.',
    more: 'Bạn không cần phải tỏ ra ổn mọi lúc. ULIS Connect là một nơi đủ ấm áp để bạn đặt nỗi lo xuống, được lắng nghe trọn vẹn và không bị đánh giá.',
    highlight: 'Một nơi an toàn cho ULISers',
    theme: 'paper',
  },
  {
    id: 3,
    tag: '03 · Đồng hành',
    title: 'Góc nhìn đồng hành từ Chuyên gia & Cộng đồng',
    description: 'Không chỉ trút bầu tâm sự, bạn còn nhận được lời khuyên thiết thực từ các chuyên gia về tâm lý, thầy cô Khoa Tâm lý – Giáo dục khai phóng và Trung tâm UPC.',
    more: 'Dự án phối hợp cùng Trung tâm Tư vấn & Phát triển cá nhân (UPC) và Khoa Tâm lý – Giáo dục khai phóng để những lời khuyên trên sóng vừa gần gũi, vừa đúng chuyên môn.',
    highlight: 'Phối hợp cùng Khoa TL-GDKP & UPC',
    theme: 'sand',
  },
  {
    id: 4,
    tag: '04 · Trải nghiệm thực tế',
    title: 'Trải nghiệm Phòng thu Podcast thực tế',
    description: 'Cơ hội trực tiếp ngồi trước micro ngay trong khuôn viên ULIS để kể câu chuyện của chính mình và kết nối với những người bạn đồng điệu.',
    more: 'Phòng thu đặt tại Tầng 3 – Tòa A6, Trường Đại học Ngoại ngữ – ĐHQGHN. Đăng ký trước để nhóm sắp xếp lịch và hỗ trợ bạn từ khâu chuẩn bị đến lúc lên sóng.',
    highlight: 'Phòng thu Tầng 3 – Tòa A6',
    theme: 'deep',
    cta: true,
  },
];

// 4 số podcast — tên, chủ đề, ngày phát lấy theo bản Đề xuất (mục 8).
// dateConfirmed: false = chưa hiện ngày lên web. Nhóm chốt lịch thì sửa releaseDate rồi đổi thành true.
// audio: đường dẫn file trong public/audio/, để '' khi chưa có → nút phát hiện "Sắp lên sóng".
// Không ghi host/khách mời: nhóm chưa mời chuyên gia (khách dặn 11/12).
export const podcastEpisodes = [
  {
    id: 1,
    kind: 'episode',
    episodeNumber: '01',
    badge: 'Số 01',
    isFeatured: true,
    title: 'Tân sinh viên: Những lần đầu mới mẻ hay lạc lõng?',
    releaseDate: '09/10/2026',
    dateConfirmed: false,
    theme: 'Hòa nhập môi trường đại học',
    coverImg: './assets/ep1.webp',
    imgPos: 'object-[center_80%]',
    audio: '',
    shortDesc: 'Những bỡ ngỡ, trải nghiệm và khó khăn của sinh viên năm nhất khi bước vào đại học.',
    description:
      'Số phát sóng đầu tiên chia sẻ những trải nghiệm, bỡ ngỡ và khó khăn thường gặp của sinh viên năm nhất khi bước vào môi trường đại học — những "lần đầu" vừa mới mẻ, vừa có lúc thấy lạc lõng.',
    points: ['Những bỡ ngỡ đầu tiên ở môi trường đại học', 'Cảm giác lạc lõng và cách tìm thấy sự kết nối', 'Câu chuyện thật từ Hòm thư lắng nghe'],
    moods: ['new'],
  },
  {
    id: 2,
    kind: 'episode',
    episodeNumber: '02',
    badge: 'Số 02',
    title: 'Họ ổn, còn mình thì sao?',
    releaseDate: '25/10/2026',
    dateConfirmed: false,
    theme: 'Áp lực học tập & so sánh bản thân',
    coverImg: './assets/ep2.webp',
    audio: '',
    shortDesc: 'Áp lực học tập, sự so sánh bản thân và nỗi sợ bị bỏ lại phía sau.',
    description:
      'Podcast về áp lực học tập, sự so sánh bản thân và tâm lý sợ bị bỏ lại phía sau; kết hợp những câu chuyện thực tế từ sinh viên và góc nhìn chuyên môn.',
    points: ['Áp lực học tập trong đời sống đại học', 'Khi thấy "ai cũng ổn, trừ mình"', 'Nhìn lại nhịp đi riêng của bản thân'],
    moods: ['study', 'compare'],
  },
  {
    id: 3,
    kind: 'episode',
    episodeNumber: '03',
    badge: 'Số 03',
    title: 'Tuy gần mà xa…?',
    releaseDate: '02/11/2026',
    dateConfirmed: false,
    theme: 'Tình bạn, tình cảm & kết nối',
    coverImg: './assets/ep3.webp',
    audio: '',
    shortDesc: 'Tình bạn, tình cảm và những khoảng cách trong các mối quan hệ.',
    description:
      'Podcast xoay quanh tình bạn, tình cảm và những khoảng cách trong các mối quan hệ ở môi trường đại học; chia sẻ cách thấu hiểu, giao tiếp và xây dựng những kết nối lành mạnh.',
    points: ['Những khoảng cách vô hình trong tình bạn', 'Thấu hiểu và giao tiếp chân thành', 'Xây dựng những kết nối lành mạnh'],
    moods: ['relationship', 'lonely'],
  },
  {
    id: 4,
    kind: 'episode',
    episodeNumber: '04',
    badge: 'Số 04',
    title: 'Gia nhập thị trường lao động sớm có phải là điều đúng đắn?',
    releaseDate: '10/11/2026',
    dateConfirmed: false,
    theme: 'Định hướng nghề nghiệp & đi làm thêm',
    coverImg: './assets/ep4.webp',
    imgPos: 'object-top',
    audio: '',
    shortDesc: 'Đi làm sớm: cơ hội, thách thức và cách cân bằng với việc học.',
    description:
      'Podcast về cơ hội và thách thức khi sinh viên đi làm sớm, cách cân bằng giữa học tập và công việc cũng như định hướng phát triển nghề nghiệp trong tương lai.',
    points: ['Đi làm thêm: được và mất', 'Cân bằng giữa giảng đường và công việc', 'Định hướng nghề nghiệp cho sinh viên Ngoại ngữ'],
    moods: ['future'],
  },
];

// "Hôm nay bạn thấy thế nào?" → gợi ý tập podcast (khách đồng ý 11/12).
export const moods = [
  { key: 'study', emoji: '📚', label: 'Áp lực học', reply: 'Deadline, điểm số, thi cử… bạn đã cố gắng nhiều rồi đấy. Thử nghe tập này nhé:' },
  { key: 'compare', emoji: '🍃', label: 'Thấy tụt lại', reply: 'Mỗi người có một nhịp riêng. Tập này dành cho những lúc thấy "ai cũng ổn, trừ mình":' },
  { key: 'lonely', emoji: '🫧', label: 'Hơi cô đơn', reply: 'Cô đơn giữa giảng đường đông người là cảm giác nhiều ULISers từng trải qua. Nghe cùng tụi mình nhé:' },
  { key: 'relationship', emoji: '💬', label: 'Mối quan hệ', reply: 'Những khoảng cách trong các mối quan hệ đôi khi chỉ cần một cuộc trò chuyện. Gợi ý cho bạn:' },
  { key: 'future', emoji: '🧭', label: 'Lo tương lai', reply: 'Chưa rõ hướng đi cũng không sao cả. Tập này có thể giúp bạn nhìn rõ hơn:' },
  { key: 'new', emoji: '🌱', label: 'Tân sinh viên', reply: 'Chào mừng bạn đến ULIS! Những bỡ ngỡ đầu tiên ai cũng từng có:' },
];

// Connection Wall — 5 thẻ theo file Ý kiến. isSample: true = web ghi rõ "Minh hoạ".
// Có cảm nhận thật (người viết đồng ý cho đăng) thì thay chữ rồi xoá dòng isSample của thẻ đó.
// Thẻ chuyên gia / giảng viên: chỉ ghi chức danh chung, không ghi họ tên.
export const testimonialsData = [
  {
    id: 'fb-1',
    isSample: true,
    author: 'Sinh viên ẩn danh – K60',
    badge: 'Đã gửi tâm sự ẩn danh',
    rating: 5,
    note: 'blush',
    rotate: '-rotate-2',
    quote:
      'Mình đã rất hồi hộp khi lá thư giấu tên của mình được đọc lên trong Số 01. Nghe xong mình thấy nhẹ lòng hẳn, vì hoá ra có rất nhiều bạn K60 cũng đang bỡ ngỡ giống mình.',
  },
  {
    id: 'fb-2',
    isSample: true,
    author: 'Sinh viên ẩn danh – K60',
    badge: 'Đã gửi tâm sự ẩn danh',
    rating: 5,
    note: 'sand',
    rotate: 'rotate-1',
    quote:
      'Lần đầu mình nghe hết một tập podcast mà không thấy dài. Nội dung gần gũi, giọng kể ấm áp, chạm đúng những điều tụi mình hay giữ trong lòng. Chúc ULIS Connect ngày càng lan toả!',
  },
  {
    id: 'fb-3',
    isSample: true,
    author: 'Nguyễn Minh Hằng – K59',
    badge: 'Tập yêu thích: Số 02',
    rating: 5,
    note: 'cream',
    rotate: '-rotate-1',
    quote:
      'Dự án mang lại giá trị tinh thần rất tích cực cho sinh viên Ngoại ngữ. Mình thích nhất Số 02 "Họ ổn, còn mình thì sao?" — nghe xong mình bớt so sánh bản thân với bạn bè hơn hẳn.',
  },
  {
    id: 'fb-4',
    isSample: true,
    author: 'Góc nhìn chuyên gia tâm lý',
    badge: 'Góc nhìn chuyên gia',
    rating: 5,
    note: 'paper',
    rotate: 'rotate-1',
    isExpert: true,
    quote:
      'Mô hình U-Podcast kết hợp Hòm thư lắng nghe có tính nhân văn cao. Quy trình ẩn danh, bảo mật giúp sinh viên vượt qua rào cản e ngại khi tìm kiếm hỗ trợ tâm lý và tạo cầu nối tự nhiên tới các kênh tư vấn.',
  },
  {
    id: 'fb-5',
    isSample: true,
    author: 'Giảng viên Khoa Tâm lý – Giáo dục khai phóng',
    badge: 'Góc nhìn giảng viên',
    rating: 5,
    note: 'blush',
    rotate: '-rotate-1',
    isExpert: true,
    quote:
      'Ấn tượng với cách các em biến kiến thức tâm lý học đường thành những cuộc trò chuyện đời thường, gần gũi và chữa lành, đồng thời chú trọng quy trình bảo mật và hiệu quả kết nối tâm lý.',
  },
];

// Thẻ số liệu tách riêng ở Connection Wall — số liệu khảo sát thật (khách chốt 11/12).
export const wallStats = [
  { value: '70', isSampleSize: true, label: 'sinh viên ULIS tham gia khảo sát nhu cầu của dự án' },
  { value: '67,2%', label: 'thường xuyên cần được lắng nghe, chia sẻ khi gặp áp lực' },
  { value: '47,1%', label: 'sẵn sàng dành thời gian nghe các số podcast' },
];

// Hoạt động trực tiếp — talkshow: khách xác nhận có, địa điểm Số 2 Phạm Văn Đồng (11/12).
export const activities = [
  {
    id: 'talkshow',
    badge: 'Talkshow',
    title: 'Talkshow ULIS Connect — Cùng trò chuyện, cùng lắng nghe',
    time: 'Thời gian: nhóm sẽ thông báo sớm',
    venue: 'Trường Đại học Ngoại ngữ – ĐHQGHN, Số 2 Phạm Văn Đồng, Cầu Giấy, Hà Nội',
    img: './assets/talkshow.webp',
    description: 'Buổi trò chuyện, giao lưu trực tiếp để sinh viên ULIS gặp gỡ, chia sẻ và kết nối cùng nhóm thực hiện dự án.',
  },
  {
    id: 'studio',
    badge: 'Phòng thu',
    title: 'Trải nghiệm phòng thu Podcast',
    time: 'Theo lịch hẹn — đăng ký trước để nhóm sắp xếp',
    venue: 'Tầng 3 – Tòa A6, Trường Đại học Ngoại ngữ – ĐHQGHN',
    img: './assets/studio-talk.webp',
    description: 'Ngồi trước micro, kể câu chuyện của chính bạn hoặc cùng nhóm thu một đoạn chia sẻ ngắn.',
  },
];

export const registrationOptions = [
  'Trải nghiệm phòng thu Podcast (Tầng 3 – Tòa A6)',
  'Tham dự Talkshow ULIS Connect',
  'Gửi câu chuyện của mình lên sóng',
];

export const facultyOptions = [
  'NN&VH Anh',
  'NN&VH Trung Quốc',
  'NN&VH Nhật Bản',
  'NN&VH Hàn Quốc',
  'NN&VH Đức',
  'NN&VH Pháp',
  'NN&VH Nga',
  'NN&VH Ả Rập',
  'Sư phạm Tiếng Anh / ngôn ngữ khác',
  'Khác',
];

export const voiceTypes = ['Tâm sự', 'Câu hỏi', 'Đề xuất'];
export const voiceTopics = ['Học tập', 'Tình bạn', 'Tình cảm', 'Gia đình', 'Tương lai', 'Khác'];

// Khung hỗ trợ khẩn cấp — ⚠ nhóm cần xác nhận lại kênh liên hệ trước khi bàn giao.
export const supportContacts = [
  { name: 'Trung tâm Tư vấn & Phát triển cá nhân (UPC) – ULIS', detail: 'Liên hệ trực tiếp tại trường để được tư vấn tâm lý', href: '' },
  { name: 'Đường dây nóng Ngày Mai (hỗ trợ tâm lý, trầm cảm)', detail: '096 306 1414', href: 'tel:0963061414' },
  { name: 'Cấp cứu y tế', detail: '115', href: 'tel:115' },
];
