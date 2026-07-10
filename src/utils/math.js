// src/utils/math.js

/**
 * Nội suy tuyến tính (Linear Interpolation)
 * Trả về giá trị nằm giữa start và end dựa trên hằng số t (0 -> 1)
 */
export const lerp = (start, end, t) => {
  return start * (1 - t) + end * t;
};

/**
 * Tạo số ngẫu nhiên trong một khoảng
 */
export const randomRange = (min, max) => {
  return Math.random() * (max - min) + min;
};

/**
 * Tính toán tọa độ cầu (Spherical to Cartesian) 
 * Dùng cho việc xếp ảnh thành hình quả cầu
 */
export const sphericalToCartesian = (radius, polar, azimuthal) => {
  const x = radius * Math.sin(polar) * Math.cos(azimuthal);
  const y = radius * Math.cos(polar);
  const z = radius * Math.sin(polar) * Math.sin(azimuthal);
  return { x, y, z };
};