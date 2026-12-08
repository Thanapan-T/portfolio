/* TH / EN toggle.
   English is the source text in the HTML; this file swaps visible text nodes
   to Thai using the dictionary below. Names (works, artists, schools, events)
   and hashtags stay in English. To translate new text, add  'English': 'ไทย'. */
(() => {
  const TH = {
    // ---- navigation / shared
    'Works': 'ผลงาน',
    'About': 'เกี่ยวกับ',
    'Multidisciplinary Designer': 'นักออกแบบสหสาขา',
    'Instagram': 'อินสตาแกรม',
    'Contact': 'ติดต่อ',
    'See more': 'ดูเพิ่มเติม',
    'Home': 'หน้าแรก',
    'Mail': 'อีเมล',
    'Top ↑': 'ขึ้นด้านบน ↑',
    'Close': 'ปิด',
    'Bangkok, Thailand': 'กรุงเทพฯ ประเทศไทย',
    '← Previous': '← ก่อนหน้า',
    'Next →': 'ถัดไป →',
    'Capabilities': 'ความสามารถ',
    'Live Visuals & Stage': 'ภาพเคลื่อนไหวสดและเวที',
    'Résumé (PDF)': 'เรซูเม่ (PDF)',
    'Download PDF': 'ดาวน์โหลด PDF',
    // ---- custom cursor labels
    'View project': 'ดูผลงาน',
    'Enlarge': 'ขยายภาพ',
    'Previous': 'ก่อนหน้า',
    'Next': 'ถัดไป',
    'Previous work': 'ผลงานก่อนหน้า',
    'Next work': 'ผลงานถัดไป',
    'View category': 'ดูหมวดหมู่',
    'Jump to work': 'ไปที่ผลงาน',
    'Send email': 'ส่งอีเมล',
    'Open link': 'เปิดลิงก์',
    'Filter': 'กรอง',
    'Open': 'เปิด',
    'Select': 'เลือก',
    'Switch language': 'เปลี่ยนภาษา',
    'Back to top': 'กลับด้านบน',
    'More Work': 'ผลงานอื่น',
    'All works': 'ผลงานทั้งหมด',
    'Sound on': 'เปิดเสียง',
    'Sound off': 'ปิดเสียง',
    'Tap for sound': 'แตะเพื่อเปิดเสียง',

    // ---- landing / categories
    'Selected Works': 'ผลงานคัดสรร',
    'Choose a category': 'เลือกหมวดหมู่',
    'or': 'หรือ',
    'view all': 'ดูทั้งหมด',
    'Exhibition': 'นิทรรศการ',
    'Live Visuals': 'ภาพเคลื่อนไหวสด',
    '& Stage': 'และเวที',
    'Illustration': 'ภาพประกอบ',
    'Digital Design': 'ดิจิทัลดีไซน์',
    'New digital design work coming soon.': 'ผลงานดิจิทัลดีไซน์ใหม่ เร็ว ๆ นี้',
    'All': 'ทั้งหมด',
    'Ongoing': 'ต่อเนื่อง',
    'New illustration work coming soon.': 'ผลงานภาพประกอบใหม่ เร็ว ๆ นี้',

    // ---- work types / labels
    'Interactive installation': 'อินสตอลเลชันแบบมีปฏิสัมพันธ์',
    'Interactive Installation': 'อินสตอลเลชันแบบมีปฏิสัมพันธ์',
    'Media sculpture': 'ประติมากรรมสื่อ',
    'Light installation': 'อินสตอลเลชันแสง',
    'Light Installation': 'อินสตอลเลชันแสง',
    'Interactive lanterns': 'โคมไฟแบบมีปฏิสัมพันธ์',
    'Outdoor, night': 'กลางแจ้ง ยามค่ำคืน',
    'Materials & diorama': 'วัสดุและไดโอรามา',
    'Exhibition design': 'ออกแบบนิทรรศการ',
    'Exhibition Design': 'ออกแบบนิทรรศการ',
    'Spatial installation': 'อินสตอลเลชันเชิงพื้นที่',
    'Live visuals': 'ภาพเคลื่อนไหวสด',
    'Audio-visual performance': 'การแสดงภาพและเสียง',
    'Key visual & stage visuals': 'คีย์วิชวลและภาพบนเวที',
    'Key Visual + Stage Visuals': 'คีย์วิชวล + ภาพบนเวที',
    'Two works, one event': 'สองผลงาน หนึ่งงาน',
    'Two artists, one event': 'สองศิลปิน หนึ่งงาน',
    'Event key visual': 'คีย์วิชวลของงาน',
    'Stage visuals for Violette Wautier': 'ภาพบนเวทีสำหรับ Violette Wautier',
    'Club visuals': 'ภาพสำหรับคลับ',
    'Club Visuals for Yorsab + NVST': 'ภาพสำหรับคลับ Yorsab + NVST',
    'Club Visuals · Yorsab + NVST': 'ภาพสำหรับคลับ · Yorsab + NVST',
    'LED wall content': 'คอนเทนต์จอ LED',
    'Visuals for Yorsab': 'ภาพสำหรับ Yorsab',
    'Visuals for NVST': 'ภาพสำหรับ NVST',
    'Unofficial lyric video': 'ลิริกวิดีโอ (ไม่เป็นทางการ)',
    'Unofficial Lyric Video': 'ลิริกวิดีโอ (ไม่เป็นทางการ)',
    'Lyric Video': 'ลิริกวิดีโอ',
    'Motion graphic': 'โมชันกราฟิก',
    '3D & kinetic typography': '3D และไทโปกราฟีเคลื่อนไหว',
    'Audio-reactive poster': 'โปสเตอร์ตอบสนองเสียง',
    'Audio-Reactive Poster': 'โปสเตอร์ตอบสนองเสียง',
    'Unofficial': 'ไม่เป็นทางการ',
    'Digital sculpture': 'ประติมากรรมดิจิทัล',
    '3D modelling & rendering': 'การขึ้นโมเดลและเรนเดอร์ 3D',
    '3D Sculpture': 'ประติมากรรม 3D',
    'Postcard series': 'ชุดโปสการ์ด',
    'Postcard Illustration': 'ภาพประกอบโปสการ์ด',
    'Digital painting': 'จิตรกรรมดิจิทัล',
    'Artist booth': 'บูธศิลปิน',
    'Booth & Merchandise': 'บูธและสินค้า',
    'Resin object': 'วัตถุเรซิน',
    'Resin Keychain': 'พวงกุญแจเรซิน',
    'Keychain': 'พวงกุญแจ',
    'From sketch to 3D': 'จากภาพสเก็ตช์สู่ 3D',
    '3D-printed sculpture': 'ประติมากรรมพิมพ์ 3 มิติ',
    '3D-Printed Sculpture': 'ประติมากรรมพิมพ์ 3 มิติ',
    'Mixed media': 'สื่อผสม',
    'Expertise': 'ความเชี่ยวชาญ',
    'Contemporary Creative Process, 2025': 'วิชา Contemporary Creative Process, 2025',
    'Display Design, 2026': 'วิชา Display Design, 2026',
    'Freshmen Night, 2026': 'Freshmen Night, 2026',

    // ---- captions
    'Pavilion': 'พาวิลเลียน',
    'Pavilion — video': 'พาวิลเลียน — วิดีโอ',
    'Colour states': 'สีที่เปลี่ยนไป',
    'Night — video': 'ยามค่ำคืน — วิดีโอ',
    'Lantern': 'โคมไฟ',
    'Intervention': 'การเข้าไปขัดขวาง',
    'Installation — video': 'อินสตอลเลชัน — วิดีโอ',
    'Installation view': 'ภาพรวมผลงาน',
    'Plinth': 'แท่นตั้ง',
    'Projection on sculpture': 'การฉายภาพบนประติมากรรม',
    'Room view': 'ภาพรวมห้อง',
    'Visitors': 'ผู้ชม',
    'Visitors and the work —': 'ผู้ชมกับผลงาน —',
    'Process — sensor prototype': 'กระบวนการ — ต้นแบบเซนเซอร์',
    'Still': 'ภาพนิ่ง',
    'Translucent landscape': 'ภูมิทัศน์โปร่งแสง',
    'The river': 'สายน้ำ',
    'Texture': 'พื้นผิว',
    'Process — installation': 'กระบวนการ — การติดตั้ง',
    'Lanterns at night —': 'โคมไฟยามค่ำคืน —',
    'Daylight': 'ตอนกลางวัน',
    'Red state': 'สถานะสีแดง',
    'Process — LED rings': 'กระบวนการ — วงแหวน LED',
    'Visual loop': 'ภาพวนซ้ำ',
    'Projection': 'การฉายภาพ',
    'Live': 'การแสดงสด',
    'On stage': 'บนเวที',
    'Mandala': 'แมนดาลา',
    'Structure': 'โครงสร้าง',
    'Scanned face': 'ใบหน้าจากการสแกน',
    'Live visual — video': 'ภาพสด — วิดีโอ',
    'Process — scan': 'กระบวนการ — การสแกน',
    'Process — model': 'กระบวนการ — โมเดล',
    'Process — TouchDesigner output': 'กระบวนการ — ผลลัพธ์จาก TouchDesigner',
    'Opening key visual': 'คีย์วิชวลเปิดงาน',
    'Key visual on stage': 'คีย์วิชวลบนเวที',
    'Stage': 'เวที',
    'Violette Wautier — live': 'Violette Wautier — การแสดงสด',
    '— stage visuals': '— ภาพบนเวที',
    'Yorsab — booth': 'Yorsab — บูธดีเจ',
    'NVST — booth': 'NVST — บูธดีเจ',
    'Activity table': 'โต๊ะกิจกรรม',
    'Exhibition plan': 'แปลนนิทรรศการ',
    'Detail': 'รายละเอียด',
    'Interactive Stage Visuals': 'ภาพบนเวทีแบบมีปฏิสัมพันธ์',
    'Visual Identity': 'อัตลักษณ์ภาพ',
    'Editorial Design': 'การออกแบบสิ่งพิมพ์',
    'Cover': 'ปก',
    'Pattern page': 'หน้าแพตเทิร์น',
    'Workshop opener': 'หน้าเปิดเวิร์กช็อป',
    'Floor projection — video': 'การฉายภาพบนพื้น — วิดีโอ',
    'Palace scene — video': 'ฉากพระราชวัง — วิดีโอ',
    'Forest scene — video': 'ฉากป่า — วิดีโอ',
    'Palace scene —': 'ฉากพระราชวัง —',
    'Water floor —': 'ผืนน้ำบนพื้นเวที —',
    'Blue spirit scene —': 'ฉากวิญญาณสีน้ำเงิน —',
    'Fire scene —': 'ฉากไฟ —',
    'Scene sequence —': 'ลำดับฉาก —',
    'Whole stage —': 'มุมมองทั้งเวที —',
    'Fire scene — video': 'ฉากไฟ — วิดีโอ',
    'Whole stage — video': 'มุมมองทั้งเวที — วิดีโอ',
    'Interactive stage visuals': 'ภาพบนเวทีแบบมีปฏิสัมพันธ์',
    'Projected visuals and electronics for a Khon stage production. Custom-built UWB tags track each performer, and TouchDesigner turns their positions into light on the floor that follows every dancer.': 'ภาพฉายและงานอิเล็กทรอนิกส์สำหรับการแสดงโขนบนเวที แท็ก UWB ที่สร้างขึ้นเองติดตามนักแสดงแต่ละคน และ TouchDesigner เปลี่ยนตำแหน่งเป็นแสงบนพื้นที่เคลื่อนตามนักแสดงทุกคน',
    'Passage Upon the Sea': 'นฤมิตรข้ามสมุทร',
    'Up on the River': 'ตำน้ำพริกละลายแม่น้ำ',
    'Poster — fishing-tool wisdom': 'โปสเตอร์ — ภูมิปัญญาอุปกรณ์ตกปลา',
    'Identity guide': 'คู่มืออัตลักษณ์',
    'Poster — fish of the Chao Phraya estuary': 'โปสเตอร์ — ปลาปากแม่น้ำเจ้าพระยา',
    'Top 10 local fish': '10 อันดับปลาที่พบบ่อย',
    'Community poster': 'โปสเตอร์ชุมชน',
    'Logo on site': 'โลโก้ในพื้นที่จริง',
    'Wayfinding icons': 'ไอคอนป้ายบอกทาง',
    'Fishing tools — navy': 'อุปกรณ์ตกปลา — สีกรมท่า',
    'Interaction — video': 'การมีปฏิสัมพันธ์ — วิดีโอ',
    'Lantern — video': 'โคมไฟ — วิดีโอ',
    'Process — TouchDesigner simulation': 'กระบวนการ — การจำลองใน TouchDesigner',
    'Exhibition board — Samyan today': 'บอร์ดนิทรรศการ — สามย่านในวันนี้',
    'Exhibition board — Samyan in the past': 'บอร์ดนิทรรศการ — สามย่านในวันวาน',
    'Poster': 'โปสเตอร์',
    'Exhibition map': 'ผังการเดินชมนิทรรศการ',
    'Key illustration': 'ภาพประกอบหลัก',
    'Illustration set': 'ชุดภาพประกอบ',
    'Background': 'ฉากหลัง',
    'Lyric video —': 'ลิริกวิดีโอ —',
    'Experimental posters': 'โปสเตอร์ทดลอง',
    '— side project': '— โปรเจกต์เสริม',
    'Experimental poster': 'โปสเตอร์ทดลอง',
    'Main view': 'มุมหลัก',
    'Side view': 'มุมด้านข้าง',
    'Full figure': 'เต็มตัว',
    'Process — sculpting': 'กระบวนการ — การปั้น',
    'Postcard 1': 'โปสการ์ด 1', 'Postcard 2': 'โปสการ์ด 2', 'Postcard 3': 'โปสการ์ด 3',
    'Postcard 4': 'โปสการ์ด 4', 'Postcard 5': 'โปสการ์ด 5',
    'Booth': 'บูธ',
    'Prints': 'ภาพพิมพ์',
    'Display': 'การจัดแสดง',
    'Keychains': 'พวงกุญแจ',
    'Stickers': 'สติกเกอร์',
    'Resin keychain': 'พวงกุญแจเรซิน',
    'With clip': 'พร้อมตะขอ',
    'Variant': 'อีกแบบ',
    'In hand': 'ในมือ',
    'Render': 'ภาพเรนเดอร์',
    'Turntable': 'หมุนรอบ',
    'Turntable —': 'หมุนรอบ —',
    'Original sketch': 'ภาพสเก็ตช์ต้นฉบับ',
    'Sculpture': 'ประติมากรรม',
    'From above': 'มุมบน',
    'Base': 'ฐาน',
    'Audio-reactive poster —': 'โปสเตอร์ตอบสนองเสียง —',
    'Spot loop': 'สปอตวนซ้ำ',

    // ---- descriptions
    'An exhibition pavilion where the old does not leave and the new does not run away.':
      'พาวิลเลียนนิทรรศการที่ซึ่งของเก่าไม่จากไป และของใหม่ไม่หนีหาย',
    'A scaffold-and-bamboo structure draped in fabric, holding panels and a hands-on activity table, designed as a meeting place for past and present.':
      'โครงสร้างนั่งร้านและไม้ไผ่คลุมด้วยผ้า รองรับแผงนิทรรศการและโต๊ะกิจกรรมให้ลงมือทำ ออกแบบให้เป็นจุดพบกันของอดีตและปัจจุบัน',
    'A light interactive installation about patience between people and nature. It looks at how rushing for more spoils the result, using the growth of fruit as a lesson: things turn out best when they are given time to grow.':
      'งานศิลปะจัดวางแสงแบบอินเทอร์แอคทีฟ ว่าด้วยความอดทนระหว่างมนุษย์กับธรรมชาติ ผลงานใช้การเติบโตของผลไม้เป็นบทเรียนว่า การเร่งรีบเพราะอยากได้มากเกินไปทำให้ผลลัพธ์เสีย สิ่งต่าง ๆ จะดีที่สุดเมื่อได้เวลาเติบโต',
    'Light and sound mark each stage of growth. When visitors step too close, the growth stops; when they step back, it starts again. Rushing nature does harm, while patience lets life flourish.':
      'แสงและเสียงบอกแต่ละระยะของการเติบโต เมื่อผู้ชมเข้าใกล้เกินไป การเติบโตจะหยุดลง และเมื่อถอยออกมา ก็เริ่มต้นอีกครั้ง การเร่งธรรมชาติก่อให้เกิดผลเสีย ส่วนความอดทนช่วยให้ชีวิตงอกงาม',
    'An interactive media installation exploring impermanence, human effort and natural erosion, based on the Thai idiom “น้ำหยดลงหินทุกวัน หินมันยังกร่อน”.':
      'อินสตอลเลชันสื่อแบบมีปฏิสัมพันธ์ที่สำรวจความไม่เที่ยง ความพยายามของมนุษย์ และการกัดกร่อนตามธรรมชาติ จากสำนวนไทย “น้ำหยดลงหินทุกวัน หินมันยังกร่อน”',
    'A constant stream of water droplets strikes an electronic sensor, driving real-time visuals that shift continuously and mirror gradual decay. Spectators can intervene to stop the flow and shield the sculpture from erosion, but the system always resumes its cycle.':
      'หยดน้ำที่ตกลงบนเซนเซอร์อย่างต่อเนื่องขับเคลื่อนภาพแบบเรียลไทม์ที่เปลี่ยนไปไม่หยุด สะท้อนการเสื่อมสลายอย่างช้า ๆ ผู้ชมสามารถเข้าไปหยุดหยดน้ำเพื่อปกป้องประติมากรรมจากการกัดกร่อน แต่ระบบจะกลับมาวนต่อเสมอ',
    'A constant stream of water droplets strikes an electronic sensor, driving real-time visuals that shift continuously and mirror gradual decay. Spectators can intervene to stop the flow and shield the sculpture from erosion, but the system always resumes its cycle, revealing how transient human intervention is against time and natural process.':
      'หยดน้ำที่ตกลงบนเซนเซอร์อย่างต่อเนื่องขับเคลื่อนภาพแบบเรียลไทม์ที่เปลี่ยนไปไม่หยุด สะท้อนการเสื่อมสลายอย่างช้า ๆ ผู้ชมสามารถเข้าไปหยุดหยดน้ำเพื่อปกป้องประติมากรรมจากการกัดกร่อน แต่ระบบจะกลับมาวนต่อเสมอ เผยให้เห็นว่าการแทรกแซงของมนุษย์นั้นชั่วคราวเพียงใดเมื่อเทียบกับกาลเวลาและธรรมชาติ',
    'Physical computing, sensor integration, creative coding, real-time visuals, spatial design':
      'ฟิสิคัลคอมพิวติง การใช้เซนเซอร์ ครีเอทีฟโค้ดดิง ภาพเรียลไทม์ การออกแบบพื้นที่',
    'A diorama and light-driven materials installation inspired by the shifting landscape and ecological narrative of the Rio Tinto.':
      'อินสตอลเลชันไดโอรามาด้วยวัสดุและแสง ได้แรงบันดาลใจจากภูมิทัศน์ที่เปลี่ยนแปลงและเรื่องราวทางนิเวศของแม่น้ำ Rio Tinto',
    'The work traces water moving from murky translucency to luminous purity, a symbol of “stop and change”, reminding us that purity is only achieved through deliberate effort and creative reimagination.':
      'ผลงานไล่เรียงสายน้ำจากความขุ่นมัวไปสู่ความใสบริสุทธิ์ — สัญลักษณ์ของ “หยุดและเปลี่ยน” ที่ย้ำว่าความบริสุทธิ์เกิดขึ้นได้ด้วยความตั้งใจและการคิดใหม่อย่างสร้างสรรค์เท่านั้น',
    'The work traces water moving from murky translucency to luminous purity. Designed as a point of pause, it asks the audience to recognise that purity, environmental or conceptual, never happens passively: it is a symbol of “stop and change”, achieved only through deliberate effort and creative reimagination.':
      'ผลงานไล่เรียงสายน้ำจากความขุ่นมัวไปสู่ความใสบริสุทธิ์ ออกแบบให้เป็นจุดหยุดพัก ชวนผู้ชมตระหนักว่าความบริสุทธิ์ ทั้งทางสิ่งแวดล้อมและทางความคิด ไม่เคยเกิดขึ้นเอง มันคือสัญลักษณ์ของ “หยุดและเปลี่ยน” ที่ต้องอาศัยความตั้งใจและการคิดใหม่อย่างสร้างสรรค์',
    'Spatial crafting, material experimentation, lighting & diffusion, environmental storytelling':
      'งานสร้างพื้นที่ การทดลองวัสดุ แสงและการกระจายแสง การเล่าเรื่องสิ่งแวดล้อม',
    'An unofficial audio-reactive tour poster for Creepy Nuts’ 2026 Asia Tour.':
      'โปสเตอร์ทัวร์ตอบสนองเสียง (ไม่เป็นทางการ) สำหรับ Creepy Nuts 2026 Asia Tour',
    'The poster breathes with the music: a curved wall of speakers, striped light and red type pulse, warp and glitch in time with the track, turning a static tour announcement into a moving visual.':
      'โปสเตอร์หายใจไปพร้อมดนตรี: กำแพงลำโพงโค้ง แสงลายเส้น และตัวอักษรสีแดงเต้น บิด และกลิตช์ตามจังหวะเพลง เปลี่ยนประกาศทัวร์ธรรมดาให้กลายเป็นภาพเคลื่อนไหว',
    'Two pieces for the Freshmen Night 2026 concert, under the theme “รับเพื่อนก้าวใหม่ Doll House”: the key visual for the whole event, and the LED stage visuals for Violette Wautier’s set.':
      'สองผลงานสำหรับคอนเสิร์ต Freshmen Night 2026 ภายใต้ธีม “รับเพื่อนก้าวใหม่ Doll House”: คีย์วิชวลของทั้งงาน และภาพบนจอ LED สำหรับการแสดงของ Violette Wautier',
    'The key visual carries the event identity across the opening sequence and the ultra-wide stage screen. For Violette Wautier, drifting petal fields accompany her song “Give Up Give In” behind the performance.':
      'คีย์วิชวลถ่ายทอดอัตลักษณ์ของงานตั้งแต่ช่วงเปิดไปจนถึงจอเวทีขนาดกว้างพิเศษ ส่วนการแสดงของ Violette Wautier มีทุ่งกลีบดอกไม้ล่องลอยประกอบเพลง “Give Up Give In”',
    'Real-time projected visuals for a live dub performance.':
      'ภาพฉายแบบเรียลไทม์สำหรับการแสดงดนตรีดับสด',
    'Mandala-like geometry, scanned forms and generative motion built in TouchDesigner and performed live alongside the music.':
      'เรขาคณิตคล้ายมณฑล รูปทรงจากการสแกน และการเคลื่อนไหวแบบเจเนอเรทีฟ สร้างใน TouchDesigner และเล่นสดไปพร้อมกับดนตรี',
    'Visuals for Diage club nights, wrapping the DJ booth and LED wall.':
      'ภาพสำหรับค่ำคืนของคลับ Diage ห่อหุ้มทั้งบูธดีเจและจอ LED',
    'Visuals for the DJ booth and LED wall at Diage 2026, a digital arts and electronic music festival at CLOUD 11, Bangkok (31 Oct to 1 Nov 2026).':
      'ภาพสำหรับบูธดีเจและจอ LED ในงาน Diage 2026 เทศกาลดิจิทัลอาร์ตและดนตรีอิเล็กทรอนิกส์ ที่ CLOUD 11 กรุงเทพฯ (31 ต.ค. ถึง 1 พ.ย. 2026)',
    'Colourful bubble fields and neon line-work for Yorsab; monochrome circuitry and network textures for NVST.':
      'ทุ่งฟองสีสันและเส้นนีออนสำหรับ Yorsab ลายวงจรและเครือข่ายขาวดำสำหรับ NVST',
    'Two sets of shows: colourful bubble fields and neon line-work for Yorsab, and monochrome circuitry and network textures for NVST.':
      'สองชุดการแสดง: ทุ่งฟองสีสันและเส้นนีออนสำหรับ Yorsab และลายวงจรและเครือข่ายขาวดำสำหรับ NVST',
    'A digital sculpture of a huntress caught mid-motion, wrapped in flowing ribbons, fabric and feathers.':
      'ประติมากรรมดิจิทัลของนักล่าหญิงในจังหวะเคลื่อนไหว ห่อหุ้มด้วยริบบิ้น ผ้า และขนนกที่พลิ้วไหว',
    'Sculpted as a single white figure so that form, movement and silhouette carry the piece, each ribbon and fold leading the eye through the pose.':
      'ปั้นเป็นรูปทรงสีขาวชิ้นเดียว ให้รูปทรง การเคลื่อนไหว และเงาร่างเป็นตัวเล่าเรื่อง ทุกริบบิ้นและรอยพับนำสายตาไปตามท่าทาง',
    'A series of illustrated postcards built around ribbons, wings and hearts coming undone.':
      'ชุดโปสการ์ดภาพประกอบที่เล่าเรื่องริบบิ้น ปีก และหัวใจที่ค่อย ๆ คลายออก',
    'Each card is a small scene of figures tangled in bows, petals and pink light, painted as a set that can be collected and given.':
      'แต่ละใบคือฉากเล็ก ๆ ตัวละครพันอยู่กับโบว์ กลีบดอกไม้ และแสงสีชมพู วาดเป็นชุดสำหรับสะสมและมอบให้กัน',
    'RibbonGaze, an artist booth at Illust Fusion EXPO.':
      'RibbonGaze บูธศิลปินในงาน Illust Fusion EXPO',
    'Prints, postcards, acrylic keychains and stickers of the RibbonGaze illustrations, displayed on wooden stands with greenery for the fair.':
      'ภาพพิมพ์ โปสการ์ด พวงกุญแจอะคริลิก และสติกเกอร์จากภาพประกอบ RibbonGaze จัดแสดงบนชั้นไม้ประดับต้นไม้สำหรับงาน',
    'A special-edition clear resin keychain: a ribbon bow with flame-like wings.':
      'พวงกุญแจเรซินใสรุ่นพิเศษ: โบว์ริบบิ้นกับปีกรูปเปลวไฟ',
    'The RibbonGaze motif turned into a small, light-catching object, made as a limited special alongside the illustration merchandise.':
      'นำลวดลาย RibbonGaze มาทำเป็นวัตถุชิ้นเล็กที่รับแสงได้สวย ผลิตจำนวนจำกัดคู่กับสินค้าภาพประกอบ',
    'Lilith, a sorceress and paladin seated on her throne, sculpted in 3D from an original character sketch.':
      'ลิลิธ จอมเวทผู้เป็นอัศวินศักดิ์สิทธิ์ นั่งอยู่บนบัลลังก์ ปั้นเป็น 3D จากภาพสเก็ตช์ตัวละครต้นฉบับ',
    'A white figure wrapped in red thorns and ribbons, presented as a turntable so the throne, spear and folds can be read from every side.':
      'รูปทรงสีขาวพันด้วยหนามและริบบิ้นสีแดง นำเสนอแบบหมุนรอบเพื่อให้เห็นบัลลังก์ หอก และรอยพับได้ทุกด้าน',
    'A 3D-printed figure rising from a pile of sinking objects, marked with red paper and pins.':
      'ตัวละครพิมพ์ 3 มิติที่ลุกขึ้นจากกองวัตถุที่กำลังจมลง ปักด้วยกระดาษและหมุดสีแดง',
    'White prints of a girl, books, frames and debris are assembled on a plinth; small red notes and push-pins pick out where attention lands.':
      'ชิ้นงานพิมพ์สีขาวของเด็กผู้หญิง หนังสือ กรอบรูป และเศษวัตถุประกอบอยู่บนแท่น กระดาษโน้ตและหมุดสีแดงชี้จุดที่สายตาควรหยุดมอง',
    'An unofficial lyric video for MUQUE’s “Goodluck Havefun” (G.L.H.F).':
      'ลิริกวิดีโอ (ไม่เป็นทางการ) สำหรับเพลง “Goodluck Havefun” (G.L.H.F) ของ MUQUE',
    'A red-and-black world of dice, cards and stacked screens, with the Japanese lyrics set as kinetic type that crashes through a 3D casino-like stage. Alongside the video, a series of experimental posters explores the same GOODLUCK / HAVEFUN graphic language.':
      'โลกสีแดงดำของลูกเต๋า ไพ่ และจอซ้อนชั้น เนื้อเพลงภาษาญี่ปุ่นถูกจัดเป็นตัวอักษรเคลื่อนไหวพุ่งทะลุเวที 3D คล้ายคาสิโน ควบคู่กับชุดโปสเตอร์ทดลองที่ใช้ภาษากราฟิก GOODLUCK / HAVEFUN เดียวกัน',

    // ---- work 16
    'Information design': 'การออกแบบสารสนเทศ',
    'Information Design': 'การออกแบบสารสนเทศ',
    'Energy vs price': 'พลังงานเทียบราคา',
    'Ingredients breakdown': 'สัดส่วนส่วนผสม',
    'An information-design poster asking which drinks on the Thai menu give the most energy for the money.':
      'โปสเตอร์ออกแบบสารสนเทศที่ตั้งคำถามว่า เครื่องดื่มไทยเมนูไหนให้พลังงานคุ้มค่าเงินที่สุด',
    'One hundred drinks from Thai markets are charted by price and calories, with their ingredients broken down into sugar, milk, caffeine, natural sources and alcohol, revealing how much of a “healthy” smoothie is really sugar and additives.':
      'เครื่องดื่ม 100 เมนูจากตลาดไทยถูกจัดวางตามราคาและแคลอรี พร้อมแยกส่วนผสมเป็นน้ำตาล นม คาเฟอีน วัตถุดิบธรรมชาติ และแอลกอฮอล์ เผยให้เห็นว่าสมูทตี้ที่ดู “เฮลตี้” นั้นแท้จริงเป็นน้ำตาลและสารเติมแต่งมากแค่ไหน',
    // ---- about
    'Bio': 'ประวัติ',
    'A multidisciplinary designer working between installation, real-time visuals and exhibition space. The work often begins with a Thai idiom or a landscape, such as water wearing away stone, fruit picked before it ripens or a river slowly clearing, and turns it into something people can stand inside, touch or interrupt.':
      'เป็นนักออกแบบสหสาขาที่ทำงานระหว่างอินสตอลเลชัน ภาพเรียลไทม์ และพื้นที่นิทรรศการ ผลงานมักเริ่มจากสำนวนไทยหรือภูมิทัศน์ เช่น น้ำหยดลงหิน ผลไม้ที่ถูกเด็ดก่อนสุก หรือสายน้ำที่ค่อย ๆ ใสขึ้น แล้วเปลี่ยนให้เป็นสิ่งที่ผู้คนเข้าไปยืนอยู่ภายใน สัมผัส หรือขัดขวางได้',
    'Using physical computing, sensors, light, material and TouchDesigner, the work treats the audience as part of the system: their presence changes the visuals, pauses the process, or shifts the colour of a space. Alongside installation, Thanapan creates live visuals for dub and club nights, key visuals and LED stage content for concerts, and designs exhibition spaces.':
      'ด้วยฟิสิคัลคอมพิวติง เซนเซอร์ แสง วัสดุ และ TouchDesigner ผลงานมองผู้ชมเป็นส่วนหนึ่งของระบบ การมีอยู่ของพวกเขาเปลี่ยนภาพ หยุดกระบวนการ หรือเปลี่ยนสีของพื้นที่ นอกจากอินสตอลเลชัน Thanapan ยังสร้างภาพสดสำหรับค่ำคืนดนตรีดับและคลับ คีย์วิชวลและคอนเทนต์จอ LED สำหรับคอนเสิร์ต และออกแบบพื้นที่นิทรรศการ',
    'Space & Installation': 'พื้นที่และอินสตอลเลชัน',
    'New Media Art': 'ศิลปะสื่อใหม่',
    'Immersive Experience': 'ประสบการณ์แบบอิมเมอร์ซีฟ',
    'Sculpting': 'การปั้น',
    'Live & Real-time': 'สดและเรียลไทม์',
    'Live Audio Visual': 'ภาพและเสียงสด',
    'Projection Mapping': 'โปรเจกชันแมปปิง',
    'Creative Technology': 'เทคโนโลยีสร้างสรรค์',
    'Image & Form': 'ภาพและรูปทรง',
    'Motion Graphic': 'โมชันกราฟิก',
    '3D Modelling': 'การขึ้นโมเดล 3D',
    'Education': 'การศึกษา',
    'Communication Design, Faculty of Architecture': 'สาขาการออกแบบนิเทศศิลป์ คณะสถาปัตยกรรมศาสตร์',
    'Assumption Samutprakarn (ACSP)': 'โรงเรียนอัสสัมชัญสมุทรปราการ (ACSP)',
    'Business-Math Major': 'แผนการเรียนศิลป์คำนวณ (ธุรกิจ-คณิต)',
    'Visual performance & Live A/V': 'การแสดงภาพและภาพ-เสียงสด',
    ', live visuals for Cool Dub Club, Bangkok, Thailand': ' ภาพสดสำหรับ Cool Dub Club กรุงเทพฯ',
    'DJ, Switzerland': 'ดีเจ สวิตเซอร์แลนด์',
    'Durian Radio, Thailand': 'Durian Radio ประเทศไทย',
    ', live visuals with Violette Wautier & KV': ' ภาพสดกับ Violette Wautier และคีย์วิชวล',
    'Exhibition & Events': 'นิทรรศการและอีเวนต์',
    'Software used': 'ซอฟต์แวร์ที่ใช้',
    'Software': 'ซอฟต์แวร์',
    'Period': 'ช่วงเวลา',
    'Title': 'ชื่อผลงาน',
    'Role': 'บทบาท',
    'Location': 'สถานที่',
    'Artist location': 'ประเทศของศิลปิน',
    'Thailand': 'ประเทศไทย',
    'Switzerland': 'สวิตเซอร์แลนด์',
    'Fabrication Design': 'การออกแบบงานประดิษฐ์',
    'Stage Projection Mapping': 'โปรเจกชันแมปปิงบนเวที',
    '3D Design & Modelling': 'การออกแบบและขึ้นโมเดล 3 มิติ',
    'Digital Sculpture': 'ประติมากรรมดิจิทัล',
    ', Thailand': ' ประเทศไทย',
    ', Switzerland': ' สวิตเซอร์แลนด์',
    'Stage play head input & technical development': 'หัวหน้าฝ่ายอินพุตและพัฒนาเทคนิคละครเวที',
    'VJ & visual creation for the DJ stage': 'วีเจและสร้างภาพสำหรับเวทีดีเจ',
    'Visual & effect creation': 'สร้างภาพและเอฟเฟกต์',
    'Head management team': 'หัวหน้าทีมบริหารจัดการ',
    'Key visual production & artist visual': 'ผลิตคีย์วิชวลและภาพสำหรับศิลปิน',
    'Head graphics design & management': 'หัวหน้าฝ่ายออกแบบกราฟิกและบริหารจัดการ',
    'Brand identity & interaction design for Tephasadin Stadium': 'อัตลักษณ์แบรนด์และการออกแบบปฏิสัมพันธ์สำหรับสนามเทพหัสดิน',
    'Head graphics design & art direction': 'หัวหน้าฝ่ายออกแบบกราฟิกและกำกับศิลป์',
    'Lead graphic design & PR team': 'หัวหน้าฝ่ายออกแบบกราฟิกและทีมประชาสัมพันธ์',
    'Head video editing team & space design': 'หัวหน้าทีมตัดต่อวิดีโอและออกแบบพื้นที่',
    'Awakening Bangkok 2027, Bangkok, Thailand': 'Awakening Bangkok 2027 กรุงเทพฯ',
    'Bangkok Design Week 2022, Bangkok, Thailand': 'Bangkok Design Week 2022 กรุงเทพฯ',
    'Routes of Roots, Department of Botany, Faculty of Science, Chulalongkorn University':
      'Routes of Roots ภาควิชาพฤกษศาสตร์ คณะวิทยาศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย',
    'PMCU, Chulalongkorn University': 'PMCU จุฬาลงกรณ์มหาวิทยาลัย',
    'COMMDE | Chulalongkorn University': 'COMMDE | จุฬาลงกรณ์มหาวิทยาลัย',
  };

  const KEY = 'site-lang';
  let lang = 'en';
  try { lang = localStorage.getItem(KEY) === 'th' ? 'th' : 'en'; } catch (e) {}

  const textNodes = () => {
    const out = [];
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: n => (n.parentNode && (/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName) || (n.parentElement && n.parentElement.closest('[data-notr]'))))
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    while (w.nextNode()) out.push(w.currentNode);
    return out;
  };

  /* TH / EN changes only the descriptions of the works (the index project
     texts here; the work pages swap their .l-en / .l-th description blocks in
     CSS). Titles, headings, labels, captions and buttons stay in English. */
  const DESC = '.project .info';
  const NOT_DESC = '.kind, .w-sec, h1, h2, h3, dt, dd, .caption, figcaption';
  const isDesc = n => { const el = n.parentElement; return !!(el && el.closest(DESC) && !el.closest(NOT_DESC)); };
  const apply = () => {
    document.documentElement.lang = lang;
    textNodes().forEach(n => {
      if (n.__en === undefined) n.__en = n.nodeValue;
      const raw = n.__en;
      const key = raw.replace(/\s+/g, ' ').trim();
      if (!key) return;
      if (lang === 'th' && isDesc(n) && TH[key] !== undefined) {
        const lead = raw.match(/^\s*/)[0], trail = raw.match(/\s*$/)[0];
        n.nodeValue = lead + TH[key] + trail;
      } else {
        n.nodeValue = raw;
      }
    });
    document.querySelectorAll('.lang-toggle [data-l]').forEach(s =>
      s.classList.toggle('on', s.dataset.l === lang));
  };

  /* translate helper for text set by other scripts (e.g. the sound button) */
  window.tr = s => s;                     /* buttons and labels stay in English */

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'lang-toggle';
  btn.setAttribute('aria-label', 'Switch language / เปลี่ยนภาษา');
  btn.innerHTML = '<span data-l="th">TH</span><span class="sep">/</span><span data-l="en">EN</span>';
  btn.addEventListener('click', () => {
    lang = lang === 'th' ? 'en' : 'th';
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply();
  });
  document.body.appendChild(btn);
  apply();
})();
