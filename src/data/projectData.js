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
  // Bảo quyền audio ở chân trang — khách muốn thêm 18/12/2026. Câu chữ do bên mình soạn, CHỜ KHÁCH DUYỆT.
  audioCopyright: {
    title: 'Bản quyền audio',
    text: 'Toàn bộ audio podcast trên trang thuộc bản quyền của U-Podcast – Nhóm 14. Vui lòng không tải xuống, sao chép, cắt ghép hoặc đăng lại dưới bất kỳ hình thức nào khi chưa được nhóm đồng ý. Nếu muốn chia sẻ, bạn hãy gửi đường link của trang nhé.',
  },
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
  title: 'A Comforting Space, Meaningful Moments Together.', // khách đổi 18/12/2026
  titleVi: 'Một không gian thân thuộc, nơi chúng ta cùng nhau tạo nên những khoảnh khắc ý nghĩa.', // bản dịch nhỏ dưới tiêu đề (khách 18/12)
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
  // Chữ khách gửi 18/12/2026 (bỏ chữ "tạo nên" thừa trong "nguyên nhân tạo nên gây áp lực" — khách đồng ý)
  heading: 'Vì sao sinh viên có nhu cầu được lắng nghe?',
  source: 'Nguồn: Khảo sát ý kiến của 70 sinh viên ULIS.',
  highlights: [
    { value: '91,4%', label: 'Sinh viên cho biết học tập là một trong những nguyên nhân gây áp lực trong cuộc sống.' },
    { value: '67,2%', label: 'Sinh viên thường xuyên hoặc rất thường xuyên mong muốn có người lắng nghe và chia sẻ những cảm xúc của mình khi gặp áp lực.' },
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
    // Tiêu đề, mô tả, nhãn 4 thẻ: chữ khách gửi 18/12/2026
    title: 'Một không gian để bạn an tâm chia sẻ',
    description: 'Mỗi người đều có những câu chuyện, suy nghĩ và áp lực riêng mà đôi khi không dễ dàng nói ra. Tại đây, bạn có thể thoải mái gửi gắm tâm tư về học tập, công việc hay cuộc sống thông qua Hòm thư lắng nghe, với lựa chọn gửi thư ẩn danh để bảo vệ sự riêng tư.',
    highlight: 'Chia sẻ ẩn danh nếu bạn muốn',
    // Cửa sổ "Xem thêm" — khách gửi 16/12/2026. **chữ** = in đậm.
    sheetTitle: 'Không gian sẻ chia an toàn và bảo mật',
    sheet: [
      'ULIS Connect tạo điều kiện để sinh viên thoải mái chia sẻ những áp lực, khó khăn trong học tập, công việc và cuộc sống thông qua hình thức gửi thư ẩn danh.',
      'Bạn chỉ cần lựa chọn chế độ **“Ẩn danh”** khi gửi tâm sự, không cần cung cấp họ tên hay địa chỉ email. Mọi nội dung được bảo mật và chỉ nhóm thực hiện dự án tiếp cận. Những chia sẻ chỉ được sử dụng trong các tập podcast khi có sự đồng ý của người gửi, nhằm tôn trọng quyền riêng tư và bảo đảm sự an toàn trong quá trình chia sẻ.',
    ],
    theme: 'rosy',
  },
  {
    id: 2,
    tag: '02 · Thấu cảm',
    title: 'Lắng nghe bằng sự chân thành, không phán xét',
    description: 'Dù bạn đang vui vẻ, lo lắng, chông chênh hay gặp phải những chuyện khó nói, mọi cảm xúc đều xứng đáng được lắng nghe và tôn trọng. Đây là nơi bạn có thể thoải mái bày tỏ suy nghĩ, được sẻ chia và tìm thấy sự đồng cảm từ những người sẵn sàng lắng nghe mình.',
    more: 'Bạn không cần phải tỏ ra ổn mọi lúc. ULIS Connect là một nơi đủ ấm áp để bạn đặt nỗi lo xuống, được lắng nghe trọn vẹn và không bị đánh giá.',
    highlight: 'Một góc nhỏ dành cho ULISers',
    theme: 'paper',
  },
  {
    id: 3,
    tag: '03 · Đồng hành',
    title: 'Không chỉ lắng nghe, mà còn cùng bạn tìm lời giải đáp',
    description: 'Đôi khi, một lời khuyên đúng lúc hay một góc nhìn khác cũng có thể giúp chúng ta nhìn nhận vấn đề theo cách mới. Thông qua sự đồng hành của các chuyên gia tâm lý, thầy cô và cộng đồng, ULIS Connect mong muốn mang đến những chia sẻ thiết thực, giúp bạn từng bước tháo gỡ khó khăn và tìm ra hướng đi phù hợp.',
    more: 'Dự án phối hợp cùng Trung tâm Tư vấn & Phát triển cá nhân (UPC) và Khoa Tâm lý – Giáo dục khai phóng để những lời khuyên trên sóng vừa gần gũi, vừa đúng chuyên môn.',
    // Cửa sổ "Xem thêm" — khách gửi 16/12/2026
    sheet: [
      'Không chỉ là một nơi để giãi bày tâm sự, bạn còn được lắng nghe những lời khuyên và góc nhìn hữu ích từ các chuyên gia tâm lý, thầy cô và cộng đồng sinh viên.',
      'Dự án phối hợp cùng Trung tâm Tư vấn & Phát triển cá nhân (UPC) và Khoa Tâm lý - Giáo dục khai phóng, mang đến những chia sẻ vừa gần gũi, dễ tiếp nhận, vừa có cơ sở chuyên môn.',
    ],
    highlight: 'Đồng hành cùng Khoa TL-GDKP & UPC',
    theme: 'sand',
  },
  {
    id: 4,
    tag: '04 · Trải nghiệm thực tế',
    title: 'Cất lên tiếng nói của chính bạn tại phòng thu Podcast',
    description: 'Không chỉ dừng lại ở việc gửi những dòng tâm sự, bạn còn có cơ hội trực tiếp trải nghiệm không gian phòng thu Podcast ngay tại ULIS. Hãy thử ngồi trước micro, kể câu chuyện của mình và chia sẻ những điều bạn muốn gửi đến mọi người. Biết đâu, câu chuyện tưởng chừng rất riêng ấy lại có thể chạm đến và tiếp thêm động lực cho một người bạn khác.',
    more: 'Phòng thu đặt tại Tầng 3 – Tòa A6, Trường Đại học Ngoại ngữ – ĐHQGHN. Đăng ký trước để nhóm sắp xếp lịch và hỗ trợ bạn từ khâu chuẩn bị đến lúc lên sóng.',
    highlight: 'Phòng thu tầng 3 – Tòa A6',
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
    badge: 'Tập 01',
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
      'Bước vào giảng đường đại học là bắt đầu một hành trình mới với vô vàn trải nghiệm đáng nhớ, nơi tuổi trẻ được thỏa sức khám phá, dám thử sức với những điều chưa từng làm và nuôi dưỡng những ước mơ, hoài bão của riêng mình. Thế nhưng, bên cạnh sự nhiệt huyết ấy, cũng có những lúc ta cảm thấy bỡ ngỡ, chông chênh và đôi khi lạc lõng giữa một môi trường xa lạ. Chính vì thế, trong tập podcast này, hãy cùng ULIS Connect lắng nghe những câu chuyện và cảm xúc chân thật ấy – những điều mà có lẽ nhiều người trong chúng ta cũng từng trải qua.',
    points: [
      { title: 'Những bỡ ngỡ khi mới bước chân vào đại học', question: 'Điều gì khiến những ngày đầu đại học trở nên đáng nhớ, nhưng cũng không ít lần khiến chúng ta bối rối?' },
      { title: 'Những lúc thấy lạc lõng và cách tìm lại sự kết nối', question: 'Làm thế nào để vượt qua cảm giác cô đơn, chủ động mở lòng và tìm thấy những người đồng hành?' },
      { title: 'Những câu chuyện được gửi về từ Hòm thư lắng nghe', question: 'Đằng sau những lời nhắn ẩn danh là những tâm sự, nỗi niềm nào mà có thể bạn cũng từng muốn nói ra?' },
    ],
    moods: ['new'],
  },
  {
    id: 2,
    kind: 'episode',
    episodeNumber: '02',
    badge: 'Tập 02',
    title: 'Họ ổn, còn mình thì sao?',
    releaseDate: '25/10/2026',
    dateConfirmed: false,
    theme: 'Áp lực học tập & so sánh bản thân',
    coverImg: './assets/ep2.webp',
    audio: './audio/so-02.mp3', // 18/12/2026: bản đầy đủ "Tập 2" (27:21) khách gửi, thay bản 8:53 cũ
    shortDesc: 'Áp lực học tập, sự so sánh bản thân và nỗi sợ bị bỏ lại phía sau.',
    // Hai đoạn, cách nhau bằng \n\n. Bỏ chữ "đồng thời" thứ hai bị lặp (khách đồng ý 18/12).
    description:
      'Những năm tháng đại học là hành trình của những đổi thay, khi mỗi người dần trưởng thành qua những trải nghiệm và lựa chọn của riêng mình. Có người đã bắt đầu đi làm, tích lũy kinh nghiệm và thử sức với những cơ hội mới; cũng có người vẫn đang dành thời gian cho việc học, khám phá bản thân và tìm kiếm hướng đi phù hợp. Giữa những hành trình ấy, khi nhìn thấy bạn bè liên tục tiến về phía trước, đôi khi chúng ta không khỏi tự hỏi liệu mình có đang chậm hơn hay bỏ lỡ điều gì đó.\n\nVậy làm thế nào để đối diện với những khó khăn trên hành trình trưởng thành, đồng thời cân bằng giữa học tập và trải nghiệm, và tìm thấy hướng đi phù hợp với chính mình?',
    points: [
      { title: 'Áp lực đồng trang lứa', question: 'Vì sao chúng ta dễ cảm thấy mình đang tụt lại phía sau khi nhìn vào những thành tựu của người khác?' },
      { title: 'Học tập và trải nghiệm', question: 'Nên ưu tiên việc học, trau dồi kiến thức hay chủ động tìm kiếm cơ hội đi làm từ sớm?' },
      { title: 'Chủ động với hành trình riêng', question: 'Làm thế nào để xác định mục tiêu, lựa chọn cơ hội phù hợp và xây dựng lộ trình phát triển cho bản thân?' },
    ],
    moods: ['study', 'compare'],
  },
  {
    id: 3,
    kind: 'episode',
    episodeNumber: '03',
    badge: 'Tập 03',
    title: 'Tuy gần mà xa…?',
    releaseDate: '02/11/2026',
    dateConfirmed: false,
    theme: 'Tình bạn, tình cảm & kết nối',
    coverImg: './assets/ep3.webp',
    audio: './audio/so-03.mp3', // 18/12/2026: "Tập 3 (Bản chỉnh sửa)" (33:06) khách gửi, thay bản 33:16
    shortDesc: 'Tình bạn, tình cảm và những khoảng cách trong các mối quan hệ.',
    description:
      'Có những tình bạn từng gắn bó qua những buổi học chung, những cuộc hẹn sau giờ học hay những câu chuyện chẳng đầu chẳng cuối. Nhưng khi mỗi người dần có lịch trình và mối quan tâm riêng, những cuộc trò chuyện cũng thưa dần, khoảng cách đôi khi xuất hiện ngay cả khi chúng ta vẫn ở rất gần nhau. Vậy điều gì khiến những người từng thân thiết dần trở nên xa cách? Làm thế nào để thấu hiểu, chia sẻ và giữ gìn sự gắn kết khi mỗi người có một nhịp sống riêng? Hãy cùng U-Podcast tìm câu trả lời và khám phá cách xây dựng những kết nối chân thành, bền lâu hơn.',
    points: [
      { title: 'Những khoảng cách vô hình trong tình bạn', question: 'Vì sao những người từng thân thiết lại dần ít chia sẻ, ít gặp gỡ và trở nên xa cách?' },
      { title: 'Thấu hiểu và giao tiếp chân thành', question: 'Làm thế nào để chủ động trò chuyện, lắng nghe và tháo gỡ những hiểu lầm trong tình bạn?' },
      { title: 'Xây dựng những kết nối lành mạnh', question: 'Làm sao để duy trì tình bạn, tôn trọng sự khác biệt và giữ gìn sự gắn kết dù mỗi người có một nhịp sống riêng?' },
    ],
    moods: ['relationship', 'lonely'],
  },
  {
    id: 4,
    kind: 'episode',
    episodeNumber: '04',
    badge: 'Tập 04',
    title: 'Gia nhập thị trường lao động sớm có phải là điều đúng đắn?',
    releaseDate: '10/11/2026',
    dateConfirmed: false,
    theme: 'Định hướng nghề nghiệp & đi làm thêm',
    coverImg: './assets/ep4.webp',
    imgPos: 'object-top',
    audio: './audio/so-04.mp3', // 18/12/2026: bản đầy đủ "Tập 4" (24:21) khách gửi, thay bản 11:27 cũ
    shortDesc: 'Đi làm sớm: cơ hội, thách thức và cách cân bằng với việc học.',
    description:
      'Thị trường lao động ngày càng mở ra nhiều cơ hội, nhưng cũng đặt ra không ít thách thức cho sinh viên, đặc biệt là những bạn đang chuẩn bị bước vào môi trường làm việc. Giữa những yêu cầu về kinh nghiệm, kỹ năng và khả năng thích nghi, sinh viên cần chuẩn bị những gì để không bỏ lỡ các cơ hội nghề nghiệp? Liệu đi làm từ sớm có thực sự là lợi thế, hay đôi khi việc tập trung trau dồi kiến thức và kỹ năng mới là lựa chọn phù hợp hơn? Hãy cùng U-Podcast tìm hiểu về thị trường lao động, khám phá những cơ hội việc làm và nhìn nhận rõ hơn hành trang cần thiết để tự tin bước vào con đường nghề nghiệp.',
    points: [
      { title: 'Đi làm thêm: Được và mất', question: 'Đi làm từ khi còn ngồi trên giảng đường mang lại những kinh nghiệm gì? Liệu cơ hội kiếm thêm thu nhập có đi kèm với những đánh đổi?' },
      { title: 'Cân bằng giữa giảng đường và công việc', question: 'Làm thế nào để vừa đảm bảo việc học, vừa tích lũy kinh nghiệm làm việc mà không bị quá tải?' },
      { title: 'Định hướng nghề nghiệp cho sinh viên Ngoại ngữ', question: 'Sinh viên Ngoại ngữ có những cơ hội việc làm nào trên thị trường lao động? Cần chuẩn bị những kỹ năng gì để đáp ứng yêu cầu tuyển dụng?' },
    ],
    moods: ['future', 'lost'],
  },
];

// "Hôm nay tâm trạng của bạn thế nào?" → gợi ý tập podcast (khách đồng ý 11/12, đổi tên theo nhận xét 13/12 và 16/12).
export const moods = [
  { key: 'study', emoji: '📚', label: 'Áp lực học tập', reply: 'Deadline, điểm số, thi cử… bạn đã cố gắng nhiều rồi đấy. Thử nghe tập này nhé:' },
  { key: 'compare', emoji: '🏅', label: 'Kỳ vọng về thành tích', reply: 'Kỳ vọng từ gia đình, thầy cô hay chính bạn đôi khi thật nặng. Tập này dành cho những lúc như thế:' },
  { key: 'lost', emoji: '🌫️', label: 'Mất phương hướng', reply: 'Thấy lạc lối một chút cũng không sao. Tập này có thể giúp bạn tìm lại hướng đi:' },
  { key: 'lonely', emoji: '🫧', label: 'Cảm giác cô đơn', reply: 'Cô đơn giữa giảng đường đông người là cảm giác nhiều ULISers từng trải qua. Nghe cùng tụi mình nhé:' },
  { key: 'relationship', emoji: '💬', label: 'Mối quan hệ', reply: 'Những khoảng cách trong các mối quan hệ đôi khi chỉ cần một cuộc trò chuyện. Gợi ý cho bạn:' },
  { key: 'future', emoji: '🧭', label: 'Định hướng tương lai', reply: 'Chưa rõ hướng đi cũng không sao cả. Tập này có thể giúp bạn nhìn rõ hơn:' },
  { key: 'new', emoji: '🌱', label: 'Tân sinh viên', reply: 'Chào mừng bạn đến ULIS! Những bỡ ngỡ đầu tiên ai cũng từng có:' },
];

// Connection Wall — 6 cảm nhận thật khách gửi 18/12/2026 (thay toàn bộ thẻ cũ, bỏ 2 thẻ chuyên gia/giảng viên — khách chốt).
// 3 bạn ghi tên đã đồng ý để tên công khai (khách xác nhận 18/12). badge: nhãn nhỏ trên thẻ.
// isSample: true = web ghi rõ "Minh họa" (hiện không còn thẻ nào là minh họa).
export const testimonialsData = [
  {
    id: 'fb-1',
    author: 'Sinh viên ẩn danh – K60, ULIS',
    badge: 'Cảm nhận về sự đồng cảm',
    rating: 5,
    note: 'blush',
    rotate: '-rotate-2',
    quote:
      'Có những chuyện mình nghĩ chỉ bản thân mới gặp phải, nên thường chọn cách giữ trong lòng. Nhưng khi nghe những câu chuyện được chia sẻ trong podcast, mình nhận ra hóa ra cũng có rất nhiều người đang trải qua những cảm xúc giống mình. Cảm giác ấy khiến mình nhẹ lòng hơn, như thể có ai đó đang thực sự hiểu mình.',
  },
  {
    id: 'fb-2',
    author: 'Sinh viên ẩn danh – K59, ULIS',
    badge: 'Cảm nhận về nội dung podcast',
    rating: 5,
    note: 'sand',
    rotate: 'rotate-1',
    quote:
      'Điều mình thích ở ULIS Connect là những câu chuyện không quá xa vời mà rất gần với cuộc sống sinh viên: chuyện học tập, các mối quan hệ, áp lực đồng trang lứa hay cả những lúc mất phương hướng. Mình không cảm thấy đang nghe một bài diễn thuyết, mà giống như đang ngồi trò chuyện cùng một người bạn. Có những điều nghe xong mới thấy mình cần dành thời gian để lắng nghe chính mình hơn.',
  },
  {
    id: 'fb-3',
    author: 'Sinh viên ẩn danh – K58, ULIS',
    badge: 'Cảm nhận về ý nghĩa dự án',
    rating: 5,
    note: 'cream',
    rotate: '-rotate-1',
    quote:
      'Là sinh viên, đôi khi chúng mình quá quen với việc phải tỏ ra ổn, phải cố gắng và phải theo kịp mọi người. Mình nghĩ một không gian như ULIS Connect thực sự cần thiết, bởi không phải lúc nào chúng ta cũng cần lời khuyên hay giải pháp. Đôi khi, chỉ cần có một nơi để nói ra những điều khó nói và biết rằng câu chuyện của mình được tôn trọng cũng đã là một sự an ủi rất lớn.',
  },
  {
    id: 'fb-4',
    author: 'Nguyễn Hải Yến – K58',
    badge: 'Khoa NN&VH Hàn',
    rating: 5,
    note: 'paper',
    rotate: 'rotate-1',
    quote:
      'Mình thấy thích nhất là phần gửi chia sẻ ẩn danh. Có những chuyện không hẳn là quá nghiêm trọng nhưng cũng không biết kể với ai, nên việc chia sẻ hết những nỗi lòng mà không cần để tên khiến mình thoải mái hơn. Mình hy vọng sẽ có nhiều bạn sinh viên cũng sẽ mạnh dạn chia sẻ câu chuyện của mình cho U-Podcast để có thể tìm thấy được sự đồng cảm như mình.',
  },
  {
    id: 'fb-5',
    author: 'Nguyễn Bảo Trung – K59',
    badge: 'Khoa NN&VH Trung',
    rating: 5,
    note: 'blush',
    rotate: '-rotate-1',
    quote:
      'Khi truy cập vào web thì điều mình ấn tượng đó là giao diện web khá dễ nhìn, các mục được chia tương đối rõ ràng nên không mất nhiều thời gian để tìm nội dung muốn xem. Mình thích cách thiết kế vì nhìn khá nhẹ nhàng, không bị rối mắt và vẫn thẩm mỹ, có gu. Mình nghĩ web có thể bổ sung thêm bộ lọc hoặc thanh tìm kiếm để tìm podcast nhanh hơn trong tương lai nếu số lượng tập được cập nhật nhiều lên.',
  },
  {
    id: 'fb-6',
    author: 'Hoàng Thùy Dương – K59',
    badge: 'Khoa NN&VH Anh',
    rating: 5,
    note: 'sand',
    rotate: 'rotate-2',
    quote:
      'Trước đây tớ cũng có nghe podcast nhưng chủ yếu là nghe trên Spotify chứ chưa từng trải nghiệm một mô hình như thế này. Tớ thấy việc thiết kế một góc nghe podcast riêng khá mới mẻ với sinh viên Ngoại ngữ như chúng mình. Các nội dung mà U-Podcast làm tớ thấy khá bất ngờ vì có những câu chuyện rất giống với những gì mình từng trải qua. Cảm ơn các bạn vì đã tạo ra một không gian hữu ích để tụi mình có thể được thoải mái chia sẻ câu chuyện của bản thân!',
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

// Loại thư "Cảm nhận Tập 0X" được thêm tự động khi mở form từ khung cảm nhận trong THE PODCAST ROOM.
export const voiceTypes = ['Tâm sự', 'Câu hỏi', 'Đề xuất', 'Cảm nhận về podcast'];
export const voiceTopics = ['Học tập', 'Tình bạn', 'Tình cảm', 'Gia đình', 'Tương lai', 'Khác'];

// Khung hỗ trợ khẩn cấp — ⚠ nhóm cần xác nhận lại kênh liên hệ trước khi bàn giao.
export const supportContacts = [
  { name: 'Trung tâm Tư vấn & Phát triển cá nhân (UPC) – ULIS', detail: 'Liên hệ trực tiếp tại trường để được tư vấn tâm lý', href: '' },
  { name: 'Đường dây nóng Ngày Mai (hỗ trợ tâm lý, trầm cảm)', detail: '096 306 1414', href: 'tel:0963061414' },
  { name: 'Cấp cứu y tế', detail: '115', href: 'tel:115' },
];
