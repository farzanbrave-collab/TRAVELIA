<script setup>
import {ref,onMounted,computed} from 'vue'
import {api} from '../api'
import {useAuthStore} from '../stores/auth'
const auth=useAuthStore(),tab=ref('trips'),trips=ref([]),articles=ref([]),bookings=ref([]),users=ref([]),reviews=ref([]),replyDrafts=ref({}),error=ref(''),message=ref(''),loadingData=ref(false)
const tripForm=ref({city:'',country:'ایران',title:'',category:'داخلی',days:'۳ شب و ۴ روز',price:10000000,summary:'',description:'',itinerary:'روز اول: ورود و استقرار\\nروز دوم: گشت شهری\\nروز سوم: بازگشت',services:'اقامت\\nپشتیبانی',artKey:'sea'})
const articleForm=ref({title:'',excerpt:'',body:'<p>متن مقاله را اینجا بنویسید.</p>'})
const imageFile=ref(null),editingId=ref(null)
const headers=()=>({Authorization:`Bearer ${auth.token}`})
async function refresh(){loadingData.value=true;error.value='';const tasks=await Promise.allSettled([api('/trips'),api('/articles'),api('/admin/bookings'),api('/admin/users'),api('/admin/reviews')]);const [t,a,b,u,r]=tasks;if(t.status==='fulfilled')trips.value=t.value.trips||[];if(a.status==='fulfilled')articles.value=a.value.articles||[];if(b.status==='fulfilled')bookings.value=b.value.bookings||[];if(u.status==='fulfilled')users.value=u.value.users||[];if(r.status==='fulfilled')reviews.value=r.value.reviews||[];const failed=tasks.filter(x=>x.status==='rejected');if(failed.length)error.value=failed.map(x=>x.reason?.message||'خطا در دریافت اطلاعات').join(' | ');loadingData.value=false}
function chooseImage(e){imageFile.value=e.target.files?.[0]||null}
async function saveTrip(){
 try{const fd=new FormData();Object.entries(tripForm.value).forEach(([k,v])=>fd.append(k,v));if(imageFile.value)fd.append('image',imageFile.value)
 const path=editingId.value?`/admin/trips/${editingId.value}`:'/admin/trips'
 await api(path,{method:editingId.value?'PUT':'POST',body:fd});message.value='تور ذخیره شد.';editingId.value=null;imageFile.value=null;await refresh()
 }catch(e){error.value=e.message}
}
function editTrip(t){editingId.value=t.id;tripForm.value={...t,itinerary:t.itinerary.join('\n'),services:t.services.join('\n')};tab.value='trips';window.scrollTo({top:0,behavior:'smooth'})}
async function deleteTrip(id){if(!confirm('این تور حذف شود؟'))return;try{await api(`/admin/trips/${id}`,{method:'DELETE'});await refresh()}catch(e){error.value=e.message}}
async function saveArticle(){try{await api('/admin/articles',{method:'POST',body:JSON.stringify(articleForm.value)});message.value='مقاله منتشر شد.';articleForm.value={title:'',excerpt:'',body:''};await refresh()}catch(e){error.value=e.message}}
async function deleteArticle(id){if(!confirm('مقاله حذف شود؟'))return;try{await api(`/admin/articles/${id}`,{method:'DELETE'});await refresh()}catch(e){error.value=e.message}}
async function updateBooking(id,status){try{await api(`/admin/bookings/${id}`,{method:'PATCH',body:JSON.stringify({status})});await refresh()}catch(e){error.value=e.message}}
async function deleteReview(id){if(!confirm('این نظر برای همیشه حذف شود؟'))return;try{await api(`/admin/reviews/${id}`,{method:'DELETE'});message.value='نظر حذف شد.';await refresh()}catch(e){error.value=e.message}}
async function replyReview(id){try{await api(`/admin/reviews/${id}/reply`,{method:'PATCH',body:JSON.stringify({reply:replyDrafts.value[id]||''})});message.value='پاسخ مدیر ثبت شد.';await refresh()}catch(e){error.value=e.message}}
const dateText=value=>value?new Date(value).toLocaleDateString('fa-IR'):'—'
onMounted(refresh)
</script>
<template>
<main class="container-xl admin-page">
  <div v-if="auth.user?.role!=='admin'" class="admin-denied"><h1>دسترسی مدیریت</h1><p>برای مشاهده این بخش باید با حساب مدیر وارد شوی.</p><RouterLink to="/" class="btn btn-dark rounded-0">بازگشت به سایت</RouterLink></div>
  <template v-else>
    <div class="admin-heading"><div><span class="eyebrow">CONTROL CENTER</span><h1>پنل مدیریت</h1></div><span class="admin-user">مدیر: {{auth.user.name}}</span></div>
    <div class="admin-tabs"><button v-for="t in [{id:'trips',name:'مدیریت تورها'},{id:'articles',name:'مقالات وبلاگ'},{id:'bookings',name:'درخواست‌های رزرو'},{id:'users',name:'کاربران'},{id:'reviews',name:'نظرات کاربران'}]" :key="t.id" :class="{active:tab===t.id}" @click="tab=t.id">{{t.name}}</button></div>
    <div v-if="error" class="alert alert-danger">{{error}}</div><div v-if="message" class="alert alert-success">{{message}}</div>
    <section v-if="tab==='trips'" class="admin-panel">
      <h2>{{editingId?'ویرایش تور':'افزودن تور جدید'}}</h2>
      <form class="row g-3" @submit.prevent="saveTrip">
        <div class="col-md-4"><label>نام شهر<input v-model="tripForm.city" required class="form-control"></label></div><div class="col-md-4"><label>کشور<input v-model="tripForm.country" required class="form-control"></label></div><div class="col-md-4"><label>عنوان نمایشی<input v-model="tripForm.title" class="form-control"></label></div>
        <div class="col-md-3"><label>نوع سفر<select v-model="tripForm.category" class="form-select"><option>داخلی</option><option>خارجی</option></select></label></div><div class="col-md-3"><label>مدت سفر<input v-model="tripForm.days" class="form-control"></label></div><div class="col-md-3"><label>قیمت تومان<input type="number" v-model.number="tripForm.price" class="form-control"></label></div><div class="col-md-3"><label>طرح تصویر پیش‌فرض<select v-model="tripForm.artKey" class="form-select"><option value="sea">دریا</option><option value="mountain">کوهستان</option><option value="city">شهر</option></select></label></div>
        <div class="col-md-6"><label>خلاصه<input v-model="tripForm.summary" class="form-control"></label></div><div class="col-md-6"><label>تصویر سفر (از دستگاه مدیر)<input type="file" accept="image/*" class="form-control" @change="chooseImage"></label></div>
        <div class="col-12"><label>توضیحات<textarea v-model="tripForm.description" class="form-control" rows="3"></textarea></label></div><div class="col-md-6"><label>برنامه سفر (هر روز یک خط)<textarea v-model="tripForm.itinerary" class="form-control" rows="4"></textarea></label></div><div class="col-md-6"><label>خدمات شامل‌شده (هر مورد یک خط)<textarea v-model="tripForm.services" class="form-control" rows="4"></textarea></label></div>
        <div class="col-12 d-flex gap-2"><button class="btn btn-dark rounded-0">ذخیره تور</button><button type="button" class="btn btn-outline-secondary rounded-0" @click="editingId=null">پاک‌کردن حالت ویرایش</button></div>
      </form>
      <hr><h3>تورهای ثبت‌شده</h3><div class="table-responsive"><table class="table align-middle"><thead><tr><th>مقصد</th><th>نوع</th><th>قیمت</th><th>عملیات</th></tr></thead><tbody><tr v-for="t in trips" :key="t.id"><td>{{t.title||t.city}}</td><td>{{t.category}}</td><td>{{Number(t.price).toLocaleString('fa-IR')}}</td><td><button class="btn btn-sm btn-outline-dark" @click="editTrip(t)">ویرایش</button> <button class="btn btn-sm btn-outline-danger" @click="deleteTrip(t.id)">حذف</button></td></tr></tbody></table></div>
    </section>
    <section v-if="tab==='articles'" class="admin-panel"><h2>انتشار مقاله جدید</h2><form class="row g-3" @submit.prevent="saveArticle"><div class="col-12"><label>عنوان<input v-model="articleForm.title" required class="form-control"></label></div><div class="col-12"><label>خلاصه<input v-model="articleForm.excerpt" required class="form-control"></label></div><div class="col-12"><label>متن مقاله (HTML ساده مجاز است)<textarea v-model="articleForm.body" rows="8" class="form-control"></textarea></label></div><div class="col-12"><button class="btn btn-dark rounded-0">انتشار مقاله</button></div></form><hr><h3>مقالات منتشرشده</h3><div v-for="a in articles" :key="a.id" class="admin-list-row"><span>{{a.title}}</span><button class="btn btn-sm btn-outline-danger" @click="deleteArticle(a.id)">حذف</button></div></section>
    <section v-if="tab==='bookings'" class="admin-panel"><h2>درخواست‌های رزرو</h2><div class="table-responsive"><table class="table"><thead><tr><th>مسافر</th><th>تور</th><th>تاریخ</th><th>تعداد</th><th>وضعیت</th><th>تغییر وضعیت</th></tr></thead><tbody><tr v-for="b in bookings" :key="b.id"><td>{{b.userName}}<small class="d-block">{{b.phone}}</small></td><td>{{b.tripCity}}</td><td>{{b.date}}</td><td>{{b.guests}}</td><td>{{b.status}}</td><td><select class="form-select form-select-sm" :value="b.status" @change="updateBooking(b.id,$event.target.value)"><option>در انتظار بررسی</option><option>تأیید اولیه</option><option>رد شده</option></select></td></tr></tbody></table></div></section>
    <section v-if="tab==='users'" class="admin-panel">
      <h2>کاربران ثبت‌نام‌شده ({{users.length.toLocaleString('fa-IR')}})</h2>
      <div v-if="!users.length" class="alert alert-light">کاربری برای نمایش وجود ندارد یا اطلاعات دریافت نشده است.</div>
      <div v-else class="table-responsive"><table class="table align-middle"><thead><tr><th>نام</th><th>ایمیل</th><th>نوع حساب</th><th>تاریخ عضویت</th></tr></thead><tbody><tr v-for="u in users" :key="u.id"><td>{{u.name||'—'}}</td><td dir="ltr">{{u.email}}</td><td>{{u.role==='admin'?'مدیر':'کاربر'}}</td><td>{{dateText(u.createdAt)}}</td></tr></tbody></table></div>
    </section>
    <section v-if="tab==='reviews'" class="admin-panel">
      <h2>نظرات کاربران ({{reviews.length.toLocaleString('fa-IR')}})</h2>
      <div v-if="!reviews.length" class="alert alert-light">هنوز نظری ثبت نشده است.</div>
      <article v-for="r in reviews" :key="r.id" class="admin-review-item">
        <div class="admin-list-row"><strong>{{r.userName||'کاربر'}} · {{r.tripTitle||'تور'}}</strong><span>★ {{r.rating}} از ۵ · {{dateText(r.createdAt)}}</span></div>
        <p>{{r.comment}}</p><div v-if="r.adminReply" class="admin-review-reply"><strong>پاسخ فعلی مدیر</strong><p>{{r.adminReply}}</p></div>
        <label class="d-block mt-3">پاسخ مدیر<textarea v-model="replyDrafts[r.id]" class="form-control" rows="2" :placeholder="r.adminReply||'پاسخ خود را بنویسید...'"></textarea></label>
        <div class="d-flex gap-2 mt-2"><button class="btn btn-sm btn-dark" @click="replyReview(r.id)">ثبت پاسخ</button><button class="btn btn-sm btn-outline-danger" @click="deleteReview(r.id)">حذف نظر</button></div>
      </article>
    </section>
  </template>
</main>
</template>
