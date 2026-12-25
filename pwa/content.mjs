// All customer-facing text and contact data live in this file. Edit here, then run: node pwa/build.mjs
export const SITE_URL = 'https://app.beyond360group.com/';
const G = 'https://www.beyond360group.com';

export const LANGS = [
  { code: 'zh-Hant', dir: '', label: '繁體中文', site: '' },
  { code: 'zh-Hans', dir: 'zh-cn/', label: '简体中文', site: '' },
  { code: 'en', dir: 'en/', label: 'English', site: '/en-gb' },
  { code: 'th', dir: 'th/', label: 'ไทย', site: '/th' },
];

export const CONTACT = {
  whatsapp: '66886186688',
  line: 'https://lin.ee/OQVqJGy',
  email: 'cs@beyond360.co.th',
  wechat: 'thronedichan',
};

// Text order in every array: [zh-Hant, zh-Hans, en, th]
export const OFFICES = [
  { id: 'bkk', name: ['曼谷', '曼谷', 'Bangkok', 'กรุงเทพฯ'], tel: ['+66 88 618 6688'], wechat: 'thronedichan', email: 'cs@beyond360.co.th', address: '725 S-Metro Building, 8th Floor, Sukhumvit Rd, Khlong Tan Nuea, Watthana, Bangkok 10110' },
  { id: 'tpe', name: ['台北', '台北', 'Taipei', 'ไทเป'], tel: ['0800-038-688', '+886 2 2712 0898'], email: 'cs.tw@beyond360group.com', address: '台北市松山區復興北路 181 號 9 樓之 1' },
  { id: 'hkg', name: ['香港', '香港', 'Hong Kong', 'ฮ่องกง'], tel: ['+852 6348 3300'], email: 'cs.hk@beyond360group.com' },
  { id: 'vnm', name: ['胡志明・河內', '胡志明・河内', 'Ho Chi Minh City and Hanoi', 'โฮจิมินห์ และฮานอย'], tel: ['+84 90 999 6726', '+84 90 999 7615'], wechat: '+84 90 9996726', email: 'cs@beyond360vn.com', address: 'S8.03.14, S8 Tower, The Sun Avenue, 28 Mai Chi Tho Street, An Phu Ward, Thu Duc City, HCMC' },
  { id: 'dxb', name: ['杜拜', '迪拜', 'Dubai', 'ดูไบ'], tel: ['+971 4 576 0545'], address: '1205 The Citadel Tower, Business Bay, Dubai' },
];

export const CLOCKS = [
  { tz: 'Asia/Taipei', name: ['台北・香港', '台北・香港', 'Taipei, Hong Kong', 'ไทเป ฮ่องกง'] },
  { tz: 'Asia/Bangkok', name: ['曼谷・越南', '曼谷・越南', 'Bangkok, Vietnam', 'กรุงเทพฯ เวียดนาม'] },
  { tz: 'Asia/Dubai', name: ['杜拜', '迪拜', 'Dubai', 'ดูไบ'] },
];

const TH = 'https://www.throneproperty.com';
// JGB owner portal. Clients type their password on JGB's own page, never in this app.
export const JGB = { login: 'https://beyond360th.jgbsmart.com/users/login', rent: 'https://beyond360th.jgbsmart.com/p/beyond360th/rent/residential' };
const LUX = { wechat: 'Luxuria360', tel: '+66 63 886 1888', line: 'https://page.line.me/luxuria360' };

// Member transfer benefit. Change the numbers here only.
export const MEMBER = { trips: 2, car: { pattaya: '500', huahin: '1,500' }, van: { pattaya: '1,000', huahin: '2,500' } }; // THB, each way

export const BRANDS = [
  { id: 'living', logo: 'brand-living.png', name: ['BEYOND360 LIVING 全球卓越物業管家', 'BEYOND360 LIVING 全球卓越物业管家', 'BEYOND360 LIVING', 'BEYOND360 LIVING'] },
  { id: 'throne', logo: 'brand-throne.png', name: ['碩盛國際不動產', '硕盛国际不动产', 'THRONE PROPERTY', 'THRONE PROPERTY'] },
  { id: 'luxuria', logo: 'brand-luxuria.png', name: ['翡璨泰國高爾夫旅遊', '翡璨泰国高尔夫旅游', 'LUXURIA THAI GOLF TRAVEL', 'LUXURIA THAI GOLF TRAVEL'] },
  { id: 'more', name: ['更多集團服務', '更多集团服务', 'More from the group', 'บริการอื่นของกลุ่ม'] },
];

// `open`: the entry goes straight to that page. Without it, the entry opens a page inside the app.
// `url`: string, or one address per language.
export const SERVICES = [
  { id: 'manage', group: 'living', brand: ['BEYOND360 LIVING', 'BEYOND360 LIVING', 'BEYOND360 LIVING', 'BEYOND360 LIVING'],
    title: ['委託代管房產', '委托代管房产', 'Have your property managed', 'ฝากดูแลอสังหาริมทรัพย์'],
    lead: ['從驗房、招租、收租到修繕，由當地團隊代為處理。', '从验房、招租、收租到维修，由当地团队代为处理。', 'A local team handles inspection, letting, rent collection and repairs.', 'ทีมงานในพื้นที่ดูแลตั้งแต่ตรวจรับห้อง หาผู้เช่า เก็บค่าเช่า จนถึงงานซ่อม'],
    points: [
      ['驗房與過戶', '验房与过户', 'Inspection and transfer', 'ตรวจรับห้องและโอนกรรมสิทธิ์'],
      ['招租簽約與代收租金', '招租签约与代收租金', 'Letting, contracts and rent collection', 'หาผู้เช่า ทำสัญญา และเก็บค่าเช่า'],
      ['代繳帳單與修繕管理', '代缴账单与维修管理', 'Bill payments and repairs', 'ชำระบิลแทนและดูแลงานซ่อม'],
    ], url: G + '{site}/beyond360-living' },
  { id: 'longlet', group: 'living', brand: ['BEYOND360 LIVING', 'BEYOND360 LIVING', 'BEYOND360 LIVING', 'BEYOND360 LIVING'],
    title: ['長租找房', '长租找房', 'Rent long term', 'เช่าระยะยาว'],
    lead: ['查看目前出租中的房源，由物業團隊安排看房與簽約。', '查看目前出租中的房源，由物业团队安排看房与签约。', 'See homes available now. Our property team arranges viewings and contracts.', 'ดูห้องที่เปิดให้เช่าอยู่ตอนนี้ ทีมงานช่วยนัดชมและทำสัญญา'],
    points: [
      ['線上查看房源', '在线查看房源', 'Browse homes online', 'ดูห้องออนไลน์'],
      ['安排看房', '安排看房', 'Viewings arranged', 'นัดชมห้อง'],
      ['簽約、入住與退租', '签约、入住与退租', 'Contract, move-in and move-out', 'ทำสัญญา ย้ายเข้า และย้ายออก'],
    ], url: JGB.rent, visit: ['查看出租房源', '查看出租房源', 'See homes to rent', 'ดูห้องให้เช่า'] },
  { id: 'property', group: 'throne', brand: ['碩盛國際不動產', '硕盛国际不动产', 'THRONE Property', 'THRONE Property'],
    title: ['海外房產建案', '海外房产项目', 'Overseas property projects', 'โครงการอสังหาริมทรัพย์ต่างประเทศ'],
    lead: ['泰國、杜拜、阿布達比、馬來西亞、英國與日本建案。', '泰国、迪拜、阿布扎比、马来西亚、英国与日本项目。', 'Projects in Thailand, Dubai, Abu Dhabi, Malaysia, the UK and Japan.', 'โครงการในไทย ดูไบ อาบูดาบี มาเลเซีย สหราชอาณาจักร และญี่ปุ่น'],
    open: [TH + '/new-projects', TH + '/new-projects', TH + '/en-gb', TH + '/en-gb'] },
  { id: 'sell', group: 'throne', brand: ['碩盛國際不動產', '硕盛国际不动产', 'THRONE Property', 'THRONE Property'],
    title: ['委託出售或出租', '委托出售或出租', 'Sell or let your property', 'ฝากขายหรือฝากเช่า'],
    lead: ['把您的海外房產交給碩盛，媒合買家或租客。', '把您的海外房产交给硕盛，匹配买家或租客。', 'Ask THRONE to find a buyer or tenant for your overseas property.', 'ให้ THRONE ช่วยหาผู้ซื้อหรือผู้เช่าให้ห้องของคุณในต่างประเทศ'],
    points: [
      ['中古屋代售', '二手房代售', 'Resale of your existing property', 'รับฝากขายบ้านและคอนโดมือสอง'],
      ['委託出租', '委托出租', 'Letting service', 'รับฝากเช่า'],
      ['跨國買家媒合', '跨国买家匹配', 'Matching with international buyers', 'จับคู่กับผู้ซื้อจากหลายประเทศ'],
    ], url: TH + '/commission', visit: ['填寫委託表單', '填写委托表单', 'Open the online form (Chinese)', 'เปิดแบบฟอร์มออนไลน์ (ภาษาจีน)'], more: TH + '/resale' },
  { id: 'viewing', group: 'throne', brand: ['碩盛國際不動產', '硕盛国际不动产', 'THRONE Property', 'THRONE Property'],
    title: ['預約看房', '预约看房', 'Book a viewing', 'นัดชมโครงการ'],
    lead: ['告訴我們想看的城市與日期，由專員安排建案參訪或看房團。', '告诉我们想看的城市与日期，由专员安排项目参访或看房团。', 'Tell us the city and dates. We arrange project visits and group viewing trips.', 'แจ้งเมืองและวันที่ต้องการ ทีมงานจะจัดการนัดชมโครงการหรือทริปชมแบบกลุ่ม'],
    points: [
      ['個人看房', '个人看房', 'Individual viewings', 'นัดชมส่วนตัว'],
      ['看房團', '看房团', 'Group viewing trips', 'ทริปชมโครงการแบบกลุ่ม'],
      ['高爾夫結合賞屋行程', '高尔夫结合看房行程', 'Golf and viewing trips', 'ทริปกอล์ฟพร้อมชมโครงการ'],
    ], url: TH + '/property-viewing' },
  { id: 'transfer', group: 'luxuria', brand: ['翡璨泰國旅遊', '翡璨泰国旅游', 'Luxuria Thai Travel', 'Luxuria Thai Travel'],
    title: ['機場接送與包車', '机场接送与包车', 'Airport transfers and private cars', 'รถรับส่งสนามบินและเหมารถ'],
    lead: ['曼谷機場接送、商務接送與包車，多種車型可選。', '曼谷机场接送、商务接送与包车，多种车型可选。', 'Bangkok airport and business transfers, or a car with driver. Several vehicle types.', 'รับส่งสนามบินกรุงเทพฯ รับส่งธุรกิจ และเหมารถพร้อมคนขับ มีรถให้เลือกหลายแบบ'],
    points: [
      ['機場接送', '机场接送', 'Airport transfers', 'รับส่งสนามบิน'],
      ['機場快速通關', '机场快速通关', 'Airport fast track', 'บริการ Fast Track ที่สนามบิน'],
      ['商務接送與專屬車隊', '商务接送与专属车队', 'Business transfers and fleet hire', 'รับส่งธุรกิจและจัดขบวนรถ'],
    ], member: true, url: G + '{site}/luxuria-thai-golf-travel', ...LUX },
  { id: 'daytour', group: 'luxuria', brand: ['翡璨泰國旅遊', '翡璨泰国旅游', 'Luxuria Thai Travel', 'Luxuria Thai Travel'],
    title: ['一日遊與客製行程', '一日游与定制行程', 'Day trips and custom tours', 'เที่ยววันเดียวและทัวร์จัดเฉพาะ'],
    lead: ['選一條路線，或告訴我們想去哪裡，由中文地陪與專車同行。', '选一条路线，或告诉我们想去哪里，由中文地陪与专车同行。', 'Pick a route or tell us where to go. Private car, with Chinese-speaking guides.', 'เลือกเส้นทาง หรือบอกเราว่าอยากไปไหน มีรถส่วนตัวและไกด์พูดภาษาจีน'],
    points: [
      ['家族與員工旅遊', '家族与员工旅游', 'Family and staff trips', 'ทริปครอบครัวและพนักงาน'],
      ['企業會議與場地安排', '企业会议与场地安排', 'Corporate meetings and venues', 'จัดประชุมและสถานที่สำหรับองค์กร'],
      ['代訂飯店、餐廳與門票', '代订酒店、餐厅与门票', 'Hotel, restaurant and ticket booking', 'จองโรงแรม ร้านอาหาร และบัตรเข้าชม'],
    ], tours: true, url: G + '{site}/luxuria-thai-golf-travel', ...LUX },
  { id: 'golf', group: 'luxuria', brand: ['翡璨泰國高爾夫旅遊', '翡璨泰国高尔夫旅游', 'Luxuria Thai Golf', 'Luxuria Thai Golf'],
    title: ['安排泰國高爾夫', '安排泰国高尔夫', 'Plan golf in Thailand', 'จัดทริปกอล์ฟในไทย'],
    lead: ['代訂球場、安排交通與住宿，也可規劃球賽。', '代订球场、安排交通与住宿，也可策划球赛。', 'Tee times, transport and hotels arranged for you, including tournaments.', 'จองสนาม จัดรถและที่พัก รวมถึงจัดการแข่งขันกอล์ฟ'],
    points: [
      ['代訂球場', '代订球场', 'Tee-time booking', 'จองสนามกอล์ฟ'],
      ['高爾夫行程規劃', '高尔夫行程规划', 'Golf itineraries', 'วางแผนทริปกอล์ฟ'],
      ['企業球賽', '企业球赛', 'Corporate tournaments', 'การแข่งขันกอล์ฟองค์กร'],
    ], url: G + '{site}/luxuria-thai-golf-travel', wechat: 'Luxuria360', tel: '+66 63 886 1888', line: 'https://page.line.me/luxuria360' },
  { id: 'shortstay', group: 'more', brand: ['暹境旅宿', '暹境旅宿', 'HEAVENSIAM', 'HEAVENSIAM'],
    title: ['泰國短租旅宿', '泰国短租旅宿', 'Short stays in Thailand', 'ที่พักระยะสั้นในไทย'],
    lead: ['曼谷、普吉、蘇梅、芭達雅與華欣的公寓及別墅。', '曼谷、普吉、苏梅、芭提雅与华欣的公寓及别墅。', 'Apartments and villas in Bangkok, Phuket, Samui, Pattaya and Hua Hin.', 'อพาร์ตเมนต์และวิลล่าในกรุงเทพฯ ภูเก็ต สมุย พัทยา และหัวหิน'],
    points: [
      ['整套公寓', '整套公寓', 'Whole apartments', 'อพาร์ตเมนต์ทั้งห้อง'],
      ['包棟別墅', '整栋别墅', 'Private villas', 'วิลล่าทั้งหลัง'],
      ['家庭、朋友與商務住宿', '家庭、朋友与商务住宿', 'Family, group and business stays', 'ที่พักสำหรับครอบครัว กลุ่มเพื่อน และธุรกิจ'],
    ], url: G + '{site}/heavensiam' },
  { id: 'furnish', group: 'more', brand: ['TRIG STUDIO 三角點', 'TRIG STUDIO 三角点', 'TRIG STUDIO', 'TRIG STUDIO'],
    title: ['室內設計與家具家電', '室内设计与家具家电', 'Design and furnish a home', 'ออกแบบภายในและจัดหาเฟอร์นิเจอร์'],
    lead: ['為泰國的住宅與商業空間提供設計、裝潢施工與家具家電配置。', '为泰国的住宅与商业空间提供设计、装修施工与家具家电配置。', 'Design, fit-out and furnishing for homes and commercial spaces in Thailand.', 'ออกแบบ ตกแต่ง และจัดหาเฟอร์นิเจอร์สำหรับบ้านและพื้นที่เชิงพาณิชย์ในไทย'],
    points: [
      ['住宅與商業空間設計', '住宅与商业空间设计', 'Residential and commercial design', 'ออกแบบที่อยู่อาศัยและพื้นที่เชิงพาณิชย์'],
      ['工程裝潢施作', '工程装修施工', 'Fit-out and construction work', 'งานก่อสร้างและตกแต่งภายใน'],
      ['家具家電與軟裝佈置', '家具家电与软装布置', 'Furniture, appliances and styling', 'เฟอร์นิเจอร์ เครื่องใช้ไฟฟ้า และของตกแต่ง'],
    ], url: G + '{site}/trig-studio' },
  { id: 'accomy', group: 'more', brand: ['愛客旅 ACCOMY', '爱客旅 ACCOMY', 'ACCOMY', 'ACCOMY'],
    title: ['預訂機票、飯店與商務差旅', '预订机票、酒店与商务差旅', 'Book flights, hotels and business travel', 'จองตั๋วเครื่องบิน โรงแรม และทริปธุรกิจ'],
    lead: ['為個人與企業安排住宿及差旅，從商務飯店到度假村。', '为个人与企业安排住宿及差旅，从商务酒店到度假村。', 'Stays and travel for individuals and companies, from business hotels to resorts.', 'จัดหาที่พักและการเดินทางสำหรับบุคคลและองค์กร ตั้งแต่โรงแรมธุรกิจถึงรีสอร์ต'],
    points: [
      ['機票與飯店諮詢', '机票与酒店咨询', 'Flight and hotel enquiries', 'สอบถามตั๋วเครื่องบินและโรงแรม'],
      ['企業差旅方案', '企业差旅方案', 'Corporate travel plans', 'แผนการเดินทางสำหรับองค์กร'],
      ['預約平台展示', '预约平台演示', 'Platform demo', 'นัดสาธิตการใช้งานระบบ'],
    ], url: 'https://www.accomy.com/book-a-demo' },
  { id: 'education', group: 'more', brand: ['三遷國際教育', '三迁国际教育', 'LIGHT U Education', 'LIGHT U Education'],
    title: ['申請國際學校與簽證', '申请国际学校与签证', 'Apply to schools and for visas', 'สมัครโรงเรียนนานาชาติและวีซ่า'],
    lead: ['泰國、英國與杜拜的學校諮詢，並協助學生、陪讀與長期居留簽證。', '泰国、英国与迪拜的学校咨询，并协助学生、陪读与长期居留签证。', 'School advice for Thailand, the UK and Dubai, with help for student, guardian and long-stay visas.', 'ให้คำปรึกษาโรงเรียนในไทย สหราชอาณาจักร และดูไบ พร้อมช่วยเรื่องวีซ่านักเรียน ผู้ปกครอง และพำนักระยะยาว'],
    points: [
      ['選校、訪校與入學準備', '选校、访校与入学准备', 'School matching, visits and test prep', 'เลือกโรงเรียน พาเยี่ยมชม และเตรียมสอบเข้า'],
      ['學生、陪讀與長期簽證', '学生、陪读与长期签证', 'Student, guardian and long-stay visas', 'วีซ่านักเรียน ผู้ปกครอง และพำนักระยะยาว'],
      ['住宿、監護與語言課程', '住宿、监护与语言课程', 'Housing, guardianship and language courses', 'ที่พัก ผู้ปกครองแทน และคอร์สภาษา'],
    ], url: G + '{site}/light-u-education', wechat: 'sqgjjy', tel: '+66 97 975 9977', line: 'https://lin.ee/ZKMABVS' },
];

// Routes published on the group website (Luxuria page). [name, hours, stops], text order as above.
export const TOURS = [
  [['丹嫩莎朵水上市場與美功鐵道市集', '丹嫩沙多水上市场与美功铁道市集', 'Damnoen Saduak floating market and Maeklong railway market', 'ตลาดน้ำดำเนินสะดวกและตลาดร่มหุบแม่กลอง'], '08:30–18:30', ['美功鐵道市集、丹嫩莎朵水上市場、小馬爾地夫咖啡廳、吞武里海鮮', '美功铁道市集、丹嫩沙多水上市场、小马尔代夫咖啡厅、吞武里海鲜', 'Railway market, floating market, Little Maldives café, Thonburi seafood', 'ตลาดร่มหุบ ตลาดน้ำ คาเฟ่ลิตเติลมัลดีฟส์ ซีฟู้ดธนบุรี']],
  [['雙水上市場與叢林騎象', '双水上市场与丛林骑象', 'Two floating markets and an elephant ride', 'สองตลาดน้ำและขี่ช้าง'], '07:30–17:30', ['叢林騎象、老噠叻水上市場、丹嫩莎朵水上市場、美功鐵道市集', '丛林骑象、老哒叻水上市场、丹嫩沙多水上市场、美功铁道市集', 'Elephant ride, Lao Tak Lak market, Damnoen Saduak, railway market', 'ขี่ช้าง ตลาดน้ำเหล่าตั๊กลัก ตลาดน้ำดำเนินสะดวก ตลาดร่มหุบ']],
  [['丹嫩莎朵與安帕瓦水上市場', '丹嫩沙多与安帕瓦水上市场', 'Damnoen Saduak and Amphawa floating markets', 'ตลาดน้ำดำเนินสะดวกและอัมพวา'], '09:00–19:00', ['丹嫩莎朵水上市場、美功鐵道市集、安帕瓦水上市場、吞武里海鮮', '丹嫩沙多水上市场、美功铁道市集、安帕瓦水上市场、吞武里海鲜', 'Damnoen Saduak, railway market, Amphawa, Thonburi seafood', 'ดำเนินสะดวก ตลาดร่มหุบ อัมพวา ซีฟู้ดธนบุรี']],
  [['大皇宮、鄭王廟與夜遊湄南河', '大皇宫、郑王庙与夜游湄南河', 'Grand Palace, Wat Arun and an evening on the river', 'พระบรมมหาราชวัง วัดอรุณ และล่องเจ้าพระยายามเย็น'], '08:30', ['大皇宮、金湯普森博物館、鄭王廟、ICONSIAM', '大皇宫、金汤普森博物馆、郑王庙、ICONSIAM', 'Grand Palace, Jim Thompson House, Wat Arun, ICONSIAM', 'พระบรมมหาราชวัง บ้านจิม ทอมป์สัน วัดอรุณ ไอคอนสยาม']],
  [['賽佛瑞野生動物園', '赛佛瑞野生动物园', 'Safari World', 'ซาฟารีเวิลด์'], '08:00', ['野生動物園、巧克力村晚餐、蘭甘亨夜市', '野生动物园、巧克力村晚餐、兰甘亨夜市', 'Safari World, dinner at Chocolate Ville, Ramkhamhaeng night market', 'ซาฟารีเวิลด์ มื้อเย็นที่ช็อกโกแลตวิลล์ ตลาดกลางคืนรามคำแหง']],
  [['曼谷文青老城', '曼谷文艺老城', 'Creative old-town Bangkok', 'ย่านเก่าสายอาร์ตกรุงเทพฯ'], '', ['Talat Noi、噠叻仔博物館、鄭王廟、河濱夜市', 'Talat Noi、哒叻仔博物馆、郑王庙、河滨夜市', 'Talat Noi, community museum, Wat Arun, Asiatique', 'ตลาดน้อย พิพิธภัณฑ์ตลาดน้อย วัดอรุณ เอเชียทีค']],
  [['三頭象神博物館與古城', '三头象神博物馆与古城', 'Erawan Museum and the Ancient City', 'พิพิธภัณฑ์ช้างเอราวัณและเมืองโบราณ'], '08:00', ['76 府古城、三頭象神博物館、海鷗（依季節）、火車夜市', '76 府古城、三头象神博物馆、海鸥（按季节）、火车夜市', 'Ancient City, Erawan Museum, seagulls in season, train night market', 'เมืองโบราณ พิพิธภัณฑ์ช้างเอราวัณ นกนางนวลตามฤดูกาล ตลาดรถไฟ']],
  [['大城動物園與古蹟', '大城动物园与古迹', 'Ayutthaya zoo and temples', 'สวนสัตว์และโบราณสถานอยุธยา'], '07:30', ['獅子王動物園、蝦市場、瑪哈泰寺、柴瓦塔那蘭寺', '狮子王动物园、虾市场、玛哈泰寺、柴瓦塔那兰寺', 'Zoo, prawn market, Wat Mahathat, Wat Chaiwatthanaram', 'สวนสัตว์ ตลาดกุ้ง วัดมหาธาตุ วัดไชยวัฒนาราม']],
  [['大城遺產與邦芭茵夏宮', '大城遗产与邦芭茵夏宫', 'Ayutthaya heritage and Bang Pa-In Palace', 'มรดกอยุธยาและพระราชวังบางปะอิน'], '08:00–18:00', ['邦芭茵夏宮、船麵、瑪哈泰寺、柴瓦塔那蘭寺、崖差蒙空寺', '邦芭茵夏宫、船面、玛哈泰寺、柴瓦塔那兰寺、崖差蒙空寺', 'Summer palace, boat noodles, Wat Mahathat, Wat Chaiwatthanaram, Wat Yai Chaimongkhon', 'พระราชวังบางปะอิน ก๋วยเตี๋ยวเรือ วัดมหาธาตุ วัดไชยวัฒนาราม วัดใหญ่ชัยมงคล']],
  [['芭達雅包車', '芭提雅包车', 'Pattaya by private car', 'เหมารถเที่ยวพัทยา'], '07:30', ['四方水上市場、老虎園、3D 美術館、東芭樂園', '四方水上市场、老虎园、3D 美术馆、东芭乐园', 'Four Regions floating market, Tiger Park, 3D art museum, Nong Nooch garden', 'ตลาดน้ำ 4 ภาค ไทเกอร์พาร์ค พิพิธภัณฑ์ภาพ 3 มิติ สวนนงนุช']],
  [['佛統府小馬爾地夫', '佛统府小马尔代夫', 'Little Maldives, Nakhon Pathom', 'ลิตเติลมัลดีฟส์ นครปฐม'], '', ['小馬爾地夫咖啡廳、After the Rain 咖啡館、吞武里海鮮、暹羅商圈', '小马尔代夫咖啡厅、After the Rain 咖啡馆、吞武里海鲜、暹罗商圈', 'Little Maldives café, After the Rain café, Thonburi seafood, Siam', 'คาเฟ่ลิตเติลมัลดีฟส์ After the Rain Coffee ซีฟู้ดธนบุรี สยาม']],
];

export const NEWS = [
  { url: TH + '/company-news', title: ['碩盛最新消息', '硕盛最新消息', 'THRONE company news', 'ข่าวล่าสุดของ THRONE'], by: [TH + '/company-news', TH + '/company-news', TH + '/en-gb/company-news', TH + '/en-gb/company-news'] },
  { url: TH + '/launch-preview', title: ['新案預告與優惠', '新项目预告与优惠', 'Launch previews and offers', 'โครงการใหม่และข้อเสนอ'] },
  { url: TH + '/overseas-real-estate-info', title: ['海外房產資訊', '海外房产资讯', 'Overseas property insights', 'ข้อมูลอสังหาริมทรัพย์ต่างประเทศ'] },
];

export const T = {
  name: 'Beyond360 ONE',
  desc: ['Beyond360 Group 全球生活服務入口：海外房產、物業託管、泰國旅遊接送、高爾夫、差旅與國際教育。', 'Beyond360 Group 全球生活服务入口：海外房产、物业托管、泰国旅游接送、高尔夫、差旅与国际教育。', 'One place for Beyond360 Group services: overseas property, management, Thai travel, golf, business trips and education.', 'รวมบริการของ Beyond360 Group ไว้ในที่เดียว: อสังหาริมทรัพย์ ดูแลห้อง ท่องเที่ยวไทย กอล์ฟ ทริปธุรกิจ และการศึกษา'],
  skip: ['跳到主要內容', '跳到主要内容', 'Skip to content', 'ข้ามไปยังเนื้อหา'],
  nav: { home: ['首頁', '首页', 'Home', 'หน้าแรก'], assets: ['我的資產', '我的资产', 'My assets', 'ทรัพย์สิน'], request: ['提出需求', '提出需求', 'Request', 'แจ้งความต้องการ'], contact: ['客服', '客服', 'Support', 'ติดต่อ'], more: ['更多', '更多', 'More', 'เพิ่มเติม'] },
  slogan: ['盛情築就，世代豐碩。', '盛情筑就，世代丰硕。', 'Your World.\nOne Platform.', 'โลกของคุณ\nในที่เดียว'],
  sub: ['買房、收租、旅遊、上學，從這裡找到對的團隊。', '买房、收租、旅游、上学，从这里找到对的团队。', 'Property, rent, travel and school. Find the right team here.', 'ซื้อบ้าน เก็บค่าเช่า ท่องเที่ยว หรือเรียนต่อ เริ่มหาทีมที่ใช่ได้จากที่นี่'],
  cta: ['告訴我們您的需求', '告诉我们您的需求', 'Tell us what you need', 'บอกความต้องการของคุณ'],
  now: ['當地現在時間', '当地现在时间', 'Local time now', 'เวลาท้องถิ่นตอนนี้'],
  news: ['最新資訊', '最新资讯', 'Latest news', 'ข่าวล่าสุด'],
  newsLang: ['', '', 'Most articles are in Chinese.', 'บทความส่วนใหญ่เป็นภาษาจีน'],
  back: ['首頁', '首页', 'Home', 'หน้าแรก'],
  ask: ['提出這項需求', '提出这项需求', 'Request this service', 'แจ้งความต้องการบริการนี้'],
  visit: ['前往服務網站', '前往服务网站', 'Visit the service website', 'ไปที่เว็บไซต์บริการ'],
  resale: ['查看中古屋物件', '查看二手房', 'See resale homes (Chinese)', 'ดูบ้านมือสอง (ภาษาจีน)'],
  direct: ['直接聯絡團隊', '直接联络团队', 'Contact the team directly', 'ติดต่อทีมงานโดยตรง'],
  external: ['在新視窗開啟', '在新窗口打开', 'opens in a new window', 'เปิดในหน้าต่างใหม่'],
  reqTitle: ['提出需求', '提出需求', 'Send a request', 'แจ้งความต้องการ'],
  reqLead: ['填好後，選擇您慣用的通訊方式送出。內容只留在您的手機，本網站不會儲存。', '填好后，选择您惯用的通讯方式发送。内容只留在您的手机，本网站不会保存。', 'Fill this in, then send it with the app you prefer. It stays on your device; this site stores nothing.', 'กรอกข้อมูลแล้วเลือกช่องทางที่สะดวกเพื่อส่ง ข้อมูลอยู่ในเครื่องของคุณเท่านั้น เว็บไซต์นี้ไม่จัดเก็บข้อมูล'],
  fService: ['需要的服務', '需要的服务', 'Service', 'บริการที่ต้องการ'],
  fOther: ['其他需求', '其他需求', 'Something else', 'เรื่องอื่น ๆ'],
  fName: ['怎麼稱呼您', '怎么称呼您', 'Your name', 'ชื่อของคุณ'],
  fPlace: ['城市或地點', '城市或地点', 'City or place', 'เมืองหรือสถานที่'],
  fDate: ['希望日期', '希望日期', 'Preferred date', 'วันที่ต้องการ'],
  fDetail: ['需求說明', '需求说明', 'Details', 'รายละเอียด'],
  fHint: ['例如航班、人數、預算或房號。請勿填寫護照號碼或銀行帳號。', '例如航班、人数、预算或房号。请勿填写护照号码或银行账号。', 'For example flight, group size, budget or unit number. Do not include passport or bank details.', 'เช่น เที่ยวบิน จำนวนคน งบประมาณ หรือเลขห้อง โปรดอย่าใส่เลขหนังสือเดินทางหรือบัญชีธนาคาร'],
  optional: ['選填', '选填', 'optional', 'ไม่บังคับ'],
  send: ['選擇送出方式', '选择发送方式', 'Choose how to send', 'เลือกช่องทางส่ง'],
  viaWa: ['用 WhatsApp 傳送', '用 WhatsApp 发送', 'Send with WhatsApp', 'ส่งทาง WhatsApp'],
  viaLine: ['複製內容並開啟 LINE', '复制内容并打开 LINE', 'Copy and open LINE', 'คัดลอกแล้วเปิด LINE'],
  viaMail: ['用 Email 傳送', '用 Email 发送', 'Send by email', 'ส่งทางอีเมล'],
  viaWx: ['複製內容，用微信傳送', '复制内容，用微信发送', 'Copy for WeChat', 'คัดลอกเพื่อส่งทาง WeChat'],
  wxDone: ['內容已複製。請在微信搜尋 {id} 並貼上。', '内容已复制。请在微信搜索 {id} 并粘贴。', 'Copied. Search for {id} in WeChat and paste.', 'คัดลอกแล้ว ค้นหา {id} ใน WeChat แล้ววางข้อความ'],
  copied: ['已複製', '已复制', 'Copied', 'คัดลอกแล้ว'],
  copyFail: ['無法自動複製，請長按選取：', '无法自动复制，请长按选取：', 'Could not copy. Press and hold to select:', 'คัดลอกอัตโนมัติไม่ได้ โปรดกดค้างเพื่อเลือก:'],
  msgHead: ['【Beyond360 ONE 需求】', '【Beyond360 ONE 需求】', '[Beyond360 ONE request]', '[คำขอจาก Beyond360 ONE]'],
  conTitle: ['聯絡我們', '联络我们', 'Contact us', 'ติดต่อเรา'],
  quick: ['線上客服', '在线客服', 'Message us', 'ส่งข้อความหาเรา'],
  phone: ['電話', '电话', 'Phone', 'โทรศัพท์'],
  wechat: ['微信', '微信', 'WeChat', 'WeChat'],
  address: ['地址', '地址', 'Address', 'ที่อยู่'],
  copy: ['複製', '复制', 'Copy', 'คัดลอก'],
  offices: ['各地辦公室', '各地办公室', 'Offices', 'สำนักงาน'],
  moreTitle: ['設定與說明', '设置与说明', 'Settings and help', 'การตั้งค่าและความช่วยเหลือ'],
  install: ['加到手機桌面', '添加到手机桌面', 'Add to your home screen', 'เพิ่มลงหน้าจอหลัก'],
  installLead: ['不必透過 App 商店下載。不安裝也能使用所有功能。', '无需通过应用商店下载。不安装也能使用所有功能。', 'No app store needed. Everything also works without installing.', 'ไม่ต้องดาวน์โหลดจากแอปสโตร์ และใช้งานได้ครบแม้ไม่ติดตั้ง'],
  installBtn: ['立即安裝', '立即安装', 'Install now', 'ติดตั้งเลย'],
  installed: ['您正在使用已安裝的版本。', '您正在使用已安装的版本。', 'You are using the installed app.', 'คุณกำลังใช้เวอร์ชันที่ติดตั้งแล้ว'],
  iosH: ['iPhone（Safari）', 'iPhone（Safari）', 'iPhone (Safari)', 'iPhone (Safari)'],
  ios: [['點選「分享」', '選擇「加入主畫面」', '點選「加入」'], ['点按「分享」', '选择「添加到主屏幕」', '点按「添加」'], ['Tap Share', 'Choose Add to Home Screen', 'Tap Add'], ['แตะ “แชร์”', 'เลือก “เพิ่มไปยังหน้าจอโฮม”', 'แตะ “เพิ่ม”']],
  andH: ['Android', 'Android', 'Android', 'Android'],
  and: [['開啟瀏覽器選單', '選擇「安裝應用程式」或「加到主畫面」', '確認安裝'], ['打开浏览器菜单', '选择「安装应用」或「添加到桌面」', '确认安装'], ['Open the browser menu', 'Choose Install app or Add to Home screen', 'Confirm'], ['เปิดเมนูเบราว์เซอร์', 'เลือก “ติดตั้งแอป” หรือ “เพิ่มลงในหน้าจอหลัก”', 'ยืนยัน']],
  wxH: ['在微信中開啟時', '在微信中打开时', 'Inside WeChat', 'เมื่อเปิดใน WeChat'],
  wx: [['點選右上角「···」', '選擇在瀏覽器開啟', '再依上方步驟加入桌面'], ['点按右上角「···」', '选择在浏览器打开', '再按上方步骤添加到桌面'], ['Tap ··· at the top right', 'Choose to open in your browser', 'Then follow the steps above'], ['แตะ ··· ที่มุมขวาบน', 'เลือกเปิดในเบราว์เซอร์', 'แล้วทำตามขั้นตอนด้านบน']],
  language: ['語言', '语言', 'Language', 'ภาษา'],
  cn: ['中國大陸模式', '中国大陆模式', 'Mainland China mode', 'โหมดจีนแผ่นดินใหญ่'],
  cnLead: ['優先顯示微信、電話與 Email，隱藏在當地無法使用的服務。', '优先显示微信、电话与 Email，隐藏在当地无法使用的服务。', 'Shows WeChat, phone and email first and hides apps that do not work there.', 'แสดง WeChat โทรศัพท์ และอีเมลก่อน และซ่อนแอปที่ใช้ในจีนไม่ได้'],
  about: ['隱私與條款', '隐私与条款', 'Privacy and terms', 'ความเป็นส่วนตัวและข้อกำหนด'],
  aboutLead: ['本網站不使用 Cookie 或追蹤工具，只在您的裝置記住語言與模式設定。', '本网站不使用 Cookie 或跟踪工具，只在您的设备记住语言与模式设置。', 'This site uses no cookies or trackers. It only remembers your language and mode on this device.', 'เว็บไซต์นี้ไม่ใช้คุกกี้หรือเครื่องมือติดตาม จดจำเพียงภาษาและโหมดในเครื่องของคุณ'],
  privacy: ['隱私權政策', '隐私权政策', 'Privacy policy', 'นโยบายความเป็นส่วนตัว'],
  terms: ['免責聲明', '免责声明', 'Disclaimer', 'ข้อจำกัดความรับผิดชอบ'],
  group: ['集團官網', '集团官网', 'Group website', 'เว็บไซต์กลุ่มบริษัท'],
  offline: ['目前離線。服務說明與電話仍可查看。', '目前离线。服务说明与电话仍可查看。', 'You are offline. Service details and phone numbers still work.', 'คุณออฟไลน์อยู่ ยังดูรายละเอียดบริการและเบอร์โทรได้'],
  update: ['有新版本', '有新版本', 'A new version is ready', 'มีเวอร์ชันใหม่'],
  reload: ['更新', '更新', 'Update', 'อัปเดต'],

  assetsTitle: ['我的資產', '我的资产', 'My assets', 'ทรัพย์สินของฉัน'],
  assetsLead: ['用您的 Email 和密碼登入 JGB 物業系統，隨時查看託管中的房產。', '用您的 Email 和密码登录 JGB 物业系统，随时查看托管中的房产。', 'Sign in to the JGB property system with your email and password to see the homes we manage for you.', 'เข้าสู่ระบบ JGB ด้วยอีเมลและรหัสผ่าน เพื่อดูห้องที่เราดูแลให้คุณ'],
  fAbout: ['哪一項服務', '哪一项服务', 'Which service', 'บริการใด'],
  assetsMore: ['可以查看哪些資料', '可以查看哪些资料', 'What you can see', 'ดูอะไรได้บ้าง'],
  assetsBtn: ['登入我的資產', '登录我的资产', 'Sign in to my assets', 'เข้าสู่ระบบทรัพย์สิน'],
  assetsSee: ['登入後可以查看', '登录后可以查看', 'What you can see', 'สิ่งที่ดูได้หลังเข้าสู่ระบบ'],
  assetsList: [['所有房源物件', '財務報表', '租金', '修繕', '清潔', '租約', '託管日期'], ['所有房源', '财务报表', '租金', '维修', '清洁', '租约', '托管日期'], ['All your properties', 'Financial statements', 'Rent', 'Repairs', 'Cleaning', 'Leases', 'Management dates'], ['ห้องทั้งหมดของคุณ', 'รายงานการเงิน', 'ค่าเช่า', 'งานซ่อม', 'งานทำความสะอาด', 'สัญญาเช่า', 'ระยะเวลาฝากดูแล']],
  assetsSafe: ['密碼只在 JGB 的網頁輸入，Beyond360 ONE 不會取得或儲存。', '密码只在 JGB 的网页输入，Beyond360 ONE 不会取得或保存。', 'You enter your password on the JGB page. Beyond360 ONE never receives or stores it.', 'คุณกรอกรหัสผ่านบนหน้าเว็บของ JGB เท่านั้น Beyond360 ONE ไม่ได้รับและไม่จัดเก็บรหัสผ่าน'],
  assetsHelp: ['無法登入，或還沒有帳號', '无法登录，或还没有账号', 'Cannot sign in, or no account yet', 'เข้าสู่ระบบไม่ได้ หรือยังไม่มีบัญชี'],
  assetsAsk: ['聯絡客服協助登入', '联络客服协助登录', 'Ask support for help', 'ขอความช่วยเหลือจากทีมงาน'],
  risk: ['國外不動產投資具有風險，請詳閱文件並審慎考量再行交易。', '境外不动产投资具有风险，请详阅文件并审慎考虑后再交易。', 'Overseas property carries risk. Read all documents carefully before you commit.', 'การลงทุนอสังหาริมทรัพย์ต่างประเทศมีความเสี่ยง โปรดศึกษาเอกสารให้ครบถ้วนก่อนตัดสินใจ'],
  memTitle: ['會員接送福利', '会员接送福利', 'Member transfer benefit', 'สิทธิ์รถรับส่งสำหรับสมาชิก'],
  memLead: [`透過碩盛購屋的客戶，每年 ${MEMBER.trips} 次曼谷機場免費接送，來回算一次。`, `通过硕盛购房的客户，每年 ${MEMBER.trips} 次曼谷机场免费接送，来回算一次。`, `Clients who bought through THRONE get ${MEMBER.trips} free Bangkok airport transfers a year. A round trip counts as one.`, `ลูกค้าที่ซื้อผ่าน THRONE รับสิทธิ์รับส่งสนามบินกรุงเทพฯ ฟรีปีละ ${MEMBER.trips} ครั้ง (ไป-กลับนับเป็น 1 ครั้ง)`],
  memCols: [['單程加價', '轎車、SUV', '廂型車'], ['单程加价', '轿车、SUV', '厢型车'], ['Extra, each way', 'Sedan or SUV', 'Van'], ['ส่วนเพิ่มต่อเที่ยว', 'รถเก๋ง / SUV', 'รถตู้']],
  memFree: ['免費', '免费', 'Free', 'ฟรี'],
  memPlaces: [['曼谷', '芭達雅', '華欣'], ['曼谷', '芭提雅', '华欣'], ['Bangkok', 'Pattaya', 'Hua Hin'], ['กรุงเทพฯ', 'พัทยา', 'หัวหิน']],
  memNote: ['金額為泰銖，去程、回程各收一次。預約前由專員確認資格與車型。', '金额为泰铢，去程、回程各收一次。预约前由专员确认资格与车型。', 'Prices in THB, charged on the way there and again on the way back. We confirm eligibility and vehicle type before booking.', 'ราคาเป็นบาท คิดแยกขาไปและขากลับ เจ้าหน้าที่จะตรวจสอบสิทธิ์และประเภทรถก่อนจอง'],
  tours: ['熱門一日遊', '热门一日游', 'Popular day trips', 'ทริปวันเดียวยอดนิยม'],
  toursNote: ['部分門票與活動另計，實際路線與價格以專員報價為準。', '部分门票与活动另计，实际路线与价格以专员报价为准。', 'Some tickets and activities cost extra. We confirm the final route and price with you.', 'บัตรเข้าชมและกิจกรรมบางรายการมีค่าใช้จ่ายเพิ่ม เจ้าหน้าที่จะยืนยันเส้นทางและราคาอีกครั้ง'],
  tourAsk: ['詢問這條路線', '咨询这条路线', 'Ask about this trip', 'สอบถามทริปนี้'],
  care: ['意見與申訴', '意见与投诉', 'Feedback and complaints', 'ความคิดเห็นและร้องเรียน'],
  survey: ['填寫滿意度調查', '填写满意度调查', 'Rate our service', 'ให้คะแนนบริการ'],
  surveyLead: ['三個評分，不到一分鐘。', '三个评分，不到一分钟。', 'Three ratings. Takes under a minute.', 'ให้คะแนน 3 ข้อ ใช้เวลาไม่ถึงหนึ่งนาที'],
  surveyQ: [['整體滿意度', '回覆速度', '人員專業度'], ['整体满意度', '回复速度', '人员专业度'], ['Overall satisfaction', 'Speed of reply', 'Staff expertise'], ['ความพึงพอใจโดยรวม', 'ความรวดเร็วในการตอบ', 'ความเชี่ยวชาญของเจ้าหน้าที่']],
  low: ['不滿意', '不满意', 'Poor', 'ไม่พอใจ'],
  high: ['非常滿意', '非常满意', 'Excellent', 'พอใจมาก'],
  fComment: ['想對我們說的話', '想对我们说的话', 'Anything to add', 'ข้อเสนอแนะเพิ่มเติม'],
  complaint: ['提出客訴', '提出投诉', 'Make a complaint', 'ร้องเรียน'],
  complaintLead: ['填寫表單，告訴我們發生了什麼事。', '填写表单，告诉我们发生了什么事。', 'Fill in the form and tell us what happened.', 'กรอกแบบฟอร์มเพื่อบอกเราว่าเกิดอะไรขึ้น'],
  fWhen: ['發生日期', '发生日期', 'Date it happened', 'วันที่เกิดเหตุ'],
  fRef: ['房號、訂單或行程', '房号、订单或行程', 'Unit, booking or trip', 'เลขห้อง หมายเลขจอง หรือทริป'],
  fWhat: ['發生了什麼事', '发生了什么事', 'What happened', 'เกิดอะไรขึ้น'],
  fWish: ['希望如何處理', '希望如何处理', 'How we can put it right', 'ต้องการให้แก้ไขอย่างไร'],
  fReach: ['聯絡電話或帳號', '联络电话或账号', 'Phone or account to reach you', 'เบอร์โทรหรือบัญชีสำหรับติดต่อกลับ'],
  fMissing: ['請先填寫：', '请先填写：', 'Please complete: ', 'โปรดกรอก: '],
  sendLead: ['送出時會開啟您選的通訊 App，內容不會存在本網站。', '发送时会打开您选的通讯 App，内容不会保存在本网站。', 'Sending opens the app you choose. This site stores nothing.', 'เมื่อส่ง ระบบจะเปิดแอปที่คุณเลือก เว็บไซต์นี้ไม่จัดเก็บข้อมูล'],
  msgSurvey: ['【滿意度調查】', '【满意度调查】', '[Service rating]', '[แบบประเมินบริการ]'],
  msgComplaint: ['【客訴】', '【投诉】', '[Complaint]', '[ร้องเรียน]'],
};
