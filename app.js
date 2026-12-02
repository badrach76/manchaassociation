// الإعدادات العامة: أضف رابط مشروع Supabase والمفتاح العام anon فقط.
const SUPABASE_URL = "https://tcziyvcpjscxndrkvdwn.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_G7mJ5U_SOEB0IN7qg4ra8Q_4SsVqec9";
const ready = SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("YOUR_") && !!SUPABASE_ANON_KEY && !SUPABASE_ANON_KEY.includes("YOUR_");
const db = ready && window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const safe = (v="") => String(v ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dateText = v => v ? new Date(v).toLocaleDateString("ar-MA") : "غير محدد";
const isHostedVideo = url => typeof url === "string" && url.includes("/storage/v1/object/public/association-media/");
// توحيد أرقام الهاتف المغربية قبل إنشاء رابط واتساب.
function toWhatsAppNumber(value){
 let n=String(value||"").replace(/\D/g,"");
 if(n.startsWith("00")) n=n.slice(2);
 if(n.length===10 && n.startsWith("0")) n="212"+n.slice(1);
 else if(n.length===9 && /^[5-7]/.test(n)) n="212"+n;
 return n;
}
const dataOf = f => Object.fromEntries(new FormData(f).entries());
const msg = (selector,text,bad=false) => {const el=$(selector);if(el){el.textContent=text;el.style.color=bad?"#b33d3d":"#28734d";}};
const toast = text => {const el=$("#toast");if(!el)return;el.textContent=text;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),3000);};
if($("#year")) $("#year").textContent=new Date().getFullYear();
$("#menuToggle")?.addEventListener("click",()=>$("#mainNav")?.classList.toggle("open"));
$$("#mainNav a").forEach(a=>a.addEventListener("click",()=>$("#mainNav")?.classList.remove("open")));
async function insert(table,data){if(!db)throw new Error("لم يتم ربط قاعدة بيانات Supabase بعد. أضف بيانات الاتصال في app.js ثم أعد النشر.");const {error}=await db.from(table).insert(data);if(error)throw error;}
const joinForm=$("#joinForm");
joinForm?.addEventListener("submit",async e=>{e.preventDefault();if(!$("#privacyConsent")?.checked){msg("#joinMessage","يرجى قراءة الإقرار والموافقة عليه قبل إرسال الطلب.",true);return;}const d=dataOf(joinForm);d.privacy_consent=true;d.consent_text_version="2026-11-24-v1";try{await insert("membership_applications",{...d,status:"pending"});msg("#joinMessage","تم إرسال طلب الانخراط بنجاح. سيقوم المكتب بمراجعته.");joinForm.reset();}catch(err){msg("#joinMessage",err.message,true);}});
const contactForm=$("#contactForm");
contactForm?.addEventListener("submit",async e=>{e.preventDefault();try{await insert("contact_messages",dataOf(contactForm));msg("#contactMessage","تم إرسال رسالتكم بنجاح، شكراً لتواصلكم.");contactForm.reset();}catch(err){msg("#contactMessage",err.message,true);}});
async function loadPublic(){if(!db)return;const [n,a]=await Promise.all([db.from("posts").select("*").eq("type","news").eq("published",true).order("created_at",{ascending:false}),db.from("posts").select("*").eq("type","activity").eq("published",true).order("event_date",{ascending:false})]);if(!n.error&&$("#newsList"))renderNews(n.data||[]);if(!a.error&&$("#activitiesList"))renderActivities(a.data||[]);
 const ticker=$("#homeNewsTicker");if(ticker&&!n.error)ticker.innerHTML=(n.data||[]).slice(0,8).map(x=>`<a href="news.html" style="color:inherit">${safe(x.title)}　 •　</a>`).join("")||"لا توجد مستجدات منشورة حالياً";
 const {data:r}=await db.from("recognitions").select("*").eq("published",true).order("created_at",{ascending:false}).limit(6);const rh=$("#homeRecognitions");if(rh)rh.innerHTML=(r||[]).length?(r||[]).map(x=>`<article class="recognition-card">${x.image_url?`<img src="${safe(x.image_url)}" alt="${safe(x.title)}">`:""}<div><h3>${safe(x.title)}</h3><p>${safe(x.description||"")}</p></div></article>`).join(""):'<div class="empty-state">لا توجد شواهد منشورة حالياً.</div>';
}
function renderNews(items){const el=$("#newsList");if(!el)return;el.innerHTML=items.length?items.map(x=>`<article class="news-card">${x.image_url?`<img class="news-cover-img" src="${safe(x.image_url)}" alt="">`:`<div class="news-cover">❧</div>`}<div class="news-body"><small>${dateText(x.created_at)}</small><h3>${safe(x.title)}</h3><p>${safe(x.summary||"").slice(0,260)}</p>${x.body?`<details><summary>قراءة التفاصيل</summary><p>${safe(x.body)}</p></details>`:""}${x.video_url?(isHostedVideo(x.video_url)?`<video class="training-media-video" src="${safe(x.video_url)}" controls playsinline preload="metadata"></video>`:`<a class="text-link" href="${safe(x.video_url)}" target="_blank" rel="noopener">مشاهدة الفيديو ←</a>`):""}</div></article>`).join(""):'<div class="empty-state">لا توجد أخبار منشورة حالياً.</div>';}
function renderActivities(items){const el=$("#activitiesList");if(!el)return;el.innerHTML=items.length?items.map(x=>`<article class="content-item">${x.image_url?`<img class="activity-cover-img" src="${safe(x.image_url)}" alt="${safe(x.title)}" loading="lazy">`:""}<div><h3>${safe(x.title)}</h3><p>${safe(x.summary||x.body||"")}</p>${x.video_url?(isHostedVideo(x.video_url)?`<video class="training-media-video" src="${safe(x.video_url)}" controls playsinline preload="metadata"></video>`:`<a class="text-link" href="${safe(x.video_url)}" target="_blank" rel="noopener">مشاهدة الفيديو ←</a>`):""}</div><span class="date-pill">${dateText(x.event_date||x.created_at)}</span></article>`).join(""):'<div class="empty-state">سيتم نشر الأنشطة المبرمجة والمنجزة هنا بعد إضافتها من الإدارة.</div>';}
loadPublic();
async function login(form,role){const d=dataOf(form);if(!db){msg(role==="admin"?"#adminMessage":"#memberMessage","يلزم ربط Supabase وإعداد حساب الدخول أولاً.",true);return;}const {data,error}=await db.auth.signInWithPassword({email:d.email,password:d.password});if(error){msg(role==="admin"?"#adminMessage":"#memberMessage",error.message,true);return;}const {data:p,error:pe}=await db.from("profiles").select("role,full_name,membership_status").eq("id",data.user.id).single();if(pe){await db.auth.signOut();msg(role==="admin"?"#adminMessage":"#memberMessage","تعذر قراءة ملف الحساب. تحقق من إعداد قاعدة البيانات.",true);return;}if(role==="admin"){if(!["admin","super_admin"].includes(p.role)){await db.auth.signOut();msg("#adminMessage","هذا الحساب غير مخول لدخول الإدارة.",true);return;}$("#adminLogin")?.classList.add("hidden");$("#adminDashboard")?.classList.remove("hidden");await showAdminTab("requests");}else{$("#memberLogin")?.classList.add("hidden");const box=$("#memberDashboard");box?.classList.remove("hidden");if(box)box.innerHTML=`<h3>مرحباً ${safe(p.full_name||data.user.email)}</h3><p>البريد الإلكتروني: ${safe(data.user.email)}</p><p>حالة العضوية: ${safe(p.membership_status||"قيد المراجعة")}</p><div class="member-training-area"><h3>فضاء التأطير والتكوين</h3><p class="form-hint">الدروس والدورات والوثائق والمواد التعليمية المتاحة للمنخرطين.</p><div id="memberTrainings" class="admin-records">جار تحميل برامج التكوين...</div></div><div class="member-product-area"><h3>إضافة منتوج إلى المعرض</h3><p class="form-hint">أدخل بيانات المنتوج وأرفق صورة واضحة. لن يظهر للعموم إلا بعد مراجعة الإدارة والمصادقة عليه.</p><form id="memberProductForm" class="form-card"><label>اسم المنتوج<input name="product_name" required maxlength="120"></label><label>الصنف<select name="category" required><option value="">اختر الصنف</option><option>زيت الزيتون</option><option>زيتون المائدة</option><option>مشتقات الزيتون</option><option>منتوجات أخرى</option></select></label><label>وصف المنتوج<textarea name="description" rows="3" required maxlength="1200"></textarea></label><div class="form-row"><label>منطقة الإنتاج<input name="origin" placeholder="الجماعة أو المنطقة"></label><label>التعبئة أو الحجم<input name="packaging" placeholder="مثال: 1 لتر، 5 لترات"></label></div><label>رقم التواصل (اختياري)<input name="contact_phone" type="tel"></label><label>صورة المنتوج<input name="image" type="file" accept="image/jpeg,image/png,image/webp" required></label><p class="form-hint">JPG أو PNG أو WEBP · الحد الأقصى 5 ميغابايت.</p><button type="submit" class="btn btn-primary">إرسال للمراجعة</button><p id="productSubmitMessage" class="form-message"></p></form><h3>منتوجاتي وحالة المراجعة</h3><div id="myProducts" class="admin-records">جار تحميل منتوجاتك...</div></div><button id="memberLogout" class="btn btn-outline-dark">تسجيل الخروج</button>`;$("#memberProductForm")?.addEventListener("submit",e=>{e.preventDefault();submitMemberProduct(e.currentTarget);});
 await loadMyProducts(); await loadMemberTrainings();
 $("#memberLogout")?.addEventListener("click",async()=>{await db.auth.signOut();location.reload();});}}
$("#adminLogin")?.addEventListener("submit",e=>{e.preventDefault();login(e.currentTarget,"admin");});
$("#memberLogin")?.addEventListener("submit",e=>{e.preventDefault();login(e.currentTarget,"member");});
$("#logoutAdmin")?.addEventListener("click",async()=>{if(db)await db.auth.signOut();location.reload();});
$$(".tab").forEach(b=>b.addEventListener("click",()=>{$$(".tab").forEach(x=>x.classList.remove("active"));b.classList.add("active");showAdminTab(b.dataset.tab);}));
// مكتبة وسائط موحدة: اختيار من التخزين السحابي أو استيراد مباشر من الهاتف.
const MEDIA_BUCKET = "association-media";
const mediaKind = file => file.type.startsWith("image/") ? "image" : file.type.startsWith("video/") ? "video" : "document";
function mediaMarkup(field, kind="image", label="اختيار من مكتبة المنصة أو الهاتف"){
 return `<div class="media-field-actions"><button type="button" class="small-btn" data-media-pick="${safe(field)}" data-media-kind="${safe(kind)}">▣ ${safe(label)}</button><small class="media-picked" data-media-picked="${safe(field)}">لم يتم اختيار ملف من المكتبة</small></div>`;
}
async function openMediaChooser(field, kind="image"){
 const old=document.querySelector(".media-picker-backdrop");old?.remove();
 const backdrop=document.createElement("div");backdrop.className="media-picker-backdrop";
 backdrop.innerHTML=`<section class="media-picker" role="dialog" aria-modal="true" aria-label="اختيار وسيط"><header><div><h3>مكتبة وسائط الجمعية</h3><p>اختر ملفاً محفوظاً أو استورده من مكتبة هاتفك.</p></div><button type="button" class="media-picker-close" aria-label="إغلاق">×</button></header><div class="media-picker-tools"><label class="btn btn-primary media-upload-label">＋ استيراد من الهاتف<input type="file" accept="image/*,video/*,.pdf,application/pdf" multiple hidden></label><input type="search" class="media-search" placeholder="البحث في المكتبة..."></div><div class="media-picker-grid"><div class="empty-state">جار تحميل المكتبة...</div></div><p class="media-picker-note">تُرفع الملفات إلى التخزين السحابي وتصبح متاحة لجميع أقسام المنصة.</p></section>`;
 document.body.appendChild(backdrop);
 const close=()=>backdrop.remove();backdrop.querySelector(".media-picker-close").onclick=close;backdrop.addEventListener("click",e=>{if(e.target===backdrop)close();});
 const grid=backdrop.querySelector(".media-picker-grid"),search=backdrop.querySelector(".media-search");let items=[];
 const matches=m=>kind==="any"||m.kind===kind||(kind==="document"&&(m.kind==="document"||m.kind==="image"));
 const paint=()=>{const q=search.value.trim().toLowerCase();const rows=items.filter(matches).filter(m=>(m.title||"").toLowerCase().includes(q));grid.innerHTML=rows.length?rows.map(m=>`<button type="button" class="media-picker-item" data-media-url="${safe(m.public_url)}" data-media-title="${safe(m.title)}">${m.kind==="image"?`<img src="${safe(m.public_url)}" alt="">`:m.kind==="video"?`<video src="${safe(m.public_url)}" muted preload="metadata"></video>`:`<span class="media-file-icon">PDF</span>`}<span>${safe(m.title)}</span><small>${m.kind==="image"?"صورة":m.kind==="video"?"فيديو":"وثيقة"}</small></button>`).join(""):'<div class="empty-state">لا توجد وسائط مطابقة. يمكنك استيراد ملفات من الهاتف.</div>';grid.querySelectorAll("[data-media-url]").forEach(b=>b.onclick=()=>{const target=document.querySelector(`[name="${CSS.escape(field)}"]`);if(target){target.value=b.dataset.mediaUrl;target.dispatchEvent(new Event("change",{bubbles:true}));}const note=document.querySelector(`[data-media-picked="${CSS.escape(field)}"]`);if(note)note.textContent="تم اختيار: "+b.dataset.mediaTitle;close();});};
 search.addEventListener("input",paint);
 const load=async()=>{const {data,error}=await db.from("media_library").select("id,title,kind,public_url,storage_path,created_at").order("created_at",{ascending:false}).limit(250);if(error){grid.innerHTML=`<div class="empty-state">تعذر تحميل المكتبة: ${safe(error.message)}</div>`;return;}items=data||[];paint();};await load();
 const uploadInput=backdrop.querySelector('input[type="file"]');
 const handleMediaUpload=async e=>{
  const files=[...e.target.files||[]];if(!files.length)return;
  const uploadBtn=backdrop.querySelector(".media-upload-label");uploadBtn.childNodes[0].textContent="جار رفع الملفات...";uploadBtn.style.pointerEvents="none";let added=0;
  for(const file of files){
   if(file.size>100*1024*1024){toast(`تم تجاوز حد 100 ميغابايت: ${file.name}`);continue;}
   const kindOfFile=mediaKind(file),ext=(file.name.split(".").pop()||"bin").replace(/[^a-z0-9]/gi,"").toLowerCase(),path=`library/${Date.now()}-${crypto.randomUUID()}.${ext}`;
   const {error:up}=await db.storage.from(MEDIA_BUCKET).upload(path,file,{contentType:file.type||"application/octet-stream",upsert:false});if(up){toast(`تعذر رفع ${file.name}: ${up.message}`);continue;}
   const url=db.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;const {error:ins}=await db.from("media_library").insert({title:file.name,kind:kindOfFile,media_type:kindOfFile,public_url:url,storage_path:path});
   if(ins){await db.storage.from(MEDIA_BUCKET).remove([path]);toast(`تعذر تسجيل ${file.name}: ${ins.message}`);continue;}added++;
  }
  toast(added?`تم استيراد ${added} ملف إلى مكتبة المنصة`:"لم يتم استيراد أي ملف");await load();uploadBtn.childNodes[0].textContent="＋ استيراد من الهاتف";uploadBtn.style.pointerEvents="auto";uploadInput.value="";
 };
 uploadInput.addEventListener("change",handleMediaUpload);
}
function wireMediaPickers(root){root.querySelectorAll("[data-media-pick]").forEach(b=>b.addEventListener("click",()=>openMediaChooser(b.dataset.mediaPick,b.dataset.mediaKind||"image")));}

async function showAdminTab(tab){const panel=$("#adminPanel");if(!panel)return;panel.innerHTML='<div class="empty-state">جار تحميل البيانات...</div>';if(!db){panel.textContent="اربط Supabase لتفعيل أدوات الإدارة.";return;}
 if(tab==="requests"){
 let data,error;
 try { ({data,error}=await db.from("membership_applications").select("*").order("created_at",{ascending:false})); }
 catch(networkError){
  const online=navigator.onLine;
  panel.innerHTML=`<div class="empty-state"><strong>تعذر الاتصال بقاعدة البيانات.</strong><p>${safe(networkError?.message||"Failed to fetch")}</p><p>${online?"اتصال الهاتف متاح، لكن تعذر الوصول إلى مشروع Supabase. تحقق من رابط المشروع والمفتاح العام وإعدادات الشبكة وقيود الوصول.":"يبدو أن الجهاز غير متصل بالإنترنت. تحقق من الاتصال ثم أعد المحاولة."}</p><button class="small-btn" id="retryMembershipRequests">إعادة المحاولة</button></div>`;
  panel.querySelector("#retryMembershipRequests")?.addEventListener("click",()=>showAdminTab("requests"));
  return;
 }
 if(error){panel.innerHTML=`<div class="empty-state"><strong>تعذر تحميل طلبات الانخراط.</strong><p>${safe(error.message)}</p><button class="small-btn" id="retryMembershipRequests">إعادة المحاولة</button></div>`;panel.querySelector("#retryMembershipRequests")?.addEventListener("click",()=>showAdminTab("requests"));return;}
 panel.innerHTML=data.length?`<div class="table-wrap"><table class="admin-table"><thead><tr><th>الاسم / المؤسسة</th><th>الهاتف</th><th>الصفة</th><th>الجماعة</th><th>الحالة</th><th>الإجراء</th></tr></thead><tbody>${data.map(x=>`<tr><td>${safe(x.full_name)}</td><td>${safe(x.phone)}</td><td>${safe(x.profession)}</td><td>${safe(x.commune)}</td><td>${safe(x.status)}</td><td><button class="small-btn" data-id="${x.id}" data-create-account="true">قبول وإنشاء حساب</button> <button class="small-btn" data-id="${x.id}" data-status="accepted">قبول فقط</button> <button class="small-btn danger" data-id="${x.id}" data-status="rejected">رفض</button></td></tr>`).join("")}</tbody></table></div>`:'<div class="empty-state">لا توجد طلبات انخراط.</div>';panel.querySelectorAll("[data-create-account]").forEach(b=>b.onclick=async()=>{const row=data.find(x=>x.id===b.dataset.id);if(!row?.email){toast("لا يوجد بريد إلكتروني في الطلب. يلزم بريد إلكتروني لإنشاء الحساب وإرسال رابط التفعيل.");return;}const waNumber=toWhatsAppNumber(row.phone);if(!waNumber){toast("رقم الهاتف غير صالح أو غير متوفر في الطلب.");return;}if(!confirm("سيتم إنشاء حساب للمنخرط وإرسال رابط تفعيل آمن إلى بريده الإلكتروني، ثم فتح رسالة واتساب جاهزة لإرسالها. متابعة؟"))return;let waWindow=null;try{waWindow=window.open("about:blank","_blank");const {data:sessionData}=await db.auth.getSession();if(!sessionData?.session?.access_token)throw new Error("انتهت جلسة الإدارة. يرجى تسجيل الدخول مجدداً.");const resp=await fetch(`${SUPABASE_URL}/functions/v1/accept-member`,{method:"POST",headers:{"Content-Type":"application/json","Authorization":`Bearer ${sessionData.session.access_token}`,"apikey":SUPABASE_ANON_KEY},body:JSON.stringify({application_id:row.id})});const result=await resp.json();if(!resp.ok)throw new Error(result.error||"تعذر إنشاء الحساب");const message=`تهانينا ${row.full_name||""}، تمت الموافقة على طلب انخراطكم بجمعية منشأ منتوجات الزيتون بإقليم قلعة السراغنة ونواحيها.\nاسم المستخدم: ${row.email}\nتم إرسال رابط تفعيل الحساب وتعيين كلمة المرور إلى بريدكم الإلكتروني: ${row.email}\nيرجى فتح الرابط لإتمام تفعيل حسابكم وإنشاء كلمة المرور الخاصة بكم.`;const waUrl=`https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;if(waWindow)waWindow.location.href=waUrl;else window.location.href=waUrl;toast("تم إنشاء الحساب. افتح واتساب واضغط إرسال لإيصال رسالة التفعيل إلى المنخرط.");showAdminTab("requests");}catch(err){if(waWindow)waWindow.close();toast(err.message);}});panel.querySelectorAll("[data-status]").forEach(b=>b.onclick=async()=>{const {error}=await db.from("membership_applications").update({status:b.dataset.status}).eq("id",b.dataset.id);if(error)toast(error.message);else{toast("تم تحديث حالة الطلب");showAdminTab("requests");}});
 }else if(tab==="posts"){panel.innerHTML=`<form id="postForm" class="admin-compose"><h3>إضافة مستجد أو توثيق نشاط</h3><label>نوع المحتوى<select name="type"><option value="news">خبر / مستجد</option><option value="activity">نشاط / لقاء</option></select></label><label>العنوان<input name="title" required></label><label>ملخص<textarea name="summary" rows="2" placeholder="إذا كان المحتوى إعلاناً عن موعد مستقبلي، وضّح أنه نشاط مبرمج ولم يُنفذ بعد."></textarea></label><label>التفاصيل<textarea name="body" rows="5"></textarea></label><label>رابط الصورة<input name="image_url" type="url" placeholder="يُملأ تلقائياً عند الاختيار"></label>${mediaMarkup("image_url","image")}<label>رابط الفيديو<input name="video_url" type="url" placeholder="يُملأ تلقائياً عند الاختيار"></label>${mediaMarkup("video_url","video")}<label>تاريخ النشاط (اختياري)<input type="date" name="event_date"></label><div class="notice-panel"><strong>ضابط النشر</strong><p>لا تنشر إلا الوقائع المؤكدة. عند الإعلان عن موعد مستقبلي، اذكر بوضوح أنه نشاط مبرمج. ولا تعرض مشروعاً قيد الإعداد أو خدمة غير مفعلة على أنها منجزة أو متاحة.</p></div><label class="inline-check"><input type="checkbox" name="published"> اعتماد النشر للعموم بعد التحقق من صحة المعلومات</label><button class="btn btn-primary">حفظ المحتوى</button></form><div id="postRecords" class="admin-records">جار تحميل المحتوى...</div>`;wireMediaPickers(panel);
 $("#postForm").onsubmit=async e=>{e.preventDefault();const f=e.currentTarget,d=dataOf(f);d.published=f.elements.published.checked;d.created_by=(await db.auth.getUser()).data.user.id;if(!d.event_date)d.event_date=null;const editId=f.dataset.editId;const result=editId?await db.from("posts").update(d).eq("id",editId):await db.from("posts").insert(d);if(result.error)toast(result.error.message);else{toast(editId?"تم تعديل المحتوى":"تم حفظ المحتوى");f.reset();delete f.dataset.editId;loadPublic();showAdminTab("posts");}};const {data,error}=await db.from("posts").select("id,type,title,summary,body,event_date,image_url,video_url,published,created_at").order("created_at",{ascending:false}).limit(50);const records=$("#postRecords");if(error){records.textContent=error.message;return;}records.innerHTML=data.length?data.map(x=>`<div class="admin-record"><div><b>${safe(x.title)}</b><small>${x.type==="news"?"خبر":"نشاط"} · ${x.published?"منشور":"مسودة"}</small></div><div><button class="small-btn" data-edit-post="${x.id}">تعديل</button> <button class="small-btn" data-pub="${x.id}" data-value="${!x.published}">${x.published?"إخفاء":"نشر"}</button> <button class="small-btn danger" data-del="${x.id}">حذف</button></div></div>`).join(""):'<div class="empty-state">لا يوجد محتوى بعد.</div>';records.querySelectorAll("[data-edit-post]").forEach(b=>b.onclick=()=>{const x=data.find(v=>v.id===b.dataset.editPost);if(!x)return;const f=$("#postForm");for(const k of ["type","title","summary","body","event_date","image_url","video_url"])if(f.elements[k])f.elements[k].value=x[k]||"";f.dataset.editId=x.id;f.querySelector("button[type=submit],button:not([type])").textContent="حفظ التعديلات";f.scrollIntoView({behavior:"smooth"});});
 records.querySelectorAll("[data-pub]").forEach(b=>b.onclick=async()=>{const {error}=await db.from("posts").update({published:b.dataset.value==="true"}).eq("id",b.dataset.pub);if(error)toast(error.message);else showAdminTab("posts");});records.querySelectorAll("[data-del]").forEach(b=>b.onclick=async()=>{if(!confirm("هل تريد حذف هذا المحتوى؟"))return;const {error}=await db.from("posts").delete().eq("id",b.dataset.del);if(error)toast(error.message);else{toast("تم حذف المحتوى");loadPublic();showAdminTab("posts");}});
 }else if(tab==="training"){await showTrainingAdmin(panel);
 }else if(tab==="media"){await showMediaAdmin(panel);
 }else if(tab==="recognitions"){await showRecognitionAdmin(panel);
 }else if(tab==="products"){await showAdminProducts(panel);
 }else if(tab==="messages"){const {data,error}=await db.from("contact_messages").select("*").order("created_at",{ascending:false}).limit(100);if(error){panel.textContent=error.message;return;}panel.innerHTML=data.length?`<div class="table-wrap"><table class="admin-table"><thead><tr><th>الاسم</th><th>التواصل</th><th>الموضوع</th><th>الرسالة</th><th>التاريخ</th></tr></thead><tbody>${data.map(x=>`<tr><td>${safe(x.name)}</td><td>${safe(x.contact)}</td><td>${safe(x.subject)}</td><td>${safe(x.message)}</td><td>${dateText(x.created_at)}</td></tr>`).join("")}</tbody></table></div>`:'<div class="empty-state">لا توجد رسائل.</div>';}}


// معرض المنتوجات: العرض العام للمنتوجات المصادق عليها، والإضافة للمنخرطين فقط.
const PRODUCT_BUCKET = "gallery-products";
const productCategories = ["زيت الزيتون","زيتون المائدة","مشتقات الزيتون","منتوجات أخرى"];
let galleryCache = [];
function productCard(x){
 const image=x.image_url||"";
 return `<article class="product-card"><div class="product-image">${image?`<img src="${safe(image)}" alt="${safe(x.product_name)}" loading="lazy">`:'<div class="product-placeholder">◉</div>'}<span class="product-category">${safe(x.category)}</span></div><div class="product-info"><h3>${safe(x.product_name)}</h3><p>${safe(x.description||"").slice(0,170)}</p><div class="product-meta"><span>⌖ ${safe(x.origin||"المغرب")}</span><span>${safe(x.packaging||"")}</span></div></div></article>`;
}
function paintGallery(){
 const host=$("#galleryProducts");if(!host)return;
 const q=($("#productSearch")?.value||"").trim().toLocaleLowerCase();const cat=$("#productCategory")?.value||"all";
 const list=galleryCache.filter(x=>(cat==="all"||x.category===cat)&&(!q||[x.product_name,x.description,x.origin,x.category].join(" ").toLocaleLowerCase().includes(q)));
 host.innerHTML=list.length?list.map(productCard).join(""):'<div class="empty-state gallery-empty">لا توجد منتوجات مطابقة لبحثك حالياً.</div>';
 const status=$("#galleryStatus");if(status)status.textContent=`عدد المنتوجات المعروضة: ${list.length}`;
}
async function loadGallery(){
 const host=$("#galleryProducts");if(!host)return;
 if(!db){host.innerHTML='<div class="empty-state gallery-empty">المعرض جاهز لاستقبال المنتوجات. يرجى ربط المنصة بقاعدة بيانات Supabase وتطبيق تحديثات SQL حتى تظهر المنتوجات المصادق عليها.</div>';return;}
 host.innerHTML='<div class="empty-state gallery-empty">جار تحميل المنتوجات...</div>';
 const {data,error}=await db.from("member_products").select("id,product_name,category,description,origin,packaging,image_path,created_at").eq("status","approved").order("created_at",{ascending:false});
 if(error){host.innerHTML=`<div class="empty-state gallery-empty">تعذر تحميل المعرض: ${safe(error.message)}</div>`;return;}
 galleryCache=(data||[]).map(x=>({...x,image_url:db.storage.from(PRODUCT_BUCKET).getPublicUrl(x.image_path).data.publicUrl}));paintGallery();
}
$("#productSearch")?.addEventListener("input",paintGallery);
$("#productCategory")?.addEventListener("change",paintGallery);
loadGallery();

async function submitMemberProduct(form){
 const status=$("#productSubmitMessage");const say=(t,bad=false)=>{if(status){status.textContent=t;status.style.color=bad?"#b33d3d":"#28734d";}};
 if(!db){say("يلزم ربط Supabase قبل إضافة المنتوجات.",true);return;}
 const {data:{user},error:authError}=await db.auth.getUser();
 if(authError||!user){say("هذه الخدمة مخصصة للمنخرطين المسجلين. المرجو تسجيل الدخول أولاً.",true);return;}
 const f=form.elements;const file=f.image.files[0];
 if(!file){say("يرجى اختيار صورة للمنتوج.",true);return;}
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)){say("الصيغ المقبولة هي JPG وPNG وWEBP.",true);return;}
 if(file.size>5*1024*1024){say("حجم الصورة يجب ألا يتجاوز 5 ميغابايت.",true);return;}
 const submit=form.querySelector('button[type="submit"]');if(submit){submit.disabled=true;submit.textContent="جار الإرسال...";}
 try{
  const ext=file.name.split(".").pop().toLowerCase().replace(/[^a-z0-9]/g,"")||"jpg";
  const path=`${user.id}/${crypto.randomUUID()}.${ext}`;
  const {error:uploadError}=await db.storage.from(PRODUCT_BUCKET).upload(path,file,{contentType:file.type,upsert:false});
  if(uploadError)throw uploadError;
  const payload={owner_id:user.id,product_name:f.product_name.value.trim(),category:f.category.value,description:f.description.value.trim(),origin:f.origin.value.trim()||null,packaging:f.packaging.value.trim()||null,contact_phone:f.contact_phone.value.trim()||null,image_path:path,status:"pending"};
  const {error}=await db.from("member_products").insert(payload);
  if(error){await db.storage.from(PRODUCT_BUCKET).remove([path]);throw error;}
  say("تم إرسال المنتوج للمراجعة بنجاح. سيظهر في المعرض بعد مصادقة الإدارة.");form.reset();await loadMyProducts();
 }catch(err){say(err.message||"تعذر إرسال المنتوج.",true);}
 finally{if(submit){submit.disabled=false;submit.textContent="إرسال للمراجعة";}}
}


async function loadMyProducts(){const host=$("#myProducts");if(!host||!db)return;const {data:{user}}=await db.auth.getUser();if(!user)return;const {data,error}=await db.from("member_products").select("id,product_name,category,status,created_at").eq("owner_id",user.id).order("created_at",{ascending:false});if(error){host.textContent=error.message;return;}host.innerHTML=data.length?data.map(x=>`<div class="admin-record"><div><b>${safe(x.product_name)}</b><small>${safe(x.category)} · ${dateText(x.created_at)}</small></div><span class="status">${x.status==="approved"?"مصادق عليه ومنشور":x.status==="rejected"?"مرفوض":"في انتظار المراجعة"}</span></div>`).join(""):'<div class="empty-state">لم تضف أي منتوج بعد.</div>'; }

// لوحة إدارة المعرض: المصادقة أو الرفض أو الحذف.
async function showAdminProducts(panel){
 const {data,error}=await db.from("member_products").select("id,product_name,category,origin,description,image_path,status,created_at,owner_id").order("created_at",{ascending:false}).limit(150);
 if(error){panel.textContent=error.message;return;}
 panel.innerHTML=data.length?`<div class="admin-product-list">${data.map(x=>{const url=db.storage.from(PRODUCT_BUCKET).getPublicUrl(x.image_path).data.publicUrl;return `<article class="admin-record admin-product-record"><div class="admin-product-thumb"><img src="${safe(url)}" alt=""></div><div class="admin-product-copy"><b>${safe(x.product_name)}</b><small>${safe(x.category)} · ${safe(x.origin||"بدون تحديد المنطقة")} · ${dateText(x.created_at)}</small><p>${safe(x.description||"").slice(0,150)}</p><span class="status">${x.status==="approved"?"مصادق عليه":x.status==="rejected"?"مرفوض":"في انتظار المراجعة"}</span></div><div class="admin-product-actions"><button class="small-btn" data-product-status="approved" data-id="${x.id}">مصادقة / نشر</button><button class="small-btn" data-product-status="rejected" data-id="${x.id}">رفض</button><button class="small-btn danger" data-product-delete="${x.id}" data-path="${safe(x.image_path)}">حذف</button></div></article>`}).join("")}</div>`:'<div class="empty-state">لا توجد منتوجات مقدمة للمراجعة بعد.</div>';
 panel.querySelectorAll("[data-product-status]").forEach(b=>b.onclick=async()=>{const {data:{user}}=await db.auth.getUser();const {error}=await db.from("member_products").update({status:b.dataset.productStatus,reviewed_at:new Date().toISOString(),reviewed_by:user.id}).eq("id",b.dataset.id);if(error)toast(error.message);else{toast("تم تحديث حالة المنتوج");showAdminProducts(panel);loadGallery();}});
 panel.querySelectorAll("[data-product-delete]").forEach(b=>b.onclick=async()=>{if(!confirm("هل تريد حذف المنتوج وصورته نهائياً؟"))return;const {error}=await db.from("member_products").delete().eq("id",b.dataset.productDelete);if(error){toast(error.message);return;}await db.storage.from(PRODUCT_BUCKET).remove([b.dataset.path]);toast("تم حذف المنتوج");showAdminProducts(panel);loadGallery();});
}


// مواد التأطير والتكوين
async function loadMemberTrainings(){
 const host=$("#memberTrainings");if(!host||!db)return;
 const {data,error}=await db.from("trainings").select("*").eq("published",true).order("created_at",{ascending:false});
 if(error){host.textContent=error.message;return;}
 host.innerHTML=(data||[]).length?data.map(t=>`<article class="training-card"><h4>${safe(t.title)}</h4><p>${safe(t.description||"")}</p><small>${safe(t.category||"تكوين عام")} · ${safe(t.target_group||"جميع المنخرطين")} · ${dateText(t.session_date)}</small><p>${t.resource_url?`<a href="${safe(t.resource_url)}" target="_blank" rel="noopener">فتح المادة أو الوثيقة ←</a>`:""}</p>${t.video_url?(isHostedVideo(t.video_url)?`<video class="training-media-video" src="${safe(t.video_url)}" controls playsinline preload="metadata"></video>`:`<a href="${safe(t.video_url)}" target="_blank" rel="noopener">مشاهدة الفيديو ←</a>`):""}</article>`).join(""):'<div class="empty-state">لا توجد دورات أو موارد منشورة حالياً.</div>';
}
async function showTrainingAdmin(panel){
 const {data,error}=await db.from("trainings").select("*").order("created_at",{ascending:false});
 if(error){panel.textContent=error.message;return;}
 panel.innerHTML=`<form id="trainingForm" class="admin-compose"><h3>إضافة درس أو دورة تكوينية</h3><label>عنوان المحتوى<input name="title" required></label><label>الوصف<textarea name="description" rows="3"></textarea></label><div class="form-row"><label>الفئة المهنية<select name="target_group"><option value="all">جميع المنخرطين</option><option>أرباب المعاصر</option><option>منتجو الزيتون</option><option>مسوقو زيت الزيتون</option><option>التعاونيات</option><option>المعبئون</option></select></label><label>نوع المحتوى<select name="category"><option>درس</option><option>دورة تكوينية</option><option>وثيقة PDF</option><option>برنامج وموعد</option><option>مادة تعليمية</option></select></label></div><label>رابط ملف أو مادة (PDF / صورة / رابط)<input name="resource_url" type="url"></label>${mediaMarkup("resource_url","document","اختيار وثيقة أو صورة من المكتبة / الهاتف")}<label>رابط فيديو تعليمي<input name="video_url" type="url"></label>${mediaMarkup("video_url","video","اختيار فيديو من المكتبة / الهاتف")}<label>موعد الدورة<input name="session_date" type="date"></label><label><input type="checkbox" name="published" checked> نشر للمنخرطين</label><button class="btn btn-primary">حفظ المحتوى</button></form><div class="admin-records">${(data||[]).map(t=>`<div class="admin-record"><div><b>${safe(t.title)}</b><small>${safe(t.category)} · ${t.published?"منشور":"مخفي"}</small></div><button class="small-btn" data-training-pub="${t.id}" data-value="${!t.published}">${t.published?"إخفاء":"نشر"}</button><button class="small-btn danger" data-training-del="${t.id}">حذف</button></div>`).join("")}</div>`;
 wireMediaPickers(panel);
 $("#trainingForm").onsubmit=async e=>{e.preventDefault();const f=e.currentTarget,d=dataOf(f);d.published=f.elements.published.checked;d.session_date=d.session_date||null;const {error}=await db.from("trainings").insert(d);if(error)toast(error.message);else showAdminTab("training");};
 panel.querySelectorAll("[data-training-pub]").forEach(b=>b.onclick=async()=>{const {error}=await db.from("trainings").update({published:b.dataset.value==="true"}).eq("id",b.dataset.trainingPub);if(error)toast(error.message);else showAdminTab("training");});
 panel.querySelectorAll("[data-training-del]").forEach(b=>b.onclick=async()=>{if(!confirm("حذف هذا المحتوى؟"))return;const {error}=await db.from("trainings").delete().eq("id",b.dataset.trainingDel);if(error)toast(error.message);else showAdminTab("training");});
}
async function showMediaAdmin(panel){
 const {data,error}=await db.from("media_library").select("*").order("created_at",{ascending:false}).limit(250);
 if(error){panel.textContent=error.message;return;}
 panel.innerHTML=`<div class="media-library-intro"><div><h3>مكتبة الوسائط المركزية</h3><p>استيراد الصور والفيديوهات والوثائق من الهاتف وحفظها في تخزين المنصة لاستخدامها في جميع الأقسام.</p></div><label class="btn btn-primary media-library-upload">＋ استيراد من الهاتف<input id="mediaBulkFiles" type="file" accept="image/*,video/*,.pdf,application/pdf" multiple hidden></label></div><div class="media-library-grid">${(data||[]).map(m=>`<article class="media-library-card">${m.kind==="image"?`<img src="${safe(m.public_url)}" alt="${safe(m.title)}" loading="lazy">`:m.kind==="video"?`<video src="${safe(m.public_url)}" controls preload="metadata"></video>`:`<div class="media-document-preview">PDF</div>`}<div class="media-library-card-body"><b>${safe(m.title)}</b><small>${m.kind==="image"?"صورة":m.kind==="video"?"فيديو":"وثيقة"}</small><div><button class="small-btn" data-media-copy="${safe(m.public_url)}">نسخ الرابط</button> <button class="small-btn danger" data-media-del="${m.id}" data-path="${safe(m.storage_path||"")}">حذف</button></div></div></article>`).join("")}</div>${(data||[]).length?"":'<div class="empty-state">المكتبة فارغة. استورد الصور والفيديوهات من هاتفك للبدء.</div>'}`;
 const upload=async files=>{let added=0;for(const file of files){if(file.size>100*1024*1024){toast(`تم تجاوز حد 100 ميغابايت: ${file.name}`);continue;}const kind=mediaKind(file),ext=(file.name.split(".").pop()||"bin").replace(/[^a-z0-9]/gi,"").toLowerCase(),path=`library/${Date.now()}-${crypto.randomUUID()}.${ext}`;const {error:up}=await db.storage.from(MEDIA_BUCKET).upload(path,file,{contentType:file.type||"application/octet-stream"});if(up){toast(up.message);continue;}const url=db.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;const {error:ins}=await db.from("media_library").insert({title:file.name,kind,media_type:kind,public_url:url,storage_path:path});if(ins){await db.storage.from(MEDIA_BUCKET).remove([path]);toast(ins.message);continue;}added++;}toast(added?`تمت إضافة ${added} ملف إلى المكتبة`:"لم تتم إضافة ملفات");showAdminTab("media");};
 panel.querySelector("#mediaBulkFiles")?.addEventListener("change",e=>upload([...e.target.files||[]]));
 panel.querySelectorAll("[data-media-copy]").forEach(b=>b.onclick=()=>{navigator.clipboard?.writeText(b.dataset.mediaCopy).then(()=>toast("تم نسخ الرابط"),()=>toast("تعذر نسخ الرابط"));});
 panel.querySelectorAll("[data-media-del]").forEach(b=>b.onclick=async()=>{if(!confirm("حذف الوسيط من المكتبة؟ إذا كان مستخدماً في محتوى منشور فقد تتوقف صورته أو مادته عن الظهور."))return;const {error:del}=await db.from("media_library").delete().eq("id",b.dataset.mediaDel);if(del){toast(del.message);return;}if(b.dataset.path){const {error:rm}=await db.storage.from(MEDIA_BUCKET).remove([b.dataset.path]);if(rm)toast("حُذف سجل المكتبة لكن تعذر حذف الملف من التخزين: "+rm.message);}showAdminTab("media");});
}

async function showRecognitionAdmin(panel){
 const {data,error}=await db.from("recognitions").select("*").order("created_at",{ascending:false});
 if(error){panel.textContent=error.message;return;}
 const {data:media}=await db.from("media_library").select("title,public_url").eq("kind","image").order("created_at",{ascending:false});
 panel.innerHTML=`<form id="recognitionForm" class="admin-compose"><h3>إضافة شهادة أو اعتراف أو جائزة</h3><label>العنوان<input name="title" required></label><label>وصف مختصر<textarea name="description" rows="2"></textarea></label><label>صورة الشهادة أو رابطها<input name="image_url" type="url"></label>${mediaMarkup("image_url","image","اختيار صورة من المكتبة / الهاتف")}<label><input type="checkbox" name="published" checked> إظهار في الموقع</label><button class="btn btn-primary">حفظ الشهادة</button></form><div class="admin-records">${(data||[]).map(x=>`<div class="admin-record"><div><b>${safe(x.title)}</b><small>${x.published?"معروض للعموم":"مخفي"}</small></div><button class="small-btn" data-rec-pub="${x.id}" data-value="${!x.published}">${x.published?"إخفاء":"نشر"}</button><button class="small-btn danger" data-rec-del="${x.id}">حذف</button></div>`).join("")}</div>`;
 wireMediaPickers(panel);
 $("#recognitionForm").onsubmit=async e=>{e.preventDefault();const f=e.currentTarget,d=dataOf(f);d.published=f.elements.published.checked;const {error}=await db.from("recognitions").insert(d);if(error)toast(error.message);else{loadPublic();showAdminTab("recognitions");}};
 panel.querySelectorAll("[data-rec-pub]").forEach(b=>b.onclick=async()=>{const {error}=await db.from("recognitions").update({published:b.dataset.value==="true"}).eq("id",b.dataset.recPub);if(error)toast(error.message);else{loadPublic();showAdminTab("recognitions");}});
 panel.querySelectorAll("[data-rec-del]").forEach(b=>b.onclick=async()=>{if(!confirm("حذف هذا السجل؟"))return;const {error}=await db.from("recognitions").delete().eq("id",b.dataset.recDel);if(error)toast(error.message);else showAdminTab("recognitions");});
}
