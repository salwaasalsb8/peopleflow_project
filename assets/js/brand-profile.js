/* Brand and editable profile layer — keeps the existing demo features intact. */
(()=>{
  const COMPANY='PT Space & Co.';
  const STORE='peopleflowProfiles';
  const defaults={
    HRD:{name:'Almeida',email:'hrd@pta.co.id',phone:'0812-0000-0001',password:'demo123'},
    Manajemen:{name:'Salwa',email:'manager@pta.co.id',phone:'0812-0000-0002',password:'demo123'},
    Karyawan:{name:'Andi Pratama',email:'karyawan@pta.co.id',phone:'0812-0000-0003',password:'demo123'}
  };
  let profiles={};
  try{profiles=JSON.parse(localStorage.getItem(STORE)||'{}')||{}}catch{profiles={}}
  const getRole=()=>typeof currentRole!=='undefined'?currentRole:'HRD';
  const getProfile=role=>({...defaults[role]||defaults.HRD,...profiles[role]});
  const save=()=>localStorage.setItem(STORE,JSON.stringify(profiles));
  const initials=name=>(name||'User').trim().split(/\s+/).map(x=>x[0]).join('').slice(0,2).toUpperCase();
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const roleLabel=role=>role==='Manajemen'?'Master Manager':role;
  const roleId=role=>({HRD:'HRD001',Manajemen:'MGR001',Karyawan:'EMP001'}[role]||'USR001');
  const oldProfileView=window.profileView;
  window.profileView=()=>{
    const role=getRole(),p=getProfile(role),isEmployee=role==='Karyawan';
    const dept=isEmployee?'Operasional':role==='HRD'?'Human Resources':role==='Manajemen'?'Direksi':'Karyawan';
    return `<div class="page-heading"><div><h1>Profil ${esc(roleLabel(role))}</h1><p>Perbarui identitas dan keamanan akun demo Anda.</p></div><span class="pill blue">${esc(roleLabel(role))}</span></div>
      <div class="profile-layout">
        <section class="card profile-summary"><div class="profile-avatar">${esc(initials(p.name))}</div><h2 id="profilePreviewName">${esc(p.name)}</h2><p>${esc(roleId(role))} · ${esc(roleLabel(role))}</p><span class="profile-company">${COMPANY}</span><div class="profile-summary-note">Perubahan disimpan pada browser ini.</div></section>
        <section class="card profile-editor"><div class="card-head"><div><h3 class="card-title">Informasi Pribadi</h3><div class="card-sub">Edit nama, email, dan nomor telepon.</div></div><i data-lucide="user-round-pen"></i></div>
          <form id="editableProfileForm" onsubmit="savePeopleFlowProfile(event)">
            <div class="profile-form-grid">
              <div class="field"><label for="profileName">Nama Lengkap</label><input id="profileName" name="name" required maxlength="70" value="${esc(p.name)}"></div>
              <div class="field"><label for="profilePhone">Nomor Telepon</label><input id="profilePhone" name="phone" type="tel" maxlength="24" value="${esc(p.phone)}" placeholder="08xxxxxxxxxx"></div>
              <div class="field profile-full"><label for="profileEmail">Email</label><input id="profileEmail" name="email" type="email" required maxlength="100" value="${esc(p.email)}"></div>
            </div>
            <div class="profile-divider"></div>
            <div class="card-head"><div><h3 class="card-title">Keamanan Akun</h3><div class="card-sub">Ganti password untuk sesi demo lokal.</div></div><i data-lucide="shield-check"></i></div>
            <div class="profile-form-grid"><div class="field"><label for="profileNewPassword">Password Baru</label><input id="profileNewPassword" name="password" type="password" minlength="6" placeholder="Minimal 6 karakter"></div><div class="field"><label for="profileConfirmPassword">Konfirmasi Password</label><input id="profileConfirmPassword" type="password" minlength="6" placeholder="Ulangi password baru"></div></div>
            <p class="profile-hint">Kosongkan kedua kolom password jika tidak ingin mengubahnya.</p>
            <div class="profile-actions"><button class="btn btn-primary" type="submit"><i data-lucide="save"></i> Simpan Perubahan</button><button class="btn btn-light" type="button" onclick="navigate('dashboard')">Batal</button></div>
          </form>
        </section>
      </div>`;
  };
  window.savePeopleFlowProfile=e=>{
    e.preventDefault();const role=getRole(),form=document.getElementById('editableProfileForm');if(!form)return;
    const name=document.getElementById('profileName').value.trim(),email=document.getElementById('profileEmail').value.trim(),phone=document.getElementById('profilePhone').value.trim(),pw=document.getElementById('profileNewPassword').value,confirm=document.getElementById('profileConfirmPassword').value;
    if(!name||!email){toast('Nama dan email wajib diisi');return}
    if(pw&&pw.length<6){toast('Password minimal 6 karakter');return}
    if(pw!==confirm){toast('Konfirmasi password tidak sama');return}
    const p=getProfile(role);profiles[role]={...p,name,email,phone,password:pw||p.password};save();
    const nameEl=document.getElementById('userName'),initialEl=document.getElementById('userInitial');
    if(nameEl)nameEl.textContent=name;if(initialEl)initialEl.textContent=initials(name);
    const preview=document.getElementById('profilePreviewName');if(preview)preview.textContent=name;
    toast('Profil berhasil diperbarui');window.navigate('myprofile');
  };
  // Keep the header identity synchronized after login, using any saved profile edits.
  const loginForm=document.getElementById('loginForm');
  if(loginForm)loginForm.addEventListener('submit',e=>{
    const email=document.getElementById('email')?.value.trim(),password=document.getElementById('password')?.value;
    const matchedRole=['HRD','Manajemen','Karyawan'].find(r=>{const p=getProfile(r);return p.email===email&&p.password===password});
    if(!matchedRole){e.preventDefault();e.stopImmediatePropagation();toast('Email atau password tidak sesuai');return}
    currentRole=matchedRole;
  },true);
  if(loginForm)loginForm.addEventListener('submit',()=>setTimeout(()=>{
    if(!document.getElementById('app')?.classList.contains('hidden')){
      const role=getRole(),p=getProfile(role),n=document.getElementById('userName'),r=document.getElementById('userRole'),a=document.getElementById('userInitial');
      if(n)n.textContent=p.name;if(r)r.textContent=roleLabel(role);if(a)a.textContent=initials(p.name);
    }
  },0));
})();
