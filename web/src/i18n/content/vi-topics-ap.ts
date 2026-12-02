// Vietnamese topic overrides for AP Calculus AB and A-Level (`topic:<topicId>`); each value is a full TopicCopy.
export const VI_TOPICS_AP: Record<string, unknown> = {
  'topic:calc-limits': {
    why: 'Giới hạn là nền tảng của AP Calculus AB: tính liên tục, đạo hàm và tích phân xác định đều được định nghĩa bằng giới hạn. Câu hỏi kiểm tra các giới hạn giải bằng đại số, từ hàm số xác định theo từng khoảng và giới hạn tại vô cực.',
    key: 'Giới hạn là giá trị mà f(x) tiến gần tới, và không nhất thiết bằng f(a). Với hàm hữu tỉ tại vô cực, hãy so sánh bậc, và nhớ rằng lim (x → 0) sin x / x = 1.',
    mistakes: [
      'Dừng lại ở dạng 0/0 và kết luận giới hạn không tồn tại, trong khi phân tích thành nhân tử hoặc dùng một giới hạn quen thuộc là giải quyết được.',
      'Chia các số hạng hằng số thay vì các hệ số cao nhất trong giới hạn tại vô cực.',
      'Coi giới hạn một phía là giới hạn hai phía, hoặc quên rằng giới hạn hai phía đòi hỏi hai phía phải bằng nhau.',
    ],
    examTip: 'Hãy thử thay trực tiếp trước. Thường thì một con số chính là đáp án, 0/0 nghĩa là bạn cần rút gọn, và một số khác 0 chia cho 0 nghĩa là bạn cần xét dấu ở mỗi phía.',
    faqs: [
      {
        q: 'Làm sao tìm giới hạn tại vô cực của một hàm hữu tỉ?',
        a: 'So sánh bậc của tử số và mẫu số. Nếu bằng nhau, giới hạn là tỉ số của các hệ số cao nhất. Nếu mẫu số có bậc lớn hơn, giới hạn bằng 0; nếu tử số có bậc lớn hơn, hàm số tăng không giới hạn.',
      },
      {
        q: 'Hàm số liên tục tại một điểm nghĩa là gì?',
        a: 'f(a) phải tồn tại, giới hạn khi x tiến tới a phải tồn tại, và hai giá trị đó phải bằng nhau. Với hàm xác định theo từng khoảng, điều này nghĩa là hai phần cho cùng một giá trị tại điểm nối.',
      },
      {
        q: 'Khi nào tôi dùng lim sin x / x = 1?',
        a: 'Dùng khi thay trực tiếp cho dạng 0/0 và biểu thức có sin(kx) hoặc tan(kx) chia cho một số hạng bậc nhất. Hãy viết lại biểu thức sao cho góc trong sin khớp với mẫu số, rồi nhân với tỉ số hằng số còn dư.',
      },
    ],
  },
  'topic:calc-derivatives': {
    why: 'Đạo hàm xuất hiện xuyên suốt bài thi AP Calculus AB, cả ở câu trắc nghiệm lẫn câu tự luận (FRQ). Dùng các quy tắc nhanh và chính xác sẽ giúp bạn có thêm thời gian cho các câu ứng dụng khó hơn.',
    key: 'Hãy nắm các quy tắc lũy thừa, tích, thương và hàm hợp, cùng đạo hàm của sin x, cos x, eˣ và ln x. Giới hạn của [f(a + h) − f(a)] / h khi h → 0 chính là f′(a).',
    mistakes: [
      'Nhân đạo hàm của hai thừa số thay vì dùng quy tắc tích.',
      'Đảo thứ tự ở tử số của quy tắc thương, làm đáp án đổi dấu.',
      'Quên nhân với đạo hàm của hàm bên trong khi dùng quy tắc hàm hợp.',
    ],
    examTip: 'Khi câu hỏi cho một giới hạn có h, hãy kiểm tra xem đó có phải là một đạo hàm trá hình không trước khi làm bất kỳ phép đại số nào.',
    faqs: [
      {
        q: 'Khi nào nên dùng quy tắc thương thay vì viết lại biểu thức?',
        a: 'Dùng khi mẫu số chứa x và không thể tách thành các lũy thừa đơn giản. Nếu mẫu số chỉ là một số hạng như x², thường nhanh hơn nếu viết lại bằng lũy thừa âm rồi dùng quy tắc lũy thừa.',
      },
      {
        q: 'Đạo hàm của ln(kx) là gì?',
        a: 'Là 1/x với mọi hằng số dương k. Quy tắc hàm hợp cho k/(kx), và k được rút gọn. Bạn cũng thấy được điều này vì ln(kx) = ln k + ln x.',
      },
      {
        q: 'Làm sao nhận ra định nghĩa đạo hàm bằng giới hạn?',
        a: 'Hãy tìm [f(a + h) − f(a)] / h khi h → 0, hoặc [f(x) − f(a)] / (x − a) khi x → a. Xác định hàm f và điểm a, rồi giới hạn đó bằng f′(a).',
      },
    ],
  },
  'topic:calc-applications': {
    why: 'Ứng dụng của đạo hàm nối các quy tắc với đồ thị và tình huống thực tế. Câu hỏi AP Calculus AB yêu cầu tiếp tuyến, cực trị, khoảng đồng biến và độ lồi lõm, và mong đợi câu trả lời có lập luận dựa trên dấu của f′ hoặc f″.',
    key: 'f′ cho biết f tăng, giảm và đổi chiều ở đâu; f″ cho biết độ lồi lõm và các điểm uốn. Trên một đoạn đóng, cực trị tuyệt đối xảy ra tại các điểm tới hạn hoặc tại hai đầu mút.',
    mistakes: [
      'Quên kiểm tra các đầu mút khi tìm giá trị lớn nhất hoặc nhỏ nhất tuyệt đối trên một đoạn đóng.',
      'Cho f′(x) = 0 để tìm điểm uốn thay vì f″(x) = 0.',
      'Đưa ra giá trị của x trong khi câu hỏi yêu cầu giá trị lớn nhất của f.',
    ],
    examTip: 'Hãy vẽ nhanh bảng xét dấu của f′ hoặc f″ trước khi trả lời. Nó cho thấy ngay các khoảng đồng biến, cực trị và độ lồi lõm, và đó cũng là kiểu lập luận mà câu trả lời FRQ cần.',
    faqs: [
      {
        q: 'Làm sao tìm giá trị lớn nhất tuyệt đối trên một đoạn đóng?',
        a: 'Tìm các điểm tới hạn nằm trong đoạn, tức nơi f′ bằng 0 hoặc không xác định. Tính f tại các điểm đó và tại cả hai đầu mút, rồi chọn giá trị lớn nhất. Cách này thường gọi là Phép thử Ứng viên (Candidates Test).',
      },
      {
        q: 'Xấp xỉ bằng tiếp tuyến là gì?',
        a: 'Gần x = a, f(x) ≈ f(a) + f′(a)(x − a). Bạn dùng tiếp tuyến thay cho đường cong, nên cách này hiệu quả hơn khi x gần a.',
      },
      {
        q: 'Làm sao lập luận cho một điểm uốn?',
        a: 'Chỉ ra rằng f″ đổi dấu tại giá trị x đó. Chỉ riêng f″ = 0 là chưa đủ, vì f″ có thể chạm 0 mà không đổi dấu.',
      },
    ],
  },
  'topic:calc-integrals': {
    why: 'Tích phân là nửa sau của AP Calculus AB và gắn liền với Định lý Cơ bản của Giải tích. Câu hỏi kiểm tra nguyên hàm, tích phân xác định, phép đổi biến u và các tính chất của tích phân khi chỉ cho dưới dạng số.',
    key: 'Nguyên hàm là phép ngược của đạo hàm, và tích phân của f từ a đến b là F(b) − F(a). Tích phân trên các khoảng liền kề thì cộng lại, đổi cận thì đổi dấu, và các thừa số hằng được đưa ra ngoài dấu tích phân.',
    mistakes: [
      'Tăng số mũ khi lấy tích phân nhưng quên chia cho số mũ mới.',
      'Giữ nguyên cận theo x sau khi đổi biến u.',
      'Nhầm dấu của ∫ sin x dx, vốn bằng −cos x + C.',
    ],
    examTip: 'Hãy kiểm tra một tích phân bất định bằng cách lấy đạo hàm đáp án của bạn. Nếu thu lại được hàm dưới dấu tích phân thì đáp án đúng.',
    faqs: [
      {
        q: 'Khi nào nên dùng phép đổi biến u?',
        a: 'Dùng khi hàm dưới dấu tích phân chứa một hàm và, sai khác một hằng số, đạo hàm của nó, như x(x² + 1)³. Cho u là hàm bên trong. Với tích phân xác định, hãy đổi cận sang giá trị của u hoặc quay lại x trước khi thay cận.',
      },
      {
        q: 'Làm sao dùng các tính chất của tích phân khi không cho f?',
        a: 'Tách hoặc gộp các khoảng: tích phân từ a đến c bằng tích phân từ a đến b cộng tích phân từ b đến c. Các hằng số đưa ra ngoài dấu tích phân, và đổi cận thì đổi dấu.',
      },
      {
        q: 'Có phải tích phân bất định nào cũng cần + C không?',
        a: 'Có. Tích phân bất định là một họ hàm số chỉ khác nhau một hằng số. Với tích phân xác định, hằng số bị triệt tiêu nên bạn có thể bỏ qua.',
      },
    ],
  },
  'topic:calc-implicit': {
    why: 'Câu hỏi AP Calculus AB thường giấu quy tắc hàm hợp bên trong một dạng khác: một đường cong chưa giải theo y, một hàm ngược, hoặc một hàm hợp chỉ cho qua vài giá trị. Nếu bạn áp dụng được quy tắc hàm hợp ở cả ba dạng, cả một nhóm câu hỏi đạo hàm sẽ trở thành việc quen thuộc.',
    key: 'Lấy đạo hàm hai vế theo x và thêm dy/dx mỗi khi lấy đạo hàm một số hạng chứa y, nên y² trở thành 2y·dy/dx. Với hàm hợp, h′(x) = f′(g(x))·g′(x), và với hàm ngược g của f, g′(b) = 1/f′(a) trong đó f(a) = b.',
    mistakes: [
      'Viết đạo hàm của y² là 2y mà quên thừa số dy/dx.',
      'Lấy đạo hàm tích như xy chỉ thành x·dy/dx và bỏ sót số hạng chứa y của quy tắc tích.',
      'Tính đạo hàm hàm ngoài tại x thay vì tại g(x), chẳng hạn dùng f′(1) trong khi quy tắc hàm hợp cần f′(g(1)).',
    ],
    examTip: 'Trước khi lấy đạo hàm một hàm hợp từ danh sách giá trị, hãy viết giá trị bên trong trước, như g(1) = 2, rồi mới tìm đạo hàm hàm ngoài tại số đó.',
    faqs: [
      {
        q: 'Khi nào tôi cần đạo hàm ẩn trong bài thi AP Calculus AB?',
        a: 'Dùng khi phương trình trộn lẫn x và y và khó hoặc không thể giải theo y, như x² + xy + y² = 7. Lấy đạo hàm từng số hạng theo x rồi giải dy/dx từ kết quả. Sau đó bạn có thể thay điểm đã cho vào.',
      },
      {
        q: 'Làm sao tìm đạo hàm của hàm ngược tại một điểm?',
        a: 'Nếu g là hàm ngược của f và bạn muốn g′(b), trước hết tìm đầu vào a sao cho f(a) = b. Khi đó g′(b) = 1/f′(a). Lỗi phổ biến là tính f′ tại b thay vì tại a.',
      },
      {
        q: 'Làm sao tìm đạo hàm cấp hai bằng đạo hàm ẩn?',
        a: 'Lấy đạo hàm biểu thức dy/dx của bạn một lần nữa, coi y là hàm của x, nên mỗi số hạng chứa y nhận thêm một dy/dx. Sau đó thay biểu thức của dy/dx vào. Với đường tròn x² + y² = r², ta được d²y/dx² = −r²/y³.',
      },
    ],
  },
  'topic:calc-contextual': {
    why: 'Câu hỏi về tốc độ biến thiên liên quan và chuyển động kiểm tra xem bạn có chuyển được một tình huống thành phương trình và đọc đạo hàm như một tốc độ biến thiên có đơn vị hay không. Chúng xuất hiện ở cả phần trắc nghiệm (MCQ) lẫn phần tự luận (FRQ) của AP Calculus AB, thường kèm một bảng số hoặc một câu chuyện ngắn.',
    key: 'Viết một phương trình liên hệ các đại lượng, lấy đạo hàm theo thời gian, và chỉ sau đó mới thay các giá trị tại thời điểm bạn quan tâm. Với chuyển động, v(t) = x′(t) và a(t) = v′(t), và tốc độ tăng khi v và a cùng dấu.',
    mistakes: [
      'Thay các giá trị cố định, như bán kính tại thời điểm đó, trước khi lấy đạo hàm, khiến một đại lượng đang thay đổi biến thành hằng số.',
      'Kết luận chất điểm đang tăng tốc chỉ vì gia tốc dương, mà không kiểm tra dấu của vận tốc.',
      'Bỏ sót đơn vị hoặc chiều, chẳng hạn cho độ cao đang giảm là tốc độ biến thiên dương mà không nói rằng nó đang giảm.',
    ],
    examTip: 'Hãy ghi mỗi tốc độ biến thiên trong bài thành một đạo hàm, như dr/dt = 3 cm/s, và đánh dấu hỏi chấm vào đại lượng bạn cần tìm trước khi viết bất kỳ phương trình nào.',
    faqs: [
      {
        q: 'Làm sao lập bài toán tốc độ biến thiên liên quan trong AP Calculus AB?',
        a: 'Hãy vẽ hoặc hình dung tình huống, gọi tên các đại lượng thay đổi và viết một phương trình liên kết chúng, như x² + y² = 13² cho chiếc thang. Lấy đạo hàm hai vế theo t. Sau đó thay các giá trị tại thời điểm của câu hỏi và giải ra tốc độ biến thiên chưa biết.',
      },
      {
        q: 'Làm sao biết một chất điểm đang tăng tốc hay giảm tốc?',
        a: 'Tìm vận tốc v(t) và gia tốc a(t) tại thời điểm đã cho. Nếu chúng cùng dấu thì tốc độ tăng, và nếu trái dấu thì tốc độ giảm. Chỉ dấu của gia tốc thôi thì chưa đủ.',
      },
      {
        q: 'Khi nào tôi có thể dùng Định lý Giá trị Trung bình với một bảng giá trị?',
        a: 'Hàm số phải khả vi trên khoảng đó, nghĩa là nó cũng liên tục. Nếu tốc độ biến thiên trung bình giữa hai giá trị trong bảng bằng k, định lý đảm bảo tồn tại một thời điểm giữa chúng mà đạo hàm bằng k. Định lý không nói gì về các khoảng có tốc độ trung bình khác.',
      },
    ],
  },
  'topic:calc-integration-applications': {
    why: 'Trong AP Calculus AB, tích phân xác định hiếm khi chỉ là một con số cần tính. Bạn được hỏi nó có nghĩa gì: một diện tích, một thể tích, một độ dời, hoặc lượng tích lũy từ một tốc độ biến thiên, thường kèm một bảng dữ liệu.',
    key: 'Tích phân của một tốc độ biến thiên trên một khoảng cho độ thay đổi ròng, nên lượng tại thời điểm T bằng lượng ban đầu cộng tích phân của tốc độ biến thiên. Diện tích giữa hai đường cong là tích phân của đường trên trừ đường dưới, và phương pháp đĩa cho V = π∫ [f(x)]² dx.',
    mistakes: [
      'Quên cộng lượng ban đầu khi câu hỏi yêu cầu lượng tại một thời điểm sau chứ không phải độ thay đổi.',
      'Lấy tích phân trực tiếp của vận tốc trên một khoảng khi vận tốc đổi dấu, nên ra độ dời chứ không phải tổng quãng đường.',
      'Coi các khoảng con trong bảng có độ rộng bằng nhau trong tổng Riemann hoặc tổng hình thang khi các mốc thời gian cách nhau không đều.',
    ],
    examTip: 'Để tìm tổng quãng đường, trước hết hãy tìm nơi vận tốc bằng 0, rồi lấy tích phân từng đoạn riêng và cộng các giá trị tuyệt đối của chúng.',
    faqs: [
      {
        q: 'Độ dời và tổng quãng đường khác nhau thế nào?',
        a: 'Độ dời là tích phân của v(t) và đo độ thay đổi ròng của vị trí, nên chuyển động lùi triệt tiêu chuyển động tiến. Tổng quãng đường là tích phân của |v(t)| và tính từng mét đã đi. Hai giá trị chỉ bằng nhau khi vận tốc không đổi dấu.',
      },
      {
        q: 'Làm sao tìm thể tích vật thể tròn xoay bằng phương pháp đĩa?',
        a: 'Khi một miền dưới y = f(x) quay quanh trục x, mỗi lát cắt là một đĩa bán kính f(x). Thể tích là π nhân với tích phân của [f(x)]² trên khoảng đó. Hãy bình phương cả hàm, kể cả mọi hằng số nhân bên ngoài.',
      },
      {
        q: 'Làm sao dùng bảng giá trị để ước lượng tích phân?',
        a: 'Nhân mỗi giá trị với độ rộng của khoảng con của nó rồi cộng các kết quả. Tổng bên trái dùng giá trị đầu của mỗi khoảng con, tổng bên phải dùng giá trị cuối, còn tổng hình thang lấy trung bình của cả hai. Hãy kiểm tra cẩn thận các độ rộng, vì chúng thường không đều.',
      },
    ],
  },
  'topic:calc-differential-equations': {
    why: 'Phương trình vi phân liên kết một tốc độ biến thiên với chính đại lượng đó, và đây là cách AP Calculus AB mô hình hóa sự tăng trưởng, suy giảm và nguội đi. Bạn có thể được yêu cầu đọc trường hướng, tìm nghiệm riêng, hoặc dùng trực tiếp phương trình để tìm hệ số góc hoặc độ lồi lõm tại một điểm.',
    key: 'Phương trình dy/dt = ky tách biến thành dy/y = k dt, cho y = y₀e^(kt). Để tìm nghiệm riêng, hãy lấy tích phân rồi dùng điều kiện ban đầu để tìm hằng số.',
    mistakes: [
      'Cộng giá trị ban đầu như một hằng số sau khi lấy hàm mũ thay vì dùng nó làm thừa số đứng trước e^(kt).',
      'Cho hằng số bằng giá trị ban đầu của y khi điều kiện ban đầu được cho tại một giá trị x khác 0.',
      'Coi y là hằng số khi tìm đạo hàm cấp hai từ một phương trình vi phân, làm mất số hạng dy/dx.',
    ],
    examTip: 'Khi câu hỏi yêu cầu độ lồi lõm hoặc đạo hàm cấp hai từ một phương trình vi phân, hãy tìm dy/dx tại điểm đó trước, vì bạn sẽ cần dùng lại nó.',
    faqs: [
      {
        q: 'Làm sao giải dy/dt = ky trong AP Calculus AB?',
        a: 'Tách biến để được dy/y = k dt rồi lấy tích phân hai vế để được ln|y| = kt + C. Lấy hàm mũ để được y = Ae^(kt), trong đó A là giá trị của y khi t = 0. k dương nghĩa là tăng trưởng, và k âm nghĩa là suy giảm.',
      },
      {
        q: 'Làm sao đọc một trường hướng?',
        a: 'Mỗi đoạn ngắn cho thấy hệ số góc của một đường cong nghiệm đi qua điểm đó. Để tìm nó, hãy thay tọa độ x và y của điểm vào biểu thức của dy/dx. Đoạn đó nằm ngang ở nơi giá trị ấy bằng 0.',
      },
      {
        q: 'Làm sao tìm k từ thời gian tăng gấp đôi hoặc chu kỳ bán rã?',
        a: 'Nếu đại lượng tăng gấp đôi sau mỗi D đơn vị thời gian thì e^(kD) = 2, nên k = (ln 2)/D. Với chu kỳ bán rã D, e^(kD) = 1/2, nên k = −(ln 2)/D. Dấu của k cho biết mô hình tăng hay giảm.',
      },
    ],
  },
  'topic:al-algebra': {
    why: 'Đại số là bộ công cụ của hầu hết các chủ đề khác trong A-Level Maths. Hoàn thành bình phương, định lý nhân tử và bất phương trình bậc hai xuất hiện riêng lẻ và cả trong các câu dài hơn về giải tích và hình học tọa độ.',
    key: 'x² + bx + c = (x + b/2)² + c − (b/2)², và (x − k) là một nhân tử của f(x) khi và chỉ khi f(k) = 0.',
    mistakes: [
      'Quên trừ (b/2)² khi hoàn thành bình phương.',
      'Thay x = −k thay vì x = k khi (x − k) là một nhân tử.',
      'Chọn miền giữa hai nghiệm khi bất phương trình yêu cầu miền ngoài hai nghiệm, hoặc ngược lại.',
    ],
    examTip: 'Với bất phương trình bậc hai, hãy phác họa parabol và các nghiệm của nó ở lề trước khi viết đáp án. Hình phác họa cho thấy bạn cần miền nào.',
    faqs: [
      {
        q: 'Làm sao hoàn thành bình phương khi hệ số của x² khác 1?',
        a: 'Trước hết đặt hệ số làm thừa số chung của các số hạng x² và x, nên 2x² + 12x + 5 trở thành 2(x² + 6x) + 5. Hoàn thành bình phương trong ngoặc rồi nhân hệ số đó với hằng số bạn đã trừ khi bỏ ngoặc. Hãy kiểm tra bằng cách khai triển đáp án.',
      },
      {
        q: 'Định lý nhân tử khác định lý số dư ở chỗ nào?',
        a: 'Định lý số dư nói rằng chia f(x) cho (x − a) thì dư f(a). Định lý nhân tử là trường hợp đặc biệt khi số dư đó bằng 0, nên (x − a) là một nhân tử. Cả hai đều chỉ cần thay x = a.',
      },
      {
        q: 'Nên viết đáp án của bất phương trình bậc hai thế nào?',
        a: 'Miền giữa hai nghiệm: viết một bất đẳng thức như −2 < x < 5. Miền ngoài hai nghiệm: viết hai phần như x < −2 hoặc x > 5. Ký hiệu tập hợp như {x : x < −2} ∪ {x : x > 5} cũng được chấp nhận khi câu hỏi yêu cầu.',
      },
    ],
  },
  'topic:al-differentiation': {
    why: 'Đạo hàm cho hệ số góc, tiếp tuyến, pháp tuyến và các điểm dừng. Những kỹ năng này là nền tảng cho bài toán tối ưu hóa và phần lớn giải tích về sau trong chương trình.',
    key: 'd/dx(xⁿ) = nxⁿ⁻¹ với mọi n hữu tỉ, d/dx(e^(kx)) = ke^(kx), và d/dx(ln(kx)) = 1/x.',
    mistakes: [
      'Viết √x là x² hoặc 1/x là x thay vì x^(1/2) và x⁻¹ trước khi lấy đạo hàm.',
      'Dùng hệ số góc của tiếp tuyến cho pháp tuyến thay vì −1 chia cho nó.',
      'Nhầm quy tắc đạo hàm cấp hai: dương nghĩa là cực tiểu, âm nghĩa là cực đại.',
    ],
    examTip: 'Hãy viết lại mọi căn thức và phân số thành lũy thừa của x trước khi lấy đạo hàm. Phần lớn điểm bị mất đến từ bước đầu tiên đó, chứ không phải từ phần tính toán.',
    faqs: [
      {
        q: 'Làm sao tìm phương trình pháp tuyến của một đường cong?',
        a: 'Lấy đạo hàm rồi thay giá trị x để được hệ số góc tiếp tuyến m. Hệ số góc pháp tuyến là −1/m. Dùng y − y₁ = (−1/m)(x − x₁) với điểm trên đường cong rồi sắp xếp lại theo dạng mà câu hỏi yêu cầu.',
      },
      {
        q: 'Điều gì xảy ra nếu đạo hàm cấp hai bằng 0 tại một điểm dừng?',
        a: 'Khi đó phép thử không xác định được bản chất của điểm. Thay vào đó hãy kiểm tra dấu của dy/dx ngay sát mỗi phía của điểm. Đổi từ dương sang âm là cực đại, từ âm sang dương là cực tiểu, và nếu không đổi dấu thì đó là điểm uốn.',
      },
      {
        q: 'Vì sao đạo hàm của ln(3x) bằng đạo hàm của ln x?',
        a: 'Theo các quy tắc logarit, ln(3x) = ln 3 + ln x. Phần ln 3 là hằng số nên đạo hàm của nó bằng 0. Do đó cả hai hàm đều có đạo hàm 1/x.',
      },
    ],
  },
  'topic:al-integration': {
    why: 'Tích phân là phép ngược của đạo hàm và dùng để tìm diện tích dưới đường cong. Câu hỏi thường kết hợp nó với phân tích nhân tử, tìm nghiệm hoặc ước lượng số như quy tắc hình thang.',
    key: '∫ xⁿ dx = xⁿ⁺¹/(n + 1) + c với n ≠ −1, ∫ 1/x dx = ln|x| + c, và diện tích dưới trục x cho tích phân âm.',
    mistakes: [
      'Nhân với số mũ mới thay vì chia cho nó.',
      'Bỏ hằng số tích phân rồi không thể dùng điểm đã cho của đường cong.',
      'Đưa ra giá trị âm làm diện tích khi miền nằm dưới trục x.',
    ],
    examTip: 'Trước khi lấy tích phân để tính diện tích, hãy tìm nơi đường cong cắt trục x. Nếu trục chia miền thành các phần, hãy lấy tích phân từng phần riêng rồi cộng độ lớn của chúng.',
    faqs: [
      {
        q: 'Làm sao tìm phương trình của một đường cong từ dy/dx?',
        a: 'Lấy tích phân dy/dx và nhớ thêm + c. Thay tọa độ của điểm đã cho để tìm c. Sau đó viết phương trình đầy đủ với giá trị c đó.',
      },
      {
        q: 'Khi nào quy tắc hình thang cho kết quả lớn hơn hoặc nhỏ hơn giá trị thực?',
        a: 'Nếu đường cong lõm lên trên khoảng đó, các cạnh thẳng của hình thang nằm phía trên nó, nên quy tắc cho kết quả lớn hơn. Nếu đường cong lõm xuống, kết quả nhỏ hơn. Dùng nhiều dải hơn sẽ làm ước lượng sát hơn.',
      },
      {
        q: 'Làm sao lấy tích phân √x hoặc 1/√x?',
        a: 'Viết chúng thành x^(1/2) và x^(−1/2). Cộng 1 vào số mũ rồi chia cho số mũ mới, ta được (2/3)x^(3/2) và 2x^(1/2). Chia cho một phân số cũng giống như nhân với nghịch đảo của nó.',
      },
    ],
  },
  'topic:al-exponentials-logs': {
    why: 'Logarit cho phép giải các phương trình mà ẩn nằm ở số mũ. Chúng cũng xuất hiện trong giải tích với e và ln, và trong mô hình tăng trưởng và suy giảm.',
    key: 'log a + log b = log ab, log a − log b = log(a/b), n log a = log aⁿ, và logₐ b = log b ÷ log a.',
    mistakes: [
      'Coi log(x + k) là log x + log k.',
      'Chia các logarit ngược lại khi giải aˣ = b.',
      'Giữ lại một nghiệm âm của phương trình logarit, trong khi logarit của số âm không xác định.',
    ],
    examTip: 'Sau khi giải bất kỳ phương trình logarit nào, hãy thay từng đáp án vào các logarit ban đầu. Loại mọi giá trị khiến biểu thức bên trong logarit bằng 0 hoặc âm.',
    faqs: [
      {
        q: 'Làm sao giải phương trình như 3ˣ = 20?',
        a: 'Lấy logarit hai vế để được x log 3 = log 20. Khi đó x = log 20 ÷ log 3. Bạn có thể dùng logarit cơ số 10 hoặc ln, miễn là dùng cùng loại ở cả tử và mẫu.',
      },
      {
        q: 'Công thức đổi cơ số dùng để làm gì?',
        a: 'Nó viết lại logₐ b thành log b ÷ log a ở cơ số bạn chọn. Nó giúp khi dùng máy tính và với các giá trị chính xác như log₈ 32, trong đó cả hai số đều là lũy thừa của 2. Ví dụ đó cho 5/3.',
      },
      {
        q: 'Vì sao một số phương trình logarit trở thành phương trình bậc hai?',
        a: 'Gộp các logarit như log x + log(x + 2) cho log(x(x + 2)). Bỏ logarit đi thì còn lại một phương trình bậc hai theo x. Hãy giải rồi kiểm tra từng nghiệm, vì chỉ những giá trị giữ cho mọi logarit đều xác định mới hợp lệ.',
      },
    ],
  },
  'topic:al-sequences': {
    why: 'Dãy số và chuỗi kiểm tra xem bạn có nhận ra cấu trúc và dùng đúng công thức hay không. Chúng dẫn đến các bài toán tài chính và tăng trưởng, và ký hiệu sigma xuất hiện xuyên suốt chương trình.',
    key: 'Với cấp số nhân, uₙ = arⁿ⁻¹ và Sₙ = a(rⁿ − 1)/(r − 1). Một hệ thức truy hồi uₙ₊₁ = f(uₙ) xây dựng mỗi số hạng từ số hạng trước đó.',
    mistakes: [
      'Dùng số hạng ứng với r = 0 làm số hạng đầu khi tổng sigma bắt đầu từ r = 1.',
      'Quên khai căn khi tìm r từ hai số hạng cách nhau nhiều vị trí.',
      'Dừng sớm một số hạng khi tạo các số hạng từ hệ thức truy hồi.',
    ],
    examTip: 'Với tổng sigma, hãy viết hai hoặc ba số hạng đầu trước khi dùng công thức. Làm vậy cho thấy số hạng đầu, công bội hoặc công sai, và có bao nhiêu số hạng.',
    faqs: [
      {
        q: 'Làm sao tìm công bội từ hai số hạng của một cấp số nhân?',
        a: 'Chia số hạng sau cho số hạng trước. Nếu chúng cách nhau k vị trí, kết quả là rᵏ, nên hãy khai căn bậc k. Khi k chẵn có hai căn thực, nên hãy dùng điều kiện của câu hỏi để chọn.',
      },
      {
        q: 'Có bao nhiêu số hạng trong Σ từ r = 1 đến n?',
        a: 'Có n số hạng, từ r = 1 đến r = n. Nếu tổng bắt đầu từ r = 0 thì có n + 1 số hạng. Nói chung, số lượng bằng cận trên trừ cận dưới cộng 1.',
      },
      {
        q: 'Hệ thức truy hồi như uₙ₊₁ = 2uₙ + 3 có nghĩa là gì?',
        a: 'Mỗi số hạng được suy ra từ số hạng trước: nhân đôi rồi cộng 3. Bạn cần một giá trị đầu như u₁ để bắt đầu. Hãy đi từng số hạng một và ghi nhãn cho từng số hạng.',
      },
    ],
  },
  'topic:al-trigonometry': {
    why: 'Lượng giác bao gồm các tam giác không vuông, số đo cung tròn bằng radian và các phương trình lượng giác. Nó cũng là nền tảng cho giải tích và cơ học về sau.',
    key: 'a/sin A = b/sin B, a² = b² + c² − 2bc cos A, độ dài cung = rθ và diện tích hình quạt = ½r²θ với θ tính bằng radian, và sin²θ + cos²θ = 1.',
    mistakes: [
      'Để máy tính ở sai chế độ góc giữa độ và radian.',
      'Dùng các công thức hình quạt rθ và ½r²θ với góc tính bằng độ.',
      'Bỏ sót nghiệm thứ hai của phương trình lượng giác trong khoảng đã cho.',
    ],
    examTip: 'Hãy kiểm tra chế độ của máy tính ở đầu mỗi câu lượng giác. Phác họa đồ thị sin hoặc cos trên khoảng đó để tìm đủ mọi nghiệm.',
    faqs: [
      {
        q: 'Khi nào dùng định lý sin và khi nào dùng định lý cos?',
        a: 'Dùng định lý cos khi biết hai cạnh và góc xen giữa, hoặc biết cả ba cạnh. Dùng định lý sin khi biết một cạnh và góc đối của nó, cùng một cạnh hoặc một góc khác. Hãy gắn nhãn tam giác trước để các chữ cái khớp nhau.',
      },
      {
        q: 'Vì sao công thức độ dài cung và diện tích hình quạt cần radian?',
        a: 'Các công thức rθ và ½r²θ xuất phát từ việc định nghĩa một radian là góc ứng với cung có độ dài bằng bán kính. Với độ, bạn cần θ/360 × 2πr. Đổi độ sang radian bằng cách nhân với π/180.',
      },
      {
        q: 'Làm sao giải phương trình có cả sin θ và cos²θ?',
        a: 'Dùng cos²θ = 1 − sin²θ để viết mọi thứ theo sin θ. Ta được một phương trình bậc hai theo sin θ mà bạn có thể phân tích thành nhân tử. Loại mọi giá trị nằm ngoài khoảng từ −1 đến 1 rồi giải phần còn lại trong khoảng đã cho.',
      },
    ],
  },
  'topic:al-coordinate-geometry': {
    why: 'Hình học tọa độ nối đại số với đường thẳng và đường tròn. Nhiều câu hỏi yêu cầu một phương trình chính xác theo dạng quy định, nên sự cẩn thận với dấu rất quan trọng.',
    key: 'Hệ số góc = (y₂ − y₁)/(x₂ − x₁), tích hệ số góc của hai đường vuông góc bằng −1, và tiếp tuyến của đường tròn vuông góc với bán kính tại điểm đó.',
    mistakes: [
      'Viết độ thay đổi của x chia cho độ thay đổi của y khi tính hệ số góc.',
      'Dùng hệ số góc của bán kính cho tiếp tuyến thay vì hệ số góc vuông góc.',
      'Để lại phân số trong đáp án vốn phải viết dạng ax + by + c = 0 với các hệ số nguyên.',
    ],
    examTip: 'Khi câu hỏi yêu cầu ax + by + c = 0, hãy nhân tất cả với mọi mẫu số, chuyển mọi số hạng về một vế và kiểm tra các điểm đã cho có thỏa phương trình của bạn không.',
    faqs: [
      {
        q: 'Làm sao tìm tiếp tuyến của đường tròn tại một điểm cho trước?',
        a: 'Tìm tâm rồi tìm hệ số góc của bán kính từ tâm đến điểm đó. Hệ số góc của tiếp tuyến là −1 chia cho giá trị đó. Dùng y − y₁ = m(x − x₁) với điểm trên đường tròn.',
      },
      {
        q: 'Làm sao tìm trung điểm và độ dài của một đoạn thẳng?',
        a: 'Trung điểm có hoành độ là trung bình các hoành độ và tung độ là trung bình các tung độ. Độ dài tính bằng định lý Pythagore: √((x₂ − x₁)² + (y₂ − y₁)²). Hãy để độ dài dưới dạng căn nếu nó không phải số nguyên.',
      },
      {
        q: 'Có chấp nhận y = mx + c khi câu hỏi yêu cầu ax + by + c = 0 không?',
        a: 'Không, nếu dạng đã được chỉ định. Hãy sắp xếp lại để mọi số hạng nằm ở một vế và các hệ số là số nguyên. Ví dụ, y = (2/3)x + 1 trở thành 2x − 3y + 3 = 0.',
      },
    ],
  },
  'topic:al-mechanics': {
    why: 'Cơ học áp dụng toán học vào chuyển động và lực. Định luật hai Newton, đồ thị vận tốc-thời gian, ròng rọc và mô-men đều phụ thuộc vào một sơ đồ rõ ràng và việc chọn phương trình cẩn thận.',
    key: 'Hợp lực = khối lượng × gia tốc, quãng đường đi được là diện tích dưới đồ thị vận tốc-thời gian, và một vật ở trạng thái cân bằng có hợp lực bằng 0 và tổng mô-men bằng 0 đối với mọi điểm.',
    mistakes: [
      'Dùng một lực tác dụng riêng lẻ trong F = ma thay vì hợp lực.',
      'Chia cho một khối lượng riêng lẻ thay vì tổng khối lượng với các chất điểm nối với nhau.',
      'Quên trọng lượng của một thanh đồng chất, vốn tác dụng tại trung điểm của nó.',
    ],
    examTip: 'Hãy vẽ sơ đồ lực cho từng vật trước khi viết phương trình. Ghi rõ chiều chuyển động để mỗi lực có dấu đúng.',
    faqs: [
      {
        q: 'Làm sao tìm gia tốc của hai chất điểm qua một ròng rọc?',
        a: 'Viết F = ma cho mỗi chất điểm, lấy chiều chuyển động là chiều dương. Lực căng như nhau trong cả hai phương trình, nên khi cộng chúng lại nó sẽ triệt tiêu. Giải ra a rồi thay ngược lại nếu bạn cũng cần lực căng.',
      },
      {
        q: 'Nên lấy mô-men đối với điểm nào trong bài toán về thanh?',
        a: 'Hãy lấy mô-men đối với một điểm mà một lực chưa biết tác dụng, thường là một điểm tựa. Lực đó khi ấy không có mô-men và biến mất. Sau đó phân tích lực theo phương thẳng đứng để tìm ẩn còn lại.',
      },
      {
        q: 'Nên dùng giá trị g nào?',
        a: 'Hãy dùng giá trị mà đề bài cho. Nhiều đề A-Level ghi g = 9.8 m s⁻². Nếu bạn dùng giá trị làm tròn như 10, đáp án của bạn có thể không khớp với thang chấm điểm.',
      },
    ],
  },
  'topic:al-vectors': {
    why: 'Vectơ là một phần của nội dung toán thuần túy trong A-Level Maths và là nền tảng cho cơ học, nơi lực và vận tốc là các vectơ. Câu hỏi kiểm tra độ lớn, hướng, vectơ vị trí và vectơ song song, thường là các phần mở đầu ngắn.',
    key: 'Với a = xi + yj + zk, |a| = √(x² + y² + z²), và AB→ = b − a. Vectơ đơn vị theo hướng của a là a ÷ |a|, và các vectơ song song là bội vô hướng của nhau.',
    mistakes: [
      'Tính AB→ là a − b thay vì b − a.',
      'Cộng các thành phần thay vì bình phương chúng khi tìm độ lớn.',
      'Dùng tan⁻¹ cho hướng và đưa ra góc nhọn khi một thành phần là số âm.',
    ],
    examTip: 'Hãy phác họa nhanh vectơ trước khi tìm góc. Hình phác họa cho thấy nó nằm ở góc phần tư nào, nhờ đó bạn kiểm tra được góc của mình có hợp lý không.',
    faqs: [
      {
        q: 'Làm sao tìm vectơ từ A đến B?',
        a: 'Trừ các vectơ vị trí: AB→ = b − a, tức là "điểm cuối trừ điểm đầu". Khi đó vectơ BA→ là −AB→.',
      },
      {
        q: 'Làm sao chứng minh hai vectơ song song?',
        a: 'Chỉ ra rằng một vectơ là bội vô hướng của vectơ kia, tức là b = λa với một số λ nào đó. Tìm λ từ một cặp thành phần rồi kiểm tra nó đúng với các thành phần còn lại.',
      },
      {
        q: 'Làm sao tìm góc mà một vectơ tạo với i?',
        a: 'Dùng cos θ = (thành phần theo i) ÷ độ lớn. Cách này cho góc từ 0° đến 180° và xử lý đúng các thành phần âm. Hãy chắc chắn máy tính của bạn đang ở chế độ độ.',
      },
    ],
  },
  'topic:al-statistics': {
    why: 'Thống kê là một phần lớn trong nội dung ứng dụng của A-Level Maths. Phân phối nhị thức, phân phối chuẩn và kiểm định giả thuyết là các chủ đề quen thuộc, và các điểm phương pháp của chúng hoàn toàn nằm trong tầm tay.',
    key: 'Với X ~ B(n, p), P(X = r) = C(n, r) × pʳ × (1 − p)ⁿ⁻ʳ, E(X) = np và Var(X) = np(1 − p). Với X ~ N(μ, σ²), hãy chuẩn hóa bằng z = (x − μ)/σ.',
    mistakes: [
      'Bỏ sót C(n, r) khi tìm xác suất nhị thức.',
      'Dùng phương sai thay vì độ lệch chuẩn trong N(μ, σ²).',
      'Dùng P(X = x) thay vì xác suất ở đuôi trong kiểm định giả thuyết.',
    ],
    examTip: 'Trong kiểm định giả thuyết, hãy nêu H₀ và H₁ theo p, đưa ra xác suất hoặc miền tới hạn và viết kết luận trong ngữ cảnh của câu hỏi.',
    faqs: [
      {
        q: 'Khi nào tôi có thể dùng phân phối nhị thức?',
        a: 'Khi có một số lượng cố định các phép thử độc lập, mỗi phép thử có hai kết quả và cùng xác suất thành công. Nếu câu hỏi yêu cầu bạn phê bình hoặc biện minh cho một mô hình, hãy nhắc đến các điều kiện này trong ngữ cảnh.',
      },
      {
        q: 'σ và σ² khác nhau thế nào trong N(μ, σ²)?',
        a: 'Số thứ hai trong N(μ, σ²) là phương sai. Hãy lấy căn bậc hai của nó để được σ trước khi chuẩn hóa. Ví dụ, N(50, 16) có độ lệch chuẩn 4.',
      },
      {
        q: 'Làm sao quyết định có bác bỏ H₀ trong kiểm định nhị thức không?',
        a: 'Tìm xác suất của một kết quả ít nhất cũng cực đoan như kết quả quan sát được, giả sử H₀ đúng. Nếu nó nhỏ hơn hoặc bằng mức ý nghĩa thì bác bỏ H₀. Nếu không, chưa đủ bằng chứng để bác bỏ.',
      },
    ],
  },
  'topic:al-proof': {
    why: 'Chứng minh là một phần được nêu rõ trong chương trình A-Level Maths và có thể xuất hiện trong bất kỳ đề toán thuần túy nào. Câu hỏi yêu cầu chứng minh bằng suy diễn hoặc bằng vét cạn (kiểm tra mọi trường hợp), hoặc bác bỏ một mệnh đề bằng phản ví dụ.',
    key: 'Viết một số chẵn là 2n và một số lẻ là 2n + 1, trong đó n là số nguyên. Để chỉ ra một kết quả là bội của k, hãy sắp xếp lại nó về dạng k × (một số nguyên).',
    mistakes: [
      'Kiểm tra vài ví dụ rồi gọi đó là chứng minh.',
      'Dùng cùng một chữ cái cho hai số lẻ khác nhau, khiến kết quả chỉ được chứng minh khi chúng bằng nhau.',
      'Quên số hạng ở giữa khi khai triển một biểu thức như (3k + 2)².',
    ],
    examTip: 'Hãy kết thúc mỗi chứng minh bằng một câu rõ ràng quay lại mệnh đề ban đầu, ví dụ "vậy tổng là bội của 3".',
    faqs: [
      {
        q: 'Phản ví dụ là gì?',
        a: 'Là một trường hợp duy nhất mà mệnh đề sai. Một phản ví dụ là đủ để bác bỏ một mệnh đề tuyên bố đúng với mọi giá trị. Hãy trình bày các bước chứng tỏ nó không thỏa mãn.',
      },
      {
        q: 'Khi nào nên dùng chứng minh bằng vét cạn (kiểm tra mọi trường hợp)?',
        a: 'Dùng khi mọi trường hợp đều rơi vào một số ít dạng, như n = 3k, 3k + 1 và 3k + 2. Bạn phải kiểm tra tất cả các trường hợp rồi kết luận mệnh đề đúng trong mọi trường hợp đó.',
      },
      {
        q: 'Làm sao viết số lẻ và số chẵn trong một chứng minh?',
        a: 'Dùng 2m cho một số chẵn và 2m + 1 cho một số lẻ, trong đó m là số nguyên. Hãy dùng các chữ cái khác nhau, như m và n, khi hai số không nhất thiết bằng nhau.',
      },
    ],
  },
  'topic:al-exponential-modelling': {
    why: 'Mô hình mũ nối hàm mũ và logarit với dữ liệu thực tế như tăng trưởng dân số, khấu hao và sự nguội đi. Câu hỏi A-Level yêu cầu dùng một mô hình, tìm các hằng số của nó bằng logarit và nhận xét xem nó có hợp lý không.',
    key: 'Trong P = P₀e^(kt), P₀ là giá trị khi t = 0, và k dương cho tăng trưởng, âm cho suy giảm. Để tìm k hoặc t, hãy tách riêng số hạng mũ rồi lấy logarit tự nhiên.',
    mistakes: [
      'Lấy logarit trước khi số hạng mũ đã được tách riêng.',
      'Quên trừ hằng số trong mô hình như θ = 20 + 60e^(−kt) trước khi lấy logarit.',
      'Làm mất dấu trừ của k trong mô hình suy giảm.',
    ],
    examTip: 'Sau khi tìm được t hoặc k, hãy thay ngược vào mô hình để kiểm tra nó cho đúng giá trị của câu hỏi.',
    faqs: [
      {
        q: 'Làm sao tìm k từ hai giá trị?',
        a: 'Thay các giá trị đã biết vào, chia để tách riêng e^(kt) rồi lấy logarit tự nhiên. Ví dụ, 800 = 500e^(4k) cho e^(4k) = 1.6, nên k = (ln 1.6) ÷ 4.',
      },
      {
        q: 'P₀ có nghĩa là gì trong một mô hình mũ?',
        a: 'Đó là giá trị khi t = 0, vì e⁰ = 1. Câu hỏi thường gọi nó là giá trị ban đầu, và bạn có thể tìm nó bằng cách chia một giá trị về sau cho e^(kt).',
      },
      {
        q: 'Làm sao tìm chu kỳ bán rã hoặc thời gian tăng gấp đôi?',
        a: 'Cho mô hình bằng một nửa hoặc gấp đôi giá trị ban đầu, và giá trị ban đầu sẽ triệt tiêu. Bạn có e^(kt) = 1/2 hoặc 2, nên thời gian là (ln 2) ÷ |k|.',
      },
    ],
  },
};
