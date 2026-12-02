// Vietnamese SAT topic overrides (`topic:<topicId>`); each value is a full TopicCopy.
export const VI_TOPICS_SAT: Record<string, unknown> = {
  'topic:sat-linear-equations': {
    why: 'Phương trình bậc nhất là nền tảng của phần lớn mảng Đại số trong SAT. Nếu bạn giải chúng nhanh và gọn, bạn sẽ có thêm thời gian cho những câu khó ở cuối mỗi phần.',
    key: 'Thực hiện cùng một phép tính ở cả hai vế cho đến khi chỉ còn x: dùng tính chất phân phối, gom các số hạng chứa x về một vế rồi chia cho hệ số. Nếu các số hạng chứa x triệt tiêu nhau, phương trình sẽ vô nghiệm hoặc có vô số nghiệm.',
    mistakes: [
      'Chỉ nhân một số vào số hạng đầu tiên trong ngoặc mà quên số hạng thứ hai.',
      'Đổi dấu một số hạng khi chuyển vế, rồi vô tình đổi dấu thêm lần nữa.',
      'Giải ra x trong khi câu hỏi yêu cầu một biểu thức như 3x + 2.',
    ],
    examTip: 'Trước khi giải, hãy đọc lại xem câu hỏi yêu cầu gì. Nếu đề hỏi một biểu thức như 2x − 5, hãy tìm cách đi thẳng đến biểu thức đó mà không cần tìm x trước.',
    faqs: [
      {
        q: 'Làm sao biết một phương trình bậc nhất vô nghiệm hay có vô số nghiệm?',
        a: 'Hãy rút gọn hoàn toàn cả hai vế. Nếu hệ số của x khác nhau, phương trình có đúng một nghiệm. Nếu hệ số bằng nhau và hằng số cũng bằng nhau thì x nào cũng thỏa mãn; nếu hệ số bằng nhau nhưng hằng số khác nhau thì phương trình vô nghiệm.',
      },
      {
        q: 'Cách nhanh nhất để giải phương trình có phân số là gì?',
        a: 'Nhân tất cả các số hạng ở cả hai vế với mẫu số chung nhỏ nhất. Cách này khử hết phân số trong một bước, phần còn lại chỉ là một phương trình bậc nhất thông thường.',
      },
      {
        q: 'Giải ra một biểu thức thay vì x nghĩa là gì?',
        a: 'Một số câu hỏi yêu cầu giá trị của biểu thức như 4x + 6. Thường thì phương trình là bội của biểu thức đó, nên chỉ cần một phép chia là có đáp án. Bạn cũng có thể tìm x rồi thay vào, nhưng sẽ mất nhiều thời gian hơn.',
      },
    ],
  },
  'topic:sat-linear-functions': {
    why: 'Đường thẳng và hàm số bậc nhất xuất hiện xuyên suốt bài thi SAT, cả trong đại số thuần túy lẫn các bài toán có lời văn về tốc độ và chi phí. Nhiều câu hỏi kiểm tra xem bạn có chuyển đổi được giữa hai điểm, một phương trình và một mô tả bằng lời hay không.',
    key: 'Hệ số góc là độ thay đổi của y chia cho độ thay đổi của x; trong y = mx + b, hệ số góc là m và giao điểm với trục y là (0, b). Hai đường thẳng song song có cùng hệ số góc, còn hệ số góc của hai đường vuông góc là nghịch đảo đối nhau.',
    mistakes: [
      'Lấy độ thay đổi của x chia cho độ thay đổi của y, khiến hệ số góc bị đảo ngược.',
      'Cho rằng hệ số góc của ax + by = c là a/b thay vì −a/b.',
      'Tìm f(k) trong khi câu hỏi cho f(x) = k và yêu cầu tìm x.',
    ],
    examTip: 'Khi đường thẳng cho dưới dạng ax + by = c, hãy viết lại thành y = mx + b trước. Chỉ mất vài giây mà hệ số góc và giao điểm với trục y sẽ dễ đọc hơn nhiều.',
    faqs: [
      {
        q: 'Làm sao tìm giao điểm với trục y từ hai điểm?',
        a: 'Trước hết, tính hệ số góc từ hai điểm. Sau đó thay một trong hai điểm vào y = mx + b rồi giải tìm b. Giao điểm với trục y là điểm (0, b).',
      },
      {
        q: 'Hệ số góc của đường thẳng vuông góc với một đường thẳng cho trước là bao nhiêu?',
        a: 'Lấy nghịch đảo đối của hệ số góc ban đầu. Với hệ số góc 2/3, hệ số góc của đường vuông góc là −3/2. Tích của hai hệ số góc này bằng −1.',
      },
      {
        q: 'Hệ số góc có ý nghĩa gì trong bài toán có lời văn?',
        a: 'Hệ số góc là độ thay đổi của đầu ra khi đầu vào tăng thêm một đơn vị. Trong mô hình chi phí, đó thường là giá cho mỗi món hoặc mỗi giờ, còn giao điểm với trục y là phí ban đầu.',
      },
    ],
  },
  'topic:sat-systems': {
    why: 'Hệ hai phương trình bậc nhất là phần quen thuộc của đại số trong SAT. Chúng xuất hiện dưới dạng phương trình đơn giản, dưới dạng bài toán có lời văn về vé, đồng xu hay giá tiền, và dưới dạng câu hỏi khi nào hệ vô nghiệm.',
    key: 'Dùng phép thế khi một phương trình đã cho sẵn y hoặc x, và dùng phép khử khi các hệ số dễ triệt tiêu nhau. Hệ vô nghiệm khi hai đường thẳng có cùng hệ số góc nhưng khác giao điểm với trục y.',
    mistakes: [
      'Tìm được x rồi ghi luôn làm đáp án trong khi câu hỏi yêu cầu y hoặc x + y.',
      'Nhầm dấu khi trừ một phương trình cho phương trình kia.',
      'Lập bài toán có lời văn nhưng gán giá tiền cho nhầm ẩn số.',
    ],
    examTip: 'Nếu câu hỏi yêu cầu x + y hoặc x − y, hãy thử cộng hoặc trừ hai phương trình trước khi tìm từng ẩn. Nhiều khi bạn có ngay đáp án chỉ trong một bước.',
    faqs: [
      {
        q: 'Trong SAT nên dùng phép thế hay phép khử?',
        a: 'Dùng phép thế khi một phương trình đã được giải sẵn theo một ẩn, ví dụ y = 3x − 2. Dùng phép khử khi các hệ số đã khớp nhau hoặc dễ làm cho khớp. Cả hai cách đều cho cùng một đáp án, nên hãy chọn cách ít phép tính hơn.',
      },
      {
        q: 'Làm sao tìm k để hệ vô nghiệm?',
        a: 'Làm cho các hệ số của x và y tỉ lệ với nhau để hai đường thẳng song song. Sau đó kiểm tra các hằng số không cùng tỉ lệ đó; nếu không thì hai đường thẳng trùng nhau và hệ có vô số nghiệm.',
      },
      {
        q: 'Làm sao lập hệ phương trình cho bài toán vé hoặc đồng xu?',
        a: 'Viết một phương trình cho số lượng và một phương trình cho tổng giá trị. Ví dụ, a + s = 120 đếm số vé và 12a + 5s = 1090 cộng tổng số tiền. Sau đó giải hệ.',
      },
    ],
  },
  'topic:sat-quadratics': {
    why: 'Phương trình bậc hai là một trong những chủ đề phi tuyến chính của môn Toán SAT. Câu hỏi có thể yêu cầu nghiệm, đỉnh, số nghiệm thực, hoặc tổng và tích các nghiệm, nên hiếm khi chỉ một phương pháp là đủ.',
    key: 'Với ax² + bx + c = 0, tổng hai nghiệm là −b/a, tích hai nghiệm là c/a, và biệt thức b² − 4ac cho biết có bao nhiêu nghiệm thực. Ở dạng đỉnh y = a(x − h)² + k, đỉnh là (h, k).',
    mistakes: [
      'Đọc đỉnh của y = (x − 3)² + 5 là (−3, 5) thay vì (3, 5).',
      'Dùng −b làm tổng các nghiệm mà không chia cho a.',
      'Coi biệt thức bằng 0 là có hai nghiệm thay vì đúng một nghiệm.',
    ],
    examTip: 'Hãy chọn dạng phù hợp với câu hỏi. Dạng phân tích thành nhân tử cho các nghiệm, dạng đỉnh cho đỉnh, còn dạng chuẩn cho giao điểm với trục y cùng tổng và tích các nghiệm.',
    faqs: [
      {
        q: 'Làm sao tìm tổng các nghiệm mà không cần giải phương trình bậc hai?',
        a: 'Viết phương trình dưới dạng ax² + bx + c = 0. Tổng các nghiệm là −b/a và tích là c/a. Cách này vẫn đúng ngay cả khi các nghiệm không phải số nguyên.',
      },
      {
        q: 'Làm sao biết phương trình bậc hai có bao nhiêu nghiệm thực?',
        a: 'Tính biệt thức b² − 4ac. Nếu dương thì có hai nghiệm thực, nếu bằng 0 thì có một nghiệm, và nếu âm thì không có nghiệm thực nào.',
      },
      {
        q: 'Làm sao đọc đỉnh từ dạng đỉnh?',
        a: 'Với y = a(x − h)² + k, đỉnh là (h, k). Hoành độ có dấu ngược với số trong ngoặc, nên y = (x + 4)² − 1 có đỉnh tại (−4, −1).',
      },
    ],
  },
  'topic:sat-percentages': {
    why: 'Câu hỏi về phần trăm nằm trong mảng Giải quyết vấn đề và phân tích dữ liệu, thường gắn với các tình huống đời thường như giá cả, thuế và khảo sát. Chúng đòi hỏi bạn suy nghĩ kỹ xem phần trăm được tính trên đại lượng nào.',
    key: 'Thay đổi theo phần trăm tương ứng với việc nhân với (1 + r) nếu tăng hoặc (1 − r) nếu giảm. Phần trăm thay đổi là (mới − cũ) ÷ cũ, và để hoàn tác một thay đổi, bạn chia cho hệ số nhân.',
    mistakes: [
      'Tìm giá gốc bằng cách cộng phần trăm giảm giá vào giá đã giảm.',
      'Chia cho giá trị mới thay vì giá trị ban đầu khi tính phần trăm thay đổi.',
      'Cộng hai phần trăm thay đổi liên tiếp thay vì nhân các hệ số của chúng.',
    ],
    examTip: 'Hãy đổi mỗi phần trăm thay đổi thành một hệ số nhân, chẳng hạn 0.85 cho giảm giá 15% hoặc 1.06 cho thuế 6%. Khi đó bài toán chỉ còn là một phép nhân hoặc một phép chia.',
    faqs: [
      {
        q: 'Làm sao tìm giá gốc sau khi giảm giá?',
        a: 'Chia giá đã giảm cho hệ số nhân. Sau khi giảm 20%, giá đã giảm bằng 0.8 lần giá gốc, nên giá gốc bằng giá đã giảm chia cho 0.8.',
      },
      {
        q: 'Làm sao tính phần trăm tăng giữa hai số?',
        a: 'Lấy giá trị mới trừ giá trị cũ rồi chia cho giá trị cũ. Nhân với 100 để viết dưới dạng phần trăm.',
      },
      {
        q: '"Phần trăm của một phần trăm" nghĩa là gì?',
        a: 'Nghĩa là bạn áp dụng một phần trăm lên một nhóm nhỏ hơn. Ví dụ, 25% của 40% của 600 là 0.25 × 0.4 × 600 = 60. Phần trăm thứ hai được lấy trên nhóm đó, không phải trên tổng ban đầu.',
      },
    ],
  },
  'topic:sat-exponentials': {
    why: 'Mô hình mũ xuất hiện trong SAT ở các tình huống tăng trưởng và suy giảm, như dân số, khoản đầu tư và lượng thuốc trong cơ thể. Bạn cần đọc được mô hình và cũng cần phân biệt thay đổi theo hàm mũ với thay đổi tuyến tính.',
    key: 'Trong f(t) = a·bᵗ, a là giá trị ban đầu và b là hệ số cho mỗi khoảng thời gian. Nếu b = 1 + r, đại lượng tăng r sau mỗi khoảng thời gian, còn nếu b = 1 − r thì giảm r.',
    mistakes: [
      'Đọc hệ số tăng trưởng 1.06 là tăng 106% thay vì 6%.',
      'Nhân với 2 lần số lần tăng gấp đôi thay vì lũy thừa 2 với số lần đó.',
      'Dùng tổng thời gian làm số mũ thay vì số chu kỳ tăng gấp đôi hoặc giảm một nửa.',
    ],
    examTip: 'Trước tiên hãy tìm số chu kỳ, chẳng hạn tổng thời gian chia cho chu kỳ bán rã. Sau đó viết đáp án là giá trị ban đầu nhân với hệ số lũy thừa số chu kỳ đó.',
    faqs: [
      {
        q: 'Làm sao tìm tốc độ tăng trưởng từ một hàm mũ?',
        a: 'Nhìn vào cơ số b trong a·bᵗ. Lấy b trừ 1 rồi viết kết quả dưới dạng phần trăm, nên cơ số 1.08 nghĩa là tăng 8% mỗi chu kỳ. Cơ số 0.92 nghĩa là giảm 8% mỗi chu kỳ.',
      },
      {
        q: 'Làm sao giải bài toán chu kỳ bán rã?',
        a: 'Chia tổng thời gian cho chu kỳ bán rã để được số lần giảm một nửa. Sau đó nhân lượng ban đầu với 1/2 đúng chừng đó lần.',
      },
      {
        q: 'Lãi kép khác lãi đơn như thế nào?',
        a: 'Lãi đơn cộng thêm cùng một khoản mỗi năm, tính trên số tiền gửi ban đầu. Lãi kép nhân số dư với cùng một hệ số mỗi năm, nên tiền lãi cũng sinh ra lãi.',
      },
    ],
  },
  'topic:sat-circles': {
    why: 'Câu hỏi về đường tròn trong SAT gồm độ dài cung, diện tích hình quạt, chu vi và phương trình đường tròn trong mặt phẳng xy. Nhiều câu quy về một tỉ lệ hoặc một lần hoàn thành bình phương.',
    key: 'Chu vi là 2πr và diện tích là πr². Một cung hoặc một hình quạt chiếm phần (góc ÷ 360°) của cả đường tròn, và (x − h)² + (y − k)² = r² là đường tròn có tâm (h, k) và bán kính r.',
    mistakes: [
      'Dùng đường kính làm bán kính trong công thức diện tích.',
      'Cho r² là bán kính khi đọc phương trình đường tròn.',
      'Đọc tâm của (x + 3)² + (y − 2)² = 25 là (3, −2) thay vì (−3, 2).',
    ],
    examTip: 'Với cung và hình quạt, hãy viết phần của đường tròn trước. Nhân phần đó với chu vi để được cung, hoặc với diện tích để được hình quạt.',
    faqs: [
      {
        q: 'Làm sao tìm bán kính từ phương trình đường tròn chưa ở dạng chuẩn?',
        a: 'Nhóm các số hạng chứa x và các số hạng chứa y, rồi hoàn thành bình phương cho từng nhóm. Chuyển các hằng số sang vế phải, và vế phải đó chính là r². Lấy căn bậc hai để được bán kính.',
      },
      {
        q: 'Công thức độ dài cung là gì?',
        a: 'Độ dài cung là (góc ở tâm ÷ 360°) × 2πr. Nếu góc tính bằng radian, độ dài cung đơn giản là bán kính nhân với góc.',
      },
      {
        q: 'Làm sao kiểm tra một điểm có nằm trên đường tròn không?',
        a: 'Thay điểm đó vào phương trình đường tròn. Nếu vế trái bằng r², điểm nằm trên đường tròn. Nếu nhỏ hơn, điểm nằm bên trong, còn nếu lớn hơn, điểm nằm bên ngoài.',
      },
    ],
  },
  'topic:sat-geometry': {
    why: 'Tam giác vuông xuất hiện khắp phần hình học và lượng giác của SAT. Nắm vững định lý Pythagore, các bộ ba số thường gặp và hai tam giác vuông đặc biệt sẽ giúp bạn tiết kiệm rất nhiều phép tính.',
    key: 'Trong tam giác vuông, a² + b² = c². Tam giác 45°, 45°, 90° có các cạnh theo tỉ lệ 1 : 1 : √2, và tam giác 30°, 60°, 90° có các cạnh theo tỉ lệ 1 : √3 : 2.',
    mistakes: [
      'Cộng độ dài các cạnh thay vì cộng bình phương của chúng.',
      'Nhầm hai cạnh góc vuông trong tam giác 30°, 60°, 90°, khiến √3 nằm ở cạnh đối diện góc 30°.',
      'Chia cạnh huyền của tam giác 45°, 45°, 90° cho 2 thay vì chia cho √2.',
    ],
    examTip: 'Hãy học thuộc các bộ ba 3-4-5, 5-12-13, 8-15-17 và 7-24-25 cùng các bội của chúng. Khi hai cạnh khớp với một bộ ba, bạn có thể viết ra cạnh thứ ba ngay lập tức.',
    faqs: [
      {
        q: 'Tỉ lệ các cạnh của những tam giác vuông đặc biệt là gì?',
        a: 'Tam giác 45°, 45°, 90° có hai cạnh góc vuông bằng nhau và cạnh huyền bằng cạnh góc vuông nhân √2. Tam giác 30°, 60°, 90° có cạnh huyền gấp đôi cạnh góc vuông ngắn, và cạnh góc vuông dài bằng cạnh ngắn nhân √3.',
      },
      {
        q: 'Làm sao tìm khoảng cách giữa hai điểm?',
        a: 'Tìm độ thay đổi theo chiều ngang và theo chiều dọc giữa hai điểm. Dùng chúng làm hai cạnh góc vuông của một tam giác vuông rồi áp dụng định lý Pythagore.',
      },
      {
        q: 'Tam giác đồng dạng được dùng thế nào trong câu hỏi về tam giác vuông?',
        a: 'Các tam giác đồng dạng có các góc bằng nhau, nên các cạnh tương ứng có cùng một hệ số tỉ lệ. Tìm hệ số tỉ lệ từ một cặp cạnh rồi nhân để ra cạnh còn thiếu.',
      },
    ],
  },
  'topic:sat-statistics': {
    why: 'Câu hỏi về số trung bình trong SAT thường không dừng ở việc cộng rồi chia. Chúng hỏi điều gì xảy ra khi bỏ đi hoặc thêm một giá trị, cách gộp hai nhóm, hoặc trung bình thay đổi ra sao khi bạn thay đổi mọi giá trị.',
    key: 'Trung bình bằng tổng chia cho số lượng, nên tổng bằng trung bình nhân với số lượng. Hầu hết câu hỏi về trung bình trở nên dễ hơn khi bạn làm việc với tổng thay vì với trung bình.',
    mistakes: [
      'Lấy trung bình của hai số trung bình của hai nhóm có kích thước khác nhau thay vì dùng trung bình có trọng số.',
      'Giữ nguyên số lượng cũ sau khi bỏ một giá trị khỏi tập dữ liệu.',
      'Nghĩ rằng cộng một hằng số vào mọi giá trị thì trung bình không đổi.',
    ],
    examTip: 'Trước tiên hãy đổi mỗi số trung bình trong câu hỏi thành một tổng. Cộng hoặc trừ các tổng, rồi chia cho số lượng mới ở bước cuối.',
    faqs: [
      {
        q: 'Làm sao tìm trung bình chung của hai nhóm?',
        a: 'Nhân trung bình của mỗi nhóm với kích thước của nó để được các tổng. Cộng các tổng lại rồi chia cho tổng số thành viên. Trung bình chung sẽ gần với trung bình của nhóm lớn hơn.',
      },
      {
        q: 'Trung bình thay đổi thế nào nếu tôi cộng cùng một số vào mọi giá trị?',
        a: 'Trung bình tăng đúng bằng số đó. Nếu bạn nhân mọi giá trị với một số, trung bình cũng được nhân với số đó.',
      },
      {
        q: 'Làm sao tìm nhanh trung bình của các số nguyên liên tiếp?',
        a: 'Với các số cách đều nhau, trung bình bằng giá trị ở giữa, cũng chính là trung bình của số đầu và số cuối. Khi có một số lượng lẻ các số, đó là số nằm đúng chính giữa.',
      },
    ],
  },
  'topic:sat-ratios': {
    why: 'Tỉ số và tốc độ xuất hiện trong nhiều bài toán có lời văn của SAT, từ công thức nấu ăn và bản đồ đến vận tốc và đổi đơn vị. Lập chúng thật rõ ràng giúp bạn tiết kiệm thời gian ở những câu nhìn dài nhưng chỉ cần một tỉ lệ thức.',
    key: 'Viết hai đại lượng dưới dạng một phân số, giữ các đơn vị theo cùng thứ tự ở cả hai vế, rồi nhân chéo hoặc nhân tỉ lệ. Vận tốc trung bình là tổng quãng đường chia cho tổng thời gian.',
    mistakes: [
      'Đảo ngược một vế của tỉ lệ thức khiến các đơn vị không còn khớp.',
      'Lấy trung bình hai vận tốc thay vì chia tổng quãng đường cho tổng thời gian.',
      'Chỉ đổi một phần của tốc độ, chẳng hạn đổi giờ sang phút mà không đổi phút sang giây.',
    ],
    examTip: 'Khi đổi đơn vị, hãy viết đơn vị bên cạnh mỗi số và kiểm tra các đơn vị không cần thiết đã triệt tiêu hết chưa trước khi tính.',
    faqs: [
      {
        q: 'Làm sao lập tỉ lệ thức trong SAT?',
        a: 'Đặt các đại lượng tương ứng ở cùng một vị trí ở cả hai vế, ví dụ số cốc trên số chiếc bánh bằng số cốc trên số chiếc bánh. Sau đó nhân chéo rồi giải. Nếu các đơn vị ở hai vế xếp khác thứ tự, đáp án sẽ sai.',
      },
      {
        q: 'Vì sao vận tốc trung bình không phải là trung bình của hai vận tốc?',
        a: 'Một chuyến đi thường dành thời gian khác nhau cho mỗi vận tốc, nên các vận tốc không có trọng số như nhau. Hãy tìm tổng quãng đường và tổng thời gian rồi chia. Trung bình cộng đơn giản chỉ đúng khi các khoảng thời gian bằng nhau.',
      },
      {
        q: 'Xử lý tỉ số như 3 : 5 thế nào khi biết tổng?',
        a: 'Cộng các phần lại để được số phần bằng nhau, ở đây là 8. Chia tổng cho 8 để được một phần, rồi nhân với 3 hoặc 5. Cách này cho bạn từng nhóm và cả hiệu giữa chúng.',
      },
    ],
  },
  'topic:sat-probability': {
    why: 'Câu hỏi xác suất trong SAT thường xoay quanh việc đếm cẩn thận, hay gặp nhất là từ một bảng hai chiều. Điều khó là chọn đúng mẫu số, chứ không phải phép tính.',
    key: 'Xác suất là số kết quả thuận lợi chia cho số kết quả có thể xảy ra. Với xác suất có điều kiện, điều kiện quyết định mẫu số, và với các biến cố độc lập thì ta nhân xác suất.',
    mistakes: [
      'Chia cho tổng chung của bảng trong khi câu hỏi giới hạn bạn trong một hàng hoặc một cột.',
      'Cộng xác suất của các biến cố độc lập trong khi lẽ ra phải nhân.',
      'Quên rằng xác suất để ít nhất một biến cố xảy ra bằng 1 trừ đi xác suất để không biến cố nào xảy ra.',
    ],
    examTip: 'Hãy gạch chân các từ đứng sau "given" (biết rằng) hoặc "of the" (trong số) ở câu hỏi, vì nhóm đó chính là mẫu số của bạn.',
    faqs: [
      {
        q: 'Làm sao tìm xác suất có điều kiện từ bảng hai chiều?',
        a: 'Tìm hàng hoặc cột nêu điều kiện và dùng tổng của nó làm mẫu số. Tử số là ô nơi hàng hoặc cột đó giao với kết quả bạn cần. Bỏ qua phần còn lại của bảng.',
      },
      {
        q: 'Khi nào tôi nhân các xác suất?',
        a: 'Nhân khi bạn muốn cả hai biến cố độc lập cùng xảy ra, chẳng hạn hai lần lấy có hoàn lại. Nếu vật đầu tiên không được trả lại, xác suất lần hai sẽ thay đổi, nên hãy điều chỉnh số đếm trước khi nhân.',
      },
      {
        q: 'Cách nhanh nhất để tìm xác suất một việc không xảy ra là gì?',
        a: 'Lấy 1 trừ đi xác suất việc đó xảy ra. Với số đếm, bạn cũng có thể cộng các kết quả không phải kết quả cần tìm rồi chia cho tổng. Cả hai cách đều cho cùng một phân số.',
      },
    ],
  },
  'topic:sat-inequalities': {
    why: 'Bất phương trình xuất hiện trong SAT ở dạng đại số đơn giản và dạng bài toán có lời văn về ngân sách hoặc số giờ tối thiểu. Nhiều câu còn yêu cầu số nguyên lớn nhất hoặc nhỏ nhất, nên có thêm một bước làm tròn.',
    key: 'Giải bất phương trình như giải phương trình, nhưng đổi chiều dấu bất đẳng thức mỗi khi nhân hoặc chia cho một số âm. Trong bài toán có lời văn, hãy làm tròn theo hướng mà tình huống cho phép.',
    mistakes: [
      'Chia cho một số âm mà giữ nguyên chiều dấu bất đẳng thức.',
      'Làm tròn lên đáp án của bài toán ngân sách, khiến số tiền chi vượt quá số tiền có.',
      'Chỉ thử một điểm với một bất phương trình trong hệ.',
    ],
    examTip: 'Sau khi giải, hãy thay một số dễ tính trong khoảng đáp án của bạn vào để xác nhận chiều dấu bất đẳng thức đúng.',
    faqs: [
      {
        q: 'Khi nào tôi đổi chiều dấu bất đẳng thức?',
        a: 'Đổi chiều khi bạn nhân hoặc chia cả hai vế cho một số âm. Cộng hoặc trừ thì không bao giờ làm đổi chiều. Với bất phương trình kép, hãy đổi chiều cả hai dấu cùng lúc.',
      },
      {
        q: 'Làm sao tìm số nguyên lớn nhất thỏa mãn một bất phương trình?',
        a: 'Giải ra x trước rồi nhìn giá trị biên. Nếu x phải nhỏ hơn một số không nguyên, hãy làm tròn xuống. Nếu biên là số nguyên và bất phương trình là bất đẳng thức chặt, thì chính biên đó không được tính.',
      },
      {
        q: 'Làm sao kiểm tra điểm nào thỏa mãn một hệ bất phương trình?',
        a: 'Thay giá trị x và y của từng điểm vào tất cả các bất phương trình. Một điểm chỉ là nghiệm khi mọi bất phương trình đều đúng. Chỉ cần một bất phương trình sai là loại điểm đó.',
      },
    ],
  },
  'topic:sat-area-volume': {
    why: 'Bảng công thức của SAT liệt kê các công thức diện tích và thể tích chính, nhưng câu hỏi kiểm tra xem bạn có áp dụng đúng cho hình ghép, đường kính và hình thu phóng hay không. Đáp án thường được để dưới dạng theo π.',
    key: 'Chia một hình ghép thành các phần đơn giản rồi cộng hoặc trừ diện tích của chúng. Nếu mọi độ dài được nhân với k, diện tích được nhân với k² và thể tích được nhân với k³.',
    mistakes: [
      'Dùng đường kính thay vì bán kính trong πr² hoặc πr²h.',
      'Quên 1/3 trong thể tích hình nón hoặc 4/3 trong thể tích hình cầu.',
      'Nhân diện tích hoặc thể tích với hệ số tỉ lệ k thay vì k² hoặc k³.',
    ],
    examTip: 'Hãy viết ra bán kính trước khi dùng bất kỳ công thức nào về hình tròn, hình trụ, hình nón hay hình cầu, nhất là khi đề cho đường kính.',
    faqs: [
      {
        q: 'Tôi có cần học thuộc công thức diện tích và thể tích cho SAT không?',
        a: 'Bài thi cung cấp bảng công thức với các công thức thông dụng, gồm thể tích hình trụ, hình nón và hình cầu. Biết trước chúng sẽ giúp bạn tiết kiệm thời gian. Kỹ năng chính là chọn đúng công thức và đúng bán kính hoặc chiều cao.',
      },
      {
        q: 'Diện tích và thể tích thay đổi thế nào khi thu phóng một hình?',
        a: 'Nếu mọi độ dài được nhân với k, diện tích được nhân với k bình phương và thể tích được nhân với k lập phương. Ví dụ, nhân đôi các độ dài làm diện tích lớn gấp 4 lần và thể tích lớn gấp 8 lần.',
      },
      {
        q: 'Làm sao tìm diện tích của một hình ghép?',
        a: 'Chia nó thành các hình chữ nhật, tam giác và các phần của hình tròn. Tính từng diện tích rồi cộng lại, hoặc trừ đi phần đã bị cắt bỏ. Giữ riêng các số hạng chứa π để đáp án vẫn chính xác.',
      },
    ],
  },
  'topic:sat-trigonometry': {
    why: 'Lượng giác trong SAT chủ yếu là làm việc với tam giác vuông: sin, cos và tan như tỉ số các cạnh, mối quan hệ giữa các góc phụ nhau và số đo bằng radian. Các số thường là bộ ba Pythagore, nên bạn có thể kỳ vọng kết quả là phân số chính xác.',
    key: 'Với góc A, sin A là cạnh đối chia cạnh huyền, cos A là cạnh kề chia cạnh huyền, và tan A là cạnh đối chia cạnh kề. sin x° = cos(90° − x°), và 180° bằng π radian.',
    mistakes: [
      'Xác định cạnh đối và cạnh kề từ nhầm góc.',
      'Cho hai góc phụ nhau bằng nhau thay vì cộng chúng lại để được 90°.',
      'Dùng 360° thay vì 180° cho π khi đổi giữa độ và radian.',
    ],
    examTip: 'Hãy gắn nhãn các cạnh là cạnh đối, cạnh kề và cạnh huyền theo góc trong câu hỏi trước khi viết bất kỳ tỉ số nào.',
    faqs: [
      {
        q: 'sin x = cos(90° − x) có nghĩa là gì trong SAT?',
        a: 'Hai góc nhọn của một tam giác vuông có tổng bằng 90°, và cạnh đối của góc này là cạnh kề của góc kia. Vì vậy sin của một góc nhọn bằng cos của góc còn lại. Nếu sin a° = cos b° với các góc nhọn thì a + b = 90.',
      },
      {
        q: 'Làm sao đổi độ sang radian?',
        a: 'Nhân số đo độ với π/180. Để đổi từ radian sang độ, nhân với 180/π. Ví dụ, 60° bằng π/3 radian.',
      },
      {
        q: 'Làm sao tìm cạnh còn thiếu khi biết một tỉ số lượng giác?',
        a: 'Tỉ số cho bạn hình dạng của tam giác, chẳng hạn sin A = 5/13. Dùng cạnh đã cho để tìm hệ số tỉ lệ, rồi tìm cạnh thứ ba bằng định lý Pythagore hoặc một bộ ba quen thuộc. Nhân mỗi cạnh cơ bản với cùng một hệ số tỉ lệ.',
      },
    ],
  },
  'topic:sat-nonlinear-functions': {
    why: 'Câu hỏi về hàm phi tuyến trong SAT gồm hàm hợp, giá trị tuyệt đối, nghiệm của đa thức, phép biến đổi đồ thị và mô hình mũ. Chúng đòi hỏi bạn đọc kỹ ký hiệu hàm số.',
    key: 'Tính hàm hợp từ trong ra ngoài. Các nghiệm có được bằng cách cho từng nhân tử bằng 0, và f(x + a) + b dịch đồ thị sang trái a đơn vị và lên trên b đơn vị.',
    mistakes: [
      'Tính g(f(x)) trong khi câu hỏi yêu cầu f(g(x)).',
      'Đọc nhân tử x + 3 là nghiệm tại 3 thay vì −3.',
      'Dịch đồ thị sang phải với f(x + a) trong khi thực ra nó dịch sang trái.',
    ],
    examTip: 'Với hàm hợp, hãy viết giá trị bên trong ra một dòng riêng trước, rồi thay nó vào hàm bên ngoài.',
    faqs: [
      {
        q: 'Làm sao tính f(g(x)) trong SAT?',
        a: 'Bắt đầu từ hàm bên trong. Tìm g của số đã cho rồi dùng kết quả đó làm đầu vào của f. Làm theo thứ tự ngược lại thường cho một đáp án khác.',
      },
      {
        q: 'Làm sao giải phương trình giá trị tuyệt đối?',
        a: 'Trước hết, tách giá trị tuyệt đối về một vế. Sau đó tách thành hai phương trình, một bằng giá trị dương và một bằng giá trị âm. Giá trị tuyệt đối bằng một số âm thì vô nghiệm.',
      },
      {
        q: 'Các phép dịch chuyển làm thay đổi đỉnh của parabol như thế nào?',
        a: 'Nếu f có đỉnh (h, k) thì f(x + a) + b có đỉnh (h − a, k + b). Thay đổi bên trong ngoặc làm đồ thị dịch theo chiều ngang ngược hướng. Thay đổi bên ngoài làm đồ thị dịch theo chiều dọc cùng hướng.',
      },
    ],
  },
  'topic:sat-data': {
    why: 'Câu hỏi về dữ liệu trong SAT yêu cầu bạn đọc danh sách, bảng tần số và bảng hai chiều, rồi so sánh các số đo như trung bình, trung vị và khoảng biến thiên. Chúng kiểm tra khả năng đọc kỹ hơn là các phép tính dài.',
    key: 'Hãy sắp xếp dữ liệu trước khi tìm trung vị, và dùng tần số để đếm các giá trị lặp lại. Một giá trị ngoại lai ảnh hưởng đến trung bình nhiều hơn hẳn so với trung vị.',
    mistakes: [
      'Tìm giá trị ở giữa của một danh sách chưa được sắp xếp.',
      'Lấy trung vị của các tần số thay vì của các giá trị dữ liệu.',
      'Dùng tổng chung của bảng trong khi câu hỏi chỉ nói về một nhóm.',
    ],
    examTip: 'Với bảng tần số, hãy viết tổng tích lũy bên cạnh các tần số để thấy giá trị nào nằm ở vị trí giữa.',
    faqs: [
      {
        q: 'Làm sao tìm trung vị từ bảng tần số?',
        a: 'Cộng các tần số để có số lượng dữ liệu. Tìm vị trí ở giữa rồi dùng tổng tích lũy để xem giá trị nào chứa vị trí đó. Nếu số lượng là chẵn, hãy lấy trung bình của hai giá trị ở giữa.',
      },
      {
        q: 'Giá trị ngoại lai ảnh hưởng thế nào đến trung bình và trung vị?',
        a: 'Một giá trị rất lớn hoặc rất nhỏ làm trung bình thay đổi nhiều vì nó nằm trong tổng. Trung vị chỉ phụ thuộc vào vị trí ở giữa, nên thay đổi rất ít hoặc không đổi. Vì vậy trung vị thường là số đo tóm tắt tốt hơn cho dữ liệu lệch.',
      },
      {
        q: 'Làm sao tính phần trăm từ bảng hai chiều?',
        a: 'Xác định câu hỏi nói về nhóm nào và dùng tổng của nhóm đó làm toàn bộ. Chia ô tương ứng cho tổng đó rồi nhân với 100. Dùng nhầm tổng của hàng hoặc cột là lỗi phổ biến nhất.',
      },
    ],
  },
};
