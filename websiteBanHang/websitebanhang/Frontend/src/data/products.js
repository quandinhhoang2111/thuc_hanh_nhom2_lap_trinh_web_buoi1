// Giữ nguyên các import ảnh phone... (theo file bạn đã gửi)
import phoneImage1 from '../images/Iphone15.jpg';
import phoneImage2 from '../images/Iphone15Plus.jpg';
import phoneImage3 from '../images/Iphone15Promax.jpg';
import phoneImage4 from '../images/Iphone16.jpg';
import phoneImage5 from '../images/Iphone16Plus.jpg';
import phoneImage6 from '../images/Iphone16Promax.jpg';
import phoneImage7 from '../images/SamsungA365g.jpg';
import phoneImage8 from '../images/SamsungGalaxyZFlip6.jpg';
import phoneImage9 from '../images/SamsungS24Ultra.jpg';
import phoneImage10 from '../images/SamsungS25Plus.jpg';
import phoneImage11 from '../images/SamsungS25Ultra.jpg';
import phoneImage12 from '../images/SamsungZFold5.jpg';
import phoneImage13 from '../images/Xiaomi14.jpg';
import phoneImage14 from '../images/Xiaomi14TPro.jpg';
import phoneImage15 from '../images/XiaomiRedmiNote13Pro5g.jpg';
import phoneImage16 from '../images/XiaomiRedmiNote146Gb.webp';
import phoneImage17 from '../images/OppoFindN5.jpg';
import phoneImage18 from '../images/OppoFindX7.jpg';
import phoneImage19 from '../images/OppoReno10Pro.jpg';
import phoneImage20 from '../images/OppoReno125g.jpg';
import phoneImage21 from '../images/OppoReno13F5g.jpg';
import phoneImage22 from '../images/OppoReno14F5g.jpg';
import phoneImage23 from '../images/SamsungGalaxyA345g.jpg';
import phoneImage24 from '../images/SamsungGalaxyA355g.jpg';
import phoneImage25 from '../images/XiaomiReadmiNote13Pro.jpg';
import phoneImage26 from '../images/SamsungS24Plus.jpg';
import phoneImage27 from '../images/SamsungS22Ultra.jpg';
import phoneImage28 from '../images/Iphone13.jpg';
import phoneImage29 from '../images/Iphone13Pro.jpg';
import phoneImage30 from '../images/Iphone13Promax.jpg';

// Laptop (placeholder ảnh – thay dần bằng ảnh thật khi có)
import laptopImage1 from '../images/SamsungA365g.jpg';
const laptopImage2 = laptopImage1, laptopImage3 = laptopImage1, laptopImage4 = laptopImage1, laptopImage5 = laptopImage1;

export const phoneProducts = [
  { id: 1, name: "iPhone 15 Pro Max 256GB - Chính hãng VN/A", price: 29990000, oldPrice: 32990000, sold: "12k", image: phoneImage1, rating:5 },
  { id: 2, name: "iPhone 14 Pro 128GB - Chính hãng VN/A", price: 24990000, oldPrice: 27990000, sold: "9k", image: phoneImage2, rating:5 },
  { id: 3, name: "Samsung Galaxy S24 Ultra 256GB", price: 26990000, oldPrice: 30990000, sold: "7k", image: phoneImage3,rating:5 },
  { id: 4, name: "Samsung Galaxy S23 FE 128GB", price: 13990000, oldPrice: 15990000, sold: "4k", image: phoneImage4,rating:5 },
  { id: 5, name: "Xiaomi Redmi Note 13 Pro 256GB", price: 8990000, oldPrice: 9990000, sold: "6k", image: phoneImage5 ,rating:5},
  { id: 6, name: "Oppo Reno 11 5G 128GB", price: 10990000, oldPrice: 11990000, sold: "3k", image: phoneImage6 ,rating:4},
  { id: 7, name: "Vivo V29e 8GB/128GB", price: 7990000, oldPrice: 8990000, sold: "2k", image: phoneImage7,rating:4 },
  { id: 8, name: "Realme C55 6GB/128GB", price: 4990000, oldPrice: 5590000, sold: "5k", image: phoneImage8,rating:4 },
  { id: 9, name: "Nokia G42 5G 6GB/128GB", price: 4590000, oldPrice: 4990000, sold: "1k", image: phoneImage9 ,rating:4},
  { id: 10, name: "Asus ROG Phone 7 Ultimate 512GB", price: 26990000, oldPrice: 28990000, sold: "800", image: phoneImage10,rating:4 },
  { id: 11, name: "iPhone 13 128GB - Chính hãng VN/A", price: 15990000, oldPrice: 17990000, sold: "20k", image: phoneImage11,rating:3 },
  { id: 12, name: "iPhone 12 64GB - Chính hãng VN/A", price: 12990000, oldPrice: 14990000, sold: "18k", image: phoneImage12,rating:3 },
  { id: 13, name: "Samsung Galaxy A54 5G 256GB", price: 9990000, oldPrice: 10990000, sold: "10k", image: phoneImage13,rating:3 },
  { id: 14, name: "Samsung Galaxy Z Flip 5 256GB", price: 22990000, oldPrice: 25990000, sold: "4k", image: phoneImage14 ,rating:3},
  { id: 15, name: "Xiaomi 13T Pro 256GB", price: 15990000, oldPrice: 17990000, sold: "2k", image: phoneImage15,rating:3 },
  { id: 16, name: "Oppo A98 5G 256GB", price: 8990000, oldPrice: 9990000, sold: "6k", image: phoneImage16,rating:2 },
  { id: 17, name: "Vivo Y36 8GB/256GB", price: 6990000, oldPrice: 7990000, sold: "3k", image: phoneImage17,rating:2 },
  { id: 18, name: "Realme GT Neo 5 256GB", price: 12990000, oldPrice: 14990000, sold: "1.5k", image: phoneImage18,rating:2 },
  { id: 19, name: "Nokia X30 5G 8GB/256GB", price: 10990000, oldPrice: 11990000, sold: "2k", image: phoneImage19,rating:2 },
  { id: 20, name: "Asus Zenfone 10 128GB", price: 13990000, oldPrice: 15990000, sold: "1k", image: phoneImage20,rating:2 },
];

export const laptopProducts = [
{ id: 21, name: "MacBook Air M2 13-inch 256GB", price: 27990000, oldPrice: 30990000, sold: "6k", image: "",rating:5 },
  { id: 22, name: "MacBook Pro 14-inch M3 512GB", price: 43990000, oldPrice: 46990000, sold: "2k", image: "",rating:5 },
  { id: 23, name: "Dell XPS 13 Plus 9320 16GB/512GB", price: 36990000, oldPrice: 39990000, sold: "1.5k", image: "",rating:5 },
  { id: 24, name: "Dell Inspiron 15 3520 i5 1235U", price: 15990000, oldPrice: 17990000, sold: "5k", image: "" ,rating:5},
  { id: 25, name: "Asus TUF Gaming F15 FX507", price: 22990000, oldPrice: 24990000, sold: "3k", image: "",rating:5 },
  { id: 26, name: "Asus Vivobook 14 OLED A1405", price: 13990000, oldPrice: 15990000, sold: "7k", image: "",rating:4 },
  { id: 27, name: "HP Pavilion 15 EG2082TU i5", price: 16990000, oldPrice: 18990000, sold: "4k", image: "" ,rating:4},
  { id: 28, name: "HP Omen 16 2023 i7 RTX 4060", price: 37990000, oldPrice: 40990000, sold: "1.2k", image: "" ,rating:4},
  { id: 29, name: "Lenovo Ideapad 5 Pro 16ARH7", price: 18990000, oldPrice: 20990000, sold: "3.5k", image: "",rating:4 },
  { id: 30, name: "Lenovo Legion 5 Pro 16ACH6", price: 31990000, oldPrice: 34990000, sold: "2k", image: "" ,rating:4},
  { id: 31, name: "Acer Nitro 5 2023 i7 RTX 4050", price: 25990000, oldPrice: 27990000, sold: "2.8k", image: "",rating:3 },
  { id: 32, name: "Acer Swift 3 OLED 14-inch", price: 15990000, oldPrice: 17990000, sold: "6k", image: "" ,rating:3},
  { id: 33, name: "MSI Katana 15 B13VFK i7 RTX 4060", price: 28990000, oldPrice: 31990000, sold: "1.7k", image: "" ,rating:3},
  { id: 34, name: "MSI Modern 14 C12M i5 1235U", price: 13990000, oldPrice: 15990000, sold: "3k", image: "" ,rating:3},
  { id: 35, name: "Huawei Matebook D15 i5 2023", price: 13990000, oldPrice: 15990000, sold: "4k", image: "",rating:3 },
  { id: 36, name: "Huawei Matebook X Pro 2023", price: 38990000, oldPrice: 41990000, sold: "900", image: "",rating:2 },
  { id: 37, name: "Gigabyte G5 2023 i5 RTX 4050", price: 23990000, oldPrice: 25990000, sold: "1.3k", image: "" ,rating:2},
  { id: 38, name: "Gigabyte Aorus 15X i7 RTX 4070", price: 42990000, oldPrice: 45990000, sold: "600", image: "",rating:2 },
  { id: 39, name: "Razer Blade 15 2023 i7 RTX 4080", price: 54990000, oldPrice: 58990000, sold: "400", image: "",rating:2 },
  { id: 40, name: "Samsung Galaxy Book3 Pro 360", price: 37990000, oldPrice: 39990000, sold: "1k", image: "",rating:2 },
];
