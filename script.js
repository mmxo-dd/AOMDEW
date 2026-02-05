// ==========================================
// 1. ตัวแปร Global และข้อมูลตั้งต้น
// ==========================================
let currentUser = null;
let cart = [];
let currentLanguage = 'th';
let isDarkMode = false;
let currentCategory = 'all';
let currentStaffSection = 'orders';
let orderFilterStatus = 'all';
let historyFilterStatus = 'all';

// ข้อมูลหมวดหมู่ (สำหรับ Modal)
const categoryData = [
    { id: 'อุปกรณ์การเรียน', icon: '✏️', nameTh: 'อุปกรณ์การเรียน', nameEn: 'Learning Tools' },
    { id: 'กระดาษและสมุด', icon: '📚', nameTh: 'กระดาษและสมุด', nameEn: 'Paper & Notebooks' },
    { id: 'ชุดเครื่องแต่งกาย', icon: '👕', nameTh: 'ชุดเครื่องแต่งกาย', nameEn: 'Uniforms' },
    { id: 'ของใช้ส่วนตัว', icon: '🧼', nameTh: 'ของใช้ส่วนตัว', nameEn: 'Personal Items' },
    { id: 'ขนมหวาน/เบเกอรี่', icon: '🧁', nameTh: 'ขนมหวาน/เบเกอรี่', nameEn: 'Sweets & Bakery' },
    { id: 'ขนมขบเคี้ยว', icon: '🍟', nameTh: 'ขนมขบเคี้ยว', nameEn: 'Snacks' },
    { id: 'เครื่องดื่ม', icon: '🥤', nameTh: 'เครื่องดื่ม', nameEn: 'Beverages' },
    { id: 'ไอศครีม', icon: '🍦', nameTh: 'ไอศครีม', nameEn: 'Ice Cream' },
    { id: 'อาหาร', icon: '🍛', nameTh: 'อาหาร', nameEn: 'Food' }
];

// ข้อมูลสินค้า (จากไฟล์ตัวแปรทั่วไป2.txt ครบถ้วน)
const products = [
    // อุปกรณ์การเรียน
    { id: 242, name: { th: "ปากกาน้ำเงิน Camry Shine 525", en: "Camry Shine 525 Blue Ballpoint Pen" }, price: 10, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน1.jpg", stock: 120 },
    { id: 244, name: { th: "ปากกาลูกลื่น 0.5มม. น้ำเงิน", en: "Blue Ballpoint Pen 0.5mm" }, price: 10, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน2.webp", stock: 150 },
    { id: 245, name: { th: "ปากกาลูกลื่น 0.5มม. น้ำเงิน", en: "Blue Ballpoint Pen 0.5mm" }, price: 10, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน3.webp", stock: 60 },
    { id: 246, name: { th: "ปากกาลูกลื่น 0.5มม. น้ำเงิน", en: "Blue Ballpoint Pen 0.5mm" }, price: 10, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน4.webp", stock: 110 },
    { id: 247, name: { th: "ปากกาลูกลื่น 0.5มม. น้ำเงิน", en: "Blue Ballpoint Pen 0.5mm" }, price: 10, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน5.webp", stock: 95 },
    { id: 248, name: { th: "ปากกาลูกลื่น 0.5มม. น้ำเงิน", en: "Blue Ballpoint Pen 0.5mm" }, price: 10, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน6.webp", stock: 130 },
    { id: 249, name: { th: "ปากกาลูกลื่น 0.7มม. น้ำเงิน", en: "Blue Ballpoint Pen 0.7mm" }, price: 10, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน7.webp", stock: 70 },
    { id: 250, name: { th: "ปากกาลูกลื่น 0.7มม. น้ำเงิน", en: "Blue Ballpoint Pen 0.7mm" }, price: 10, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน8.webp", stock: 140 },
    { id: 251, name: { th: "ปากกาลูกลื่น 0.5 มม. แดง", en: "Red Ballpoint Pen 0.5mm" }, price: 5, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน9.webp", stock: 55 },
    { id: 252, name: { th: "ปากกาลูกลื่น 0.7 มม. แดง", en: "Red Ballpoint Pen 0.7mm" }, price: 5, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน10.webp", stock: 100 },
    { id: 253, name: { th: "ปากกาลูกลื่น 0.7 มม. แดง", en: "Red Ballpoint Pen 0.7mm" }, price: 5, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน11.webp", stock: 80 },
    { id: 254, name: { th: "ยางลบ", en: "Eraser" }, price: 6, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน12.webp", stock: 125 },
    { id: 255, name: { th: "ปากกาลูกลื่น 0.5 มม. ดำ", en: "Black Ballpoint Pen 0.5mm" }, price: 10, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน13.webp", stock: 90 },
    { id: 256, name: { th: "ไส้ดินสอ HB 0.5 มม.", en: "HB Pencil Lead 0.5mm" }, price: 15, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน14.webp", stock: 115 },
    { id: 257, name: { th: "QUANTUM ไส้ดินสอกด รุ่น Q300 ขนาด 2B", en: "QUANTUM Mechanical Pencil Lead Q300 2B" }, price: 15, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน15.webp", stock: 65 },
    { id: 258, name: { th: "ยางลบ", en: "Eraser" }, price: 15, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน16.webp", stock: 105 },
    { id: 259, name: { th: "กาวแท่ง สีขาว", en: "White Glue Stick" }, price: 25, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน17.webp", stock: 75 },
    { id: 260, name: { th: "ปากกามาร์คเกอร์ ดำ", en: "Black Marker Pen" }, price: 25, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน18.webp", stock: 135 },
    { id: 261, name: { th: "เทปลบคำผิด ONE CR-K25 5มม.x8ม.", en: "ONE CR-K25 Correction Tape 5mm x 8m" }, price: 30, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน19.webp", stock: 50 },
    { id: 262, name: { th: "เทปลบคำผิด ONE CR-K25 5มม.x8ม.", en: "ONE CR-K25 Correction Tape 5mm x 8m" }, price: 30, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน20.webp", stock: 100 },
    { id: 263, name: { th: "กบเหลาดินสอ 2 รู เบอร์ 8", en: "2-Hole Pencil Sharpener No.8" }, price: 20, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน21.webp", stock: 100 },
    { id: 264, name: { th: "ปากกาลบคำผิด สีน้ำเงิน ขนาด 4.2 มล", en: "Blue Correction Pen 4.2ml" }, price: 20, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน22.webp", stock: 100 },
    { id: 265, name: { th: "น้ำยาลบคำผิด 7 มล.", en: "Correction Fluid 7ml" }, price: 30, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน23.webp", stock: 100 },
    { id: 266, name: { th: "ปากกาลบคำผิด 4 มล.", en: "Correction Pen 4ml" }, price: 20, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน24.webp", stock: 100 },
    { id: 267, name: { th: "ปากกาลบคำผิด ตราช้าง น้ำเงิน 12 มล.", en: "Elephant Correction Pen Blue 12ml" }, price: 30, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน25.webp", stock: 100 },
    { id: 268, name: { th: "ไม้บรรทัดฟุตเหล็ก ขนาด 6 นิ้ว", en: "Stainless Steel Ruler 6 inch" }, price: 25, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน26.webp", stock: 100 },
    { id: 269, name: { th: "ไม้บรรทัดพลาสติก 12 นิ้ว", en: "Plastic Ruler 12 inch" }, price: 10, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน27.webp", stock: 100 },
    { id: 270, name: { th: "มีดคัดเตอร์", en: "Cutter Knife" }, price: 42, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน28.webp", stock: 100 },
    { id: 271, name: { th: "เครื่องเย็บกระดาษพร้อมลวดเย็บ", en: "Stapler with Staples Set" }, price: 55, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน29.webp", stock: 100 },
    { id: 272, name: { th: "คลิปดำ 25 มม.", en: "Black Binder Clip 25mm" }, price: 5, category: "อุปกรณ์การเรียน", image: "assets/images/products/เรียน30.webp", stock: 100 },
    
    // กระดาษและสมุด
    { id: 273, name: { th: "กระดาษถ่ายเอกสาร A4 80 แกรม สีขาว 1 แผ่น", en: "A4 Copy Paper 80gsm White (1 sheet)" }, price: 1, category: "กระดาษและสมุด", image: "assets/images/products/ดาษ1.webp", stock: 120 },
    { id: 274, name: { th: "กระดาษสีถ่ายเอกสาร A4 80 แกรม สีเหลือง 1แผ่น", en: "A4 Colored Copy Paper 80gsm Yellow (1 sheet)" }, price: 2, category: "กระดาษและสมุด", image: "assets/images/products/ดาษ2.webp", stock: 90 },
    { id: 275, name: { th: "กระดาษสีถ่ายเอกสาร A4 80 แกรม ชมพู 1แผ่น", en: "A4 Colored Copy Paper 80gsm Pink (1 sheet)" }, price: 2, category: "กระดาษและสมุด", image: "assets/images/products/ดาษ3.webp", stock: 70 },
    { id: 276, name: { th: "กระดาษสีถ่ายเอกสาร A4 80 แกรม สีเขียวเข้ม 1แผ่น", en: "A4 Colored Copy Paper 80gsm Dark Green (1 sheet)" }, price: 2, category: "กระดาษและสมุด", image: "assets/images/products/ดาษ4.webp", stock: 100 },
    { id: 277, name: { th: "กระดาษสีถ่ายเอกสาร A4 80 แกรม สีเขียวอ่อน 1แผ่น", en: "A4 Colored Copy Paper 80gsm Light Green (1 sheet)" }, price: 2, category: "กระดาษและสมุด", image: "assets/images/products/ดาษ5.webp", stock: 100 },
    { id: 278, name: { th: "กระดาษสีถ่ายเอกสาร A4 80 แกรม สีชมพูเข้ม 1แผ่น", en: "A4 Colored Copy Paper 80gsm Dark Pink (1 sheet)" }, price: 2, category: "กระดาษและสมุด", image: "assets/images/products/ดาษ6.webp", stock: 100 },
    { id: 279, name: { th: "กระดาษสีถ่ายเอกสาร A4 80 แกรม สีฟ้าเข้ม 1แผ่น", en: "A4 Colored Copy Paper 80gsm Dark Blue (1 sheet)" }, price: 2, category: "กระดาษและสมุด", image: "assets/images/products/ดาษ7.webp", stock: 100 },
    { id: 280, name: { th: "กระดาษสีถ่ายเอกสาร A4 80 แกรม สีฟ้าน้ำทะเล 1แผ่น", en: "A4 Colored Copy Paper 80gsm Ocean Blue (1 sheet)" }, price: 2, category: "กระดาษและสมุด", image: "assets/images/products/ดาษ8.webp", stock: 100 },
    { id: 281, name: { th: "กระดาษสีถ่ายเอกสาร A4 80 แกรม สีฟ้าอ่อน 1แผ่น", en: "A4 Colored Copy Paper 80gsm Light Blue (1 sheet)" }, price: 2, category: "กระดาษและสมุด", image: "assets/images/products/ดาษ9.webp", stock: 100 },
    { id: 282, name: { th: "กระดาษสีถ่ายเอกสาร A4 80 แกรม สีเหลืองเข้ม 1แผ่น", en: "A4 Colored Copy Paper 80gsm Dark Yellow (1 sheet)" }, price: 2, category: "กระดาษและสมุด", image: "assets/images/products/ดาษ10.webp", stock: 100 },
    { id: 283, name: { th: "กระดาษสีถ่ายเอกสาร A4 80 แกรม สีม่วงเข้ม 1แผ่น", en: "A4 Colored Copy Paper 80gsm Dark Purple (1 sheet)" }, price: 2, category: "กระดาษและสมุด", image: "assets/images/products/ดาษ11.webp", stock: 100 },
    { id: 284, name: { th: "กระดาษสีถ่ายเอกสาร A4 80 แกรม สีครีม 1แผ่น", en: "A4 Colored Copy Paper 80gsm Cream (1 sheet)" }, price: 2, category: "กระดาษและสมุด", image: "assets/images/products/ดาษ12.webp", stock: 100 },
    { id: 285, name: { th: "กระดาษสีถ่ายเอกสาร A4 80 แกรม สีม่วงอ่อน 1แผ่น", en: "A4 Colored Copy Paper 80gsm Light Purple (1 sheet)" }, price: 2, category: "กระดาษและสมุด", image: "assets/images/products/ดาษ13.webp", stock: 100 },
    { id: 286, name: { th: "กระดาษสีถ่ายเอกสาร A4 80 แกรม สีเขียวหยก 1แผ่น", en: "A4 Colored Copy Paper 80gsm Jade Green (1 sheet)" }, price: 2, category: "กระดาษและสมุด", image: "assets/images/products/ดาษ14.webp", stock: 100 },
    { id: 287, name: { th: "แผ่นพลาสติกทำปก A4 ใส", en: "Clear Plastic Report Cover A4" }, price: 5, category: "กระดาษและสมุด", image: "assets/images/products/ดาษ15.webp", stock: 100 },
    { id: 288, name: { th: "กระดาษวาดเขียน ผิวหยาบ 200g. A4 1แผ่น", en: "Rough Texture Drawing Paper 200gsm A4 (1 sheet)" }, price: 5, category: "กระดาษและสมุด", image: "assets/images/products/ดาษ16.webp", stock: 100 },

    // ชุดเครื่องแต่งกาย
    { id: 289, name: { th: "ถุงเท้า ขาวพื้นเทา", en: "White Socks with Grey Sole" }, price: 40, category: "ชุดเครื่องแต่งกาย", image: "assets/images/products/ชุด1.jpg", stock: 100 },
    { id: 290, name: { th: "ถุงเท้า สีกากี", en: "Khaki Socks" }, price: 40, category: "ชุดเครื่องแต่งกาย", image: "assets/images/products/ชุด2.jpg", stock: 100 },
    { id: 291, name: { th: "ถุงเท้า ขาวพื้นเทากันลื่น ลายการ์ตูน", en: "White Anti-Slip Cartoon Socks with Grey Sole" }, price: 40, category: "ชุดเครื่องแต่งกาย", image: "assets/images/products/ชุด3.jpg", stock: 100 },
    { id: 292, name: { th: "ถุงเท้า ขาวพื้นเทา", en: "White Socks with Grey Sole" }, price: 40, category: "ชุดเครื่องแต่งกาย", image: "assets/images/products/ชุด4.jpg", stock: 100 },
    
    // ขนมหวาน/เบเกอรี่
    { id: 123, name: { th: "คูก้า ลูกอมรสนม", en: "Cougar Milk Candy" }, price: 10, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน12.jpg", stock: 100 },
    { id: 124, name: { th: "ฟิชเชอร์แมนส์เฟรนด์ ลูกอมชูการ์ฟรีกลิ่นมิกซ์เบอร์รี่", en: "Fisherman's Friend Sugar Free Mixed Berries" }, price: 40, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน13.jpg", stock: 150 },
    { id: 125, name: { th: "ฟิชเชอร์แมนส์เฟรนด์ ลูกอมชูการ์ฟรีกลิ่นซิตรัส", en: "Fisherman's Friend Sugar Free Citrus" }, price: 40, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน14.jpg", stock: 120 },
    { id: 126, name: { th: "ฟิชเชอร์แมนส์เฟรนด์ ลูกอมชูการ์ฟรีกลิ่นสเปียร์มินท์", en: "Fisherman's Friend Sugar Free Spearmint" }, price: 40, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน15.jpg", stock: 80 },
    { id: 127, name: { th: "ฟิชเชอร์แมนส์เฟรนด์ ลูกอมชูการ์ฟรีกลิ่นเชอร์รี่", en: "Fisherman's Friend Sugar Free Cherry" }, price: 40, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน16.jpg", stock: 100 },
    { id: 128, name: { th: "ฟิชเชอร์แมนส์เฟรนด์ ลูกอมชูการ์ฟรีกลิ่นแบล็คเคอร์แรนท์", en: "Fisherman's Friend Sugar Free Blackcurrant" }, price: 40, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน17.jpg", stock: 150 },
    { id: 129, name: { th: "เมนทอส ลูกอมรสมินต์ ซิปล็อค", en: "Mentos Mint Candy Ziplock" }, price: 15, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน18.jpg", stock: 120 },
    { id: 130, name: { th: "โอเล่ ซุปเปอร์ซาวร์ลูกอมกลิ่นเลม่อน", en: "Ole Super Sour Lemon Candy" }, price: 10, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน19.jpg", stock: 80 },
    { id: 131, name: { th: "โอเล่ ซุปเปอร์ซาวร์ลูกอมกลิ่นกีวี่แอปเปิ้ล", en: "Ole Super Sour Kiwi Apple Candy" }, price: 10, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน20.jpg", stock: 100 },
    { id: 132, name: { th: "ซูกัส จัมโบ้ ลูกอมรสส้มแบบแท่ง", en: "Sugus Jumbo Orange Candy Stick" }, price: 15, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน21.jpg", stock: 150 },
    { id: 133, name: { th: "ซูกัส จัมโบ้ ลูกอมรสแอปเปิลแบบแท่ง", en: "Sugus Jumbo Apple Candy Stick" }, price: 15, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน22.jpg", stock: 120 },
    { id: 134, name: { th: "ซูกัส จัมโบ้ ลูกอมรสแบล็กเคอร์แรนต์แบบแท่ง", en: "Sugus Jumbo Blackcurrant Candy Stick" }, price: 15, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน23.jpg", stock: 80 },
    { id: 135, name: { th: "ซูกัส จัมโบ้ ลูกอมรสราสเบอร์รี่แบบแท่ง", en: "Sugus Jumbo Raspberry Candy Stick" }, price: 15, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน24.jpg", stock: 100 },
    { id: 136, name: { th: "ฮอลล์ ชิวส์ ลูกอมเคี้ยวหนึบกลิ่นแตงโม", en: "Halls Chews Watermelon Flavor" }, price: 15, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน25.jpg", stock: 150 },
    { id: 137, name: { th: "ฮอลล์ ชิวส์ ลูกอมเคี้ยวหนึบกลิ่นมินต์", en: "Halls Chews Mint Flavor" }, price: 15, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน26.jpg", stock: 120 },
    { id: 138, name: { th: "โมรินากะ ไฮ-ชิว ลูกอมเคี้ยวหนึบรสสตรอเบอรี่", en: "Morinaga Hi-Chew Strawberry Flavor" }, price: 15, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน27.jpg", stock: 80 },
    { id: 139, name: { th: "โมรินากะ ไฮ-ชิว ลูกอมเคี้ยวหนึบรสองุ่น แบบแท่ง", en: "Morinaga Hi-Chew Grape Flavor Stick" }, price: 15, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน28.jpg", stock: 100 },
    { id: 140, name: { th: "โมรินากะ ไฮ-ชิว ลูกอมเคี้ยวหนึบรสโคล่า แบบแท่ง", en: "Morinaga Hi-Chew Cola Flavor Stick" }, price: 15, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน29.jpg", stock: 150 },
    { id: 141, name: { th: "จูปาจุ๊ปส์ รสโคล่า", en: "Chupa Chups Cola Flavor" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน30.jpg", stock: 120 },
    { id: 142, name: { th: "จูปาจุ๊ปส์ กลิ่นสตอเบอร์รี่", en: "Chupa Chups Strawberry Flavor" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน31.jpg", stock: 80 },
    { id: 143, name: { th: "เมนทอส ลูกอมฟิลลิ่งเบอร์รี่กู๊ดแท่ง", en: "Mentos Berry Good Flavor Stick" }, price: 10, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน32.jpg", stock: 100 },
    { id: 144, name: { th: "กูลิโกะ แอลฟี่รสช็อกโกแลตผสมถั่วลิสง", en: "Glico Alfie Chocolate with Peanut" }, price: 12, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน33.jpg", stock: 150 },
    { id: 145, name: { th: "กูลิโกะ แอลฟี่ทูโทนรสมิลค์สตรอเบอร์รี่", en: "Glico Alfie Two-Tone Milk Strawberry" }, price: 12, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน34.jpg", stock: 120 },
    { id: 146, name: { th: "กูลิโกะ แอลฟี่รสช็อกโกแลต", en: "Glico Alfie Chocolate Flavor" }, price: 12, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน35.jpg", stock: 80 },
    { id: 147, name: { th: "กูลิโกะ แอลฟี่รสคุกกี้แอนด์ครีม", en: "Glico Alfie Cookies & Cream" }, price: 12, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน36.jpg", stock: 100 },
    { id: 148, name: { th: "โกช็อกโก้ โรล เวเฟอร์สติ๊กสอดไส้ครีมช็อกโกแลต", en: "Go Choco Roll Chocolate Wafer Stick" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน37.jpg", stock: 150 },
    { id: 149, name: { th: "เบงเบง เวเฟอร์รสช็อกโกแลต", en: "Beng Beng Chocolate Wafer" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน38.jpg", stock: 120 },
    { id: 150, name: { th: "คาลพา เวเฟอร์ช็อกโกแลตและมะพร้าว", en: "Calpa Chocolate and Coconut Wafer" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน39.jpg", stock: 80 },
    { id: 151, name: { th: "ทิวลี่ คลาสสิค เวเฟอร์สอดไส้ครีมรสช็อกโกแลต", en: "Tivoli Classic Chocolate Wafer" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน40.jpg", stock: 100 },
    { id: 152, name: { th: "ทิวลี่ทวินจัมโบ้ เวเฟอร์สอดไส้ครีมรสนมเคลือบครีมรสนม", en: "Tivoli Twin Jumbo Milk Wafer" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน41.jpg", stock: 150 },
    { id: 153, name: { th: "ทิวลี่ทวินจัมโบ้ เวเฟอร์สอดไส้ครีมเคลือบช็อกโกแลต", en: "Tivoli Twin Jumbo Chocolate Wafer" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน42.jpg", stock: 120 },
    { id: 154, name: { th: "ทิวลี่ทวินจัมโบ้ เวเฟอร์สอดไส้ครีมกลิ่นวานิลลาเคลือบช็อกโกแลต", en: "Tivoli Twin Jumbo Vanilla Chocolate Wafer" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน43.jpg", stock: 80 },
    { id: 155, name: { th: "ทิวลี่ คลาสสิค เวเฟอร์สอดไส้ครีมกลิ่นวานิลลา", en: "Tivoli Classic Vanilla Wafer" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน44.jpg", stock: 100 },
    { id: 156, name: { th: "ทิวลี่ทวินจัมโบ้ เวเฟอร์สอดไส้แยมกลิ่นสตรอเบอร์รี่", en: "Tivoli Twin Jumbo Strawberry Wafer" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน45.jpg", stock: 150 },
    { id: 157, name: { th: "โลซาน เวเฟอร์สอดไส้ครีมรสนม", en: "Lausanne Milk Cream Wafer" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน46.jpg", stock: 120 },
    { id: 158, name: { th: "โลซาน ทูโทน เวเฟอร์สอดไส้ครีมกลิ่นส้มและคัสตาร์ด", en: "Lausanne Two-Tone Orange & Custard Wafer" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน47.jpg", stock: 80 },
    { id: 159, name: { th: "โลซาน ทูโทน เวเฟอร์สอดไส้ครีมกลิ่นมะพร้าวและใบเตย", en: "Lausanne Two-Tone Coconut & Pandan Wafer" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน48.jpg", stock: 100 },
    { id: 160, name: { th: "ทิวลี่ เวเฟอร์สอดไส้โอวัลตินช็อกมอลต์และเฟลค", en: "Tivoli Ovaltine Choco Malt Wafer" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน49.jpg", stock: 150 },
    { id: 161, name: { th: "เจอรี เวเฟอร์โรลสอดไส้ช็อกโกแลตเคลือบคาราเมล", en: "Gery Wafer Roll Chocolate Caramel" }, price: 6, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน50.jpg", stock: 120 },
    { id: 162, name: { th: "เจอรี เวเฟอร์โรลสอดไส้ครีมนมกลิ่นวานิลลาเคลือบคาราเมล", en: "Gery Wafer Roll Vanilla Milk Caramel" }, price: 6, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน51.jpg", stock: 80 },
    { id: 163, name: { th: "ซุปเปอร์สตาร์ เวเฟอร์รสช็อกโกแลต", en: "Superstar Chocolate Wafer" }, price: 6, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน52.jpg", stock: 100 },
    { id: 164, name: { th: "อาร์นอตส์ สติ๊กโก้ฟิงเกอร์ เวเฟอร์ช็อกโกแลต / 1ชิ้น", en: "Arnott's Stix Finger Chocolate Wafer" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน53.jpg", stock: 150 },
    { id: 165, name: { th: "ฟันโอ คุกกี้แซนวิชรสช็อกโกแลตสอดไส้ครีมกลิ่นวานิลลา", en: "Fun-O Chocolate Cookies Vanilla Cream" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน54.jpg", stock: 120 },
    { id: 166, name: { th: "ฟันโอ คุกกี้แซนวิชรสช็อกโกแลตสอดไส้ครีมช็อกโกแลต", en: "Fun-O Chocolate Cookies Chocolate Cream" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน55.jpg", stock: 80 },
    { id: 167, name: { th: "ฟันโอ คุกกี้แซนวิชรสช็อกโกแลตสอดไส้ครีมรสคุกกี้และครีม ", en: "Fun-O Chocolate Cookies Cookies & Cream" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน56.jpg", stock: 100 },
    { id: 168, name: { th: "อาร์นอตส์ สติ๊กโก้ฟิงเกอร์ เวเฟอร์มิลค์วานิล / 1ชิ้น", en: "Arnott's Stix Finger Milk Vanilla Wafer" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน57.jpg", stock: 150 },
    { id: 169, name: { th: "ยูโร่ เค้กครีมใบเตย", en: "Euro Cake Pandan Cream" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน58.jpg", stock: 120 },
    { id: 170, name: { th: "ยูโร่ มาเบิ้ลเค้ก", en: "Euro Marble Cake" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน59.jpg", stock: 80 },
    { id: 171, name: { th: "ยูโร่ เค้กสตรอเบอร์รี่", en: "Euro Cake Strawberry" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน60.jpg", stock: 100 },
    { id: 172, name: { th: "ยูโร่ เค้กเมล่อน", en: "Euro Cake Melon" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน61.jpg", stock: 150 },
    { id: 173, name: { th: "อลิซเบเกอรี่ ทาร์ตสตรอว์เบอร์รี่", en: "Alice Bakery Strawberry Tart" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน62.jpg", stock: 120 },
    { id: 174, name: { th: "อลิซเบเกอรี่ ทาร์ตสับปะรด", en: "Alice Bakery Pineapple Tart" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน63.jpg", stock: 80 },
    { id: 175, name: { th: "โอเค ทิน บิสกิตแผ่นบาง รสช็อกโกแลต", en: "OK Thin Biscuit Chocolate Flavor" }, price: 10, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน64.jpg", stock: 100 },
    { id: 176, name: { th: "ทิวลี่นอตส์ รสช็อกโกแลต", en: "Tivoli Notts Chocolate Flavor" }, price: 10, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน65.jpg", stock: 150 },
    { id: 177, name: { th: "กูลิโกะป๊อกกี้ บิสกิตแท่งเคลือบรสสตรอเบอร์รี่", en: "Glico Pocky Strawberry Flavor" }, price: 10, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน66.jpg", stock: 120 },
    { id: 178, name: { th: "กูลิโกะป๊อกกี้ บิสกิตแท่งเคลือบรสช็อกโกแลต", en: "Glico Pocky Chocolate Flavor" }, price: 10, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน67.jpg", stock: 80 },
    { id: 179, name: { th: "ทิวลี่นอตส์ รสสตรอเบอร์รี่", en: "Tivoli Notts Strawberry Flavor" }, price: 10, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน68.jpg", stock: 100 },
    { id: 19, name: { th: "ยูปี้ กัมมี่ทวินเบอร์เกอร์", en: "Yupi Gummy Twin Burger" }, price: 5, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน1.jpg", stock: 150 },
    { id: 20, name: { th: "เดนทีน หมากฝรั่งกลิ่นสเปียร์มินต์ สติ๊ก", en: "Dentyne Spearmint Gum Stick" }, price: 10, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน2.jpg", stock: 120 },
    { id: 21, name: { th: "เดนทีน หมากฝรั่งกลิ่นบูลเบอรี่ สติ๊ก", en: "Dentyne Blueberry Gum Stick" }, price: 10, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน3.jpg", stock: 80 },
    { id: 22, name: { th: "ทอมมี่ ลูกอมเคี้ยวหนึบกลิ่นผลไม้", en: "Tommy Fruit Chewy Candy" }, price: 10, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน4.jpg", stock: 100 },
    { id: 116, name: { th: "ฟริทซี กัมมี่รสโคล่า", en: "Frit-C Cola Gummy" }, price: 10, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน5.jpg", stock: 150 },
    { id: 117, name: { th: "ลอตเต้ หมากฝรั่งรสบลูเบอร์รี่ สติ๊ก", en: "Lotte Blueberry Gum Stick" }, price: 10, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน6.jpg", stock: 120 },
    { id: 118, name: { th: "ลอตเต้ หมากฝรั่งรสสตรอเบอร์รี่ สติ๊ก", en: "Lotte Strawberry Gum Stick" }, price: 10, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน7.jpg", stock: 80 },
    { id: 119, name: { th: "ลอตเต้ หมากฝรั่งสติ๊กรสสเปียร์มินต์", en: "Lotte Spearmint Gum Stick" }, price: 10, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน8.jpg", stock: 100 },
    { id: 120, name: { th: "โกปิโก้ ลูกอมรสคาปูชิโน่", en: "Kopiko Cappuccino Candy" }, price: 10, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน9.jpg", stock: 150 },
    { id: 121, name: { th: "โกปิโก้ ลูกอมรสกาแฟ", en: "Kopiko Coffee Candy" }, price: 10, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน10.jpg", stock: 120 },
    { id: 122, name: { th: "ไดนาไมท์ ลูกอมมินต์สอดไส้ช็อกโกแลต", en: "Dynamite Mint Filled with Chocolate Candy" }, price: 10, category: "ขนมหวาน/เบเกอรี่", image: "assets/images/products/หวาน11.jpg", stock: 80 },

    // ขนมขบเคี้ยว
    { id: 23, name: { th: "เลย์ร็อค มันฝรั่งแผ่นหยักรสกุ้งเผาและน้ำจิ้มซีฟู้ด", en: "Lay's Rock Grilled Prawn and Seafood Sauce Flavor" }, price: 20, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม1.jpg", stock: 180 },
    { id: 24, name: { th: "เลย์ร็อค มันฝรั่งแผ่นหยักรสหมึกย่างฮอตชิลลี่", en: "Lay's Rock Grilled Squid Hot Chili Flavor" }, price: 20, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม2.jpg", stock: 150 },
    { id: 25, name: { th: "เลย์คลาสสิค มันฝรั่งแผ่นเรียบรสมันฝรั่งแท้", en: "Lay's Classic Rock Salt Flavor" }, price: 20, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม3.jpg", stock: 200 },
    { id: 26, name: { th: "เลย์ ร็อค รสพริกเกลือ แซ่บซี๊ด", en: "Lay's Rock Chili and Salt Flavor" }, price: 20, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม4.jpg", stock: 120 },
    { id: 77, name: { th: "เลย์ คลาสสิค รสมะนาว พริก จี๊ดจ๊าด", en: "Lay's Classic Chili Lime Flavor" }, price: 20, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม5.jpg", stock: 180 },
    { id: 78, name: { th: "เลย์แมกซ์XC โนริโอเวอร์โหลด", en: "Lay's Max XC Nori Overload Flavor" }, price: 20, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม6.jpg", stock: 150 },
    { id: 79, name: { th: "เลย์แมกซ์เอ็กซ์ครันช์ซาวครีมและหัวหอม", en: "Lay's Max X-Crunch Sour Cream and Onion Flavor" }, price: 20, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม7.jpg", stock: 200 },
    { id: 80, name: { th: "เลย์แมกซ์XC พริกปีศาจชิลลี่", en: "Lay's Max XC Ghost Pepper Flavor" }, price: 20, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม8.jpg", stock: 120 },
    { id: 81, name: { th: "เลย์คลาสสิคซาวครีมและหัวหอม", en: "Lay's Classic Sour Cream and Onion Flavor" }, price: 20, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม9.jpg", stock: 180 },
    { id: 82, name: { th: "เลย์ร็อค มันฝรั่งแผ่นหยักรสมันฝรั่งแท้", en: "Lay's Rock Original Flavor" }, price: 20, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม10.jpg", stock: 150 },
    { id: 83, name: { th: "เลย์ร็อค มันฝรั่งแผ่นหยักกลิ่นเอ๊กซ์ตร้าบาร์บีคิว", en: "Lay's Rock Extra BBQ Flavor" }, price: 20, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม11.jpg", stock: 200 },
    { id: 84, name: { th: "เลย์คลาสสิค มันฝรั่งแผ่นเรียบรสโนริสาหร่าย", en: "Lay's Classic Nori Seaweed Flavor" }, price: 20, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม12.jpg", stock: 120 },
    { id: 85, name: { th: "โดริโทส กลิ่นสไปซี่บาร์บีคิว", en: "Doritos Spicy BBQ Flavor" }, price: 20, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม13.jpg", stock: 180 },
    { id: 86, name: { th: "พีอาร์ ข้าวเกรียบ รสซาวครีมและหัวหอม", en: "P.R. Rice Crackers Sour Cream and Onion Flavor" }, price: 20, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม14.jpg", stock: 150 },
    { id: 87, name: { th: "โดริโทส รสนาโชชีส", en: "Doritos Nacho Cheese Flavor" }, price: 20, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม15.jpg", stock: 200 },
    { id: 88, name: { th: "โลตัสขนมขาไก่ทรงเครื่อง", en: "Lotus Fried Dough Stick Original Flavor" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม16.jpg", stock: 120 },
    { id: 89, name: { th: "โลตัสขนมน่องไก่รสบาร์บีคิวสาหร่าย", en: "Lotus Chicken Drumstick Nori BBQ Flavor" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม17.jpg", stock: 180 },
    { id: 90, name: { th: "โลตัสขนมน่องไก่รสแซ่บซี้ด", en: "Lotus Chicken Drumstick Zaab Zeed Flavor" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม18.jpg", stock: 150 },
    { id: 91, name: { th: "ตะวัน ข้าวเกรียบ รสหมึกสามรส", en: "Tawan Rice Cracker Spicy Sizzling Squid Flavor" }, price: 20, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม19.jpg", stock: 200 },
    { id: 92, name: { th: "ปาร์ตี้กลิ่นโรตีกล้วย", en: "Party Banana Roti Flavor" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม20.jpg", stock: 120 },
    { id: 98, name: { th: "ซันไบทส์ซาวครีมและหัวหอม", en: "Sunbites Sour Cream and Onion Flavor" }, price: 20, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม21.jpg", stock: 180 },
    { id: 94, name: { th: "โรลเลอร์โคสเตอร์ มินิ อัลติเมทชีส ", en: "Roller Coaster Mini Ultimate Cheese Flavor" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม23.jpg", stock: 150 },
    { id: 95, name: { th: "ฮานามิข้าวเกรียบกุ้งดั้งเดิม", en: "Hanami Prawn Crackers Original Flavor" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม22.jpg", stock: 200 },
    { id: 96, name: { th: "ไก่ย่างขนมทอดกรอบ ดั้งเดิม", en: "Kai Yang Fried Snack Original Flavor" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม24.jpg", stock: 180 },
    { id: 97, name: { th: "สแน็คแจ๊คถั่วลันเตาอบกรอบ รสดั้งเดิม", en: "Snack Jack Green Pea Snack Original Flavor" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม25.jpg", stock: 150 },
    { id: 98, name: { th: "แจ็กซ์มันฝรั่งแท่งซอสมะเขือเทศ", en: "Jaxx Potato French Fries with Tomato Sauce" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม26.jpg", stock: 200 },
    { id: 99, name: { th: "แคมปัสขนมอบกรอบเคลือบรสช๊อกโกแลต", en: "Campus Chocolate Coated Snack" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม27.jpg", stock: 120 },
    { id: 100, name: { th: "สแน็คแจ็ครสชิลลี่ซอส", en: "Snack Jack Chili Sauce Flavor" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม28.jpg", stock: 180 },
    { id: 101, name: { th: "ปูไทยขนมทอดกรอบปลาหมึก", en: "Poo Thai Fried Snack Squid Flavor" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม29.jpg", stock: 150 },
    { id: 102, name: { th: "ปูไทยขนมทอดกรอบ พริกไทยดำ", en: "Poo Thai Fried Snack Black Pepper Flavor" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม30.jpg", stock: 200 },
    { id: 103, name: { th: "ปาร์ตี้มันผสมทอดกรอบเคลือบคาราเมล", en: "Party Caramel Coated Sweet Potato Snack" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม31.jpg", stock: 120 },
    { id: 104, name: { th: "ปาร์ตี้ ครองแครง", en: "Party Krong Krang Flavor" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม32.jpg", stock: 180 },
    { id: 105, name: { th: "เบนโตะ ปลาหมึกอบ รสซีฟู้ดจัดจ้าน", en: "Bento Squid Seafood Snack" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม33.jpg", stock: 150 },
    { id: 106, name: { th: "เบนโตะ ปลาหมึกอบ รสเผ็ดร้อนจัดจ้าน", en: "Bento Squid Spicy Flavor" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม34.jpg", stock: 200 },
    { id: 107, name: { th: "ทาโร ปลาสวรรค์รสเข้มข้น", en: "Taro Fish Snack Intense Flavor" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม35.jpg", stock: 120 },
    { id: 108, name: { th: "ทาโร ไลท์ ปลาสวรรค์รสออริจินัล ลดโซเดียม 30%", en: "Taro Lite Fish Snack Original Low Sodium" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม36.jpg", stock: 180 },
    { id: 109, name: { th: "เบนโตะ ปลาเส้นรสซีอิ๊วญี่ปุ่น", en: "Bento Fish Strip Japanese Soy Sauce Flavor" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม37.jpg", stock: 150 },
    { id: 110, name: { th: "เบนโตะ ปลาหมึกอบ รสทรงเครื่อง", en: "Bento Squid Mixed Seasoning Flavor" }, price: 5, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม38.jpg", stock: 200 },
    { id: 111, name: { th: "เบนโตะ ปลาหมึกอบ รสปรุงรส", en: "Bento Squid Seasoned Flavor" }, price: 5, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม39.jpg", stock: 120 },
    { id: 112, name: { th: "เบนโตะ ปลาหมึกอบ รสน้ำพริกตำรับไทย", en: "Bento Squid Thai Chili Paste Flavor" }, price: 5, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม40.jpg", stock: 180 },
    { id: 113, name: { th: "เบนโตะ ปลาเส้นรสบาร์บีคิวทรงเครื่อง", en: "Bento Fish Strip BBQ Flavor" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม41.jpg", stock: 150 },
    { id: 114, name: { th: "โรลเลอร์โคสเตอร์ มันฝรั่งรูปวงรสชีสต้นตำรับ", en: "Roller Coaster Potato Ring Original Cheese Flavor" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม42.jpg", stock: 200 },
    { id: 115, name: { th: "โรลเลอร์โคสเตอร์ มันฝรั่งรูปวงรสหัวหอมทรง", en: "Roller Coaster Potato Ring Onion Flavor" }, price: 10, category: "ขนมขบเคี้ยว", image: "assets/images/products/ขนม43.jpg", stock: 120 },

    // เครื่องดื่ม
    { id: 184, name: { th: "แฟนต้า น้ำอัดลม น้ำแดง", en: "Fanta Strawberry" }, price: 12, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม1.webp", stock: 150 },
    { id: 185, name: { th: "แฟนต้า น้ำอัดลม น้ำเขียว", en: "Fanta Fruit Punch" }, price: 12, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม2.webp", stock: 120 },
    { id: 186, name: { th: "สไปรท์ น้ำอัดลม", en: "Sprite" }, price: 12, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม3.webp", stock: 80 },
    { id: 187, name: { th: "ชเวปส์ น้ำอัดลมมะนาวโซดา", en: "Schweppes Lime Soda" }, price: 18, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม4.webp", stock: 100 },
    { id: 188, name: { th: "ชเวปส์ น้ำอัดลมมะนาวโซดา สูตรไม่มีน้ำตาล", en: "Schweppes Lime Soda Zero Sugar" }, price: 18, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม5.webp", stock: 150 },
    { id: 189, name: { th: "สไปร์ท น้ำอัดลม สูตรไม่มีน้ำตาล", en: "Sprite Zero Sugar" }, price: 18, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม6.webp", stock: 120 },
    { id: 190, name: { th: "แฟนต้า กลิ่นลิ้นจี่", en: "Fanta Lychee" }, price: 18, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม7.webp", stock: 80 },
    { id: 191, name: { th: "สไปรท์ น้ำอัดลม", en: "Sprite Bottle" }, price: 18, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม8.webp", stock: 100 },
    { id: 192, name: { th: "แฟนต้า น้ำอัดลม น้ำแดง", en: "Fanta Strawberry Bottle" }, price: 18, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม9.webp", stock: 150 },
    { id: 193, name: { th: "แฟนต้า องุ่นป๊อบ น้ำหวานกลิ่นองุ่น", en: "Fanta Grape Pop" }, price: 18, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม10.webp", stock: 120 },
    { id: 194, name: { th: "แฟนต้า น้ำหวานกลิ่นส้ม", en: "Fanta Orange" }, price: 18, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม11.webp", stock: 80 },
    { id: 195, name: { th: "เป๊ปซี่ เครื่องดื่มอัดลม", en: "Pepsi" }, price: 18, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม12.webp", stock: 100 },
    { id: 196, name: { th: "เมจิ นมพาสเจอร์ไรส์ รสกาแฟ", en: "Meiji Coffee Flavored Milk" }, price: 15, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม13.webp", stock: 150 },
    { id: 197, name: { th: "เมจิ นมพาสเจอร์ไรส์ กลิ่นคาราเมล", en: "Meiji Caramel Flavored Milk" }, price: 15, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม14.webp", stock: 120 },
    { id: 198, name: { th: "เมจิ นมพาสเจอร์ไรส์ รสจืด", en: "Meiji Pasteurized Milk Plain" }, price: 15, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม15.webp", stock: 80 },
    { id: 199, name: { th: "นมตราหมี ยูเอชที รสจืด", en: "Bear Brand UHT Milk" }, price: 12, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม16.webp", stock: 100 },
    { id: 200, name: { th: "โอวัลติน ยูเอชที รสช็อกโกแลต", en: "Ovaltine UHT Chocolate" }, price: 12, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม17.webp", stock: 150 },
    { id: 201, name: { th: "ดีน่า นมถั่วเหลืองยูเอชที กาบา", en: "Dna Soy Milk UHT GABA" }, price: 10, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม18.webp", stock: 120 },
    { id: 202, name: { th: "แลคตาซอย รสช็อกโกแลต (กล่อง)", en: "Lactasoy Chocolate Box" }, price: 20, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม19.webp", stock: 80 },
    { id: 203, name: { th: "ดัชมิลล์ นมเปรี้ยว รสผลไม้รวม", en: "Dutch Mill Drinking Yogurt Mixed Fruit" }, price: 25, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม20.webp", stock: 100 },
    { id: 204, name: { th: "ดัชมิลล์ นมเปรี้ยว รสส้ม", en: "Dutch Mill Drinking Yogurt Orange" }, price: 25, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม21.webp", stock: 150 },
    { id: 205, name: { th: "ดัชมิลล์ นมเปรี้ยว รสแอปเปิ้ล", en: "Dutch Mill Drinking Yogurt Apple" }, price: 25, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม22.webp", stock: 120 },
    { id: 206, name: { th: "ดัชมิลล์ นมเปรี้ยว รสสตรอเบอร์รี่", en: "Dutch Mill Drinking Yogurt Strawberry" }, price: 25, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม23.webp", stock: 80 },
    { id: 207, name: { th: "แลคตาซอย นมถั่วเหลือง กลิ่นเมล่อน", en: "Lactasoy Soy Milk Melon" }, price: 10, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม24.webp", stock: 100 },
    { id: 208, name: { th: "แลคตาซอย นมถั่วเหลือง รสสตรอเบอร์รี่", en: "Lactasoy Soy Milk Strawberry" }, price: 10, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม25.webp", stock: 150 },
    { id: 209, name: { th: "น้ำองุ่น กาโตะ", en: "Kato Grape Juice" }, price: 10, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม26.webp", stock: 120 },
    { id: 210, name: { th: "น้ำส้ม กาโตะ", en: "Kato Orange Juice" }, price: 10, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม27.webp", stock: 80 },
    { id: 212, name: { th: "มิกกุ น้ำองุ่นขาว 20% กลิ่นองุ่นเคียวโฮและแบล็คเคอร์แรนต์ ผสมโยเกิร์ต สูตรไม่เติมน้ำตาลทราย", en: "Mikku Kyoho Grape & Blackcurrant Flavor" }, price: 10, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม29.webp", stock: 150 },
    { id: 213, name: { th: "มิคกุ กลิ่นลิ้นจี่และพีช ผสมโยเกิร์ต สูตรไม่เติมน้ำตาลทราย", en: "Mikku Lychee & Peach Flavor" }, price: 10, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม30.webp", stock: 120 },
    { id: 214, name: { th: "มิคกุ กลิ่นสตอเบอร์รี่", en: "Mikku Strawberry Flavor" }, price: 10, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม31.webp", stock: 80 },
    { id: 215, name: { th: "มิคกุ กลิ่นนมเปรี้ยวผสมโยเกิร์ต", en: "Mikku Original Yogurt Flavor" }, price: 10, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม32.webp", stock: 100 },
    { id: 216, name: { th: "กาโตะ น้ำลิ้นจี่ 25% ผสมวุ้นมะพร้าว", en: "Kato Lychee Juice 25% with Nata de Coco" }, price: 10, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม33.webp", stock: 150 },
    { id: 217, name: { th: "กาโตะ น้ำเมลอน 25% ผสมวุ้นมะพร้าว", en: "Kato Melon Juice 25% with Nata de Coco" }, price: 10, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม34.webp", stock: 120 },
    { id: 218, name: { th: "กาโตะ น้ำส้ม 25% ผสมวุ้นมะพร้าว", en: "Kato Orange Juice 25% with Nata de Coco" }, price: 10, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม35.webp", stock: 80 },
    { id: 219, name: { th: "มินิทเมด สแปลช น้ำผลไม้ รสส้ม", en: "Minute Maid Splash Orange Juice" }, price: 12, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม36.webp", stock: 100 },
    { id: 220, name: { th: "ดีโด้ น้ำแคนตาลูป", en: "DeeDo Cantaloupe Juice" }, price: 12, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม37.webp", stock: 150 },
    { id: 221, name: { th: "ดีโด้ น้ำส้มสายน้ำผึ้ง", en: "DeeDo Sai Nam Phueng Orange Juice" }, price: 12, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม38.webp", stock: 120 },
    { id: 222, name: { th: "ดีโด้ น้ำลิ้นจี่ 20% กลิ่นลิ้นจี่จักรพรรดิ์ ผสมวิตามิน", en: "DeeDo Lychee Juice 20% Emperor Lychee Scent with Vitamins" }, price: 12, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม39.webp", stock: 80 },
    { id: 223, name: { th: "ดีโด้ น้ำส้ม", en: "DeeDo Orange Juice" }, price: 12, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม40.webp", stock: 100 },
    { id: 224, name: { th: "ดีโด้ น้ำสับปะรด", en: "DeeDo Pineapple Juice" }, price: 12, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม41.webp", stock: 150 },
    { id: 225, name: { th: "ดีโด้ น้ำสตรอว์เบอร์รี่", en: "DeeDo Strawberry Juice" }, price: 12, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม42.webp", stock: 120 },
    { id: 226, name: { th: "โออิชิ ชาคูลล์ซ่า ชาเขียวโซดา กลิ่นฮันนี่เลม่อน", en: "Oishi Chakulza Green Tea Soda Honey Lemon" }, price: 15, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม43.webp", stock: 80 },
    { id: 228, name: { th: "โออิชิ กรีนที กลิ่นพีช", en: "Oishi Green Tea Peach Flavor" }, price: 20, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม44.webp", stock: 150 },
    { id: 229, name: { th: "โออิชิ กรีนที รสข้าวญี่ปุ่น", en: "Oishi Green Tea Genmaicha Flavor" }, price: 20, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม45.webp", stock: 120 },
    { id: 230, name: { th: "โออิชิ กรีนที รสต้นตำรับ", en: "Oishi Green Tea Original Flavor" }, price: 20, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม46.webp", stock: 80 },
    { id: 231, name: { th: "โออิชิ กรีนที รสแตงโม", en: "Oishi Green Tea Watermelon Flavor" }, price: 20, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม47.webp", stock: 100 },
    { id: 232, name: { th: "โออิชิ กรีนที รสน้ำผึ้งผสมมะนาว", en: "Oishi Green Tea Honey Lemon Flavor" }, price: 20, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม48.webp", stock: 150 },
    { id: 233, name: { th: "โออิชิ กรีนที พลัส ซี กลิ่นองุ่นเคียวโฮ ผสมวุ้นมะพร้าว และวิตามินซี", en: "Oishi Green Tea Plus C Kyoho Grape with Nata de Coco & Vit C" }, price: 20, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม49.webp", stock: 120 },
    { id: 234, name: { th: "โออิชิ กรีนที ชาเขียว รสน้ำผึ้งผสมมะนาว", en: "Oishi Green Tea Honey Lemon (Small)" }, price: 10, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม50.webp", stock: 80 },
    { id: 235, name: { th: "โออิชิ กรีนที ชาเขียว รสต้นตำรับ", en: "Oishi Green Tea Original (Small)" }, price: 10, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม51.webp", stock: 100 },
    { id: 236, name: { th: "อิชิตัน ชาเขียว รสน้ำผึ้งผสมมะนาว", en: "Ichitan Green Tea Honey Lemon Flavor" }, price: 20, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม522.webp", stock: 150 },
    { id: 237, name: { th: "อิชิตัน ชาเขียว รสต้นตำรับ", en: "Ichitan Green Tea Original Flavor" }, price: 20, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม53.webp", stock: 120 },
    { id: 238, name: { th: "อิชิตัน ชาเขียว รสจมูกข้าว", en: "Ichitan Green Tea Genmai Flavor" }, price: 20, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม54.webp", stock: 80 },
    { id: 239, name: { th: "ทีพลัส ชาอู่หลง สูตรไม่มีน้ำตาล", en: "TEA+ Oolong Tea No Sugar" }, price: 25, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม55.webp", stock: 120 },
    { id: 240, name: { th: "ทีพลัส ชาอู่หลง สูตรกลมกล่อม", en: "TEA+ Oolong Tea Mellow Formula" }, price: 25, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม56.webp", stock: 80 },
    { id: 241, name: { th: "เพียวริคุ น้ำผลไม้รวม", en: "Puriku Mixed Fruit Juice" }, price: 25, category: "เครื่องดื่ม", image: "assets/images/products/ดื่ม57.webp", stock: 80 },

    // ไอศครีม
    { id: 31, name: { th: "เนสท์เล่ เอสกีโม มิลค์กี้ สตรอเบอร์รี่", en: "Nestlé Eskimo Milky Strawberry" }, price: 10, category: "ไอศครีม", image: "assets/images/products/ไอติม1.webp", stock: 120 },
    { id: 32, name: { th: "เนสท์เล่ เอสกี้ บัตเตอร์ฟลาย", en: "Nestlé Eskimo Butterfly" }, price: 10, category: "ไอศครีม", image: "assets/images/products/ไอติม2.jpg", stock: 100 },
    { id: 33, name: { th: "เนสท์เล่ เอสกี้ นมเย็น", en: "Nestlé Eski Nomyen" }, price: 10, category: "ไอศครีม", image: "assets/images/products/ไอติม3.jpg", stock: 80 },
    { id: 34, name: { th: "เนสท์เล่ ไมโล สูตรเข้มข้น", en: "Nestlé MILO Intense" }, price: 20, category: "ไอศครีม", image: "assets/images/products/ไอติม4.webp", stock: 90 },
    { id: 39, name: { th: "เนสท์เล่ ไอศกรีม รสนมน้ำผึ้ง", en: "Nestlé Honey Milk" }, price: 15, category: "ไอศครีม", image: "assets/images/products/ไอติม5.jpg", stock: 120 },
    { id: 40, name: { th: "เนสท์เล่ ซูเปอร์ช็อกป๊อป รสช็อกโกแลต", en: "Nestlé Super Choc Pop Chocolate" }, price: 15, category: "ไอศครีม", image: "assets/images/products/ไอติม9.jpg", stock: 100 },
    { id: 41, name: { th: "เนสท์เล่ ไอศกรีมโมจิ รสนม", en: "Nestlé Mochi Milky" }, price: 20, category: "ไอศครีม", image: "assets/images/products/ไอติม10.webp", stock: 80 },
    { id: 42, name: { th: "เนสท์เล่ ซูเปอร์ช็อกป๊อป กลิ่นวานิลลา", en: "Nestlé Super Choc Pop Vanilla" }, price: 15, category: "ไอศครีม", image: "assets/images/products/ไอติม11.webp", stock: 90 },
    { id: 43, name: { th: "เนสท์เล่ เอ็กซ์ตรีม นามะ ดาร์กช็อก", en: "Nestlé Extreme Nama Dark Choc" }, price: 30, category: "ไอศครีม", image: "assets/images/products/ไอติม6.jpg", stock: 120 },
    { id: 44, name: { th: "เนสท์เล่คิทแคท", en: "Nestlé KitKat" }, price: 35, category: "ไอศครีม", image: "assets/images/products/ไอติม12.webp", stock: 100 },
    { id: 45, name: { th: "เนสท์เล่เอ็กซ์ตรีมดาร์กช็อกฟัดจ์บราวนี่", en: "Nestlé Extreme Dark Choc Fudge Brownie" }, price: 25, category: "ไอศครีม", image: "assets/images/products/ไอติม13.webp", stock: 80 },
    { id: 46, name: { th: "เนสท์เล่คิทแคทมัทฉะ", en: "Nestlé KitKat Matcha" }, price: 50, category: "ไอศครีม", image: "assets/images/products/ไอติม14.webp", stock: 90 },
    { id: 47, name: { th: "เนสท์เล่ไอศกรีมโอริโอบิสกิต", en: "Nestlé Oreo Ice Cream Sandwich" }, price: 40, category: "ไอศครีม", image: "assets/images/products/ไอติม15.webp", stock: 120 },
    { id: 48, name: { th: "เนสท์เล่โอริโอโคน", en: "Nestlé Oreo Cone" }, price: 40, category: "ไอศครีม", image: "assets/images/products/ไอติม16.webp", stock: 100 },
    { id: 49, name: { th: "เนสท์เล่ไมโลช็อกโกแลตมอลต์แท่ง", en: "Nestlé MILO Chocolate Malt Stick" }, price: 10, category: "ไอศครีม", image: "assets/images/products/ไอติม17.webp", stock: 80 },
    { id: 50, name: { th: "เนสท์เล่ลาฟรุ๊ตต้าไอศกรีมโยเกิร์ตกลิ่นลิ้นจี่", en: "Nestlé La Frutta Yogurt Lychee" }, price: 15, category: "ไอศครีม", image: "assets/images/products/ไอติม18.webp", stock: 90 },
    { id: 51, name: { th: "เนสท์เล่ไอศกรีมคุกกี้โอริโอ", en: "Nestlé Oreo Cookie Ice Cream Bar" }, price: 35, category: "ไอศครีม", image: "assets/images/products/ไอติม19.webp", stock: 120 },
    { id: 52, name: { th: "เนสท์เล่ลาฟรุตต้า5วันเดอร์ฟรุตส์", en: "Nestlé La Frutta 5 Wonder Fruits" }, price: 15, category: "ไอศครีม", image: "assets/images/products/ไอติม20.webp", stock: 100 },
    { id: 53, name: { th: "วอลล์ คัพ ช็อกโกแลต", en: "Wall's Cup Chocolate" }, price: 20, category: "ไอศครีม", image: "assets/images/products/ไอติม21.avif", stock: 80 },
    { id: 54, name: { th: "วอลล์ คัพ วานิลลา", en: "Wall's Cup Vanilla" }, price: 20, category: "ไอศครีม", image: "assets/images/products/ไอติม22.avif", stock: 90 },
    { id: 55, name: { th: "วอลล์ คัพ ช็อกโกแลตชิป", en: "Wall's Cup Chocolate Chip" }, price: 20, category: "ไอศครีม", image: "assets/images/products/ไอติม23.avif", stock: 120 },
    { id: 56, name: { th: "วอลล์ คัพ ไลม์", en: "Wall's Cup Lime" }, price: 20, category: "ไอศครีม", image: "assets/images/products/ไอติม24.avif", stock: 100 },
    { id: 57, name: { th: "คาลิปโป โคล่า เลมอน", en: "Calippo Cola Lemon" }, price: 22, category: "ไอศครีม", image: "assets/images/products/ไอติม25.avif", stock: 80 },
    { id: 58, name: { th: "คอร์นเนตโต คุกกี้ แอนด์ ครีม", en: "Cornetto Cookies & Cream" }, price: 20, category: "ไอศครีม", image: "assets/images/products/ไอติม26.avif", stock: 90 },
    { id: 59, name: { th: "คอร์นเนตโต ดาร์กช็อก บราวนี่", en: "Cornetto Dark Choc Brownie" }, price: 20, category: "ไอศครีม", image: "assets/images/products/ไอติม27.avif", stock: 120 },
    { id: 60, name: { th: "คอร์นเนตโต ช็อกโกแลต", en: "Cornetto Chocolate" }, price: 35, category: "ไอศครีม", image: "assets/images/products/ไอติม28.avif", stock: 100 },
    { id: 61, name: { th: "คอร์นเนตโต สตรอเบอร์รี คุ้กกี้", en: "Cornetto Strawberry Cookie" }, price: 35, category: "ไอศครีม", image: "assets/images/products/ไอติม29.avif", stock: 80 },
    { id: 62, name: { th: "คอร์นเนตโต ฮอกไกโด มิลค์", en: "Cornetto Hokkaido Milk" }, price: 35, category: "ไอศครีม", image: "assets/images/products/ไอติม30.avif", stock: 90 },
    { id: 63, name: { th: "วอลล์ ท๊อปเทน วานิลลา", en: "Wall's Top Ten Vanilla" }, price: 20, category: "ไอศครีม", image: "assets/images/products/ไอติม31.avif", stock: 120 },
    { id: 64, name: { th: "วอลล์ ท๊อปเทน ช็อกโกแลต", en: "Wall's Top Ten Chocolate" }, price: 20, category: "ไอศครีม", image: "assets/images/products/ไอติม32.avif", stock: 100 },
    { id: 65, name: { th: "แพดเดิลป๊อป เรนโบว์", en: "Paddle Pop Rainbow" }, price: 10, category: "ไอศครีม", image: "assets/images/products/ไอติม33.avif", stock: 80 },
    { id: 66, name: { th: "แพดเดิลป๊อป ช็อคกี้", en: "Paddle Pop Choco" }, price: 10, category: "ไอศครีม", image: "assets/images/products/ไอติม34.avif", stock: 90 },
    { id: 67, name: { th: "แพดเดิลป๊อป ช็อก ลาวา", en: "Paddle Pop Choco Lava" }, price: 10, category: "ไอศครีม", image: "assets/images/products/ไอติม35.avif", stock: 120 },
    { id: 68, name: { th: "แพดเดิลป๊อป ช็อทส์ ฟรุ้ตตี้ พาวเวอร์", en: "Paddle Pop Shots Fruity Power" }, price: 15, category: "ไอศครีม", image: "assets/images/products/ไอติม36.avif", stock: 100 },
    { id: 69, name: { th: "แพดเดิลป๊อป แตงโม", en: "Paddle Pop Watermelon" }, price: 10, category: "ไอศครีม", image: "assets/images/products/ไอติม37.avif", stock: 80 },
    { id: 70, name: { th: "แพดเดิลป๊อป บิ๊ก ร็อกเก็ตเจลลี่", en: "Paddle Pop Big Rocket Jelly" }, price: 10, category: "ไอศครีม", image: "assets/images/products/ไอติม38.avif", stock: 90 },
    { id: 71, name: { th: "แพดเดิลป๊อป โคล่า", en: "Paddle Pop Cola" }, price: 5, category: "ไอศครีม", image: "assets/images/products/ไอติม39.avif", stock: 120 },
    { id: 72, name: { th: "แพดเดิลป๊อป ออคโตปุส", en: "Paddle Pop Octopus" }, price: 10, category: "ไอศครีม", image: "assets/images/products/ไอติม40.avif", stock: 100 },
    { id: 73, name: { th: "แพดเดิลป๊อป โอวัลติน", en: "Paddle Pop Ovaltine" }, price: 10, category: "ไอศครีม", image: "assets/images/products/ไอติม41.avif", stock: 80 },
    { id: 74, name: { th: "คอร์นเนตโต วานิลลา", en: "Cornetto Vanilla" }, price: 20, category: "ไอศครีม", image: "assets/images/products/ไอติม42.avif", stock: 90 },
    { id: 75, name: { th: "คอร์นเนตโต รอยัล สตรอเบอร์รี่", en: "Cornetto Royal Strawberry" }, price: 35, category: "ไอศครีม", image: "assets/images/products/ไอติม43.avif", stock: 120 },
    { id: 76, name: { th: "คอร์นเนตโต รอยัล ช็อกโกเลิฟ", en: "Cornetto Royal Choco Love" }, price: 35, category: "ไอศครีม", image: "assets/images/products/ไอติม44.avif", stock: 100 },
];


// ==========================================
// 2. ระบบแปลภาษา (Translations)
// ==========================================
const translations = {
    th: {
        "ชื่อผู้ใช้": "ชื่อผู้ใช้", "รหัสผ่าน": "รหัสผ่าน", "เข้าสู่ระบบ": "เข้าสู่ระบบ",
        "สหกรณ์วิทยาลัยอาชีวศึกษาชุมพร": "สหกรณ์วิทยาลัยอาชีวศึกษาชุมพร", "ค้นหาสินค้า...": "ค้นหาสินค้า...",
        "ทั้งหมด": "ทั้งหมด", "เลือกหมวดหมู่": "เลือกหมวดหมู่", "หมวดหมู่": "หมวดหมู่",
        "อุปกรณ์การเรียน": "อุปกรณ์การเรียน", "เครื่องดื่ม": "เครื่องดื่ม", "ขนมขบเคี้ยว": "ขนมขบเคี้ยว",
        "ตะกร้าสินค้า": "ตะกร้าสินค้า", "ไม่มีสินค้าในตะกร้า": "ไม่มีสินค้าในตะกร้า",
        "รวมทั้งหมด:": "รวมทั้งหมด:", "ชำระเงิน": "ชำระเงิน", "กลับไปช้อปต่อ": "กลับไปช้อปต่อ",
        "สำเร็จ!": "สำเร็จ!", "เพิ่มสินค้าลงตะกร้าแล้ว": "เพิ่มสินค้าลงตะกร้าแล้ว",
        "จัดการออเดอร์": "จัดการออเดอร์", "จัดการสินค้า": "จัดการสินค้า", "รายงานยอดขาย": "รายงานยอดขาย",
        "ออกจากระบบ": "ออกจากระบบ",
        "กระดาษและสมุด": "กระดาษและสมุด", "ชุดเครื่องแต่งกาย": "ชุดเครื่องแต่งกาย", "ของใช้ส่วนตัว": "ของใช้ส่วนตัว",
        "ขนมหวาน/เบเกอรี่": "ขนมหวาน/เบเกอรี่", "ไอศครีม": "ไอศครีม", "อาหาร": "อาหาร",
        "กำลังเตรียม": "กำลังเตรียม", "พร้อมรับ": "พร้อมรับ", "รับแล้ว": "รับแล้ว",
        "รายการสินค้า": "รายการสินค้า", "เสร็จแล้ว": "เสร็จแล้ว", "อัปเดตสถานะสำเร็จ": "อัปเดตสถานะสำเร็จ",
        "แก้ไขสินค้า": "แก้ไขสินค้า", "เพิ่มสินค้าสำเร็จ": "เพิ่มสินค้าสำเร็จ", "แก้ไขสินค้าสำเร็จ": "แก้ไขสินค้าสำเร็จ",
        "ยืนยันการลบ": "ยืนยันการลบ", "คุณแน่ใจหรือไม่": "คุณแน่ใจหรือไม่", "ลบ": "ลบ", "ลบสินค้าสำเร็จ": "ลบสินค้าสำเร็จ",
        "รายได้ทั้งหมด": "รายได้ทั้งหมด", "จำนวนออเดอร์ทั้งหมด": "จำนวนออเดอร์ทั้งหมด", "ออเดอร์ที่รอรับ": "ออเดอร์ที่รอรับ",
        "สินค้าขายดี 3 อันดับแรก": "สินค้าขายดี 3 อันดับแรก", "ออเดอร์ล่าสุด": "ออเดอร์ล่าสุด",
        "เพิ่มสินค้าใหม่": "เพิ่มสินค้าใหม่", "+ เพิ่มสินค้าใหม่": "+ เพิ่มสินค้าใหม่",
        "รูปภาพ": "รูปภาพ", "ชื่อสินค้า": "ชื่อสินค้า", "ราคา": "ราคา", "สต็อก": "สต็อก", "การกระทำ": "การกระทำ",
        "ราคา (บาท)": "ราคา (บาท)", "จำนวนสต็อก": "จำนวนสต็อก",
        "ชื่อไฟล์รูปภาพ (เช่น notebook.jpg)": "ชื่อไฟล์รูปภาพ (เช่น notebook.jpg)",
        "รูปภาพต้องอยู่ในโฟลเดอร์ assets/images/products/": "รูปภาพต้องอยู่ในโฟลเดอร์ assets/images/products/",
        "บันทึก": "บันทึก", "ยกเลิก": "ยกเลิก", "ยินดีต้อนรับ,": "ยินดีต้อนรับ,",
        "กรุณาเข้าสู่ระบบก่อน": "กรุณาเข้าสู่ระบบก่อน", "ประวัติการสั่งซื้อ": "ประวัติการสั่งซื้อ",
        "รอรับสินค้า": "รอรับสินค้า", "รับสินค้าแล้ว": "รับสินค้าแล้ว", "รายการสั่งซื้อของคุณ": "รายการสั่งซื้อของคุณ",
        "ข้อมูลผู้สั่งซื้อ": "ข้อมูลผู้สั่งซื้อ", "ยอดรวมสินค้า": "ยอดรวมสินค้า", "รายละเอียดการรับสินค้า": "รายละเอียดการรับสินค้า",
        "สถานที่": "สถานที่", "เวลา": "เวลา", "ติดต่อ": "ติดต่อ", "สถานะปัจจุบัน": "สถานะปัจจุบัน",
        "สินค้ากำลังถูกเตรียม กรุณารอสักครู่": "สินค้ากำลังถูกเตรียม กรุณารอสักครู่",
        "สินค้าพร้อมรับแล้ว กรุณามารับภายใน 3 วัน": "สินค้าพร้อมรับแล้ว กรุณามารับภายใน 3 วัน",
        "ขอบคุณที่ใช้บริการของเรา": "ขอบคุณที่ใช้บริการของเรา", "ดูรายละเอียด →": "ดูรายละเอียด →",
        "คำเตือน": "คำเตือน", "บุคคลภายนอกไม่สามารถใช้ตะกร้าสินค้าได้": "บุคคลภายนอกไม่สามารถใช้ตะกร้าสินค้าได้",
        "ไม่มีสิทธิ์": "ไม่มีสิทธิ์", "ไม่มีสิทธิ์เข้าถึงหน้านี้": "ไม่มีสิทธิ์เข้าถึงหน้านี้",
        "ผิดพลาด": "ผิดพลาด", "กรุณากรอกข้อมูลให้ครบถ้วน": "กรุณากรอกข้อมูลให้ครบถ้วน",
        "รหัสผ่านไม่ตรงกัน": "รหัสผ่านไม่ตรงกัน", "ลงทะเบียนสำเร็จ! กรุณาเข้าสู่ระบบ": "ลงทะเบียนสำเร็จ! กรุณาเข้าสู่ระบบ",
        "สำเร็จ": "สำเร็จ", "ชำระเงินสำเร็จ!": "ชำระเงินสำเร็จ!", "ขอบคุณสำหรับการสั่งซื้อ": "ขอบคุณสำหรับการสั่งซื้อ",
        "ตะกร้าว่าง": "ตะกร้าว่าง", "กรุณาเพิ่มสินค้าในตะกร้าก่อน": "กรุณาเพิ่มสินค้าในตะกร้าก่อน",
        "ไม่พบสินค้า": "ไม่พบสินค้า", "เพิ่มลงตะกร้า": "เพิ่มลงตะกร้า"
    },
    en: {
        "ชื่อผู้ใช้": "Username", "รหัสผ่าน": "Password", "เข้าสู่ระบบ": "Login",
        "สหกรณ์วิทยาลัยอาชีวศึกษาชุมพร": "Chumphon Vocational College Cooperative", "ค้นหาสินค้า...": "Search products...",
        "ทั้งหมด": "All", "เลือกหมวดหมู่": "Select Category", "หมวดหมู่": "Category",
        "อุปกรณ์การเรียน": "Learning Tools", "เครื่องดื่ม": "Beverages", "ขนมขบเคี้ยว": "Snacks",
        "ตะกร้าสินค้า": "Shopping Cart", "ไม่มีสินค้าในตะกร้า": "No items in cart",
        "รวมทั้งหมด:": "Total:", "ชำระเงิน": "Checkout", "กลับไปช้อปต่อ": "Continue Shopping",
        "สำเร็จ!": "Success!", "เพิ่มสินค้าลงตะกร้าแล้ว": "Added to cart",
        "จัดการออเดอร์": "Manage Orders", "จัดการสินค้า": "Manage Products", "รายงานยอดขาย": "Sales Report",
        "ออกจากระบบ": "Logout",
        "กระดาษและสมุด": "Paper & Notebooks", "ชุดเครื่องแต่งกาย": "Uniform & Clothing", "ของใช้ส่วนตัว": "Personal Items",
        "ขนมหวาน/เบเกอรี่": "Sweets & Bakery", "ไอศครีม": "Ice Cream", "อาหาร": "Food",
        "กำลังเตรียม": "Preparing", "พร้อมรับ": "Ready", "รับแล้ว": "Completed",
        "รายการสินค้า": "Items", "เสร็จแล้ว": "Done", "อัปเดตสถานะสำเร็จ": "Status updated successfully",
        "แก้ไขสินค้า": "Edit Product", "เพิ่มสินค้าสำเร็จ": "Product added successfully", "แก้ไขสินค้าสำเร็จ": "Product edited successfully",
        "ยืนยันการลบ": "Confirm Delete", "คุณแน่ใจหรือไม่": "Are you sure?", "ลบ": "Delete", "ลบสินค้าสำเร็จ": "Product deleted successfully",
        "รายได้ทั้งหมด": "Total Revenue", "จำนวนออเดอร์ทั้งหมด": "Total Orders", "ออเดอร์ที่รอรับ": "Pending Orders",
        "สินค้าขายดี 3 อันดับแรก": "Top 3 Best Sellers", "ออเดอร์ล่าสุด": "Recent Orders",
        "เพิ่มสินค้าใหม่": "Add New Product", "+ เพิ่มสินค้าใหม่": "+ Add New Product",
        "รูปภาพ": "Image", "ชื่อสินค้า": "Product Name", "ราคา": "Price", "สต็อก": "Stock", "การกระทำ": "Actions",
        "ราคา (บาท)": "Price (THB)", "จำนวนสต็อก": "Stock Quantity",
        "ชื่อไฟล์รูปภาพ (เช่น notebook.jpg)": "Image filename (e.g., notebook.jpg)",
        "รูปภาพต้องอยู่ในโฟลเดอร์ assets/images/products/": "Image must be in assets/images/products/ folder",
        "บันทึก": "Save", "ยกเลิก": "Cancel", "ยินดีต้อนรับ,": "Welcome,",
        "กรุณาเข้าสู่ระบบก่อน": "Please login first", "ประวัติการสั่งซื้อ": "Order History",
        "รอรับสินค้า": "Pending Orders", "รับสินค้าแล้ว": "Completed Orders", "รายการสั่งซื้อของคุณ": "Your Orders",
        "ข้อมูลผู้สั่งซื้อ": "Customer Information", "ยอดรวมสินค้า": "Subtotal", "รายละเอียดการรับสินค้า": "Pickup Details",
        "สถานที่": "Location", "เวลา": "Time", "ติดต่อ": "Contact", "สถานะปัจจุบัน": "Current Status",
        "สินค้ากำลังถูกเตรียม กรุณารอสักครู่": "Your order is being prepared. Please wait.",
        "สินค้าพร้อมรับแล้ว กรุณามารับภายใน 3 วัน": "Your order is ready for pickup. Please collect within 3 days.",
        "ขอบคุณที่ใช้บริการของเรา": "Thank you for your order.", "ดูรายละเอียด →": "View Details →",
        "คำเตือน": "Warning", "บุคคลภายนอกไม่สามารถใช้ตะกร้าสินค้าได้": "External users cannot use the shopping cart",
        "ไม่มีสิทธิ์": "No Permission", "ไม่มีสิทธิ์เข้าถึงหน้านี้": "You don't have permission to access this page",
        "ผิดพลาด": "Error", "กรุณากรอกข้อมูลให้ครบถ้วน": "Please fill in all fields",
        "รหัสผ่านไม่ตรงกัน": "Passwords do not match", "ลงทะเบียนสำเร็จ! กรุณาเข้าสู่ระบบ": "Registration successful! Please login",
        "สำเร็จ": "Success", "ชำระเงินสำเร็จ!": "Payment Successful!", "ขอบคุณสำหรับการสั่งซื้อ": "Thank you for your order",
        "ตะกร้าว่าง": "Cart is empty", "กรุณาเพิ่มสินค้าในตะกร้าก่อน": "Please add items to cart first",
        "ไม่พบสินค้า": "No products found", "เพิ่มลงตะกร้า": "Add to Cart"
    }
};

function switchLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    
    // แปลข้อความทั่วไปผ่าน ID ที่ตรงกับ Key
    Object.keys(translations[lang]).forEach(key => {
        const element = document.getElementById(key); 
        if(element) element.innerText = translations[lang][key];
    });

    // อัปเดต UI เฉพาะจุดที่ใช้ ID
    const textAll = document.getElementById('textAll');
    if(textAll) textAll.textContent = translations[lang]['ทั้งหมด'];
    
    const textSelectCategory = document.getElementById('textSelectCategory');
    if(textSelectCategory) textSelectCategory.textContent = translations[lang]['เลือกหมวดหมู่'];

    const shopTitle = document.getElementById('shopTitle');
    if(shopTitle) shopTitle.textContent = translations[lang]['สหกรณ์วิทยาลัยอาชีวศึกษาชุมพร'];

    // อัปเดต placeholder ช่องค้นหา
    const searchInput = document.getElementById('searchInput');
    if(searchInput) searchInput.placeholder = translations[lang]['ค้นหาสินค้า...'];

    // อัปเดตชื่อสินค้าในหน้า Shop (Trigger re-render)
    displayProducts(currentCategory, searchInput?.value || '');
    
    // อัปเดตชื่อสินค้าในตะกร้า (Trigger re-render)
    updateCartDisplay();
    
    // อัปเดตปุ่มหมวดหมู่
    updateCategoryButtonUI();

    // อัปเดตเมนูอื่นๆ
    if(document.getElementById('menuOrders')) {
        document.getElementById('menuOrders').innerText = translations[lang]['จัดการออเดอร์'];
        document.getElementById('menuProducts').innerText = translations[lang]['จัดการสินค้า'];
        document.getElementById('menuReports').innerText = translations[lang]['รายงานยอดขาย'];
        document.getElementById('menuShop').innerText = translations[lang]['กลับร้านค้า'];
    }
    
    // อัปเดตหัวข้อต่างๆ
    const cartTitle = document.getElementById('cartTitle');
    if(cartTitle) cartTitle.innerText = translations[lang]['ตะกร้าสินค้า'];
    
    const btnContinueShopping = document.getElementById('btnContinueShopping');
    if(btnContinueShopping) btnContinueShopping.innerText = '← ' + translations[lang]['กลับไปช้อปต่อ'];
}

// ==========================================
// 3. ระบบจัดการหมวดหมู่ (Category Modal Logic)
// ==========================================

function openCategoryModal() {
    const modal = document.getElementById('categoryModal');
    const grid = document.getElementById('categoryCardGrid');
    if(!modal || !grid) return;

    grid.innerHTML = '';
    
    categoryData.forEach(cat => {
        const isSelected = currentCategory === cat.id;
        const card = document.createElement('div');
        card.className = `category-card-item ${isSelected ? 'selected' : ''}`;
        card.onclick = (e) => selectCategoryFromModal(cat.id, e);
        
        card.innerHTML = `
            <div class="check-badge">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
            </div>
            <div class="cat-icon">${cat.icon}</div>
            <div class="cat-name text-sm md:text-base">
                ${currentLanguage === 'th' ? cat.nameTh : cat.nameEn}
            </div>
        `;
        grid.appendChild(card);
    });

    modal.classList.remove('hidden');
    const titleEl = document.getElementById('modalCategoryTitle');
    if(titleEl) titleEl.textContent = currentLanguage === 'th' ? 'เลือกหมวดหมู่สินค้า' : 'Select Product Category';
}

function closeCategoryModal() {
    const modal = document.getElementById('categoryModal');
    if(modal) modal.classList.add('hidden');
}

function selectCategoryFromModal(categoryId, event) {
    currentCategory = categoryId;
    const cards = document.querySelectorAll('.category-card-item');
    cards.forEach(c => c.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    
    setTimeout(() => {
        closeCategoryModal();
        searchProducts(); 
        updateCategoryButtonUI(); 
    }, 300);
}

function filterCategory(category) {
    currentCategory = category;
    searchProducts();
    updateCategoryButtonUI();
}

function updateCategoryButtonUI() {
    const btnAll = document.getElementById('btnAll');
    const displayBox = document.getElementById('currentCategoryDisplay');
    const nameSpan = document.getElementById('currentCategoryName');
    
    if(!btnAll || !displayBox) return;

    if (currentCategory === 'all') {
        btnAll.classList.remove('bg-white', 'text-gray-700');
        btnAll.classList.add('bg-primary', 'text-white');
        displayBox.classList.add('hidden');
    } else {
        btnAll.classList.remove('bg-primary', 'text-white');
        btnAll.classList.add('bg-white', 'text-gray-700');
        displayBox.classList.remove('hidden');
        
        const catObj = categoryData.find(c => c.id === currentCategory);
        if (catObj) {
            nameSpan.textContent = currentLanguage === 'th' ? catObj.nameTh : catObj.nameEn;
        } else {
            nameSpan.textContent = currentCategory;
        }
    }
}

// ==========================================
// 4. ระบบแสดงผลสินค้า (Shop Display)
// ==========================================

function displayProducts(category = 'all', searchTerm = '') {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    // Animation Out (ใช้ CSS opacity แทน class เพื่อความง่ายในการ sync กับโค้ด HTML)
    grid.style.opacity = '0'; 

    setTimeout(() => {
        grid.innerHTML = '';
        
        let filteredProducts = products;
        
        if (category !== 'all') {
            filteredProducts = products.filter(p => p.category === category);
        }
        
        if (searchTerm) {
            const searchLower = searchTerm.toLowerCase();
            filteredProducts = filteredProducts.filter(p => 
                p.name[currentLanguage].toLowerCase().includes(searchLower)
            );
        }

        if (filteredProducts.length === 0) {
            grid.innerHTML = `<div class="col-span-full text-center py-12 bg-white/50 rounded-2xl border-2 border-dashed border-gray-300">
                <p class="text-gray-500 text-lg">${translations[currentLanguage]['ไม่พบสินค้า']}</p>
            </div>`;
        } else {
            filteredProducts.forEach(product => {
                const card = document.createElement('div');
                // ใช้ Class เดียวกับที่กำหนดใน HTML
                card.className = 'product-card';
                
                // กำหนดข้อความปุ่มตามภาษา
                const btnText = translations[currentLanguage]['เพิ่มลงตะกร้า'];
                const catName = translations[currentLanguage][product.category] || product.category;

                card.innerHTML = `
                    <div class="relative overflow-hidden h-48 group">
                        <img src="${product.image}" alt="${product.name[currentLanguage]}" 
                             class="product-image" 
                             onerror="this.src='https://via.placeholder.com/200x200?text=No+Image'">
                        ${product.stock < 10 ? `<span class="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full shadow-sm">สินค้าหมดเร็ว</span>` : ''}
                    </div>
                    <div class="product-info"> <h3 class="product-name" title="${product.name[currentLanguage]}">${product.name[currentLanguage]}</h3>
                        <p class="product-category">${catName}</p>
                        <div class="mt-auto">
                            <div class="flex justify-between items-center mb-2">
                                <span class="product-price">฿${product.price}</span>
                            </div>
                            <button onclick="showQuantityModal(${product.id})" class="btn-add-to-cart">
                                ${btnText}
                            </button>
                        </div>
                    </div>
                `;
                grid.appendChild(card);
            });
        }

        // Animation In
        grid.style.opacity = '1';
    }, 200);
}

function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value;
    displayProducts(currentCategory, searchTerm);
}

// ==========================================
// 5. ระบบตะกร้าสินค้า (Cart System)
// ==========================================

function showQuantityModal(productId) {
    if (currentUser && currentUser.userType === 'external') {
        Swal.fire({ icon: 'warning', title: translations[currentLanguage]['คำเตือน'], text: translations[currentLanguage]['บุคคลภายนอกไม่สามารถใช้ตะกร้าสินค้าได้'] });
        return;
    }

    const product = products.find(p => p.id === productId);
    if (!product) return;

    let qty = 1;
    Swal.fire({
        title: product.name[currentLanguage],
        html: `
            <div class="flex flex-col items-center gap-4">
                <img src="${product.image}" class="w-32 h-32 object-cover rounded-lg">
                <div class="flex items-center gap-4">
                    <button id="dec" class="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 text-xl font-bold">-</button>
                    <span id="qtyVal" class="text-2xl font-bold text-primary w-12 text-center">1</span>
                    <button id="inc" class="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 text-xl font-bold">+</button>
                </div>
                <p class="text-sm text-gray-500">คงเหลือ: ${product.stock}</p>
            </div>
        `,
        showCancelButton: true,
        confirmButtonText: currentLanguage === 'th' ? 'ยืนยัน' : 'Confirm',
        cancelButtonText: currentLanguage === 'th' ? 'ยกเลิก' : 'Cancel',
        confirmButtonColor: '#819A91',
        didOpen: () => {
            const qtyVal = document.getElementById('qtyVal');
            document.getElementById('dec').onclick = () => { if(qty > 1) qtyVal.innerText = --qty; };
            document.getElementById('inc').onclick = () => { if(qty < product.stock) qtyVal.innerText = ++qty; };
        }
    }).then((res) => {
        if (res.isConfirmed) addToCart(productId, qty);
    });
}

function addToCart(productId, quantity) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity += quantity;
    } else {
        // [สำคัญ] บันทึกชื่อเป็น Object เพื่อให้เปลี่ยนภาษาได้ทีหลัง
        cart.push({ 
            id: product.id,
            name: product.name, // บันทึกทั้ง {th, en}
            price: product.price,
            image: product.image,
            quantity: quantity 
        });
    }

    saveCart();
    updateCartCount();
    
    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.innerHTML = `
        <img src="${product.image}" class="toast-img">
        <div class="toast-msg">${translations[currentLanguage]['เพิ่มสินค้าลงตะกร้าแล้ว']}</div>
    `;
    const container = document.getElementById('toast-container');
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('hide');
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

function saveCart() { localStorage.setItem('cart', JSON.stringify(cart)); }

function loadCart() {
    const saved = localStorage.getItem('cart');
    if (saved) cart = JSON.parse(saved);
    updateCartCount();
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cartCount');
    if(badge) badge.innerText = count;
}

function updateCartDisplay() {
    const container = document.getElementById('cartItems');
    if(!container) return;
    
    container.innerHTML = '';
    let total = 0;

    if(cart.length === 0) {
        document.getElementById('cartEmpty').classList.remove('hidden');
        document.getElementById('cartSummary').classList.add('hidden');
    } else {
        document.getElementById('cartEmpty').classList.add('hidden');
        document.getElementById('cartSummary').classList.remove('hidden');
        
        cart.forEach(item => {
            total += item.price * item.quantity;
            // ดึงชื่อตามภาษาปัจจุบัน (รองรับทั้งแบบ Object และ String เก่า)
            const itemName = (typeof item.name === 'object') ? item.name[currentLanguage] : item.name;

            const div = document.createElement('div');
            div.className = 'flex justify-between items-center border-b border-gray-100 py-4';
            div.innerHTML = `
                <div class="flex items-center gap-4">
                    <img src="${item.image}" class="w-16 h-16 rounded-lg object-cover bg-gray-100">
                    <div>
                        <h4 class="font-bold text-secondary">${itemName}</h4>
                        <p class="text-sm text-gray-500">฿${item.price}</p>
                    </div>
                </div>
                <div class="flex items-center gap-4">
                    <div class="flex items-center bg-gray-50 rounded-full px-2">
                        <button onclick="updateItemQty(${item.id}, -1)" class="w-8 h-8 rounded-full hover:bg-gray-200">-</button>
                        <span class="w-8 text-center font-bold">${item.quantity}</span>
                        <button onclick="updateItemQty(${item.id}, 1)" class="w-8 h-8 rounded-full hover:bg-gray-200">+</button>
                    </div>
                    <p class="font-bold text-primary w-20 text-right">฿${item.price * item.quantity}</p>
                    <button onclick="removeFromCart(${item.id})" class="text-red-400 hover:text-red-600">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                </div>
            `;
            container.appendChild(div);
        });
        document.getElementById('totalAmount').innerText = `฿${total.toLocaleString()}`;
        document.getElementById('labelTotal').innerText = translations[currentLanguage]['รวมทั้งหมด:'];
        document.getElementById('pickupInfo').innerText = translations[currentLanguage]['กรุณามารับสินค้าที่สหกรณ์วิทยาลัยอาชีวศึกษาชุมพร'];
        document.getElementById('btnCheckout').innerText = translations[currentLanguage]['ชำระเงิน'];
    }
}

function updateItemQty(id, change) {
    const item = cart.find(i => i.id === id);
    if(item) {
        item.quantity += change;
        if(item.quantity <= 0) removeFromCart(id);
        else { saveCart(); updateCartDisplay(); updateCartCount(); }
    }
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart(); updateCartDisplay(); updateCartCount();
}

function updateCartSummary() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (document.getElementById('totalAmount')) {
        document.getElementById('totalAmount').textContent = `฿${total.toLocaleString()}`;
    }
}

// ==========================================
// 6. ระบบชำระเงิน (Checkout & Receipt PDF)
// ==========================================
// ... (ส่วนตัวแปร Global และ Products เหมือนเดิม) ...

// เพิ่มตัวแปรสำหรับเก็บวิธีชำระเงิน
let currentPaymentMethod = 'transfer'; // ค่าเริ่มต้นเป็นโอนเงิน

// ... (ฟังก์ชันอื่นๆ เหมือนเดิม จนถึงส่วน Checkout) ...

// ==========================================
// 6. ระบบชำระเงิน & สร้างสลิป (Checkout & Slip)
// ==========================================

function checkout() {
    if (cart.length === 0) {
        Swal.fire({
            icon: 'warning',
            title: translations[currentLanguage]['ตะกร้าว่าง'],
            text: translations[currentLanguage]['กรุณาเพิ่มสินค้าในตะกร้าก่อน'],
            confirmButtonText: translations[currentLanguage]['ตกลง']
        });
        return;
    }
    
    // คำนวณยอดเงิน
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('paymentAmount').innerText = `฿${total.toLocaleString()}`;
    
    // สร้าง QR Code (สร้างรอไว้เลย เผื่อเลือกโอนเงิน)
    const qrContainer = document.getElementById('qrCode');
    qrContainer.innerHTML = '';
    QRCode.toCanvas(qrContainer, `00020101021129370016A0000006770101110213${total.toFixed(2)}53037645802TH5925CHUMPHON VOCATIONAL COLLEGE6005THAILAND`, 
        { width: 180, margin: 1 }, 
        function (error) { if (error) console.error(error); }
    );

    // รีเซ็ตการเลือกเป็นค่าเริ่มต้น (โอนเงิน) หรือค่าล่าสุดที่เลือก
    selectPaymentMethod(currentPaymentMethod);
    
    showSection('checkoutSection');
}

// ฟังก์ชันเลือกวิธีการชำระเงิน (เพิ่มใหม่)
function selectPaymentMethod(method) {
    currentPaymentMethod = method;
    
    const btnTransfer = document.getElementById('btnTransfer');
    const btnCash = document.getElementById('btnCash');
    const transferContent = document.getElementById('transferContent');
    const cashContent = document.getElementById('cashContent');
    
    if (method === 'transfer') {
        // UI ปุ่ม
        btnTransfer.classList.add('bg-primary', 'text-white', 'border-primary');
        btnTransfer.classList.remove('bg-white', 'text-gray-600', 'border-gray-300');
        
        btnCash.classList.add('bg-white', 'text-gray-600', 'border-gray-300');
        btnCash.classList.remove('bg-primary', 'text-white', 'border-primary');
        
        // Content
        transferContent.classList.remove('hidden');
        cashContent.classList.add('hidden');
        
    } else {
        // UI ปุ่ม
        btnCash.classList.add('bg-primary', 'text-white', 'border-primary');
        btnCash.classList.remove('bg-white', 'text-gray-600', 'border-gray-300');
        
        btnTransfer.classList.add('bg-white', 'text-gray-600', 'border-gray-300');
        btnTransfer.classList.remove('bg-primary', 'text-white', 'border-primary');
        
        // Content
        transferContent.classList.add('hidden');
        cashContent.classList.remove('hidden');
    }
}

// ฟังก์ชันยืนยันการชำระเงิน (แก้ไขใหม่เพื่อสร้างสลิป)
function confirmPayment() {
    Swal.fire({
        title: 'ยืนยันการชำระเงิน',
        text: `วิธีชำระ: ${currentPaymentMethod === 'transfer' ? 'โอนเงิน' : 'เงินสด'}`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#819A91',
        cancelButtonColor: '#d33',
        confirmButtonText: 'ยืนยัน',
        cancelButtonText: 'ยกเลิก'
    }).then((result) => {
        if (result.isConfirmed) {
            
            // 1. เตรียมข้อมูล
            const orderId = Date.now();
            const now = new Date();
            const total = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
            const user = currentUser ? currentUser.username : 'Guest';
            
            // 2. สร้าง Order Object
            const order = {
                id: orderId,
                username: user,
                userType: currentUser ? currentUser.userType : 'guest',
                items: [...cart],
                total: total,
                date: now.toISOString(),
                status: 'preparing', // สถานะเริ่มต้น
                paymentMethod: currentPaymentMethod, // บันทึกวิธีจ่าย
                pickupLocation: 'สหกรณ์วิทยาลัย'
            };
            
            // 3. บันทึกลง Storage
            let history = JSON.parse(localStorage.getItem('orderHistory') || '[]');
            history.push(order);
            localStorage.setItem('orderHistory', JSON.stringify(history));
            
            // 4. สร้างหน้าสลิป (Populate Data to Slip)
            document.getElementById('slipCustomerName').innerText = user;
            document.getElementById('slipDate').innerText = now.toLocaleDateString('th-TH');
            document.getElementById('slipTime').innerText = now.toLocaleTimeString('th-TH', {hour: '2-digit', minute:'2-digit'});
            document.getElementById('slipPaymentMethod').innerText = currentPaymentMethod === 'transfer' ? 'โอนเงิน (QR)' : 'ชำระเงินสด';
            document.getElementById('slipTotal').innerText = `฿${total.toLocaleString()}`;
            document.getElementById('slipOrderId').innerText = `#${orderId.toString().slice(-6)}`;
            
            // รายการในสลิป
            const slipItemsContainer = document.getElementById('slipItems');
            slipItemsContainer.innerHTML = '';
            cart.forEach(item => {
                const itemName = (typeof item.name === 'object') ? item.name[currentLanguage] : item.name;
                const row = document.createElement('div');
                row.className = 'flex justify-between text-xs';
                row.innerHTML = `
                    <span class="w-2/3 truncate">${itemName} x ${item.quantity}</span>
                    <span class="font-medium">฿${(item.price * item.quantity).toLocaleString()}</span>
                `;
                slipItemsContainer.appendChild(row);
            });

            // 5. เคลียร์ตะกร้าและไปหน้าสำเร็จ
            cart = [];
            saveCart();
            updateCartCount();
            
            // แสดง Loading นิดหน่อยให้ดูเหมือนประมวลผล
            Swal.fire({
                icon: 'success',
                title: 'สำเร็จ!',
                text: 'กำลังออกใบเสร็จ...',
                showConfirmButton: false,
                timer: 1500
            }).then(() => {
                showSection('orderSuccessSection');
            });
        }
    });
}
// ==========================================
// 7. ระบบล็อกอิน / หน้าจอ (Auth & Navigation)
// ==========================================

function showSection(id) {
    document.querySelectorAll('#mainApp > div').forEach(div => div.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
    
    if(id === 'shopSection') {
        updateCategoryButtonUI();
        displayProducts(currentCategory);
    }
    if(id === 'cartSection') updateCartDisplay();
}

document.addEventListener('DOMContentLoaded', () => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        postLoginSetup();
    } else {
        showSection('loginSection');
    }
    
    loadCart();
    
    const loader = document.getElementById('loadingScreen');
    const bar = document.getElementById('progressBar');
    let w = 0;
    const int = setInterval(() => {
        w += 2;
        if(bar) bar.style.width = w + '%';
        if(w >= 100) {
            clearInterval(int);
            loader.classList.add('loading-hidden');
            setTimeout(() => { 
                loader.style.display = 'none'; 
                document.getElementById('mainApp').classList.remove('hidden');
            }, 500);
        }
    }, 20);

    const loginForm = document.getElementById('loginForm');
    if(loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const type = document.getElementById('userType').value;
            currentUser = { username, userType: type };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            postLoginSetup();
        });
    }
});

function postLoginSetup() {
    const staffBtn = document.getElementById('staffDashboardBtn');
    if(staffBtn) {
        if(currentUser.userType === 'staff' || currentUser.userType === 'teacher') {
            staffBtn.classList.remove('hidden');
        } else {
            staffBtn.classList.add('hidden');
        }
    }
    showSection('shopSection');
    displayProducts();
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    window.location.reload();
}

function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode', isDarkMode);
}

// ==========================================
// 8. ระบบหลังบ้าน (Staff Dashboard)
// ==========================================

function showStaffDashboard() {
    if (!currentUser || (currentUser.userType !== 'staff' && currentUser.userType !== 'teacher')) {
        Swal.fire({ icon: 'error', title: 'ไม่มีสิทธิ์เข้าถึง' });
        return;
    }
    showSection('staffDashboardSection');
    document.getElementById('staffName').innerText = currentUser.username;
    showStaffSection('orders');
}

function showStaffSection(section) {
    document.getElementById('staffOrdersSection').classList.add('hidden');
    document.getElementById('staffProductsSection').classList.add('hidden');
    document.getElementById('staffReportsSection').classList.add('hidden');
    
    if (section === 'orders') {
        document.getElementById('staffOrdersSection').classList.remove('hidden');
        loadOrders();
    } else if (section === 'products') {
        document.getElementById('staffProductsSection').classList.remove('hidden');
        loadProductsTable();
    } else if (section === 'reports') {
        document.getElementById('staffReportsSection').classList.remove('hidden');
        loadReports();
    }
}

function loadOrders() {
    const list = document.getElementById('ordersList');
    if(!list) return;
    list.innerHTML = '';
    
    let orders = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    if(orderFilterStatus !== 'all') {
        orders = orders.filter(o => o.status === orderFilterStatus);
    }
    
    orders.sort((a,b) => new Date(b.date) - new Date(a.date));
    
    if(orders.length === 0) {
        document.getElementById('noOrders').classList.remove('hidden');
        return;
    }
    document.getElementById('noOrders').classList.add('hidden');

    orders.forEach(order => {
        const div = document.createElement('div');
        div.className = 'border border-gray-200 rounded-xl p-4 hover:shadow-lg transition bg-white';
        
        let statusClass = order.status === 'preparing' ? 'bg-yellow-100 text-yellow-800' :
                          order.status === 'ready' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800';
                          
        div.innerHTML = `
            <div class="flex justify-between items-start mb-2">
                <div>
                    <h4 class="font-bold text-lg">Order #${order.id}</h4>
                    <p class="text-sm text-gray-500">โดย: ${order.username} (${order.userType})</p>
                </div>
                <span class="px-3 py-1 rounded-full text-sm font-bold ${statusClass}">
                    ${order.status.toUpperCase()}
                </span>
            </div>
            <div class="border-t border-b border-gray-100 py-2 my-2 text-sm">
                ${order.items.map(i => {
                    const iName = (typeof i.name === 'object') ? i.name[currentLanguage] : i.name;
                    return `<div class="flex justify-between"><span>${iName} x${i.quantity}</span><span>฿${i.price*i.quantity}</span></div>`;
                }).join('')}
            </div>
            <div class="flex justify-between items-center mt-2">
                <span class="font-bold text-primary text-lg">รวม: ฿${order.total.toLocaleString()}</span>
                <div class="space-x-2">
                    ${order.status === 'preparing' ? `<button onclick="updateOrderStatus(${order.id}, 'ready')" class="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">พร้อมรับ</button>` : ''}
                    ${order.status === 'ready' ? `<button onclick="updateOrderStatus(${order.id}, 'completed')" class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">รับแล้ว</button>` : ''}
                </div>
            </div>
        `;
        list.appendChild(div);
    });
}

function updateOrderStatus(id, status) {
    let orders = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    const idx = orders.findIndex(o => o.id === id);
    if(idx !== -1) {
        orders[idx].status = status;
        localStorage.setItem('orderHistory', JSON.stringify(orders));
        loadOrders();
    }
}

function filterOrderStatus(status) {
    orderFilterStatus = status;
    loadOrders();
}

function loadProductsTable() {
    const tbody = document.getElementById('productsTableBody');
    if(!tbody) return;
    tbody.innerHTML = '';
    
    products.forEach(p => {
        const tr = document.createElement('tr');
        tr.className = 'border-b hover:bg-gray-50';
        tr.innerHTML = `
            <td class="p-3"><img src="${p.image}" class="w-10 h-10 rounded object-cover"></td>
            <td class="p-3 font-semibold">${p.name.th}</td>
            <td class="p-3 text-sm text-gray-500">${p.category}</td>
            <td class="p-3">฿${p.price}</td>
            <td class="p-3 ${p.stock < 10 ? 'text-red-500 font-bold' : ''}">${p.stock}</td>
            <td class="p-3">
                <button onclick="editProduct(${p.id})" class="text-blue-500 hover:underline mr-2">แก้ไข</button>
                <button onclick="deleteProduct(${p.id})" class="text-red-500 hover:underline">ลบ</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function loadReports() {
    const orders = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    const completed = orders.filter(o => o.status === 'completed');
    
    const revenue = completed.reduce((sum, o) => sum + o.total, 0);
    document.getElementById('totalRevenue').innerText = `฿${revenue.toLocaleString()}`;
    document.getElementById('totalOrders').innerText = orders.length;
    document.getElementById('pendingOrders').innerText = orders.filter(o => o.status === 'ready').length;
}

// ==========================================
// 9. ประวัติการสั่งซื้อ (Order History)
// ==========================================

function viewOrderHistory() {
    if(!currentUser) return;
    showSection('orderHistorySection');
    loadUserHistory();
}

function loadUserHistory() {
    const list = document.getElementById('historyOrdersList');
    if(!list) return;
    list.innerHTML = '';
    
    let orders = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    orders = orders.filter(o => o.username === currentUser.username);
    
    if(historyFilterStatus !== 'all') {
        orders = orders.filter(o => o.status === historyFilterStatus);
    }
    
    orders.sort((a,b) => new Date(b.date) - new Date(a.date));
    
    if(orders.length === 0) {
        document.getElementById('noHistoryOrders').classList.remove('hidden');
    } else {
        document.getElementById('noHistoryOrders').classList.add('hidden');
        orders.forEach(order => {
            const div = document.createElement('div');
            div.className = 'bg-white border rounded-xl p-4 mb-3 hover:shadow-md cursor-pointer';
            div.onclick = () => showOrderDetail(order);
            
            let statusBadge = order.status === 'preparing' ? '⏳ กำลังเตรียม' : 
                              order.status === 'ready' ? '✅ พร้อมรับ' : '📦 รับแล้ว';
            
            div.innerHTML = `
                <div class="flex justify-between">
                    <span class="font-bold">Order #${order.id}</span>
                    <span class="text-sm bg-gray-100 px-2 py-1 rounded">${statusBadge}</span>
                </div>
                <div class="text-sm text-gray-500 mt-1">${new Date(order.date).toLocaleString('th-TH')}</div>
                <div class="font-bold text-primary mt-2 text-right">฿${order.total.toLocaleString()}</div>
            `;
            list.appendChild(div);
        });
    }
    
    document.getElementById('totalOrdersCount').innerText = orders.length;
}

function filterHistoryStatus(status) {
    historyFilterStatus = status;
    loadUserHistory();
}

function showOrderDetail(order) {
    const modal = document.getElementById('orderDetailModal');
    const content = document.getElementById('orderDetailContent');
    if(!modal) return;
    
    content.innerHTML = `
        <div class="space-y-4">
            <div class="bg-gray-50 p-4 rounded-lg">
                <h4 class="font-bold mb-2">รายการสินค้า</h4>
                ${order.items.map(i => {
                    const iName = (typeof i.name === 'object') ? i.name[currentLanguage] : i.name;
                    return `<div class="flex justify-between text-sm py-1 border-b border-gray-200 last:border-0">
                    <span>${iName} x ${i.quantity}</span>
                    <span>฿${i.price * i.quantity}</span>
                </div>`}).join('')}
            </div>
            <div class="flex justify-between font-bold text-lg">
                <span>รวมทั้งหมด</span>
                <span class="text-primary">฿${order.total.toLocaleString()}</span>
            </div>
            <div class="text-sm text-gray-500 text-center">
                สถานะ: ${order.status.toUpperCase()}
            </div>
        </div>
    `;
    modal.classList.remove('hidden');
}

function closeOrderDetailModal() {
    document.getElementById('orderDetailModal').classList.add('hidden');
}

// เพิ่มฟังก์ชันอัปเดตจำนวนออเดอร์
function updateOrderCount() {
    if (!currentUser) return;
    
    const orderCount = document.getElementById('orderCount');
    if (!orderCount) return;
    
    let allOrders = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    const userOrders = allOrders.filter(order => order.username === currentUser.username);
    const count = userOrders.length;
    
    orderCount.textContent = count;
    if (count === 0) {
        orderCount.classList.add('hidden');
    } else {
        orderCount.classList.remove('hidden');
    }
}