module.exports=async function(req,res){
if(req.method!=='POST')return res.status(405).end();
const token=process.env.TELEGRAM_BOT_TOKEN, secret=process.env.TELEGRAM_WEBHOOK_SECRET;
if(!token||!secret)return res.status(503).end();
if(req.headers['x-telegram-bot-api-secret-token']!==secret)return res.status(403).end();
const m=req.body?.message;if(!m||m.chat?.type!=='private')return res.status(200).end();
const url='https://yuristimlandingpage.vercel.app';
const payload=/^\/start(?:@\w+)?(?:\s|$)/.test(m.text||'')?{chat_id:m.chat.id,text:'⚖️ <b>Yuristimga xuş kelibsiz!</b>\n\nYuristim — sun’iy intellektga asoslangan huquqiy platforma.\n\n• Yuristim AI — huquqiy savol-javoblar.\n• Yurist topiş — mutaxassislar katalogi.\n• Yuridik izlaniş — huquqiy va ilmiy manbalar.\n• Interaktiv xizmatlar — huquqiy hisob-kitoblar.\n\n🎓 <b>Imtihonga tayyorgarlik</b>\nTalabalar uçun maxsus bölim tayyorlanmoqda.\n\n🚀 Rasmiy işga tuşiriş: 10-dekabr, 20:00.',parse_mode:'HTML',reply_markup:{inline_keyboard:[[{text:'⚖️ Yuristimni oçiş',web_app:{url}}],[{text:'🎓 Imtihonga tayyorgarlik',web_app:{url:url+'/#exam'}}],[{text:'Loyihani jonli kuzatiş ↗',url:'https://www.instagram.com/hikma.service'}] ]}}:{chat_id:m.chat.id,text:'Texnik tuzatishlar amalga oshirilmoqda, iltimos, rasmiy taqdimotni kuting.'};
try{const response=await fetch('https://api.telegram.org/bot'+token+'/sendMessage',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});return res.status(response.ok?200:502).end()}catch{return res.status(502).end()}
};