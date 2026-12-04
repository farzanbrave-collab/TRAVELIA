import express from 'express'
import cors from 'cors'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import multer from 'multer'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import crypto from 'node:crypto'

const __dirname=path.dirname(fileURLToPath(import.meta.url))
const app=express()
const PORT=Number(process.env.PORT)||4000
const SECRET=process.env.JWT_SECRET || (process.env.NODE_ENV === 'production' ? '' : crypto.randomBytes(32).toString('hex'))
if (!SECRET) throw new Error('JWT_SECRET is required in production.')
app.disable('x-powered-by')
const dataDir=path.join(__dirname,'data'), uploadDir=path.join(__dirname,'uploads')
fs.mkdirSync(dataDir,{recursive:true});fs.mkdirSync(uploadDir,{recursive:true})
const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173,https://travelia-web-farzan.onrender.com')
  .split(',').map(value => value.trim()).filter(Boolean)
app.use(cors({ origin(origin, callback) {
  if (!origin || allowedOrigins.includes(origin)) return callback(null, true)
  return callback(new Error('Origin is not allowed by CORS'))
} }))
app.use(express.json({limit:'2mb'}));app.use('/uploads',express.static(uploadDir))
const file=n=>path.join(dataDir,`${n}.json`)
function read(n, fallback=[]){try{return JSON.parse(fs.readFileSync(file(n),'utf8'))}catch{return fallback}}
function write(n,v){fs.writeFileSync(file(n),JSON.stringify(v,null,2),'utf8')}
const id=()=>crypto.randomUUID()
let users=read('users'),trips=read('trips'),articles=read('articles'),bookings=read('bookings'),reviews=read('reviews')
const seed=async()=>{
 const adminEmail = String(process.env.ADMIN_EMAIL || '').trim().toLowerCase()
 const adminPassword = String(process.env.ADMIN_PASSWORD || '')
 if (adminEmail && adminPassword.length >= 12) {
  const configuredAdmin = users.find(u=>String(u.email||'').trim().toLowerCase()===adminEmail)
  const passwordHash = await bcrypt.hash(adminPassword,12)
  if (configuredAdmin) {
   configuredAdmin.name = 'مدیر تراولیا'
   configuredAdmin.password = passwordHash
   configuredAdmin.role = 'admin'
  } else {
   users.push({id:id(),name:'مدیر تراولیا',email:adminEmail,password:passwordHash,role:'admin'})
  }
  write('users',users)
 }
 if(!trips.length){
  trips=[
   {id:id(),city:'استانبول',country:'ترکیه',title:'استانبول؛ تلاقی دو جهان',category:'خارجی',days:'۵ شب و ۶ روز',price:28900000,summary:'تاریخ، خرید و چشم‌اندازهای بسفر در یک سفر جذاب.',description:'استانبول شهری است که در هر خیابان آن می‌توان ردپای تاریخ و زندگی مدرن را دید. این برنامه برای آشنایی با محله‌های دیدنی، بازارها و چشم‌انداز تنگه بسفر طراحی شده است.',itinerary:['ورود، انتقال و استقرار در هتل','گشت شهری و بازدید از بافت تاریخی','بازدید از بازار بزرگ و محله‌های قدیمی','زمان آزاد و تجربه خوراک محلی','گشت اختیاری در اطراف بسفر','تحویل اتاق و بازگشت'],services:['اقامت هتل','ترانسفر فرودگاهی','راهنمای فارسی‌زبان','پشتیبانی پیش از سفر'],artKey:'city',rating:'۴.۹'},
   {id:id(),city:'کیش',country:'ایران',title:'کیش؛ آرامش کنار خلیج فارس',category:'داخلی',days:'۳ شب و ۴ روز',price:11900000,summary:'ساحل، تفریحات دریایی و روزهایی آرام در جزیره.',description:'سفر به کیش فرصتی برای استراحت، قدم‌زدن در ساحل و تجربه تفریحات جزیره است. برنامه روزها با زمان آزاد کافی طراحی شده است.',itinerary:['ورود و استقرار','گشت جزیره و ساحل','زمان آزاد و تفریحات اختیاری','تحویل اتاق و بازگشت'],services:['اقامت','ترانسفر','پشتیبانی سفر'],artKey:'sea',rating:'۴.۸'},
   {id:id(),city:'دبی',country:'امارات',title:'دبی؛ تجربه شهری متفاوت',category:'خارجی',days:'۴ شب و ۵ روز',price:34700000,summary:'معماری مدرن، مراکز خرید و جاذبه‌های شهری.',description:'دبی مقصدی برای تماشای معماری مدرن، مراکز خرید و تجربه جاذبه‌های شهری است. این تور ترکیبی از گشت برنامه‌ریزی‌شده و زمان آزاد است.',itinerary:['ورود و انتقال به هتل','گشت شهری و جاذبه‌های مدرن','زمان آزاد برای خرید','بازدید اختیاری از جاذبه‌ها','بازگشت'],services:['اقامت','ترانسفر فرودگاهی','پشتیبانی'],artKey:'city',rating:'۴.۷'},
   {id:id(),city:'شیراز',country:'ایران',title:'شیراز؛ عطر تاریخ و باغ',category:'داخلی',days:'۲ شب و ۳ روز',price:7600000,summary:'باغ‌های ایرانی، معماری تاریخی و حال‌وهوای شاعرانه.',description:'در شیراز می‌توان در باغ‌های ایرانی قدم زد، از بناهای تاریخی دیدن کرد و با فرهنگ و خوراک محلی آشنا شد.',itinerary:['ورود و گشت عصرگاهی','بازدید از باغ‌ها و بناهای تاریخی','خرید سوغات و بازگشت'],services:['اقامت','راهنمای محلی','پشتیبانی'],artKey:'mountain',rating:'۴.۹'},
   {id:id(),city:'تفلیس',country:'گرجستان',title:'تفلیس؛ کوچه‌های رنگارنگ',category:'خارجی',days:'۴ شب و ۵ روز',price:22900000,summary:'معماری قدیمی، کافه‌ها و چشم‌اندازهای شهری.',description:'تفلیس با کوچه‌های قدیمی، معماری متنوع و فضای زنده شهری، مقصدی مناسب برای یک سفر فرهنگی و آرام است.',itinerary:['ورود و استقرار','گشت شهر قدیم','بازدید از جاذبه‌های فرهنگی','زمان آزاد','بازگشت'],services:['اقامت','ترانسفر','پشتیبانی'],artKey:'mountain',rating:'۴.۶'},
   {id:id(),city:'قشم',country:'ایران',title:'قشم؛ شگفتی‌های طبیعت',category:'داخلی',days:'۳ شب و ۴ روز',price:8900000,summary:'طبیعت منحصربه‌فرد، ساحل و تجربه زندگی محلی.',description:'قشم تجربه‌ای متفاوت از طبیعت جنوب ایران است؛ از چشم‌اندازهای زمین‌شناختی تا سواحل و فرهنگ محلی.',itinerary:['ورود و استقرار','گشت طبیعت‌گردی','بازدید از ساحل و بازار محلی','بازگشت'],services:['اقامت','گشت محلی','پشتیبانی'],artKey:'sea',rating:'۴.۸'}
  ];write('trips',trips)
 }
 if(!articles.length){
  articles=[
   {id:id(),title:'چطور برای یک سفر بهتر برنامه‌ریزی کنیم؟',excerpt:'از انتخاب زمان مناسب تا بررسی جزئیات تور؛ چند نکته کاربردی پیش از رزرو.',date:'۱۴۰۵/۰۹/۱۲',body:'<p>برنامه‌ریزی سفر با مشخص کردن هدف، زمان و بودجه آغاز می‌شود. پیش از انتخاب تور، مدت سفر و خدمات ارائه‌شده را با نیازهای خود مقایسه کنید.</p><h2>زمان مناسب را انتخاب کنید</h2><p>آب‌وهوا، تعطیلات و شلوغی مقصد می‌توانند بر تجربه شما اثر بگذارند. پیش از رزرو، شرایط مقصد را بررسی کنید.</p><h2>جزئیات خدمات را بخوانید</h2><p>نوع اقامت، حمل‌ونقل، وعده‌های غذایی و خدمات پشتیبانی را با دقت بررسی کنید و درباره موارد نامشخص سؤال بپرسید.</p>'},
   {id:id(),title:'چک‌لیست وسایل ضروری سفر',excerpt:'یک فهرست ساده برای اینکه پیش از حرکت چیزی را از قلم نیندازی.',date:'۱۴۰۵/۰۹/۱۰',body:'<p>مدارک هویتی، اطلاعات رزرو، داروهای شخصی موردنیاز، شارژر و لباس متناسب با مقصد از مواردی هستند که بهتر است پیش از حرکت بررسی شوند.</p><h2>مدارک و اطلاعات</h2><p>نسخه دیجیتال مدارک و اطلاعات تماس ضروری را در دسترس داشته باشید.</p><h2>بسته‌بندی هوشمند</h2><p>با توجه به مدت سفر و شرایط آب‌وهوایی، وسایل ضروری را انتخاب کنید و از برداشتن اقلام غیرضروری خودداری کنید.</p>'}
  ];write('articles',articles)
 }
}
await seed()
const tokenFor=u=>jwt.sign({id:u.id,role:u.role,name:u.name,email:u.email},SECRET,{expiresIn:'7d'})
const rateBuckets = new Map()
function rateLimit({ windowMs = 15 * 60 * 1000, max = 10 } = {}) {
 return (req,res,next) => {
  const key = `${req.ip}:${req.path}`
  const now = Date.now()
  const bucket = rateBuckets.get(key)
  if (!bucket || now > bucket.resetAt) rateBuckets.set(key,{count:1,resetAt:now+windowMs})
  else if (++bucket.count > max) return res.status(429).json({message:'تعداد درخواست‌ها زیاد است؛ کمی بعد دوباره تلاش کن.'})
  next()
 }
}
function auth(req,res,next){const raw=req.headers.authorization||'';try{req.user=jwt.verify(raw.replace(/^Bearer\s+/i,''),SECRET);next()}catch{return res.status(401).json({message:'برای ادامه وارد حساب کاربری شو.'})}}
function admin(req,res,next){if(req.user?.role!=='admin')return res.status(403).json({message:'دسترسی مدیر لازم است.'});next()}
const storage=multer.diskStorage({destination:(req,file,cb)=>cb(null,uploadDir),filename:(req,file,cb)=>{const ext=path.extname(file.originalname).toLowerCase();cb(null,`${Date.now()}-${crypto.randomBytes(5).toString('hex')}${ext}`)}})
const upload=multer({storage,limits:{fileSize:5*1024*1024,files:1},fileFilter:(req,file,cb)=>{
 const allowed = new Set(['image/jpeg','image/png','image/webp','image/gif'])
 if(!allowed.has(file.mimetype)) return cb(new Error('فرمت تصویر مجاز نیست.'))
 cb(null,true)
}})
app.get('/api/health',(req,res)=>res.json({ok:true}))
app.post('/api/auth/register',rateLimit({max:8}),async(req,res)=>{
 const {name,email,password}=req.body||{}
 if(!name||String(name).length>80||!/^\S+@\S+\.\S+$/.test(String(email||''))||!password||String(password).length<8||String(password).length>128)return res.status(400).json({message:'نام، ایمیل و رمز عبور حداقل ۸ کاراکتری لازم است.'})
 if(users.some(u=>u.email.toLowerCase()===email.toLowerCase()))return res.status(409).json({message:'این ایمیل قبلاً ثبت شده است.'})
 const user={id:id(),name,email:email.toLowerCase(),password:await bcrypt.hash(password,10),role:'user',createdAt:new Date().toISOString()};users.push(user);write('users',users);res.json({token:tokenFor(user),user:{id:user.id,name:user.name,email:user.email,role:user.role}})
})
app.post('/api/auth/login',rateLimit({max:8}),async(req,res)=>{
 const {email,password}=req.body||{},user=users.find(u=>u.email.toLowerCase()===String(email||'').toLowerCase())
 if(!user||!await bcrypt.compare(password||'',user.password))return res.status(401).json({message:'ایمیل یا رمز عبور صحیح نیست.'})
 res.json({token:tokenFor(user),user:{id:user.id,name:user.name,email:user.email,role:user.role}})
})
app.get('/api/me',auth,(req,res)=>{
 const user=users.find(u=>u.id===req.user.id)
 if(!user)return res.status(404).json({message:'حساب کاربری پیدا نشد.'})
 res.json({user:{id:user.id,name:user.name,email:user.email,role:user.role}})
})
app.get('/api/me/bookings',auth,(req,res)=>{
 const ownBookings=bookings.filter(b=>b.userId===req.user.id).map(b=>{
  const trip=trips.find(t=>t.id===b.tripId)
  return {...b,tripTitle:trip?.title||trip?.city||b.tripCity,tripCountry:trip?.country||'',price:trip?.price??null}
 }).sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt))
 res.json({bookings:ownBookings})
})
app.get('/api/trips',(req,res)=>res.json({trips}))
app.get('/api/trips/:id',(req,res)=>{const trip=trips.find(t=>t.id===req.params.id);if(!trip)return res.status(404).json({message:'تور پیدا نشد.'});res.json({trip,reviews:reviews.filter(r=>r.tripId===trip.id)})})
app.post('/api/trips/:id/reviews',auth,rateLimit({windowMs:10*60*1000,max:3}),(req,res)=>{
 const trip=trips.find(t=>t.id===req.params.id),{rating,comment}=req.body||{}
 if(!trip)return res.status(404).json({message:'تور پیدا نشد.'})
 if(!Number.isInteger(rating)||rating<1||rating>5||!comment||comment.trim().length<5)return res.status(400).json({message:'امتیاز و نظر معتبر وارد کن.'})
 const review={id:id(),tripId:trip.id,userId:req.user.id,userName:req.user.name,rating,comment:comment.trim(),createdAt:new Date().toISOString()}
 reviews.push(review);write('reviews',reviews);res.json({review})
})
app.get('/api/articles',(req,res)=>res.json({articles:articles.map(({body,...a})=>a)}))
app.get('/api/articles/:id',(req,res)=>{const article=articles.find(a=>a.id===req.params.id);if(!article)return res.status(404).json({message:'مقاله پیدا نشد.'});res.json({article})})
app.post('/api/bookings',auth,rateLimit({windowMs:10*60*1000,max:3}),(req,res)=>{
 const {tripId,date,guests,phone}=req.body||{},trip=trips.find(t=>t.id===tripId)
 if(!trip||!date||!Number.isInteger(Number(guests))||Number(guests)<1||!/^09\d{9}$/.test(phone||''))return res.status(400).json({message:'اطلاعات درخواست کامل یا معتبر نیست.'})
 const b={id:id(),tripId,userId:req.user.id,userName:req.user.name,tripCity:trip.city,date,guests:Number(guests),phone,status:'در انتظار بررسی',createdAt:new Date().toISOString()}
 bookings.push(b);write('bookings',bookings);res.json({booking:b})
})
app.get('/api/admin/users',auth,admin,(req,res)=>res.json({users:users.map(({id,name,email,role,createdAt})=>({id,name,email,role,createdAt:createdAt||null})).sort((a,b)=>new Date(b.createdAt||0)-new Date(a.createdAt||0))}))
app.get('/api/admin/reviews',auth,admin,(req,res)=>res.json({reviews:reviews.map(r=>({...r,tripTitle:trips.find(t=>t.id===r.tripId)?.title||trips.find(t=>t.id===r.tripId)?.city||'تور حذف‌شده'})).sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt))}))
app.delete('/api/admin/reviews/:id',auth,admin,(req,res)=>{const before=reviews.length;reviews=reviews.filter(r=>r.id!==req.params.id);if(reviews.length===before)return res.status(404).json({message:'نظر پیدا نشد.'});write('reviews',reviews);res.json({ok:true})})
app.patch('/api/admin/reviews/:id/reply',auth,admin,(req,res)=>{const r=reviews.find(x=>x.id===req.params.id),reply=String(req.body?.reply||'').trim();if(!r)return res.status(404).json({message:'نظر پیدا نشد.'});if(!reply||reply.length>1000)return res.status(400).json({message:'پاسخ باید بین ۱ تا ۱۰۰۰ نویسه باشد.'});r.adminReply=reply;r.repliedAt=new Date().toISOString();write('reviews',reviews);res.json({review:r})})
app.get('/api/admin/bookings',auth,admin,(req,res)=>res.json({bookings}))
app.patch('/api/admin/bookings/:id',auth,admin,(req,res)=>{const b=bookings.find(x=>x.id===req.params.id);if(!b)return res.status(404).json({message:'رزرو پیدا نشد.'});b.status=req.body.status||b.status;write('bookings',bookings);res.json({booking:b})})
function cleanTrip(body,image){
 const toList=v=>String(v||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean)
 return {city:String(body.city||'').trim(),country:String(body.country||'').trim(),title:String(body.title||body.city||'').trim(),category:body.category==='خارجی'?'خارجی':'داخلی',days:String(body.days||''),price:Math.max(0,Number(body.price)||0),summary:String(body.summary||''),description:String(body.description||''),itinerary:Array.isArray(body.itinerary)?body.itinerary:toList(body.itinerary),services:Array.isArray(body.services)?body.services:toList(body.services),artKey:['sea','city','mountain'].includes(body.artKey)?body.artKey:'sea',image:image||body.image||''}
}
app.post('/api/admin/trips',auth,admin,upload.single('image'),(req,res)=>{const t={id:id(),...cleanTrip(req.body,req.file?.filename)};if(!t.city)return res.status(400).json({message:'نام مقصد لازم است.'});trips.unshift(t);write('trips',trips);res.json({trip:t})})
app.put('/api/admin/trips/:id',auth,admin,upload.single('image'),(req,res)=>{const i=trips.findIndex(t=>t.id===req.params.id);if(i<0)return res.status(404).json({message:'تور پیدا نشد.'});const old=trips[i];trips[i]={...old,...cleanTrip(req.body,req.file?.filename||old.image)};write('trips',trips);res.json({trip:trips[i]})})
app.delete('/api/admin/trips/:id',auth,admin,(req,res)=>{const t=trips.find(x=>x.id===req.params.id);if(!t)return res.status(404).json({message:'تور پیدا نشد.'});trips=trips.filter(x=>x.id!==req.params.id);write('trips',trips);res.json({ok:true})})
app.post('/api/admin/articles',auth,admin,(req,res)=>{const {title,excerpt,body}=req.body||{};if(!title||!excerpt||!body)return res.status(400).json({message:'همه فیلدهای مقاله لازم است.'});const a={id:id(),title,excerpt,body,date:new Intl.DateTimeFormat('fa-IR').format(new Date())};articles.unshift(a);write('articles',articles);res.json({article:a})})
app.delete('/api/admin/articles/:id',auth,admin,(req,res)=>{articles=articles.filter(a=>a.id!==req.params.id);write('articles',articles);res.json({ok:true})})
app.use((err,req,res,next)=>{console.error(err);res.status(400).json({message:err.message||'درخواست نامعتبر است.'})})
app.listen(PORT,()=>console.log(`TRAVELIA API running on port ${PORT}`))
