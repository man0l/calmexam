// vi (Vietnamese) hub (`hub:<examId>`) and landing (`landing:<slug>`) overrides; partials of HubCopy / Landing.
const EDEXCEL_URL = 'https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/mathematics-2017.html';
const AQA_URL = 'https://www.aqa.org.uk/find-past-papers-and-mark-schemes';
const AQA_SPEC_URL = 'https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357';
const OCR_A_URL = 'https://www.ocr.org.uk/qualifications/as-and-a-level/mathematics-a-h230-h240-from-2017/';
const OCR_MEI_URL = 'https://www.ocr.org.uk/qualifications/as-and-a-level/mathematics-b-mei-h630-h640-from-2017/';
const AP_FRQ_URL = 'https://apcentral.collegeboard.org/courses/ap-calculus-ab/exam/past-exam-questions';

const BOARD_SHARED = {
  h: 'Cách dùng các câu hỏi này cùng với đề thi các năm trước',
  list: [
    'Bắt đầu từng chủ đề một trên trang của chủ đề đó, cho đến khi bạn làm quen với phương pháp.',
    'Sau đó làm một bộ câu hỏi hỗn hợp ở đây, trên giấy và không xem ghi chú.',
    'Khi một chủ đề đã vững, hãy làm trọn vẹn một đề thi các năm trước của hội đồng thi của bạn, có bấm giờ, rồi chấm theo thang điểm chính thức.',
    'Mang mỗi điểm bị mất quay lại trang chủ đề tương ứng và luyện lại kỹ năng đó.',
  ],
};

export const VI_PAGES: Record<string, unknown> = {
  'hub:sat': {
    title: 'Đề thi thử SAT Math: câu hỏi và đáp án miễn phí | CalmExam SAT Math',
    description:
      'Đề thi thử SAT Math miễn phí: 15 câu hỏi cốt lõi trải đều 16 chủ đề, cùng 10 câu mới mỗi ngày. Kiểm tra đáp án ngay lập tức và xem các bước giải đã xác minh cùng những lỗi thường gặp.',
    h1: 'Đề thi thử SAT Math',
    lead: 'Mười lăm câu hỏi SAT Math cốt lõi về đại số, toán nâng cao, giải quyết vấn đề và hình học, cùng mười câu mới mỗi ngày. Chọn một đáp án để kiểm tra ngay, rồi xem đáp án đã xác minh, các bước giải và những lỗi mà đa số học sinh mắc phải.',
    level: 'Trung học phổ thông',
    coreTitle: 'Đề thi thử SAT Math: 15 câu hỏi cốt lõi',
    dailyTitle: 'Bộ câu hỏi luyện SAT Math hôm nay',
    about: {
      h: 'Cách luyện tập SAT Math này hoạt động',
      p: [
        'Mỗi câu hỏi trên trang này đến từ một bộ tạo đề tạo ra bài toán và đáp án cùng lúc, nên đáp án được tính toán chứ không gõ tay. Vì vậy chúng tôi có thể gọi mỗi đáp án là “đã xác minh”: các con số trong câu hỏi, bốn lựa chọn và các bước giải đều đến từ cùng một nguồn.',
        'Bộ câu hỏi cốt lõi ở trên không thay đổi, để bạn có thể làm lại và theo dõi tiến bộ. Bộ câu hỏi hằng ngày bên dưới đổi mới mỗi ngày. Cùng nhau, chúng bao phủ các kỹ năng mà Digital SAT kiểm tra: phương trình bậc nhất, hàm số và bất phương trình, hệ phương trình, phương trình bậc hai và hàm số phi tuyến, tỉ lệ và phần trăm, tăng trưởng mũ, xác suất và dữ liệu, đường tròn, tam giác, lượng giác, cùng diện tích và thể tích. Muốn thêm? Hãy nhấn “Bộ mới”.',
      ],
    },
    facts: [
      { k: 'Định dạng', v: 'Digital SAT Math: 2 phần thi thích ứng, 44 câu hỏi, 70 phút' },
      { k: 'Điểm', v: '200 đến 800 cho phần Toán' },
      { k: 'Máy tính', v: 'Được phép dùng cho mọi câu hỏi (có sẵn Desmos tích hợp)' },
      { k: 'Dạng câu hỏi', v: 'Chủ yếu là trắc nghiệm, cùng một số câu học sinh tự điền đáp án' },
    ],
    howTo: [
      'Làm bộ câu hỏi trước mà không xem ghi chú, như bạn sẽ làm vào ngày thi.',
      'Đọc các bước giải của mỗi câu sai, kể cả những câu bạn “suýt” đúng.',
      'Dùng danh sách lỗi thường gặp: phần lớn điểm bị mất đến từ vài sơ suất lặp đi lặp lại.',
      'Luyện chủ đề yếu nhất của bạn trên trang riêng của nó cho đến khi làm thành thạo.',
    ],
    faqs: [
      {
        q: 'Đề thi thử SAT Math này có miễn phí không?',
        a: 'Có. Các bộ câu hỏi luyện tập trên calmexam.com miễn phí và không cần tài khoản. Bạn có 15 câu hỏi cốt lõi luôn nằm trên trang, 10 câu SAT Math mới mỗi ngày và bao nhiêu bộ bổ sung tùy thích bằng nút Bộ mới.',
      },
      {
        q: 'Đây có phải câu hỏi SAT thật không?',
        a: 'Không. Đây là các câu hỏi luyện tập gốc, được viết để khớp với kỹ năng và phong cách của Digital SAT Math. Các câu hỏi chính thức từ đề các năm trước thuộc về College Board; hãy dùng các đề thi thử miễn phí trên Bluebook cùng với CalmExam để luyện quản lý thời gian của một bài thi đầy đủ.',
      },
      {
        q: 'Làm sao tôi biết các đáp án là đúng?',
        a: 'Mỗi câu hỏi do một bộ tạo đề tạo ra, bộ này tính đáp án và các bước giải từ chính những con số nó đưa vào đề bài. Không có gì được gõ tay, nên đáp án không thể lệch so với câu hỏi.',
      },
      {
        q: 'Làm sao dùng đề thi thử để nâng điểm SAT Math?',
        a: 'Luyện một chút mỗi ngày, xem lại từng đáp án sai cùng các bước giải, và dành phần lớn thời gian cho hai hoặc ba chủ đề yếu nhất. Những buổi ngắn mỗi ngày hiệu quả hơn những buổi dài thỉnh thoảng mới làm.',
      },
      {
        q: 'Phần SAT Math có bao nhiêu câu hỏi?',
        a: 'Phần Digital SAT Math có 44 câu hỏi chia thành hai phần thi thích ứng, mỗi phần 22 câu, với 35 phút cho mỗi phần. Đa số là trắc nghiệm và khoảng một phần tư là câu học sinh tự điền đáp án, tức là bạn tự viết đáp án.',
      },
      {
        q: 'Tôi có được dùng máy tính không?',
        a: 'Có. Trong Digital SAT, máy tính được phép dùng trong toàn bộ phần Toán, và ở đây cũng vậy. Nhiều câu hỏi vẫn nhanh hơn khi dùng đại số, nên các bước giải sẽ chỉ cho bạn con đường ngắn nhất.',
      },
    ],
    topicNoun: 'câu hỏi luyện tập',
  },
  'hub:ap-calc-ab': {
    title: 'Đề thi thử và câu hỏi AP Calculus AB (miễn phí) | CalmExam Math Practice',
    description:
      'Đề thi thử AP Calculus AB miễn phí: 15 câu hỏi cốt lõi cùng 10 câu mới mỗi ngày, bao phủ cả 8 đơn vị kiến thức và các câu dạng FRQ, mỗi câu đều có đáp án đã xác minh và các bước giải.',
    h1: 'Đề thi thử AP Calculus',
    lead: 'Mười lăm câu hỏi luyện tập AP Calculus AB cốt lõi, cùng mười câu mới mỗi ngày, từ giới hạn đến phương trình vi phân. Kiểm tra từng đáp án ngay và nghiên cứu lời giải đã xác minh từng bước, cùng những lỗi hay gặp nhất khi chấm bài.',
    level: 'Trung học phổ thông (AP)',
    coreTitle: 'Đề thi thử AP Calculus AB: 15 câu hỏi cốt lõi',
    dailyTitle: 'Bộ câu hỏi luyện AP Calculus AB hôm nay',
    about: {
      h: 'Cách luyện tập AP Calculus này hoạt động',
      p: [
        'Mỗi câu hỏi được tạo cùng với đáp án và lời giải đầy đủ, nên mọi đáp án đều được xác minh ngay từ cách xây dựng. Các câu hỏi bao phủ chương trình Calculus AB: giới hạn và tính liên tục, các quy tắc đạo hàm, đạo hàm ẩn và đạo hàm hàm hợp, tốc độ biến thiên liên quan và chuyển động, ứng dụng của đạo hàm, tích phân và Định lý Cơ bản, diện tích và thể tích, và phương trình vi phân.',
        'Hãy dùng chúng để khởi động cho phần trắc nghiệm, và giải trước trên giấy các câu dạng FRQ (tốc độ biến thiên, tích lũy, chuyển động của chất điểm và bảng số liệu). Bộ câu hỏi cốt lõi cố định; bộ câu hỏi hằng ngày bên dưới đổi mới mỗi ngày, và “Bộ mới” cho bạn thêm câu hỏi bất cứ lúc nào.',
      ],
    },
    facts: [
      { k: 'Thời lượng bài thi', v: '3 giờ 15 phút' },
      { k: 'Phần I', v: '45 câu trắc nghiệm (có phần dùng và không dùng máy tính)' },
      { k: 'Phần II', v: '6 câu tự luận (FRQ)' },
      { k: 'Điểm', v: 'Từ 1 đến 5; thường thi vào tháng 5' },
    ],
    howTo: [
      'Viết ra từng đạo hàm hoặc tích phân trước khi nhìn các lựa chọn.',
      'Với mỗi câu sai, tìm đúng bước mà lời giải của bạn lệch khỏi các bước giải đã xác minh.',
      'Cẩn thận với những sơ suất kinh điển: hệ số của quy tắc hàm hợp, dấu, và quên thay giá trị vào.',
      'Luân phiên các chủ đề: giới hạn, đạo hàm, ứng dụng, tích phân.',
    ],
    faqs: [
      {
        q: 'Đề thi thử AP Calculus này có miễn phí không?',
        a: 'Có. Mọi bộ câu hỏi luyện tập trên calmexam.com đều miễn phí và không cần đăng ký. Bạn có 15 câu hỏi cốt lõi, 10 câu AP Calculus AB mới mỗi ngày và số bộ bổ sung không giới hạn.',
      },
      {
        q: 'Đây có phải câu hỏi AP Calculus chính thức không?',
        a: 'Không. Đây là các câu hỏi gốc, được viết cho các kỹ năng của khóa AP Calculus AB. Các câu tự luận do College Board công bố là bổ trợ tuyệt vời để luyện cách viết bài theo phong cách của kỳ thi.',
      },
      {
        q: 'Có bài luyện câu tự luận (FRQ) AP Calculus AB không?',
        a: 'Có. Trang FRQ AP Calc AB có các câu dạng FRQ về tốc độ biến thiên và tích lũy, chuyển động của chất điểm và dữ liệu dạng bảng. Các câu này ở dạng trắc nghiệm để bạn kiểm tra ngay, nhưng hãy giải từng câu trên giấy trước, như bạn sẽ làm ở Phần II.',
      },
      {
        q: 'Phần này có bao gồm AP Calculus BC không?',
        a: 'Các bộ câu hỏi được thiết kế cho Calculus AB. Các chủ đề của AB cũng là phần đầu của BC, nên học sinh BC có thể dùng chúng cho giới hạn, đạo hàm và tích phân, nhưng chuỗi và các chủ đề tham số thì chưa được bao phủ.',
      },
      {
        q: 'Vì sao đáp án đi kèm những lỗi thường gặp?',
        a: 'Phần lớn điểm bị mất trong giải tích đến từ vài sơ suất lặp lại, như quên đạo hàm của hàm bên trong ở quy tắc hàm hợp. Thấy lỗi thường gặp ngay cạnh các bước giải đúng giúp bạn nhận ra thói quen sai của chính mình.',
      },
    ],
    topicNoun: 'câu hỏi luyện tập',
  },
  'hub:a-level': {
    title: 'Câu hỏi A-Level Maths theo chủ đề (miễn phí) | CalmExam Math Practice',
    description:
      'Câu hỏi A-Level Maths miễn phí theo chủ đề: toán thuần túy, thống kê và cơ học cho Edexcel, AQA và OCR. 15 câu hỏi cốt lõi cùng 10 câu mỗi ngày, có lời giải.',
    h1: 'Câu hỏi luyện tập A-Level Maths',
    lead: 'Mười lăm câu hỏi A-Level Maths cốt lõi về toán thuần túy, thống kê và cơ học, cùng mười câu mới mỗi ngày. Chọn một đáp án để kiểm tra, rồi nghiên cứu lời giải đã xác minh và những lỗi thường gặp nhất.',
    level: 'A-Level (Vương quốc Anh, năm 12–13)',
    coreTitle: 'Câu hỏi A-Level Maths: 15 câu hỏi cốt lõi',
    dailyTitle: 'Câu hỏi luyện A-Level Maths hôm nay',
    about: {
      h: 'Các câu hỏi A-Level Maths này hoạt động như thế nào',
      p: [
        'Mỗi câu hỏi do một bộ tạo đề tạo ra, bộ này tính đáp án và lời giải từ chính những giá trị nó đưa vào đề bài, nên đáp án luôn nhất quán với câu hỏi. Các chủ đề theo nội dung chung mà các hội đồng thi lớn của Vương quốc Anh sử dụng: đại số, chứng minh, đạo hàm, tích phân, hàm mũ, logarit và mô hình hóa mũ, dãy số và chuỗi, lượng giác, hình học tọa độ, vectơ, thống kê và cơ học với các phương trình SUVAT.',
        'Bài thi thật là dạng tự luận, không phải trắc nghiệm, nên hãy dùng bốn lựa chọn như một cách kiểm tra nhanh: giải trước trên giấy, chọn đáp án khớp, rồi so sánh phương pháp của bạn với các bước giải đã xác minh.',
      ],
    },
    facts: [
      { k: 'Bài thi', v: 'Thường là 3 bài thi, mỗi bài 2 giờ (hãy xác nhận với hội đồng thi của bạn)' },
      { k: 'Nội dung', v: 'Toán thuần túy, cùng thống kê và cơ học' },
      { k: 'Xếp loại', v: 'A* đến E' },
      { k: 'Hội đồng thi', v: 'Edexcel, AQA, OCR và các hội đồng khác chia sẻ nội dung chung' },
    ],
    howTo: [
      'Giải trước trên giấy, rồi mới kiểm tra lại bằng các lựa chọn.',
      'So sánh phương pháp của bạn với lời giải từng dòng một.',
      'Ghi lại những sơ suất lặp lại (dấu, tính chất logarit, cận tích phân).',
      'Trộn lẫn các câu toán thuần túy và cơ học, như các bài thi thật.',
    ],
    faqs: [
      {
        q: 'Các câu hỏi A-Level Maths này có miễn phí không?',
        a: 'Có. Miễn phí và không cần đăng ký. Có 15 câu hỏi cốt lõi, 10 câu mới mỗi ngày, và bạn có thể tạo bao nhiêu bộ bổ sung tùy thích.',
      },
      {
        q: 'Các câu hỏi này theo hội đồng thi nào?',
        a: 'Chúng theo nội dung chung của các hội đồng lớn (Edexcel, AQA, OCR). Hãy luôn xem đặc tả và đề thi các năm trước của hội đồng thi của chính bạn để biết cách diễn đạt chính xác và thang điểm.',
      },
      {
        q: 'Có câu hỏi dành cho hội đồng thi của tôi không?',
        a: 'Có. Có các trang riêng cho Edexcel, AQA và OCR (kể cả OCR MEI) giải thích từng bài thi và dẫn liên kết đến các đề thi chính thức các năm trước trên trang của hội đồng. Bản thân các câu hỏi bao phủ nội dung chung, nên phù hợp với mọi hội đồng.',
      },
      {
        q: 'Đây có phải câu hỏi từ đề thi các năm trước không?',
        a: 'Không. Mỗi câu hỏi là nội dung gốc và được tạo cùng lời giải riêng. Đề thi các năm trước của hội đồng thi của bạn vẫn là cách luyện tốt nhất cho các bài thi đầy đủ có bấm giờ.',
      },
      {
        q: 'Vì sao lại là trắc nghiệm trong khi bài thi A-Level là tự luận?',
        a: 'Các lựa chọn cho phép bạn kiểm tra đáp án ngay trên mọi thiết bị. Hãy dùng chúng như một bước kiểm tra lại: giải trước trên giấy, rồi so sánh lời giải của bạn với các bước giải đã xác minh.',
      },
    ],
    topicNoun: 'câu hỏi luyện tập',
  },

  'landing:sat-math-questions': {
    title: 'Câu hỏi SAT Math: luyện tập miễn phí kèm đáp án | CalmExam SAT Math',
    description:
      'Câu hỏi SAT Math miễn phí với đáp án đã xác minh và các bước giải chi tiết. Ví dụ từ 4 mảng kiến thức của Digital SAT Math và số câu hỏi của bài thi.',
    h1: 'Câu hỏi SAT Math kèm đáp án',
    lead: 'Các ví dụ câu hỏi SAT Math từ mọi mảng nội dung, mỗi câu đều có đáp án đã xác minh, các bước giải chi tiết và sơ suất mà đa số học sinh mắc phải. Mười lăm câu nằm cố định trên trang này; mười câu khác đổi mới mỗi ngày.',
    card: 'Ví dụ câu hỏi từ bốn mảng của Digital SAT Math, kèm đáp án.',
    crumb: 'Câu hỏi SAT Math',
    set: { coreSeed: 3101, coreTitle: 'Câu hỏi luyện tập SAT Math: 15 ví dụ', dailyTitle: 'Câu hỏi SAT Math bổ sung hôm nay' },
    sections: [
      {
        h: 'SAT Math có bao nhiêu câu hỏi?',
        p: [
          'Phần Digital SAT Math có 44 câu hỏi chia thành hai phần thi, mỗi phần 22 câu. Bạn có 35 phút cho mỗi phần, tổng cộng 70 phút. Bài thi mang tính thích ứng: kết quả của bạn ở phần thứ nhất quyết định phần thứ hai sẽ dễ hơn hay khó hơn.',
          'Khoảng ba phần tư số câu hỏi là trắc nghiệm với bốn lựa chọn. Phần còn lại là câu học sinh tự điền đáp án, trong đó bạn tự viết đáp án của mình. Máy tính được phép dùng cho mọi câu hỏi, và máy tính vẽ đồ thị Desmos được tích hợp sẵn trong ứng dụng thi.',
        ],
      },
      {
        h: 'Các câu hỏi SAT Math nói về điều gì',
        p: ['College Board chia các câu hỏi SAT Math thành bốn mảng nội dung. Xấp xỉ như sau:'],
        list: [
          'Đại số (khoảng 35%): phương trình bậc nhất, hàm số bậc nhất, hệ phương trình và bất phương trình bậc nhất.',
          'Toán nâng cao (khoảng 35%): phương trình bậc hai, hàm số phi tuyến, mô hình mũ và biểu thức tương đương.',
          'Giải quyết vấn đề và phân tích dữ liệu (khoảng 15%): tỉ lệ, tốc độ, phần trăm, xác suất và đọc dữ liệu.',
          'Hình học và lượng giác (khoảng 15%): diện tích và thể tích, tam giác vuông, lượng giác và đường tròn.',
        ],
      },
      {
        h: 'Cách luyện các câu hỏi SAT Math',
        list: [
          'Làm 15 câu ví dụ ở trên mà không xem ghi chú và đếm xem bạn đúng bao nhiêu câu ngay lần đầu.',
          'Mở các bước giải của mỗi câu sai và tìm đúng dòng mà lời giải của bạn đi chệch.',
          'Vào trang chủ đề của bất kỳ chủ đề nào bạn đã sai hai lần, rồi quay lại làm lại các ví dụ.',
          'Muốn một bộ khó hơn, hãy thử các câu hỏi SAT Math khó; để khởi động, hãy bắt đầu với các câu dễ.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Phần SAT Math có bao nhiêu câu hỏi?',
        a: 'Có 44 câu hỏi chia thành hai phần, mỗi phần 22 câu, với 35 phút cho mỗi phần. Đa số là trắc nghiệm; khoảng một phần tư yêu cầu bạn tự viết đáp án.',
      },
      {
        q: 'Đây có phải câu hỏi SAT Math thật không?',
        a: 'Không. Đây là các câu hỏi gốc, được viết để khớp với kỹ năng và phong cách của Digital SAT. Muốn có câu hỏi chính thức, hãy dùng các đề thi thử đầy đủ và miễn phí trong ứng dụng Bluebook của College Board.',
      },
      {
        q: 'Tôi tìm thêm ví dụ câu hỏi SAT Math ở đâu?',
        a: 'Mỗi trang trong 16 trang chủ đề SAT Math có 15 câu hỏi cốt lõi cùng một bộ câu hỏi hằng ngày, và nút Bộ mới tạo ra bao nhiêu bộ tùy thích. Trang đề thi thử SAT Math trộn lẫn mọi chủ đề.',
      },
      {
        q: 'Thế nào là điểm SAT Math tốt?',
        a: 'Điểm của phần thi từ 200 đến 800. Mức nào là tốt tùy thuộc vào mục tiêu của bạn: hãy xem khoảng điểm 50% ở giữa mà các trường đại học bạn muốn vào công bố, và nhắm tới phần cao của khoảng đó.',
      },
    ],
  },
  'landing:hard-sat-math-questions': {
    title: 'Câu hỏi SAT Math khó: luyện tập miễn phí kèm lời giải | CalmExam SAT Math',
    description:
      'Câu hỏi SAT Math khó cho những bạn nhắm tới 700 điểm trở lên: các câu hỏi mức thử thách về đại số, toán nâng cao, dữ liệu và hình học, kèm đáp án đã xác minh và các bước giải.',
    h1: 'Câu hỏi SAT Math khó',
    lead: 'Các câu hỏi SAT Math mức thử thách, loại xuất hiện ở phần thi thứ hai, khó hơn. Mỗi câu đều có đáp án đã xác minh và các bước giải đầy đủ, nên một lỗi sai trở thành bài học thay vì chỉ là đoán mò.',
    card: 'Câu hỏi mức thử thách cho phần thi thứ hai khó hơn, kèm lời giải.',
    crumb: 'Câu hỏi SAT Math khó',
    set: { difficulty: [3], coreSeed: 3202, coreTitle: '15 câu hỏi SAT Math khó', dailyTitle: 'Câu hỏi SAT Math khó hôm nay' },
    sections: [
      {
        h: 'Điều gì làm một câu hỏi SAT Math trở nên khó',
        p: [
          'Các câu hỏi SAT Math khó hiếm khi đòi hỏi kiến thức toán mới. Chúng giấu một kỹ năng quen thuộc sau một bước phụ: một hệ phương trình có tham số, một phương trình bậc hai bạn phải biến đổi trước khi đọc đỉnh, một phần trăm thay đổi được áp dụng hai lần, hoặc một bài toán có lời văn trong đó bạn phải quyết định biến có nghĩa là gì.',
          'Trong Digital SAT, làm tốt phần thứ nhất sẽ đưa bạn đến phần thứ hai khó hơn. Đó là nơi các câu hỏi này xuất hiện, và chúng có giá trị điểm như mọi câu khác.',
        ],
      },
      {
        h: 'Chiến lược cho các câu hỏi khó',
        list: [
          'Viết ra điều câu hỏi thực sự yêu cầu. Nhiều câu hỏi khó yêu cầu một biểu thức như 2x + 3, chứ không phải x.',
          'Chuyển lời văn thành phương trình trước khi đụng đến các con số.',
          'Dùng Desmos để kiểm tra: vẽ đồ thị hai vế hoặc một hệ phương trình và đọc giao điểm.',
          'Thay một lựa chọn vào phương trình khi đại số trở nên dài dòng. Một lựa chọn sai thường bị loại rất nhanh.',
          'Nếu bị kẹt quá một phút, hãy đánh dấu câu hỏi, đi tiếp và quay lại sau. Mọi câu hỏi có cùng trọng số.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Các câu hỏi SAT Math khó có giá trị điểm cao hơn không?',
        a: 'Không câu nào có giá trị cao hơn câu khác. Nhưng việc đến được phần thứ hai khó hơn là điều giúp bạn có thể đạt phần cao của thang 200 đến 800, nên độ chính xác ở các câu khó quan trọng với mức điểm 700 trở lên.',
      },
      {
        q: 'Những câu SAT Math khó nhất đến từ chủ đề nào?',
        a: 'Phần lớn đến từ Toán nâng cao và Đại số: phương trình bậc hai, hệ phương trình vô nghiệm hoặc vô số nghiệm, hàm số phi tuyến và mô hình mũ. Các câu hình học khó thường kết hợp đường tròn hoặc tam giác với đại số.',
      },
      {
        q: 'Tôi nên luyện các câu SAT Math khó như thế nào?',
        a: 'Hãy làm chúng trước mà không giới hạn thời gian và đọc các bước giải của mỗi câu sai; rồi làm lại cùng 15 câu cốt lõi đó vài ngày sau. Tốc độ sẽ đến khi phương pháp của bạn đã đáng tin cậy.',
      },
    ],
  },
  'landing:easy-sat-math-questions': {
    title: 'Câu hỏi SAT Math dễ: khởi động kèm đáp án | CalmExam SAT Math',
    description:
      'Câu hỏi SAT Math dễ để lấy lại tự tin: phương trình bậc nhất, phần trăm, tỉ lệ, hình học và dữ liệu mức khởi động, mỗi câu đều có đáp án đã xác minh và các bước giải.',
    h1: 'Câu hỏi SAT Math dễ',
    lead: 'Các câu hỏi SAT Math khởi động giúp bạn tăng tốc độ và sự tự tin. Đây là những điểm bạn không bao giờ nên để mất vào ngày thi, vì vậy rất đáng để làm cho thành phản xạ.',
    card: 'Câu hỏi khởi động để tăng tốc độ và sự tự tin trước các bộ khó hơn.',
    crumb: 'Câu hỏi SAT Math dễ',
    set: { difficulty: [1], coreSeed: 3303, coreTitle: '15 câu hỏi SAT Math dễ', dailyTitle: 'Câu hỏi SAT Math dễ hôm nay' },
    sections: [
      {
        h: 'Vì sao các câu hỏi dễ lại quan trọng',
        p: [
          'Mọi câu hỏi SAT Math có giá trị điểm như nhau, và phần thứ nhất quyết định độ khó của phần thứ hai. Những sơ suất ở câu dễ tốn kém hơn bạn nghĩ, vì chúng có thể khiến bạn rơi vào phần thứ hai dễ hơn.',
          'Mục tiêu với các câu dễ là làm nhanh mà không sai lỗi nào, để bạn còn thời gian cho những câu khó hơn.',
        ],
      },
      {
        h: 'Cách dùng trang này',
        list: [
          'Làm 15 câu một mạch và bấm giờ.',
          'Đặt mục tiêu đúng hết, mỗi câu trong khoảng một phút.',
          'Mỗi lỗi sai ở đây là một thói quen đáng sửa: hãy mở các bước giải và lỗi thường gặp.',
          'Khi bộ này đã thấy dễ, hãy chuyển sang đề thi thử SAT Math rồi đến các câu hỏi khó.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Phần SAT Math có câu hỏi dễ không?',
        a: 'Có. Mỗi phần thi trộn lẫn các câu dễ, vừa và khó. Những câu dễ nhất thường rất trực tiếp: giải một phương trình bậc nhất, tính một phần trăm, đọc một giá trị trong bảng.',
      },
      {
        q: 'Tôi có nên bỏ qua các câu dễ để tiết kiệm thời gian không?',
        a: 'Không. Câu dễ là những điểm nhanh nhất để lấy. Hãy trả lời cẩn thận và dùng thời gian còn dư cho những câu khó hơn.',
      },
      {
        q: 'Sau các câu SAT Math dễ nên luyện gì?',
        a: 'Hãy chuyển sang đề thi thử SAT Math hỗn hợp rồi đến các câu hỏi SAT Math khó. Nếu một chủ đề vẫn làm bạn vướng, hãy luyện nó trên trang riêng.',
      },
    ],
  },
  'landing:desmos-sat-math': {
    title: 'Máy tính Desmos trong SAT: cách dùng, 6 mẹo và luyện tập | CalmExam SAT Math',
    description:
      'Cách dùng máy tính Desmos tích hợp trong Digital SAT: 6 mẹo cho phương trình, hệ phương trình, phương trình bậc hai, thanh trượt và hồi quy, khi nào không nên dùng, và câu hỏi miễn phí để luyện tập.',
    h1: 'Máy tính Desmos trong SAT: cách dùng',
    lead: 'Digital SAT tích hợp sẵn máy tính vẽ đồ thị Desmos trong toàn bộ phần Toán. Dùng đúng cách, nó biến một chuỗi đại số dài thành một lần kiểm tra nhanh. Sau đây là sáu mẹo Desmos cho SAT, khi nào không nên dùng và các câu hỏi để luyện tập.',
    card: 'Sáu mẹo dùng máy tính Desmos trong SAT để giải và kiểm tra câu hỏi nhanh hơn.',
    crumb: 'Máy tính Desmos trong SAT',
    guideFirst: true,
    set: { difficulty: [2, 3], coreSeed: 3404, coreTitle: 'Luyện cùng Desmos: 15 câu hỏi SAT Math', dailyTitle: 'Câu hỏi bổ sung hôm nay để thử với Desmos' },
    sections: [
      {
        h: 'Desmos nằm ở đâu trong SAT',
        p: [
          'Trong ứng dụng thi Bluebook, nút máy tính mở ra một máy tính vẽ đồ thị Desmos mà bạn có thể dùng cho mọi câu hỏi Toán. Bạn cũng có thể mang máy tính riêng được phê duyệt, nhưng máy tích hợp sẵn chính là công cụ bạn có thể luyện miễn phí trên trang web của Desmos.',
          'Hãy luyện với nó trước ngày thi. Thành thạo ba hoặc bốn thao tác có giá trị hơn là biết mọi tính năng.',
        ],
      },
      {
        h: 'Sáu mẹo Desmos trong SAT giúp tiết kiệm thời gian',
        list: [
          'Giải một phương trình bằng cách vẽ đồ thị hai vế. Nhập vế trái dưới dạng y = … và vế phải dưới dạng y = …, rồi bấm vào giao điểm. Hoành độ x chính là nghiệm.',
          'Giải một hệ phương trình. Nhập hai phương trình đúng như đề cho (Desmos chấp nhận dạng như 3x + 2y = 12) và bấm vào chỗ hai đường thẳng cắt nhau.',
          'Đọc một phương trình bậc hai. Nhập phương trình và bấm vào đồ thị: Desmos đánh dấu đỉnh, các nghiệm và điểm cắt trục y.',
          'Dùng thanh trượt cho một hằng số chưa biết. Nhập một phương trình có chữ như k và thêm thanh trượt. Kéo nó để thấy giá trị nào làm các đồ thị chạm nhau, cắt nhau hoặc không bao giờ gặp nhau.',
          'Kiểm tra một lựa chọn. Vẽ đồ thị đáp án của bạn, hoặc nhập biểu thức với đáp án đã thay vào, để xác nhận trước khi đi tiếp.',
          'Khớp một đường thẳng với dữ liệu. Đặt các điểm vào một bảng (cột x₁ và y₁) và nhập y₁ ~ mx₁ + b. Desmos hiển thị đường thẳng khớp nhất cùng m và b, trả lời được phần lớn các câu về biểu đồ phân tán và mô hình.',
        ],
      },
      {
        h: 'Khi nào không nên dùng Desmos',
        p: [
          'Một số câu hỏi làm tay nhanh hơn: một phần trăm một bước, một tỉ lệ đơn giản hoặc đọc một giá trị trong bảng. Những câu khác đòi hỏi dạng chính xác, như phân số hoặc căn thức, mà số thập phân trên đồ thị không cho thấy trực tiếp. Nếu bạn làm đại số được trong một hoặc hai dòng, hãy làm đại số và dùng Desmos để kiểm tra.',
        ],
      },
      {
        h: 'Câu hỏi để thử với Desmos',
        p: ['Các câu hỏi trên trang này ở mức cốt lõi và thử thách, và nhiều câu trong số đó, như hệ phương trình, phương trình bậc hai, bất phương trình và hàm số phi tuyến, có thể giải hoặc kiểm tra bằng đồ thị. Hãy giải từng câu, rồi xác nhận trong Desmos.'],
      },
    ],
    faqs: [
      {
        q: 'Tôi có thể dùng Desmos trong toàn bộ phần SAT Math không?',
        a: 'Có. Trong Digital SAT, máy tính được phép dùng cho mọi câu hỏi Toán, và máy tính vẽ đồ thị Desmos được tích hợp sẵn trong ứng dụng Bluebook.',
      },
      {
        q: 'Tôi tìm máy tính Desmos của SAT ở đâu?',
        a: 'Trong ứng dụng thi Bluebook, hãy bấm nút Calculator (Máy tính) ở phía trên của bất kỳ câu hỏi Toán nào. Để luyện trước ngày thi, hãy dùng máy tính vẽ đồ thị Desmos miễn phí trực tuyến hoặc các đề thi thử trên Bluebook.',
      },
      {
        q: 'Desmos trong SAT có giống Desmos trên trang web miễn phí không?',
        a: 'Đó là cùng một máy tính vẽ đồ thị, nên luyện trên trang web miễn phí của Desmos giúp hình thành đúng thói quen. Một số tính năng có thể hơi khác trong ứng dụng thi, vì vậy hãy thử cả trong các đề thi thử trên Bluebook.',
      },
      {
        q: 'Những câu SAT Math nào dễ giải nhất bằng Desmos?',
        a: 'Hệ phương trình, phương trình bậc hai (đỉnh và nghiệm), phương trình có biến ở cả hai vế, bất phương trình và các câu hỏi về nơi hai đồ thị gặp nhau. Những câu cần một phân số hoặc căn thức chính xác vẫn cần một chút đại số.',
      },
    ],
  },
  'landing:ap-calc-ab-frq': {
    title: 'Luyện FRQ AP Calc AB: câu hỏi dạng tự luận | CalmExam Math Practice',
    description:
      'Luyện FRQ AP Calculus AB miễn phí: các câu dạng tự luận về tốc độ biến thiên và tích lũy, chuyển động của chất điểm và bảng số liệu, kèm đáp án đã xác minh và lời giải đầy đủ.',
    h1: 'Luyện FRQ AP Calc AB',
    lead: 'Các câu hỏi AP Calculus AB dạng tự luận theo ba kiểu xuất hiện gần như mỗi năm: tốc độ biến thiên và tích lũy, chuyển động của chất điểm và dữ liệu dạng bảng. Hãy giải từng câu trên giấy trước, rồi kiểm tra với đáp án và các bước giải đã xác minh.',
    card: 'Câu hỏi dạng tự luận về tốc độ biến thiên, chuyển động và bảng số liệu, kèm lời giải đầy đủ.',
    crumb: 'FRQ AP Calc AB',
    set: { style: 'frq', coreSeed: 3505, coreTitle: '15 câu AP Calc AB dạng tự luận', dailyTitle: 'Câu hỏi dạng FRQ bổ sung hôm nay' },
    sections: [
      {
        h: 'Phần tự luận của AP Calculus AB hoạt động thế nào',
        p: [
          'Phần II của bài thi AP Calculus AB có 6 câu tự luận trong 90 phút và chiếm một nửa số điểm của bạn. Phần A có 2 câu trong 30 phút, dùng máy tính vẽ đồ thị. Phần B có 4 câu trong 60 phút, không dùng máy tính.',
          'Mỗi câu có nhiều ý và trị giá 9 điểm. Điểm đến từ cách lập luận và trình bày, không chỉ từ con số cuối cùng, nên lời giải bạn viết cũng quan trọng như đáp án.',
        ],
      },
      {
        h: 'Các dạng FRQ bạn sẽ gặp',
        list: [
          'Tốc độ biến thiên và tích lũy: nước, người hoặc cát đi vào và đi ra với tốc độ cho trước. Bạn lấy tích phân một tốc độ để tìm một đại lượng và so sánh các tốc độ để quyết định đại lượng đó đang tăng hay không.',
          'Chuyển động của chất điểm: vận tốc và vị trí. Bạn tìm độ dịch chuyển, tổng quãng đường, lúc chất điểm đổi hướng và liệu nó có đang tăng tốc hay không.',
          'Dữ liệu dạng bảng: các giá trị của một hàm số tại những thời điểm không đều nhau. Bạn ước lượng bằng tổng Riemann hoặc tổng hình thang và bằng tốc độ biến thiên trung bình, và biện luận bằng Định lý Giá trị Trung bình.',
          'Cũng thường gặp: đồ thị của f′, diện tích và thể tích, và phương trình vi phân với trường hướng.',
        ],
      },
      {
        h: 'Cách luyện FRQ AP Calc AB',
        list: [
          'Viết mỗi đáp án như thể một giám khảo sẽ đọc nó: tích phân cùng các cận của nó, rồi giá trị kèm đơn vị.',
          'Biện luận các đáp án bằng lời, ví dụ “vì v(t) đổi từ dương sang âm tại t = 3”.',
          'Làm trên giấy 15 câu hỏi cốt lõi ở trên rồi kiểm tra với lời giải đã xác minh.',
          'Kết thúc bằng các câu hỏi đã công bố từ đề thi các năm trước để luyện có bấm giờ.',
        ],
        links: [{ label: 'Câu hỏi tự luận các năm trước của AP Calculus AB (College Board)', href: AP_FRQ_URL }],
      },
    ],
    faqs: [
      {
        q: 'Bài thi AP Calculus AB có bao nhiêu câu FRQ?',
        a: 'Có 6 câu tự luận trong 90 phút: 2 câu có máy tính ở Phần A và 4 câu không có máy tính ở Phần B. Tổng cộng chúng chiếm 50% điểm bài thi.',
      },
      {
        q: 'Tôi tìm FRQ AP Calc AB năm 2026 ở đâu?',
        a: 'College Board thường công bố các câu tự luận của mỗi năm, cùng thang điểm, trên AP Central sau kỳ thi. Hãy dùng chúng để luyện có bấm giờ khi bạn đã quen với các dạng bài trên trang này.',
      },
      {
        q: 'Vì sao các câu dạng FRQ này lại là trắc nghiệm?',
        a: 'Để bạn có thể kiểm tra đáp án ngay trên mọi thiết bị. Hãy dùng các lựa chọn như bước kiểm tra lại: viết trước lời giải đầy đủ trên giấy rồi so sánh với các bước giải đã xác minh.',
      },
      {
        q: 'Lỗi phổ biến nhất trong FRQ AP Calc AB là gì?',
        a: 'Thiếu biện luận và thiếu đơn vị. Một con số đúng mà không có lập luận, như thiếu phần xét dấu để chứng minh đổi hướng, thường chỉ được một phần số điểm.',
      },
    ],
  },
  'landing:ap-calculus-ab-practice-questions': {
    title: 'Câu hỏi AP Calculus AB (trắc nghiệm) kèm đáp án | CalmExam Math Practice',
    description:
      'Câu hỏi AP Calculus AB trắc nghiệm miễn phí, từ cả 8 đơn vị kiến thức, kèm đáp án đã xác minh, các bước giải chi tiết và những lỗi thường gặp của từng câu.',
    h1: 'Câu hỏi luyện tập AP Calculus AB',
    lead: 'Các câu hỏi luyện tập AP Calculus AB dạng trắc nghiệm từ mọi đơn vị kiến thức, từ giới hạn đến phương trình vi phân. Mười lăm câu nằm cố định trên trang này để bạn làm lại; mười câu khác đổi mới mỗi ngày.',
    card: 'Câu hỏi trắc nghiệm từ cả 8 đơn vị kiến thức, kèm đáp án đã xác minh.',
    crumb: 'Câu hỏi luyện tập AP Calculus AB',
    set: { style: 'mcq', coreSeed: 3606, coreTitle: '15 câu hỏi luyện tập AP Calculus AB', dailyTitle: 'Câu hỏi AP Calculus AB bổ sung hôm nay' },
    sections: [
      {
        h: 'Phần trắc nghiệm của AP Calculus AB',
        p: [
          'Phần I có 45 câu trắc nghiệm trong 1 giờ 45 phút và chiếm một nửa số điểm của bạn. Phần A có 30 câu trong 60 phút, không dùng máy tính. Phần B có 15 câu trong 45 phút, dùng máy tính vẽ đồ thị.',
          'Các câu trắc nghiệm thưởng cho kỹ thuật nhanh và chính xác: đạo hàm và tích phân gọn gàng, đọc đồ thị và bảng, và biết quy tắc nào được áp dụng.',
        ],
      },
      {
        h: 'Các câu hỏi nói về điều gì',
        list: [
          'Giới hạn và tính liên tục',
          'Đạo hàm: định nghĩa và các quy tắc cơ bản, sau đó là hàm hợp, hàm ẩn và hàm ngược',
          'Ứng dụng đạo hàm trong ngữ cảnh, như tốc độ biến thiên liên quan và chuyển động',
          'Ứng dụng đạo hàm trong phân tích, như cực trị và độ lồi lõm',
          'Tích phân và sự tích lũy của biến thiên',
          'Phương trình vi phân',
          'Ứng dụng của tích phân, như diện tích và thể tích',
        ],
      },
    ],
    faqs: [
      {
        q: 'AP Calculus AB có bao nhiêu câu trắc nghiệm?',
        a: 'Có 45 câu trong 1 giờ 45 phút: 30 câu không dùng máy tính và 15 câu dùng máy tính. Phần trắc nghiệm chiếm 50% số điểm.',
      },
      {
        q: 'Các câu hỏi này có bao phủ mọi đơn vị kiến thức của AP Calculus AB không?',
        a: 'Có. Có các trang chủ đề cho giới hạn, đạo hàm, đạo hàm ẩn và đạo hàm hàm hợp, tốc độ biến thiên liên quan và chuyển động, ứng dụng của đạo hàm, tích phân, diện tích và thể tích, và phương trình vi phân.',
      },
      {
        q: 'Tôi có nên đoán ở các câu trắc nghiệm AP Calculus không?',
        a: 'Có. Không bị trừ điểm khi chọn sai, nên đừng bao giờ bỏ trống một câu. Hãy loại bỏ những lựa chọn bạn có thể và chọn trong số còn lại.',
      },
    ],
  },
  'landing:edexcel-a-level-maths-practice-questions': {
    title: 'Câu hỏi A Level Maths Edexcel theo chủ đề | CalmExam Math Practice',
    description:
      'Câu hỏi A Level Maths Edexcel (9MA0) theo chủ đề cho Pure 1, Pure 2 và Statistics and Mechanics, kèm lời giải và liên kết đến các đề thi chính thức các năm trước.',
    h1: 'Câu hỏi luyện tập A Level Maths Edexcel',
    lead: 'Luyện tập theo phong cách đề thi các năm trước của A Level Maths Edexcel (9MA0), sắp xếp theo chủ đề và bài thi. Mỗi câu hỏi có đáp án đã xác minh và lời giải. Với các đề thi thật, hãy dùng các liên kết của Pearson bên dưới.',
    card: 'Luyện tập theo chủ đề cho Pure 1, Pure 2 và Statistics and Mechanics.',
    crumb: 'A Level Maths Edexcel',
    set: { coreSeed: 3707, coreTitle: '15 câu hỏi A Level Maths phong cách Edexcel', dailyTitle: 'Câu hỏi A Level Maths bổ sung hôm nay' },
    sections: [
      {
        h: 'Các bài thi A Level Maths Edexcel',
        list: [
          'Bài thi 1: Pure Mathematics 1 (2 giờ, 100 điểm).',
          'Bài thi 2: Pure Mathematics 2 (2 giờ, 100 điểm).',
          'Bài thi 3: Statistics and Mechanics (2 giờ, 100 điểm). Phần A là thống kê và Phần B là cơ học, mỗi phần 50 điểm.',
        ],
        p: ['Mỗi bài thi chiếm một phần ba của A Level. Các chủ đề toán thuần túy có thể xuất hiện ở cả hai bài thi toán thuần túy, nên hãy luyện tất cả cho cả hai bài.'],
      },
      {
        h: 'Đề thi các năm trước của A Level Maths Edexcel',
        p: [
          'Pearson công bố đề thi các năm trước và thang điểm của 9MA0 trên trang của chứng chỉ. Chúng tôi không lưu trữ các đề thi đó. Hãy dùng chúng để luyện các bài thi đầy đủ có bấm giờ khi bạn đã làm quen với các câu hỏi theo chủ đề ở đây.',
        ],
        links: [{ label: 'Đề thi các năm trước và đặc tả A Level Mathematics Edexcel (Pearson)', href: EDEXCEL_URL }],
      },
      BOARD_SHARED,
    ],
    faqs: [
      {
        q: 'Đây có phải câu hỏi từ đề thi các năm trước của Edexcel không?',
        a: 'Không. Đây là các câu hỏi gốc theo phong cách đề thi Edexcel, mỗi câu được tạo cùng lời giải riêng. Đề thi các năm trước và thang điểm có trên trang của Pearson.',
      },
      {
        q: 'Bài thi 3 của Edexcel có những chủ đề nào?',
        a: 'Bài thi 3 bao gồm thống kê (lấy mẫu, dữ liệu, xác suất, phân phối nhị thức và chuẩn, và kiểm định giả thuyết) và cơ học (động học, lực, các định luật Newton và mô-men).',
      },
      {
        q: 'Tôi có cần máy tính cho A Level Maths Edexcel không?',
        a: 'Có. Máy tính được phép dùng trong cả ba bài thi. Hãy xem quy định của hội đồng thi để biết những loại máy nào được phép.',
      },
    ],
  },
  'landing:aqa-a-level-maths-practice-questions': {
    title: 'Câu hỏi A Level Maths AQA theo chủ đề | CalmExam Math Practice',
    description:
      'Câu hỏi A Level Maths AQA (7357) theo chủ đề cho Bài thi 1, 2 và 3: toán thuần túy, cơ học và thống kê, kèm lời giải và liên kết đến các đề thi các năm trước của AQA.',
    h1: 'Câu hỏi luyện tập A Level Maths AQA',
    lead: 'Luyện tập theo phong cách đề thi các năm trước của A Level Maths AQA (7357), sắp xếp theo chủ đề và bài thi, với đáp án đã xác minh và lời giải cho mỗi câu hỏi. Với các đề thi thật, hãy dùng các liên kết của AQA bên dưới.',
    card: 'Luyện tập theo chủ đề cho Bài thi 1, 2 và 3 của AQA.',
    crumb: 'A Level Maths AQA',
    set: { coreSeed: 3808, coreTitle: '15 câu hỏi A Level Maths phong cách AQA', dailyTitle: 'Câu hỏi A Level Maths bổ sung hôm nay' },
    sections: [
      {
        h: 'Các bài thi A Level Maths AQA',
        list: [
          'Bài thi 1: toán thuần túy (2 giờ, 100 điểm).',
          'Bài thi 2: toán thuần túy và cơ học (2 giờ, 100 điểm).',
          'Bài thi 3: toán thuần túy và thống kê (2 giờ, 100 điểm).',
        ],
        p: ['Mỗi bài thi chiếm một phần ba của A Level, và toán thuần túy có thể xuất hiện ở cả ba bài, nên hãy giữ các chủ đề đó luôn vững đến tận Bài thi 3.'],
      },
      {
        h: 'Đề thi các năm trước của A Level Maths AQA',
        p: ['AQA công bố đề thi các năm trước, thang điểm và báo cáo của giám khảo trên trang web của họ. Chúng tôi không lưu trữ các đề thi đó. Báo cáo của giám khảo đặc biệt hữu ích: chúng liệt kê những lỗi khiến học sinh mất nhiều điểm nhất.'],
        links: [
          { label: 'Đề thi các năm trước và thang điểm của AQA', href: AQA_URL },
          { label: 'Đặc tả A Level Mathematics (7357) của AQA', href: AQA_SPEC_URL },
        ],
      },
      BOARD_SHARED,
    ],
    faqs: [
      {
        q: 'Đây có phải câu hỏi từ đề thi các năm trước của AQA không?',
        a: 'Không. Đây là các câu hỏi gốc theo phong cách A Level Maths của AQA, mỗi câu có lời giải riêng. Đề thi các năm trước, thang điểm và báo cáo của giám khảo có trên trang của AQA.',
      },
      {
        q: 'Cơ học nằm ở đâu trong A Level Maths của AQA?',
        a: 'Cơ học nằm ở Phần B của Bài thi 2, sau phần toán thuần túy ở Phần A. Thống kê nằm ở Phần B của Bài thi 3.',
      },
      {
        q: 'Các bài thi của AQA có cung cấp công thức không?',
        a: 'AQA cung cấp một tập công thức và các bảng thống kê trong phòng thi. Nhiều kết quả cơ bản, như công thức nghiệm của phương trình bậc hai và các tính chất của logarit, không có trong đó, nên hãy học thuộc chúng.',
      },
    ],
  },
  'landing:ocr-a-level-maths-practice-questions': {
    title: 'Câu hỏi A Level Maths OCR (OCR A và MEI) | CalmExam Math Practice',
    description:
      'Câu hỏi A Level Maths OCR theo chủ đề cho OCR A (H240) và OCR MEI (H640): toán thuần túy, thống kê và cơ học, kèm lời giải và liên kết đến các đề thi chính thức các năm trước.',
    h1: 'Câu hỏi luyện tập A Level Maths OCR',
    lead: 'Luyện tập theo phong cách đề thi các năm trước của A Level Maths A (H240) và Maths B MEI (H640) của OCR, sắp xếp theo chủ đề, với đáp án đã xác minh và lời giải cho mỗi câu hỏi. Với các đề thi thật, hãy dùng các liên kết của OCR bên dưới.',
    card: 'Luyện tập theo chủ đề cho OCR A (H240) và OCR MEI (H640).',
    crumb: 'A Level Maths OCR',
    set: { coreSeed: 3909, coreTitle: '15 câu hỏi A Level Maths phong cách OCR', dailyTitle: 'Câu hỏi A Level Maths bổ sung hôm nay' },
    sections: [
      {
        h: 'Các bài thi A Level Maths A (H240) của OCR',
        list: [
          'Bài thi 1: Pure Mathematics (2 giờ, 100 điểm).',
          'Bài thi 2: Pure Mathematics and Statistics (2 giờ, 100 điểm).',
          'Bài thi 3: Pure Mathematics and Mechanics (2 giờ, 100 điểm).',
        ],
      },
      {
        h: 'Các bài thi A Level Maths B MEI (H640) của OCR',
        list: [
          'Bài thi 1: Pure Mathematics and Mechanics (2 giờ, 100 điểm).',
          'Bài thi 2: Pure Mathematics and Statistics (2 giờ, 100 điểm).',
          'Bài thi 3: Pure Mathematics and Comprehension (2 giờ, 75 điểm), gồm các câu hỏi về một bài viết in trong tập tài liệu phát kèm bài thi.',
        ],
        p: ['Hai đặc tả của OCR cùng chia sẻ nội dung chung với các hội đồng thi khác, nên mọi câu hỏi trên trang này đều phù hợp cho cả OCR A và OCR MEI.'],
      },
      {
        h: 'Đề thi các năm trước của A Level Maths OCR',
        p: ['OCR công bố đề thi các năm trước và thang điểm trên trang của từng chứng chỉ. Chúng tôi không lưu trữ các đề thi đó.'],
        links: [
          { label: 'Đề thi các năm trước A Level Mathematics A (H240) của OCR', href: OCR_A_URL },
          { label: 'Đề thi các năm trước A Level Mathematics B MEI (H640) của OCR', href: OCR_MEI_URL },
        ],
      },
      BOARD_SHARED,
    ],
    faqs: [
      {
        q: 'Sự khác nhau giữa A Level Maths OCR A và OCR MEI là gì?',
        a: 'Cả hai bao gồm cùng nội dung chung. Khác biệt nằm ở cách tổ chức các bài thi: OCR MEI kết hợp cơ học với toán thuần túy ở Bài thi 1 và có một bài thi đọc hiểu dựa trên một bài viết được phát kèm bài thi.',
      },
      {
        q: 'Đây có phải câu hỏi từ đề thi các năm trước của OCR không?',
        a: 'Không. Đây là các câu hỏi gốc theo phong cách A Level Maths của OCR, mỗi câu có lời giải riêng. Đề thi các năm trước và thang điểm có trên trang của OCR.',
      },
      {
        q: 'Tôi chuẩn bị thế nào cho bài thi đọc hiểu của OCR MEI?',
        a: 'Hãy giữ vững toán thuần túy của bạn, vì phần lớn Bài thi 3 là toán thuần túy. Với phần đọc hiểu, hãy luyện các bài đọc hiểu từ đề thi các năm trước, để quen với việc đọc một bài viết toán học mới và trả lời các câu hỏi về nó trong thời gian giới hạn.',
      },
    ],
  },
};
