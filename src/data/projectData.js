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
  // Câu mở đầu fanpage, khách gửi 16/12/2026 (hiện dưới khẩu hiệu đầu trang)
  tagline: 'ULIS Connect – Không gian gần gũi và thân thuộc, nơi mỗi ULISer đều được lắng nghe, sẻ chia và đồng hành.',
  heroIntro:
    'Có những điều bạn muốn nói mà chưa biết bắt đầu từ đâu, có những câu chuyện chưa tìm được người nghe. U\u2060-\u2060Podcast là góc phòng thu nhỏ của sinh viên ULIS, nơi câu chuyện của bạn được kể và được lắng nghe.',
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
  badge: 'Giới thiệu dự án',
  title: 'Kết nối để lắng nghe, sẻ chia để đồng hành | Lời giới thiệu ULIS Connect', // khách đổi 16/12/2026
  coverImg: './assets/team-group.webp',
  audio: './audio/mo-dau.m4a', // "Mở đầu Podcast" anh gửi 16/12/2026 (1:23)
  // Lời giới thiệu khách gửi 16/12/2026 (hiện trong cửa sổ "Đọc").
  paragraphs: [
    'Cuộc sống của sinh viên ULIS là hành trình đan xen giữa những giờ học trên giảng đường, những ngày tháng chạy deadline căng thẳng, các dự án cần được hoàn thành và những kế hoạch đang từng bước được hiện thực hóa. Giữa nhịp sống bận rộn ấy, chúng ta thường dành phần lớn thời gian để theo đuổi mục tiêu và đáp ứng những kỳ vọng, nhưng đôi khi lại quên mất việc cần phải quan tâm đến cảm xúc của chính bản thân mình. Đằng sau những nụ cười, sự năng động và vẻ ngoài hoạt bát đó có thể là những áp lực chưa được giãi bày, những tâm sự còn chất chứa hay những cảm xúc chưa tìm được cách để sẻ chia đúng lúc. Vì vậy, đôi khi điều mỗi người cần không hẳn là một lời khuyên hay câu trả lời thỏa đáng, mà đơn giản chỉ là khoảng thời gian để được lắng nghe, được thấu hiểu và được thoải mái là chính mình.',
    'Xuất phát từ thực trạng đó, U-Podcast ra đời với mong muốn tạo nên một không gian chia sẻ gần gũi, an toàn và bảo mật dành cho sinh viên ULIS. Đây sẽ là nơi mỗi ULISer có thể tạm gác lại những bộn bề thường nhật, có thể thoải mái chia sẻ câu chuyện của cá nhân, bày tỏ những cảm xúc khó gọi thành lời và lắng nghe những trải nghiệm từ những người xung quanh – đặc biệt là những sinh viên ULIS đã có kinh nghiệm học tập cùng với những người có chuyên môn về tâm lý. Và không chỉ tạo cơ hội để mỗi cá nhân được nói ra những điều mà bản thân luôn giữ kín, U-Podcast còn hướng đến việc lan tỏa sự đồng cảm, giúp sinh viên có thêm những góc nhìn mới mẻ và tìm thấy được sự kết nối thông qua những câu chuyện tưởng chừng như rất riêng tư. Bởi lẽ đôi khi, một cuộc trò chuyện chân thành không nhất thiết phải mang đến một lời giải đáp cho mọi vấn đề, nhưng có thể giúp chúng ta cảm thấy nhẹ lòng hơn khi biết rằng câu chuyện của mình luôn có người sẵn lòng lắng nghe.',
  ],
};

export const aboutContent = {
  eyebrow: 'Về dự án',
  title: 'A Little Space, A Big Connection.',
  subtitle: 'LẮNG NGHE – CHIA SẺ – KẾT NỐI',
  // Nhận xét khách 13/12: đoạn giới thiệu theo chữ của khách, chỉ bỏ cụm "thông qua hình thức cố vấn tâm lý riêng tư"
  // (người lắng nghe là bạn bè đồng trang lứa, không phải cố vấn tâm lý — tránh hứa quá khả năng của nhóm).
  intro:
    'mang đến một không gian kết nối an toàn và bảo mật dành riêng cho sinh viên ULIS – nơi bạn có thể thoải mái giãi bày tâm sự, được lắng nghe, đón nhận những góc nhìn chân thành và tìm thấy sự đồng cảm, sẻ chia từ những người bạn đồng trang lứa.',
  quote: 'Lắng nghe để thấu hiểu, kết nối để sẻ chia',
};

// Thành viên — vai trò giữ như bản cũ (khách xác nhận 11/12).
// photo: '' = chưa có ảnh → hiện chữ viết tắt.
export const members = [
  { name: 'Phạm Trần Trung Anh', major: 'NN&VH Đức', role: 'Biên tập & Kỹ thuật âm thanh', photo: './assets/team/pham-tran-trung-anh.webp' },
  { name: 'Phan Bảo Phương Anh', major: 'NN&VH Anh', role: 'Sáng tạo nội dung & Host', photo: './assets/team/phan-bao-phuong-anh.webp' },
  { name: 'Phạm Vân Anh', major: 'NN&VH Anh', role: 'Hậu cần & Kết nối khách mời', photo: './assets/team/pham-van-anh.webp' },
  { name: 'Phùng Lê Hiền Anh', major: 'NN&VH Anh', role: 'Trưởng nhóm – Quản lý dự án', photo: './assets/team/phung-le-hien-anh.webp', isLeader: true },
  { name: 'Tạ Phương Anh', major: 'NN&VH Anh', role: 'Thiết kế & Truyền thông thị giác', photo: './assets/team/ta-phuong-anh.webp' },
  { name: 'Trần Dương Việt Anh', major: 'NN&VH Nhật Bản', role: 'Quản trị nền tảng & Khảo sát', photo: './assets/team/tran-duong-viet-anh.webp' },
  { name: 'Phạm Tú Anh', major: 'NN&VH Trung', role: 'Đối ngoại & Kết nối chuyên gia', photo: './assets/team/pham-tu-anh.webp' },
];

export const coreValues = [
  {
    key: 'listen',
    title: 'Lắng nghe',
    subtitle: 'Lắng nghe những câu chuyện',
    desc: 'Chăm chú lắng nghe mọi tâm tư, áp lực học đường mà không vội vàng phán xét.',
    // Cửa sổ chi tiết — nội dung theo nhận xét khách 12/12
    detail: {
      numbered: true,
      items: [
        { label: 'Lắng nghe bằng sự chân thành', text: 'Lắng nghe những tâm tư được chia sẻ về áp lực học tập, tình cảm hay công việc bằng thái độ chân thành, đồng cảm và nhiệt tình.' },
        { label: 'Trân trọng từng lời chia sẻ', text: 'Mỗi lá thư gửi về Hòm thư đều chứa đựng một câu chuyện và những cảm xúc đáng được lắng nghe, trân trọng. Với sự hợp tác của bạn thính giả, những chia sẻ ấy trở thành chất liệu quan trọng cấu thành nên các tập podcast, để câu chuyện được lan tỏa và nhận lại sự đồng cảm.' },
      ],
    },
  },
  {
    key: 'share',
    title: 'Chia sẻ',
    subtitle: 'Chia sẻ suy nghĩ, tâm tư dưới chế độ ẩn danh',
    desc: 'Cơ chế ẩn danh an toàn để mỗi ULISer mạnh dạn giãi bày điều khó nói.',
    // Cửa sổ chi tiết — nội dung theo nhận xét khách 12/12
    detail: {
      items: [
        { text: 'Hoạt động với cơ chế ẩn danh, tạo không gian an toàn để ULISer tự do chia sẻ tâm tư, đặt câu hỏi hoặc gửi những đề xuất cá nhân mà không lo ngại bị đánh giá hay phán xét.' },
        { label: 'Quyền lợi', text: 'Cơ hội được gửi tâm sự, câu hỏi hoặc đề xuất cho diễn giả mà không cần để lại tên.' },
        { text: 'Bạn có thể để lại email nếu mong muốn nhận được phản hồi riêng từ chương trình (hoàn toàn không bắt buộc).', muted: true },
      ],
    },
  },
  {
    key: 'connect',
    title: 'Kết nối',
    subtitle: 'Gặp bạn bè, thầy cô và chuyên gia',
    desc: 'Kết nối sinh viên với nhau, với chuyên gia tâm lý Trung tâm UPC và thầy cô Khoa Tâm lý – Giáo dục khai phóng.',
    // Cửa sổ chi tiết — nội dung khách gửi 16/12/2026
    detail: {
      items: [
        { label: 'Kết nối bạn bè', text: 'Tạo cơ hội để sinh viên được gặp gỡ, giao lưu và tìm thấy những người bạn cùng chung nỗi niềm.' },
        { label: 'Kết nối chuyên gia', text: 'Đồng hành cùng chuyên gia tâm lý của Trung tâm UPC, mang đến những chia sẻ và góc nhìn chuyên môn.' },
        { label: 'Kết nối thầy cô', text: 'Giao lưu với thầy cô Khoa Tâm lý - Giáo dục khai phóng, mở rộng sự kết nối và nhận được những định hướng hữu ích.' },
      ],
    },
  },
];

// Số liệu — lấy từ mục 6 bản Đề xuất (khảo sát 70 sinh viên ULIS).
export const surveyStats = {
  heading: 'Vì sao cần được lắng nghe?',
  source: 'Nguồn: Khảo sát thực trạng từ ý kiến của 70 sinh viên ULIS.',
  highlights: [
    { value: '91,4%', label: 'Sinh viên cho biết học tập là một trong những nguồn gây áp lực.' },
    { value: '67,2%', label: 'Sinh viên thường xuyên hoặc rất thường xuyên có nhu cầu được lắng nghe, chia sẻ cảm xúc khi chịu áp lực.' },
  ],
  // 4 biểu đồ vẽ bằng code (thay ảnh chụp Google Forms, anh chốt 13/12). Số liệu đọc từ ảnh gốc
  // public/assets/survey-*.webp: count = số bạn chọn trên tổng 70.
  // type: dạng biểu đồ (theo skill dataviz) — diverging: thang đồng ý/không đồng ý, xoay quanh "trung lập";
  //   ranked: thanh ngang xếp từ cao xuống; split: một thanh chia phần (bỏ dạng 70 hình người 13/12 vì rối mắt).
  // tone: màu của dòng — deep/rosy = nhóm được nhấn (hồng đậm/nhạt), neutral = trung lập, cool = phía ngược lại.
  total: 70,
  charts: [
    {
      id: 'pressure',
      type: 'diverging',
      title: 'Tôi thường xuyên gặp áp lực, căng thẳng trong cuộc sống đại học',
      value: '65,7%',
      note: 'đồng ý hoặc hoàn toàn đồng ý',
      rows: [
        { label: 'Hoàn toàn không đồng ý', count: 4, tone: 'cool-deep', side: 'neg' },
        { label: 'Không đồng ý', count: 0, tone: 'cool', side: 'neg' },
        { label: 'Trung lập', count: 20, tone: 'neutral', side: 'mid' },
        { label: 'Đồng ý', count: 30, tone: 'rosy', side: 'pos' },
        { label: 'Hoàn toàn đồng ý', count: 16, tone: 'deep', side: 'pos' },
      ],
    },
    {
      id: 'causes',
      type: 'ranked',
      title: 'Những khía cạnh khiến sinh viên thường xuyên thấy áp lực',
      value: '91,4%',
      note: 'áp lực vì học tập · 85,7% vì công việc, định hướng tương lai',
      hint: 'Mỗi bạn được chọn nhiều đáp án nên tổng vượt 100%.',
      rows: [
        { label: 'Học tập', icon: 'study', count: 64, tone: 'deep' },
        { label: 'Công việc, định hướng tương lai', icon: 'work', count: 60, tone: 'deep' },
        { label: 'Vấn đề với bản thân', icon: 'self', count: 41, tone: 'rosy' },
        { label: 'Tài chính', icon: 'money', count: 39, tone: 'rosy' },
        { label: 'Các mối quan hệ', icon: 'people', count: 29, tone: 'rosy' },
        { label: 'Môi trường sống', icon: 'home', count: 19, tone: 'rosy' },
        { label: 'Khác', icon: 'other', count: 1, tone: 'rosy' },
      ],
    },
    {
      id: 'listening',
      type: 'split',
      title: 'Nhu cầu được lắng nghe, chia sẻ cảm xúc khi gặp áp lực',
      value: '67,2%',
      note: 'thường xuyên hoặc rất thường xuyên cần được lắng nghe',
      rows: [
        { label: 'Rất thường xuyên', count: 23, tone: 'deep' },
        { label: 'Thường xuyên', count: 24, tone: 'rosy' },
        { label: 'Thỉnh thoảng', count: 14, tone: 'neutral' },
        { label: 'Hiếm khi', count: 3, tone: 'neutral-light' },
        { label: 'Không bao giờ', count: 0, tone: 'neutral-light' },
        { label: 'Chưa xác định được nhu cầu', count: 6, tone: 'cool' },
      ],
    },
    {
      id: 'readiness',
      type: 'split',
      title: 'Mức độ sẵn sàng nghe podcast của ULIS Connect',
      value: '47,1%',
      note: 'khá hoặc rất sẵn sàng · 50% sẽ nghe nếu chủ đề hợp',
      rows: [
        { label: 'Rất sẵn sàng', count: 22, tone: 'deep' },
        { label: 'Khá sẵn sàng', count: 11, tone: 'rosy' },
        { label: 'Tùy chủ đề và cách thể hiện', count: 35, tone: 'neutral' },
        { label: 'Ít sẵn sàng hoặc không có nhu cầu', count: 2, tone: 'cool' },
      ],
    },
  ],
};

export const benefitsList = [
  {
    id: 1,
    tag: '01 · An toàn & riêng tư',
    title: 'Không gian an toàn & Bảo mật', // khách đổi 16/12/2026
    description: 'Tự do bộc bạch những áp lực trong học tập, công việc và trong cuộc sống với lựa chọn gửi thư bằng chế độ ẩn danh.',
    highlight: 'Ẩn danh (nếu bạn chọn)',
    // Cửa sổ "Xem thêm" — khách gửi 16/12/2026. **chữ** = in đậm.
    sheetTitle: 'Không gian sẻ chia an toàn và bảo mật',
    sheet: [
      'ULIS Connect tạo điều kiện để sinh viên thoải mái chia sẻ những áp lực, khó khăn trong học tập, công việc và cuộc sống thông qua hình thức gửi thư ẩn danh.',
      'Bạn chỉ cần lựa chọn chế độ **“Ẩn danh”** khi gửi tâm sự, không cần cung cấp họ tên hay địa chỉ email. Mọi nội dung được bảo mật và chỉ nhóm thực hiện dự án tiếp cận. Những chia sẻ chỉ được sử dụng trong các số podcast khi có sự đồng ý của người gửi, nhằm tôn trọng quyền riêng tư và bảo đảm sự an toàn trong quá trình chia sẻ.',
    ],
    theme: 'rosy',
  },
  {
    id: 2,
    tag: '02 · Thấu cảm',
    title: 'Được lắng nghe & Thấu hiểu không phán xét',
    description: 'Nơi đây, những lúc bạn thấy chênh vênh hay yếu lòng đều được vỗ về và sẻ chia bằng những lời tâm tình nhẹ nhàng.', // nhận xét khách 13/12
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
    // Cửa sổ "Xem thêm" — khách gửi 16/12/2026
    sheet: [
      'Không chỉ là một nơi để giãi bày tâm sự, bạn còn được lắng nghe những lời khuyên và góc nhìn hữu ích từ các chuyên gia tâm lý, thầy cô và cộng đồng sinh viên.',
      'Dự án phối hợp cùng Trung tâm Tư vấn & Phát triển cá nhân (UPC) và Khoa Tâm lý - Giáo dục khai phóng, mang đến những chia sẻ vừa gần gũi, dễ tiếp nhận, vừa có cơ sở chuyên môn.',
    ],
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
// audio: đường dẫn file trong public/audio/, để '' khi chưa có → nút phát hiện "Sắp phát sóng".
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
    audio: './audio/so-01.mp3', // file "Tập 1" anh gửi 16/12/2026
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
    audio: './audio/so-02.mp3', // 16/12/2026: khách báo audio Số 02 và Số 04 bị gắn đổi chỗ, đã đổi lại
    shortDesc: 'Áp lực học tập, sự so sánh bản thân và nỗi sợ bị bỏ lại phía sau.',
    description:
      'Podcast mang chủ đề áp lực học tập, sự so sánh bản thân và tâm lý sợ bị bỏ lại phía sau; kết hợp những câu chuyện thực tế từ sinh viên và góc nhìn chuyên môn.',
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
    audio: '', // 16/12/2026: chưa có audio Số 03 (bản 20 giây cũ đã gỡ)
    shortDesc: 'Tình bạn, tình cảm và những khoảng cách trong các mối quan hệ.',
    description:
      'Podcast mang chủ đề tình bạn, tình cảm và những khoảng cách trong các mối quan hệ ở môi trường đại học; chia sẻ cách thấu hiểu, giao tiếp và xây dựng những kết nối lành mạnh.',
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
    audio: './audio/so-04.mp3', // 16/12/2026: chuyển từ file cũ của Số 02 sang (khách báo nhầm audio)
    shortDesc: 'Đi làm sớm: cơ hội, thách thức và cách cân bằng với việc học.',
    description:
      'Podcast mang chủ đề cơ hội và thách thức khi sinh viên đi làm sớm, cách cân bằng giữa học tập và công việc cũng như định hướng phát triển nghề nghiệp trong tương lai.',
    points: ['Đi làm thêm: được và mất', 'Cân bằng giữa giảng đường và công việc', 'Định hướng nghề nghiệp cho sinh viên Ngoại ngữ'],
    moods: ['future', 'lost'],
  },
];

// "Hôm nay tâm trạng của bạn thế nào?" → gợi ý tập podcast (khách đồng ý 11/12, đổi tên theo nhận xét 13/12 và 16/12).
export const moods = [
  { key: 'study', emoji: '📚', label: 'Áp lực học tập', reply: 'Deadline, điểm số, thi cử… bạn đã cố gắng nhiều rồi đấy. Thử nghe số này nhé:' },
  { key: 'compare', emoji: '🏅', label: 'Kỳ vọng về thành tích', reply: 'Kỳ vọng từ gia đình, thầy cô hay chính bạn đôi khi thật nặng. Số này dành cho những lúc như thế:' },
  { key: 'lost', emoji: '🌫️', label: 'Mất phương hướng', reply: 'Thấy lạc lối một chút cũng không sao. Số này có thể giúp bạn tìm lại hướng đi:' },
  { key: 'lonely', emoji: '🫧', label: 'Cảm giác cô đơn', reply: 'Cô đơn giữa giảng đường đông người là cảm giác nhiều ULISers từng trải qua. Nghe cùng tụi mình nhé:' },
  { key: 'relationship', emoji: '💬', label: 'Mối quan hệ', reply: 'Những khoảng cách trong các mối quan hệ đôi khi chỉ cần một cuộc trò chuyện. Gợi ý cho bạn:' },
  { key: 'future', emoji: '🧭', label: 'Định hướng tương lai', reply: 'Chưa rõ hướng đi cũng không sao cả. Số này có thể giúp bạn nhìn rõ hơn:' },
  { key: 'new', emoji: '🌱', label: 'Tân sinh viên', reply: 'Chào mừng bạn đến ULIS! Những bỡ ngỡ đầu tiên ai cũng từng có:' },
];

// Connection Wall — 3 thẻ sinh viên + 2 thẻ chuyên gia/giảng viên (anh giữ lại 3 thẻ sinh viên 13/12).
// isSample: true = web ghi rõ "Minh họa". Có cảm nhận thật (người viết đồng ý cho đăng) thì thay chữ rồi xóa dòng isSample.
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
      'Mình đã rất hồi hộp khi lá thư giấu tên của mình được đọc lên trong Số 01. Nghe xong mình thấy nhẹ lòng hẳn, vì hóa ra có rất nhiều bạn K60 cũng đang bỡ ngỡ giống mình.',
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
      'Lần đầu mình nghe hết một tập podcast mà không thấy dài. Nội dung gần gũi, giọng kể ấm áp, chạm đúng những điều tụi mình hay giữ trong lòng. Chúc ULIS Connect ngày càng lan tỏa!',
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
      'Mô hình phòng thu Podcast điều hành bởi U-Podcast, kết hợp với Hòm thư lắng nghe, mang đến cho sinh viên không gian chia sẻ những câu chuyện, tâm tư và khó khăn trong cuộc sống. Với cơ chế ẩn danh và bảo mật, ULISers có thể thoải mái gửi gắm tâm sự, đặt câu hỏi và tìm kiếm sự hỗ trợ tâm lý khi cần thiết.',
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
      'Thông qua những tập podcast được tổ chức chuyên nghiệp, U-Podcast cung cấp kiến thức và trải nghiệm về tâm lý học đường được truyền tải dưới hình thức những cuộc trò chuyện gần gũi, dễ tiếp cận. Bên cạnh đó, dự án còn chú trọng bảo mật thông tin và tạo cơ hội để sinh viên kết nối, chia sẻ và nhận được sự hỗ trợ phù hợp.',
  },
];

// Thẻ số liệu tách riêng ở Connection Wall — số liệu khảo sát thật (khách chốt 11/12).
export const wallStats = [
  // Mỗi số: tiêu đề ngắn + mô tả. Chữ khách gửi 16/12/2026.
  { value: '70', isSampleSize: true, title: 'Sinh viên tham gia khảo sát', label: 'Đóng góp những ý kiến, góc nhìn và chia sẻ thực tế, giúp dự án hiểu rõ hơn nhu cầu giải tỏa các vấn đề về tâm sinh lý của cộng đồng sinh viên ULIS.' },
  { value: '67,2%', title: 'Nhu cầu cần được lắng nghe', label: 'Thường xuyên gặp áp lực nên có nhu cầu tìm kiếm một người có thể thấu hiểu, sẻ chia và đồng hành mỗi khi gặp khó khăn trong học tập cũng như cuộc sống.' },
  { value: '47,1%', title: 'Mức độ quan tâm', label: 'Thể hiện sự quan tâm và mong muốn dành thời gian đón nhận và lắng nghe những câu chuyện, kinh nghiệm bổ ích trong các tập podcast.' },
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

// Loại thư "Cảm nhận Số 0X" được thêm tự động khi mở form từ khung cảm nhận trong THE PODCAST ROOM.
export const voiceTypes = ['Tâm sự', 'Câu hỏi', 'Đề xuất', 'Cảm nhận về podcast'];
export const voiceTopics = ['Học tập', 'Tình bạn', 'Tình cảm', 'Gia đình', 'Tương lai', 'Khác'];

// Khung hỗ trợ khẩn cấp — ⚠ nhóm cần xác nhận lại kênh liên hệ trước khi bàn giao.
export const supportContacts = [
  { name: 'Trung tâm Tư vấn & Phát triển cá nhân (UPC) – ULIS', detail: 'Liên hệ trực tiếp tại trường để được tư vấn tâm lý', href: '' },
  { name: 'Đường dây nóng Ngày Mai (hỗ trợ tâm lý, trầm cảm)', detail: '096 306 1414', href: 'tel:0963061414' },
  { name: 'Cấp cứu y tế', detail: '115', href: 'tel:115' },
];
