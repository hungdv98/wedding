window.INVITE = {
  bride: { name: "Trúc Lâm" },
  groom: { name: "Việt Hưng" },

  families: {
    groom: {
      label: "Nhà trai",
      father: "Ông Đặng Việt Hà",
      mother: "Bà Nguyễn Thúy Hoàn",
      address: "Chung cư Bộ Kế Hoạch và Đầu Tư, đường Đông Quan, phường Nghĩa Đô, Hà Nội"
    },
    bride: {
      label: "Nhà gái",
      father: "Ông Bùi Văn Sơn",
      mother: "Bà Ngô Thị Dự",
      address: "Tống Thượng, xã Nam An Phụ, Hải Phòng"
    }
  },

  /* Mỗi bên một buổi lễ riêng.
     - datetime: giờ Việt Nam, giữ nguyên đuôi +07:00. Thứ, lịch tháng và ngày âm được tính tự động.
     - lunarText: để trống thì tự tính âm lịch; điền chữ nếu muốn ghi theo ý mình.
     - hours: thời lượng dự kiến, dùng khi khách lưu vào lịch.
     - venue.name: thêm \n để tách hai dòng, ví dụ "Trung tâm tiệc cưới\nCTM Palace"; dòng đầu luôn nằm trên một dòng.
     - mapQuery: chuỗi tìm trên Google Maps, là tên địa điểm thật hoặc toạ độ "21.0287,105.8523". */
  sides: {
    groom: { // nha-trai.html
      event: { title: "Lễ thành hôn", datetime: "2027-01-02T11:00:00+07:00", lunarText: "", hours: 3 },
      venue: { name: "Trung tâm tiệc cưới\nCTM Palace", address: "Tầng 4, 131 Nguyễn Phong Sắc, phường Nghĩa Đô, Hà Nội", mapQuery: "Tầng 4, 131 Nguyễn Phong Sắc, phường Nghĩa Đô, Hà Nội" }
    },
    bride: { // nha-gai.html
      event: { title: "Lễ vu quy", datetime: "2027-01-01T10:30:00+07:00", lunarText: "", hours: 3 },
      venue: { name: "Tư gia nhà gái", address: "Tống Thượng, xã Nam An Phụ, Hải Phòng", mapQuery: "Tống Thượng, xã Nam An Phụ, Hải Phòng" }
    }
  },

  // Tên khách mặc định. Gửi riêng từng người bằng link: .../nha-trai.html?to=Anh+Nam
  defaultGuest: "Quý khách",

  // Nhạc nền: đặt file cạnh các file html rồi ghi tên vào đây, ví dụ "music.mp3". Để "" nếu không dùng nhạc.
  music: "motnha.mp3",

  // Album ảnh cưới: hai ảnh một hàng, theo đúng thứ tự liệt kê. Để [] thì mục Album tự ẩn.
  gallery: [
    "images/web/DSC00950.jpg", "images/web/DSC01134.jpg",   // hàng 1
    "images/web/DSC00481.jpg", "images/web/DSC00571.jpg",   // hàng 2
    "images/web/DSC09672.jpg", "images/web/DSC09708.jpg"    // hàng 3
  ],

  /* Ảnh tuỳ chọn, đường dẫn tính từ thư mục gốc. Để "" thì thiệp dùng tranh màu nước thay thế.
     Dùng bản đã nén trong images/web/ (ảnh dọc tỉ lệ 2:3), không dùng ảnh gốc 15-19 MB.
     - cover: ảnh dọc phủ kín bìa (hai người đứng ở nửa trên, nửa dưới sẽ bị nền hồng che dần).
     - main: ảnh dọc lớn dưới dòng "Save the Date".
     - groom, bride: ảnh chân dung chú rể, cô dâu cạnh phần hai họ.
     - trio: ba ảnh dọc trong phần Thư mời (cần đủ cả ba mới hiện). */
  photos: {
    cover: "images/web/DSC01184.jpg",
    main: "images/web/1.jpg",
    groom: "images/web/2.jpg",
    bride: "images/web/DSC09463.jpg",
    trio: ["images/web/4.jpg", "images/web/5.jpg", "images/web/6.jpg"]
  },

  // Câu trích viết tay dưới ngày cưới (xuống dòng bằng \n). Để "" nếu không dùng.
  quote: "",

  // Chữ lồng trong ô vòm khi chưa có ảnh chính. Để "" thì tự lấy chữ cái đầu của hai tên, ví dụ "H & L".
  monogram: "",

  closing: "Rất hân hạnh được đón tiếp!",

  /* Mục "Xác nhận tham dự" ở cuối thiệp. Dán vào đây URL web app Google Apps Script (kết thúc bằng /exec, xem README.md);
     mỗi lần khách gửi sẽ thêm một dòng vào Google Sheet của bạn.
     Để "" thì mục này KHÔNG hiện trên trang thật (chỉ hiện khi mở file trên máy để xem thử), vì chưa có nơi nhận dữ liệu. */
  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbyDsLElIlX5v971nFZ2EY7RbH0QFb10u-wYu6g1pkIOi8ZbjiZJ8MDe0yCNFOGeuaS6/exec"
};
