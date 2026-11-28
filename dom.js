// 1. Đổi nội dung thẻ <div> khi di chuột vào / ra
function doiNoiDung() {
  document.getElementById("khung").innerHTML = "Mouse Event";
}
function traNoiDung() {
  document.getElementById("khung").innerHTML = "Hover Me";
}

// 2. Tăng kích thước hình ảnh 10% khi di chuột vào
function phongTo() {
  var anh = document.getElementById("anh");
  if (!anh.dataset.goc) {
    anh.dataset.goc = anh.width;   // lưu kích thước gốc
  }
  anh.width = anh.dataset.goc * 1.1;
}
function thuNho() {
  var anh = document.getElementById("anh");
  anh.width = anh.dataset.goc;
}

// 3. Hiển thị thông báo ngày giờ hiện tại khi nhấn button
function hienNgayGio() {
  var bay_gio = new Date();
  alert("Ngày giờ hiện tại: " + bay_gio.toLocaleString("vi-VN"));
}

// 4. Chuyển nội dung trong textbox sang chữ IN HOA
function inHoa() {
  var o_nhap = document.getElementById("o_nhap");
  o_nhap.value = o_nhap.value.toUpperCase();
}