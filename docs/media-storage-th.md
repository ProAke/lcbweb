# พื้นที่เก็บภาพและข้อมูลภายนอก

โฟลเดอร์ Google Drive: [LCB Web Assets](https://drive.google.com/drive/folders/174HWgQkRQE5U0YXd0Tb8s6PHLcSamwDL) (ไม่ได้ตั้งสิทธิ์สาธารณะ)

## รายการที่จัดเก็บ

| ไฟล์ใน Drive | ชนิด | MD5 | ตำแหน่งเมื่อวางบน hosting ภายใต้ media root |
|---|---|---|---|
| `hero.jpg` | ภาพ AI สำหรับ Preview | `088297086d818bcf1495d41bab665155` | `hero.jpg` |
| `workshop.jpg` | ภาพ AI สำหรับ Preview | `edd62195409227da2acea243ba21a2cf` | `workshop.jpg` |
| `tires.jpg` | ภาพ AI สำหรับ Preview | `7edc3401d7637e089e97e1d9561bf401` | `tires.jpg` |
| `ecopia-ep150-story.png` | ภาพบทความ Cockpit | `7fa428629d8333c6c1d0067060b5fd22` | `cockpit/ecopia-ep150-story.png` |
| `potenza-re005-story.png` | ภาพบทความ Cockpit | `ca599e4d36ef968e59ce8c3abf944584` | `cockpit/potenza-re005-story.png` |
| `legacy-products-page-1.csv` | รายการหน้าแรกของเว็บเดิม รอตรวจสอบ ไม่ใช่สต็อกปัจจุบัน | `21d70b8d6b21493dcb8a8bf9fe3d44cd` | ไม่เผยแพร่บนเว็บ |
| `import-template.csv` | แม่แบบนำเข้า | `3d280ce3e2ff3338d1d0f2361a3505a2` | ไม่เผยแพร่บนเว็บ |

ไฟล์ภาพต้นฉบับทั้ง 5 และ CSV เว็บไซต์เดิมถูกนำออกจาก working tree และกำหนด `.gitignore` แล้ว แต่ **ยังอยู่ในประวัติ Git เดิม** เพราะเคย merge ไปก่อนหน้านี้ การเปลี่ยนแปลงนี้ไม่ได้ล้าง Git history หรือไฟล์สำเนาที่เคย clone ไว้ ตัวอย่าง CSV ขนาดเล็ก `data/import-template.csv` ยังคงอยู่ใน repository เพราะเป็นส่วนหนึ่งของการทดสอบและเอกสารการนำเข้า

ภาพ Cockpit เป็นภาพบทความ ไม่ได้ยืนยันว่าสินค้าหรือขนาดมีในร้าน ผู้ว่าจ้างแจ้งว่าได้รับอนุญาตให้ใช้งาน ดูแหล่งอ้างอิงใน `commerce-roadmap-th.md` และตรวจสอบก่อนเผยแพร่ ส่วนภาพ AI เป็นเพียงภาพตัวอย่าง ไม่ใช่ภาพสถานที่จริง

## วิธีนำมาใช้ภายหลัง

1. ดาวน์โหลดไฟล์ที่เลือกจาก Drive ไปยังพื้นที่จัดเก็บของ hosting/CDN โดยไม่ต้อง commit กลับเข้า Git จัดโฟลเดอร์ตามคอลัมน์สุดท้าย และตรวจ checksum/สิทธิ์ภาพก่อนใช้งาน
2. ตั้ง environment variable `NUXT_PUBLIC_MEDIA_BASE_URL` เป็น **HTTPS URL ของ media root** เช่น `https://media.example.com/lcb` หรือ path บนโดเมนเดียวกัน เช่น `/media` ซึ่งต้องตั้ง reverse proxy ให้เสิร์ฟไฟล์จริงจากพื้นที่จัดเก็บที่แยกจาก application release
3. เมื่อแอปมี image path `/images/hero.jpg` จะส่งไปที่ `<media root>/hero.jpg`; ส่วน `/images/cockpit/...` ส่งไป `<media root>/cockpit/...` หากไม่ได้ตั้งค่า root จะเห็นภาพ placeholder แทน ไม่มีการเรียก Drive หรือส่ง Drive credentials ไปยังเบราว์เซอร์
4. ทดสอบรูปทุกหน้าใน UAT ทั้ง SSR/หน้าเว็บและอุปกรณ์มือถือ รวมถึง HTTPS, Content-Type และสิทธิ์การเข้าถึงก่อนเปิดจริง ข้อมูล `/api/media/...` ที่อัปโหลดผ่านหลังบ้านยังอยู่ใน `DATA_DIR` และต้องมีแผนสำรอง/กู้คืนแยกต่างหาก

Google Drive ใช้เป็นคลังไฟล์ต้นฉบับ ไม่ได้เป็น hosting/CDN ที่ตั้งไว้แล้ว และไม่มีการซิงก์อัตโนมัติ ระบบ hosting ยังไม่ได้ตั้งค่าในรอบนี้ ถ้าต้องการให้เว็บไซต์สาธารณะแสดงภาพต้องคัดลอกไปยัง media host หรือออกแบบบริการ proxy ที่มีการยืนยันสิทธิ์อย่างเหมาะสมก่อน ไม่ควรเปิดทั้งโฟลเดอร์เป็นสาธารณะโดยไม่ตรวจสอบข้อมูลภายใน

หากต้องนำ CSV เข้า DB ให้ดาวน์โหลดไปยังตำแหน่งชั่วคราวที่ปลอดภัย แล้วใช้ขั้นตอนใน `data-import-th.md` โดยไม่ commit ไฟล์กลับเข้า Git
