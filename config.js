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
     - mapQuery: chuỗi tìm trên Google Maps, là tên địa điểm thật hoặc toạ độ "21.0287,105.8523". */
  sides: {
    groom: { // nha-trai.html
      event: { title: "Lễ thành hôn", datetime: "2027-01-02T11:00:00+07:00", lunarText: "", hours: 3 },
      venue: { name: "Trung tâm tiệc cưới CTM Palace", address: "Tầng 4, 131 Nguyễn Phong Sắc, phường Nghĩa Đô, Hà Nội", mapQuery: "Tầng 4, 131 Nguyễn Phong Sắc, phường Nghĩa Đô, Hà Nội" }
    },
    bride: { // nha-gai.html
      event: { title: "Lễ vu quy", datetime: "2027-01-01T10:30:00+07:00", lunarText: "", hours: 3 },
      venue: { name: "Tư gia nhà gái", address: "Tống Thượng, xã Nam An Phụ, Hải Phòng", mapQuery: "Tống Thượng, xã Nam An Phụ, Hải Phòng" }
    }
  },

  // Tên khách mặc định. Gửi riêng từng người bằng link: .../nha-trai.html?to=Anh+Nam
  defaultGuest: "Quý khách",

  // Nhạc nền: đặt file cạnh các file html rồi ghi tên vào đây, ví dụ "music.mp3". Để "" nếu không dùng nhạc.
  music: "",

  // Ảnh cưới, ví dụ: ["images/1.jpg", "images/2.jpg"]. Ảnh đầu tiên hiển thị lớn. Để [] thì mục Ảnh cưới tự ẩn.
  gallery: [],

  /* Ảnh tuỳ chọn, đường dẫn tính từ thư mục gốc, ví dụ "images/co-dau.jpg". Để "" thì thiệp dùng hình vẽ thay thế.
     - envelope: hai ảnh dọc ló ra khỏi phong bì ở màn đầu.
     - calendar: ảnh dọc cạnh lịch tháng (thay cho ô ngày lớn).
     - bride, groom: ảnh chân dung cô dâu, chú rể trong phần lời mời (cần đủ cả hai mới hiện). */
  photos: { envelope: ["", ""], calendar: "", bride: "", groom: "" },

  // Câu trích ngắn dưới tên hai người (xuống dòng bằng \n). Để "" nếu không dùng.
  quote: "",

  // Chữ lồng trên con dấu phong bì. Để "" thì tự lấy chữ cái đầu của hai tên, ví dụ "H L".
  monogram: "",

  closing: "Rất hân hạnh được đón tiếp!"
};
