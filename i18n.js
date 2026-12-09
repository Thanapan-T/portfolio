/* TH / EN toggle.
   English is the source text in the HTML; this file swaps visible text nodes
   to Thai using the dictionary below. Names (works, artists, schools, events)
   and hashtags stay in English. To translate new text, add  'English': 'ไทย'. */
(() => {
  const TH = {
    // ---- navigation / shared
    'Works': 'ผลงาน',
    'About': 'เกี่ยวกับ',
    'Multidisciplinary Designer': 'Multidisciplinary Designer',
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
    '(Learning)': '(กำลังเรียนรู้)',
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
    'Projected visuals and electronics for a Khon stage production. Custom-built UWB tags track each performer, and TouchDesigner turns their positions into light on the floor that follows every dancer.':
      'ภาพฉายและระบบอิเล็กทรอนิกส์สำหรับการแสดงโขน แท็ก UWB ที่ทำขึ้นเองคอยติดตามตำแหน่งนักแสดงแต่ละคน แล้ว TouchDesigner แปลงตำแหน่งเหล่านั้นเป็นแสงบนพื้นเวทีที่เคลื่อนตามนักแสดงทุกคน',
    'A new take on Khon performance, built on custom-made UWB tags that track each performer. Their positions are sent to TouchDesigner and turned into light and visuals on the stage floor, carrying the emotion and dance gestures of each character.':
      'โปรเจคการแสดงโขนรูปแบบใหม่ผ่านระบบ แท็ก UWB ที่ทำขึ้นเอง เพื่อติดตามตำแหน่งนักแสดงโขนแต่ละคน เพื่อนำข้อมูลส่งต่อไปที่ TouchDesigner และแปลงตำแหน่งเป็นแสงและ Visual บนพื้นเวที เพื่อถ่ายทอดอารมณ์ความรู้สึกและนาฏยศัพท์ของตัวละครเหล่านั้น',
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
      'นิทรรศการเก่าไม่ไปใหม่ไม่หนี (Past Forward) จะพาไปพบกับการสร้างสรรค์ความเป็นไปได้ในรูปแบบใหม่ ผ่านการออกแบบภายใต้แนวความคิด “Coexistence between the old & the new” ในบริบทย่านสวนหลวง-สามย่าน',
    'A scaffold-and-bamboo structure draped in fabric, holding panels and a hands-on activity table, designed as a meeting place for past and present.':
      'จัดขึ้นที่ศาลเจ้าปึงเถ่ากง โครงการดราก้อนทาวน์ จัดทำขึ้นด้วยโครงสร้างนั่งร้าน ติดแผงนิทรรศการและโต๊ะกิจกรรมให้ผู้ชมได้ลงมือทำ Workshop และศึกษาเรื่องราวของชุมชนสามย่านแต่ก่อนและปัจจุบัน',
    'A light interactive installation about patience between people and nature. It looks at how rushing for more spoils the result, using the growth of fruit as a lesson: things turn out best when they are given time to grow.':
      'งานศิลปะจัดวางแสงแบบอินเทอร์แอคทีฟ ว่าด้วยความอดทนระหว่างคนกับธรรมชาติ ผลงานใช้การเติบโตของผลไม้สะท้อนว่า ความใจร้อนอยากได้มากเกินไปมักทำให้ผลลัพธ์เสียไป และทุกสิ่งจะออกมาดีที่สุดเมื่อได้รับเวลาให้เติบโต',
    'Light and sound mark each stage of growth. When visitors step too close, the growth stops; when they step back, it starts again. Rushing nature does harm, while patience lets life flourish.':
      'แสงและเสียงบอกเล่าการเติบโตในแต่ละช่วง เมื่อผู้ชมเดินเข้าใกล้เกินไป การเติบโตจะหยุดลง และเมื่อถอยออกมา ก็จะกลับมาเติบโตอีกครั้ง การเร่งธรรมชาติมีแต่จะเกิดผลเสีย ขณะที่ความอดทนทำให้ชีวิตงอกงาม',
    'An interactive media installation exploring impermanence, human effort and natural erosion, based on the Thai idiom “น้ำหยดลงหินทุกวัน หินมันยังกร่อน”.':
      'งาน interactive เกี่ยวกับความพยายามของมนุษย์และความไม่แน่นอน จากสำนวนไทย “น้ำหยดลงหินทุกวัน หินมันยังกร่อน”',
    'A constant stream of water droplets strikes an electronic sensor, driving real-time visuals that shift continuously and mirror gradual decay. Spectators can intervene to stop the flow and shield the sculpture from erosion, but the system always resumes its cycle.':
      'หยดน้ำที่ตกกระทบเซนเซอร์ไม่หยุด ขับเคลื่อนภาพแบบเรียลไทม์ที่แปรเปลี่ยนอยู่ตลอดเวลา สะท้อนการผุกร่อนที่ค่อย ๆ เกิดขึ้น ผู้ชมสามารถเข้าไปหยุดหยดน้ำเพื่อปกป้องประติมากรรมจากการกัดกร่อนได้ แต่สุดท้ายระบบก็จะกลับมาวนซ้ำเสมอ เมื่อผู้ชมเดินจากไปจากห้อง ๆ นั้น',
    'A constant stream of water droplets strikes an electronic sensor, driving real-time visuals that shift continuously and mirror gradual decay. Spectators can intervene to stop the flow and shield the sculpture from erosion, but the system always resumes its cycle, revealing how transient human intervention is against time and natural process.':
      'หยดน้ำที่ตกกระทบเซนเซอร์ไม่หยุด ขับเคลื่อนภาพแบบเรียลไทม์ที่แปรเปลี่ยนอยู่ตลอดเวลา สะท้อนการผุกร่อนที่ค่อย ๆ เกิดขึ้น ผู้ชมสามารถเข้าไปหยุดหยดน้ำเพื่อปกป้องประติมากรรมจากการกัดกร่อนได้ แต่สุดท้ายระบบก็จะกลับมาวนซ้ำเสมอ เผยให้เห็นว่าการแทรกแซงของมนุษย์เป็นเพียงสิ่งชั่วคราว เมื่อเทียบกับกาลเวลาและธรรมชาติ',
    'Physical computing, sensor integration, creative coding, real-time visuals, spatial design':
      'ฟิสิคัลคอมพิวติง การใช้เซนเซอร์ ครีเอทีฟโค้ดดิง ภาพเรียลไทม์ การออกแบบพื้นที่',
    'A diorama and light-driven materials installation inspired by the shifting landscape and ecological narrative of the Rio Tinto.':
      'งานศิลปะจัดวางในรูปแบบไดโอรามาที่ใช้วัสดุและแสงเป็นหัวใจ ได้แรงบันดาลใจจากภูมิทัศน์ที่เปลี่ยนแปลงไปและเรื่องราวทางนิเวศของแม่น้ำ Rio Tinto',
    'A diorama installation inspired by the shifting landscape and ecological story of the Rio Tinto.':
      'งาน installation ในรูปแบบ Diorama ผ่านแรงบันดาลใจจากภูมิทัศน์ที่เปลี่ยนแปลงไปและเรื่องราวทางนิเวศของแม่น้ำ Rio Tinto',
    'The work traces water moving from murky translucency to luminous purity, a symbol of “stop and change”, reminding us that purity is only achieved through deliberate effort and creative reimagination.':
      'ผลงานเป็นตัวแทนของแม่น้ำที่ไล่ไปจากความขุ่นมัวไปสู่ความใส เป็นสัญลักษณ์ของ “หยุดและเปลี่ยน” ที่ย้ำเตือนว่าความบริสุทธิ์จะเกิดขึ้นได้ก็ต่อเมื่อเราตั้งใจลงมือ และไม่ตำน้ำพริกละลายแม่น้ำ',
    'The work traces water moving from murky translucency to luminous purity. Designed as a point of pause, it asks the audience to recognise that purity, environmental or conceptual, never happens passively: it is a symbol of “stop and change”, achieved only through deliberate effort and creative reimagination.':
      'ผลงานพาสายน้ำเดินทางจากความขุ่นมัวไปสู่ความใสกระจ่าง ออกแบบให้เป็นจุดที่ชวนผู้ชมหยุดคิด และตระหนักว่าความบริสุทธิ์ ไม่ว่าจะในสิ่งแวดล้อมหรือในความคิด ไม่เคยเกิดขึ้นได้เอง แต่เป็นสัญลักษณ์ของ “หยุดและเปลี่ยน” ที่ต้องอาศัยความตั้งใจและการคิดใหม่อย่างสร้างสรรค์',
    'Spatial crafting, material experimentation, lighting & diffusion, environmental storytelling':
      'งานสร้างพื้นที่ การทดลองวัสดุ แสงและการกระจายแสง การเล่าเรื่องสิ่งแวดล้อม',
    'An unofficial audio-reactive tour poster for Creepy Nuts’ 2026 Asia Tour.':
      'โปสเตอร์ทัวร์ Creepy Nuts 2026 Asia Tour แบบเคลื่อนไหวตามเสียงเพลง',
    'An unofficial tour poster for Creepy Nuts’ 2026 Asia Tour.':
      'โปสเตอร์ทัวร์ Creepy Nuts 2026 Asia Tour',
    'The poster breathes with the music: a curved wall of speakers, striped light and red type pulse, warp and glitch in time with the track, turning a static tour announcement into a moving visual.':
      'โปสเตอร์ที่หายใจไปพร้อมกับดนตรี กำแพงลำโพงโค้ง แสงเป็นริ้ว และตัวอักษรสีแดง ต่างเต้น บิดเบี้ยว และกลิตช์ไปตามจังหวะเพลง เปลี่ยนประกาศทัวร์ที่เคยนิ่ง ๆ ให้กลายเป็นภาพเคลื่อนไหว',
    'Two pieces for the Freshmen Night 2026 concert, under the theme “รับเพื่อนก้าวใหม่ Doll House”: the key visual for the whole event, and the LED stage visuals for Violette Wautier’s set.':
      'ผลงานสำหรับคอนเสิร์ตรับเพื่อนก้าวใหม่ Freshmen Night 2026 ภายใต้ธีม Doll House รับหน้าที่เป็นผู้ผลิตคีย์วิชวลหลักของงาน และวิชวลบนจอ LED ประกอบโชว์ของ Violette Wautier ในเพลง Give up, Give in',
    'The key visual carries the event identity across the opening sequence and the ultra-wide stage screen. For Violette Wautier, drifting petal fields accompany her song “Give Up Give In” behind the performance.':
      'คีย์วิชวลถ่ายทอดอัตลักษณ์ของงานทั้งในช่วงเปิดงานและบนจอเวทีแบบอัลตราไวด์ ส่วนโชว์ของ Violette Wautier มีทุ่งกลีบดอกไม้ลอยล่องอยู่ด้านหลัง ประกอบเพลง “Give Up Give In”',
    'Real-time projected visuals for a live dub performance.':
      'ภาพฉายแบบเรียลไทม์ประกอบการแสดงสดดนตรี Dub ของพี่อาร์ต Cool dub Club',
    'Real-time projected visuals for Arm’s live dub performance at Cool Dub Club.':
      'ภาพฉายแบบเรียลไทม์ประกอบการแสดงสดดนตรี Dub ของพี่อาร์ม Cool dub Club',
    'Mandala-like geometry, scanned forms and generative motion built in TouchDesigner and performed live alongside the music.':
      'Generative Art จาก TouchDesigner และระบบ patchdeck ที่สร้างขึ้นเพื่อ VJ',
    'Generative art made in TouchDesigner, played through a patch deck built specially for VJing this show.':
      'Generative Art จาก TouchDesigner และระบบ patchdeck ที่สร้างขึ้นเพื่อ VJ ในงานนี้โดยเฉพาะ',
    'Visuals for Diage club nights, wrapping the DJ booth and LED wall.':
      'ภาพสำหรับค่ำคืนของคลับ Diage ห่อหุ้มทั้งบูธดีเจและจอ LED',
    'Visuals for the DJ booth and LED wall at Diage 2026, a digital arts and electronic music festival at CLOUD 11, Bangkok (31 Oct to 1 Nov 2026).':
      'วิชวลสำหรับบูธดีเจและจอ LED ในงาน Diage 2026 เทศกาลดิจิทัลอาร์ตและดนตรีอิเล็กทรอนิกส์ ณ CLOUD 11 กรุงเทพฯ (31 ต.ค. – 1 พ.ย. 2026)',
    'Colourful bubble fields and neon line-work for Yorsab; monochrome circuitry and network textures for NVST.':
      'ฟองสีสันสดใสเต็มฉากและลายเส้นนีออนสำหรับ Yorsab ส่วน NVST เป็นลายวงจรและเท็กซ์เจอร์เครือข่ายโทนขาวดำ',
    'Two sets of shows: colourful bubble fields and neon line-work for Yorsab, and monochrome circuitry and network textures for NVST.':
      'วิชวลสองชุดสำหรับสองโชว์ ได้แก่ ฟองสีสันสดใสเต็มฉากและลายเส้นนีออนสำหรับ Yorsab และลายวงจรกับเท็กซ์เจอร์เครือข่ายโทนขาวดำสำหรับ NVST',
    'A digital sculpture of a huntress caught mid-motion, wrapped in flowing ribbons, fabric and feathers.':
      'ประติมากรรมดิจิทัลรูปนักล่าหญิงที่หยุดนิ่งกลางความเคลื่อนไหว ห่อหุ้มด้วยริบบิ้น ผืนผ้า และขนนกที่พลิ้วไหว',
    'A personal figurine built around the idea of the hunt, part of a fishing collection inspired by Asian fishermen.':
      'งาน Figurines ส่วนตัวที่ทำขึ้นจาก Concept ของการล่าเหยื่อ เป็นส่วนหนึ่งของ collection การจับปลา จากแรงบันดาลใจจากชาวประมงเอเชีย',
    'Sculpted as a single white figure so that form, movement and silhouette carry the piece, each ribbon and fold leading the eye through the pose.':
      'ปั้นเป็นฟิกเกอร์สีขาวล้วน เพื่อให้รูปทรง การเคลื่อนไหว และซิลูเอตเป็นตัวเล่าเรื่อง ริบบิ้นและรอยพับทุกเส้นนำสายตาไปตามท่วงท่า',
    'A series of illustrated postcards built around ribbons, wings and hearts coming undone.':
      'ชุดโปสการ์ดภาพประกอบที่ถ่ายทอดริบบิ้น ปีก และหัวใจที่ค่อย ๆ คลายปมออก',
    'A personal series of postcards built around characters.':
      'ชุดโปสการ์ดงานส่วนตัว จากคาแรคเตอร์',
    'Each card is a small scene of figures tangled in bows, petals and pink light, painted as a set that can be collected and given.':
      'การ์ดแต่ละใบคือฉากเล็ก ๆ ของตัวละครที่พันอยู่กับโบว์ กลีบดอกไม้ และแสงสีชมพู วาดขึ้นเป็นชุดให้สะสมหรือมอบให้กัน',
    'RibbonGaze, an artist booth at Illust Fusion EXPO.':
      'RibbonGaze บูธศิลปินในงาน Illust Fusion EXPO',
    'Prints, postcards, acrylic keychains and stickers of the RibbonGaze illustrations, displayed on wooden stands with greenery for the fair.':
      'ภาพพิมพ์ โปสการ์ด พวงกุญแจอะคริลิก และสติกเกอร์จากภาพประกอบ RibbonGaze จัดแสดงบนชั้นไม้ตกแต่งด้วยต้นไม้สีเขียวภายในงาน',
    'A special-edition clear resin keychain: a ribbon bow with flame-like wings.':
      'พวงกุญแจเรซินใสรุ่นพิเศษ เป็นรูปโบว์ริบบิ้นกับปีกที่เหมือนเปลวไฟ',
    'The RibbonGaze motif turned into a small, light-catching object, made as a limited special alongside the illustration merchandise.':
      'หยิบลวดลาย RibbonGaze มาทำเป็นชิ้นงานเล็ก ๆ ที่รับแสงได้สวย ผลิตจำนวนจำกัดเป็นรุ่นพิเศษควบคู่กับสินค้าภาพประกอบ',
    'Lilith, a sorceress and paladin seated on her throne, sculpted in 3D from an original character sketch.':
      'ลิลิธ จอมเวทและพาลาดินผู้ประทับบนบัลลังก์ ปั้นเป็นโมเดล 3D จากภาพสเก็ตช์ตัวละครออริจินัล',
    'A commissioned character figurine, sculpted in ZBrush.':
      'งานปั้นคาแรคเตอร์ commission figurines ด้วยโปรแกรม ZBrush',
    'A white figure wrapped in red thorns and ribbons, presented as a turntable so the throne, spear and folds can be read from every side.':
      'ฟิกเกอร์สีขาวที่พันด้วยหนามและริบบิ้นสีแดง นำเสนอแบบหมุนรอบตัว ให้เห็นบัลลังก์ หอก และรอยพับของผ้าได้ครบทุกด้าน',
    'A 3D-printed figure rising from a pile of sinking objects, marked with red paper and pins.':
      'ฟิกเกอร์พิมพ์ 3 มิติที่โผล่ขึ้นจากกองสิ่งของที่กำลังจมลง มีกระดาษสีแดงและหมุดปักเป็นจุดสังเกต',
    'A 3D-printed figure rising from a pile of sinking objects.':
      'ฟิกเกอร์พิมพ์ 3 มิติที่โผล่ขึ้นจากกองสิ่งของที่กำลังจมลง',
    'White prints of a girl, books, frames and debris are assembled on a plinth; small red notes and push-pins pick out where attention lands.':
      'งานพิมพ์สีขาวรูปเด็กผู้หญิง หนังสือ กรอบรูป และเศษซากต่าง ๆ ถูกนำมาประกอบกันบนแท่น โดยมีกระดาษโน้ตสีแดงและหมุดปักเล็ก ๆ ชี้จุดที่สายตาควรหยุดมอง',
    'An unofficial lyric video for MUQUE’s “Goodluck Havefun” (G.L.H.F).':
      'ลิริกวิดีโอเพลง “Goodluck Havefun” (G.L.H.F) ของ MUQUE (ไม่เป็นทางการ)',
    'A red-and-black world of dice, cards and stacked screens, with the Japanese lyrics set as kinetic type that crashes through a 3D casino-like stage. Alongside the video, a series of experimental posters explores the same GOODLUCK / HAVEFUN graphic language.':
      'โลกโทนแดงดำที่เต็มไปด้วยลูกเต๋า ไพ่ และจอที่ซ้อนกันเป็นชั้น เนื้อเพลงภาษาญี่ปุ่นถูกจัดเป็นคิเนติกไทป์ที่พุ่งทะลุเวที 3D บรรยากาศคาสิโน นอกจากวิดีโอแล้ว ยังมีชุดโปสเตอร์ทดลองที่ต่อยอดภาษากราฟิก GOODLUCK / HAVEFUN เดียวกัน',

    // ---- work 16
    'Information design': 'การออกแบบสารสนเทศ',
    'Information Design': 'การออกแบบสารสนเทศ',
    'Energy vs price': 'พลังงานเทียบราคา',
    'Ingredients breakdown': 'สัดส่วนส่วนผสม',
    'An information-design poster asking which drinks on the Thai menu give the most energy for the money.':
      'โปสเตอร์อินโฟกราฟิกที่ชวนหาคำตอบว่า เครื่องดื่มไทยเมนูไหนให้พลังงานคุ้มค่าเงินที่สุด',
    'One hundred drinks from Thai markets are charted by price and calories, with their ingredients broken down into sugar, milk, caffeine, natural sources and alcohol, revealing how much of a “healthy” smoothie is really sugar and additives.':
      'เครื่องดื่ม 100 เมนูจากตลาดไทยถูกนำมาเทียบกันตามราคาและแคลอรี พร้อมแยกส่วนผสมออกเป็นน้ำตาล นม คาเฟอีน วัตถุดิบจากธรรมชาติ และแอลกอฮอล์ เผยให้เห็นว่าสมูทตี้ที่ดู “เฮลตี้” จริง ๆ แล้วเป็นน้ำตาลและสารเติมแต่งไปมากแค่ไหน',
    // ---- about
    'Bio': 'ประวัติ',
    'A multidisciplinary designer working across installation, real-time visuals and exhibition design. The work often begins with a Thai idiom or a familiar image from nature, such as water wearing away stone, fruit picked before it ripens, or chilli paste pounded into a river.':
      'นักออกแบบ Multidisciplinary ที่ทำงานเกี่ยวกับงาน Installation, Real-time visual และ Exhibition design ผลงานส่วนใหญ่มักเริ่มต้นจากสำนวนไทยหรือภาพธรรมชาติใกล้ตัว อย่างน้ำหยดลงหิน ชิงสุกก่อนห่าม ตำน้ำพริกละลายแม่น้ำ',
    'Using systems, sensors, light, material and TouchDesigner, the work creates immersive experiences that change as people move through the space. Alongside installation, Thanapan also works on live visuals for music and club nights, key visuals and LED stage content for concerts, and technical assistance for artists.':
      'ด้วยการใช้ระบบ เซนเซอร์ แสง วัสดุ และ TouchDesigner เพื่อสร้าง immersive experience ให้กับคนที่เข้ามาในพื้นที่ ให้เกิดความเปลี่ยนแปลง นอกจากงาน installation ยังสนใจการทำภาพสด (live visuals) ให้กับปาร์ตี้ดนตรีและคลับ การออกแบบคีย์วิชวลและคอนเทนต์จอ LED บนเวทีคอนเสิร์ต และการทำ Technical assistance ให้กับศิลปิน',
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
     CSS), the bio on the About page and the role in the top bar. Titles,
     headings, labels, captions and buttons stay in English. */
  const DESC = '.project .info, .about-page .bio, .site-nav .role';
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
