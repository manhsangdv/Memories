// src/data/photos.js
export const photos = Array.from({ length: 40 }, (_, index) => {
  const id = index + 1;
  // Format số thành chuỗi dạng 001, 002,... 040 để khớp với tên file asset
  const formattedId = String(id).padStart(3, '0');
  return {
    id: id,
    url: `/src/assets/images/${formattedId}.jpg`,
    title: `Memory #${formattedId}`,
    description: `Khoảnh khắc tuyệt vời ngày ấy.`
  };
});