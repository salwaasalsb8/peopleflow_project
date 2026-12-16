// PeopleFlow — UI rendering and interactions
    function icon(name,size=17){return `<i data-lucide="${name}" width="${size}" height="${size}"></i>`}
    function renderIcons(){if(window.lucide)lucide.createIcons()}
    function login(e){
      e.preventDefault();
      const email=document.getElementById('email').value.trim();
      const pass=document.getElementById('password').value;
      if(!email||!pass){toast('Email dan password wajib diisi');return}
      const _p=JSON.parse(localStorage.getItem('peopleflowProfiles')||'{}');const _m=['HRD','Manajemen','Karyawan'].find(r=>((_p[r]&&_p[r].email)||({HRD:'hrd@pta.co.id',Manajemen:'manager@pta.co.id',Karyawan:'karyawan@pta.co.id'}[r]))===email);if(_m)currentRole=_m;
      document.getElementById('loginScreen').classList.add('hidden');
      document.getElementById('app').classList.remove('hidden');
      const name=currentRole==='Karyawan'?'Andi Pratama':currentRole==='Manajemen'?'Salwa':'Almeida';
      document.getElementById('userName').textContent=name;
      document.getElementById('userRole').textContent=roleNames[currentRole];
      document.getElementById('userInitial').textContent=name.split(' ').map(x=>x[0]).join('').slice(0,2);
      buildNav();updateNotificationBadge();navigate(roleMenus[currentRole][0][0]);renderIcons();
    }
    function logout(){document.getElementById('app').classList.add('hidden');document.getElementById('loginScreen').classList.remove('hidden');document.getElementById('password').value='';}
    function buildNav(){
      document.getElementById('mainNav').innerHTML=roleMenus[currentRole].map(([id,ic,label])=>`<button type="button" class="nav-link ${currentPage===id?'active':''}" data-page="${id}" aria-current="${currentPage===id?'page':'false'}">${icon(ic)}<span>${label}</span></button>`).join('');
      renderIcons();
    }
    function navigate(page){
      if(!roleMenus[currentRole] || !roleMenus[currentRole].some(x=>x[0]===page)){toast('Menu tidak tersedia untuk akun ini');return}
      currentPage=page;
      const item=roleMenus[currentRole].find(x=>x[0]===page);
      document.getElementById('crumb').textContent=item?item[2]:'Dashboard';
      document.querySelectorAll('.nav-link[data-page]').forEach(b=>{const active=b.dataset.page===page;b.classList.toggle('active',active);b.setAttribute('aria-current',active?'page':'false')});
      document.getElementById('sidebar').classList.remove('open');
      const views={dashboard:dashboardView,employees:employeesView,attendance:attendanceView,recap:recapView,overtime:overtimeView,payroll:payrollView,payslip:payslipView,devices:devicesView,reports:reportsView,settings:settingsView,notifications:notificationsView,myattendance:myAttendanceView,mypayslip:myPayslipView,myprofile:profileView};
      document.getElementById('pageContent').innerHTML=(views[page]||dashboardView)();
      document.getElementById('pageContent').classList.remove('page-enter');void document.getElementById('pageContent').offsetWidth;document.getElementById('pageContent').classList.add('page-enter');
      renderIcons();
    }
    function heading(title,desc,action=''){return `<div class="page-heading"><div><h1>${title}</h1><p>${desc}</p></div>${action}</div>`}
    function stat(label,value,detail,ic,color){return `<div class="card stat-card"><div class="stat-top"><span class="stat-label">${label}</span><span class="stat-icon ${color}">${icon(ic,17)}</span></div><div class="stat-value">${value}</div><div class="stat-foot">${detail}</div></div>`}
    function dashboardView(){
      if(currentRole==='Karyawan')return employeeDashboard();
      const isPayroll=false;
      return `${heading(isPayroll?'Dashboard Payroll':'Dashboard HRD','Ringkasan operasional kehadiran dan penggajian · Senin, 5 Desember 2026',`<div class="calendar-toolbar"><select id="dashMonth" onchange="changeDashboardPeriod()">${monthNames.map((m,i)=>`<option value="${i}" ${i===selectedMonth?'selected':''}>${m}</option>`).join('')}</select><select id="dashYear" onchange="changeDashboardPeriod()"><option ${selectedYear===2026?'selected':''}>2026</option><option ${selectedYear===2025?'selected':''}>2025</option></select></div>`)}
      <div class="stats-grid">
        ${stat('Total Karyawan',employees.length,'Karyawan terdaftar','users','blue')}
        ${stat('Hadir Hari Ini','44','88% dari total karyawan','user-check','green')}
        ${stat('Terlambat','8','Perlu pemantauan HRD','clock-3','orange')}
        ${stat('Tidak Hadir','8','Izin, sakit, atau tanpa keterangan','user-x','red')}
      </div>
      <section class="card" style="margin-bottom:15px"><div class="card-head"><div><h3 class="card-title">Kalender Periode</h3><div class="card-sub">Pilih bulan Januari–Desember untuk melihat ringkasan per periode</div></div><span class="pill blue">${selectedYear}</span></div><div class="month-grid">${monthNames.map((m,i)=>`<button class="month-chip ${i===selectedMonth?'active':''}" onclick="setDashboardMonth(${i})">${m}</button>`).join('')}</div></section>
      <div class="dashboard-grid">
        <section class="card"><div class="card-head"><div><h3 class="card-title">Statistik Kehadiran</h3><div class="card-sub">Perbandingan kehadiran mingguan</div></div><div class="legend"><span><i></i>Hadir</span><span><i class="alt"></i>Tidak hadir</span></div></div>
          <div class="bar-chart">${[['Sen',82,18],['Sel',91,9],['Rab',86,14],['Kam',88,12],['Jum',79,21],['Sab',64,36],['Min',0,0]].map(([d,a,b])=>`<div class="bar-group"><div class="bar-pair"><div class="bar ${a>=85?'good':a>=70?'warn':'bad'}" style="height:${a}%"></div><div class="bar alt" style="height:${b}%"></div></div><span class="bar-label">${d}</span></div>`).join('')}</div>
        </section>
        <section class="card"><div class="card-head"><div><h3 class="card-title">Aktivitas Absensi Terbaru</h3><div class="card-sub">Data masuk dari mesin fingerprint</div></div><button class="btn btn-light" onclick="navigate('attendance')">Lihat semua</button></div>
          <div class="attendance-list">${attendance.slice(0,4).map(a=>`<div class="attendance-row"><div class="avatar">${a[0].split(' ').map(x=>x[0]).join('').slice(0,2)}</div><div class="meta"><strong>${a[0]}</strong><small>${a[1]} · Masuk ${a[2]}</small></div><span class="pill ${a[5]}">${a[4]}</span></div>`).join('')}</div>
        </section>
      </div>
      <div class="dashboard-grid">
        <section class="card"><div class="card-head"><div><h3 class="card-title">Perlu Tindak Lanjut</h3><div class="card-sub">Pengajuan lembur yang menunggu pemeriksaan</div></div><button class="btn btn-light" onclick="navigate('overtime')">Kelola lembur</button></div>
          ${overtimeData.filter(x=>x[4]==='Menunggu').map(x=>`<div class="attendance-row" style="padding:10px 0;border-bottom:1px solid #f1f3f7"><div class="avatar">${x[0].split(' ').map(y=>y[0]).join('')}</div><div class="meta"><strong>${x[0]}</strong><small>${x[1]} · ${x[2]} · ${x[3]}</small></div><span class="pill orange">Menunggu</span></div>`).join('')}
        </section>
        <section class="card"><div class="card-head"><div><h3 class="card-title">Status Perangkat Fingerprint</h3><div class="card-sub">Kondisi sinkronisasi perangkat</div></div><button class="btn btn-light" onclick="navigate('devices')">Detail</button></div>
          <div class="device-card"><div class="device-icon">${icon('scan-face',20)}</div><div class="device-info"><strong>Fingerprint · Kantor Utama</strong><span>Sinkronisasi terakhir 08:01 WIB</span></div><span class="pill green">Online</span></div>
          <div class="device-card"><div class="device-icon">${icon('scan-face',20)}</div><div class="device-info"><strong>Fingerprint · Gudang</strong><span>Sinkronisasi terakhir 07:58 WIB</span></div><span class="pill green">Online</span></div>
        </section>
      </div>
      <section class="card"><div class="card-head"><div><h3 class="card-title">Ringkasan Payroll</h3><div class="card-sub">Periode penggajian berjalan</div></div><button class="btn btn-light" onclick="navigate('payroll')">Buka payroll</button></div>
        <div class="stats-grid" style="margin:0">${stat('Status Periode','Draft','Menunggu verifikasi','file-clock','orange')}${stat('Karyawan Diproses',employees.length,'Data karyawan aktif','users','blue')}${stat('Total Penghasilan','Rp 685 jt','Estimasi periode berjalan','wallet','green')}${stat('Perlu Verifikasi','12','Data perlu diperiksa','alert-circle','red')}</div>
      </section>`;
    }
    function changeDashboardPeriod(){selectedMonth=Number(document.getElementById('dashMonth').value);selectedYear=Number(document.getElementById('dashYear').value);navigate('dashboard')}
    function setDashboardMonth(m){selectedMonth=m;navigate('dashboard')}
    function notificationsView(){
      const unread=notifications.filter(n=>!n.read).length;
      return `${heading('Notifikasi','Pantau pemberitahuan terbaru dan tandai notifikasi yang sudah dibaca.',`<button class="btn btn-outline" onclick="markAllRead()">${icon('check-check',14)} Tandai semua dibaca</button>`)}
      <div class="stats-grid">${stat('Total Notifikasi',notifications.length,'Semua pemberitahuan','bell','blue')}${stat('Belum Dibaca',unread,'Perlu ditinjau','mail','orange')}${stat('Sudah Dibaca',notifications.length-unread,'Riwayat notifikasi','mail-check','green')}${stat('Notifikasi Hari Ini',notifications.filter(n=>n.time.includes('Hari ini')).length,'Pemberitahuan terbaru','calendar-clock','red')}</div>
      <section class="card"><div class="card-head"><div><h3 class="card-title">Kotak Masuk Notifikasi</h3><div class="card-sub">Notifikasi terbaru ditampilkan paling atas</div></div><span class="pill ${unread?'orange':'green'}">${unread} belum dibaca</span></div>
      ${notifications.map(n=>`<div class="notification-item ${n.read?'':'unread'}"><div class="notification-icon" style="background:${n.kind==='late'?'#fff0f1':n.kind==='overtime'?'#fff4e6':n.kind==='device'?'#e8f7f0':'#edf2ff'};color:${n.kind==='late'?'#d94b59':n.kind==='overtime'?'#d98222':n.kind==='device'?'#15966a':'#3157d5'}">${icon(n.kind==='late'?'clock-alert':n.kind==='overtime'?'timer':n.kind==='device'?'fingerprint':'wallet',17)}</div><div class="notification-body"><strong>${n.title} ${n.read?'':'<span class="pill orange">Baru</span>'}</strong><p>${n.body}</p><span class="small muted">${n.time}</span></div>${n.read?'<span class="pill green">Dibaca</span>':`<button class="btn btn-light" onclick="markRead(${n.id})">Tandai dibaca</button>`}</div>`).join('')}</section>`;
    }
    function markRead(id){const n=notifications.find(x=>x.id===id);if(n)n.read=true;updateNotificationBadge();navigate('notifications')}
    function markAllRead(){notifications.forEach(n=>n.read=true);updateNotificationBadge();navigate('notifications');toast('Semua notifikasi ditandai sudah dibaca')}
    function updateNotificationBadge(){const count=notifications.filter(n=>!n.read).length;const badge=document.getElementById('notifyCount'),dot=document.getElementById('notifyDot');if(badge){badge.textContent=count;badge.style.display=count?'grid':'none'}if(dot)dot.style.display=count?'block':'none'}
    function employeeDashboard(){
      return `${heading('Dashboard Saya','Selamat datang kembali, Andi. Berikut ringkasan kehadiran Anda.')}
      <div class="stats-grid">${stat('Kehadiran Bulan Ini','21 hari','Dari 22 hari kerja','calendar-check','green')}${stat('Terlambat','2 kali','Pada periode berjalan','clock-3','orange')}${stat('Total Lembur','4,5 jam','Menunggu konfirmasi','timer','blue')}${stat('Slip Gaji','November','Tersedia untuk diunduh','file-text','green')}</div>
      <div class="dashboard-grid"><section class="card"><div class="card-head"><div><h3 class="card-title">Kehadiran Terbaru</h3><div class="card-sub">Riwayat absensi pribadi</div></div><button class="btn btn-light" onclick="navigate('myattendance')">Lihat riwayat</button></div>${attendance.slice(0,4).map(a=>`<div class="attendance-row" style="padding:10px 0;border-bottom:1px solid #f1f3f7"><div class="avatar">${icon('calendar-check',16)}</div><div class="meta"><strong>${a[2]} · ${a[3]}</strong><small>${a[0]} · Hari ini</small></div><span class="pill ${a[5]}">${a[4]}</span></div>`).join('')}</section><section class="card"><div class="card-head"><h3 class="card-title">Informasi Payroll</h3></div><div style="background:#f5f7ff;border-radius:13px;padding:18px"><div class="eyebrow">SLIP GAJI TERBARU</div><h2 style="font-size:22px;margin:10px 0">Rp 5.200.000</h2><div class="small muted">Periode November 2026</div><button class="btn btn-primary" style="margin-top:17px" onclick="navigate('mypayslip')">Lihat slip gaji</button></div></section></div>`;
    }
    function employeesView(){
      return `${heading('Data Karyawan','Kelola informasi identitas, divisi, jabatan, dan status kerja karyawan.',`<button class="btn btn-primary" onclick="openEmployeeModal()">${icon('plus',15)} Tambah Karyawan</button>`)}
      <section class="card"><div class="toolbar"><input id="employeeSearch" placeholder="Cari nama atau ID karyawan..." oninput="filterEmployees()"><select id="deptFilter" onchange="filterEmployees()"><option value="">Semua Divisi</option>${[...new Set(employees.map(e=>e.dept))].map(d=>`<option>${d}</option>`).join('')}</select><div class="spacer"></div><span class="small muted">${employees.length} karyawan</span></div><div class="table-wrap"><table><thead><tr><th>KARYAWAN</th><th>ID KARYAWAN</th><th>DIVISI</th><th>JABATAN</th><th>STATUS</th><th>AKSI</th></tr></thead><tbody id="employeeRows">${employeeRows(employees)}</tbody></table></div></section>`;
    }
    function employeeRows(list){return list.map(e=>`<tr><td><div class="person"><div class="avatar">${e.name.split(' ').map(x=>x[0]).join('').slice(0,2)}</div><div><strong>${e.name}</strong><span>${e.id.toLowerCase()}@pta.co.id</span></div></div></td><td>${e.id}</td><td>${e.dept}</td><td>${e.position}</td><td><span class="pill green">${e.status}</span></td><td><button class="btn btn-light" onclick="toast('Detail ${e.name}')">Detail</button></td></tr>`).join('')}
    function filterEmployees(){const q=document.getElementById('employeeSearch').value.toLowerCase(),d=document.getElementById('deptFilter').value;const list=employees.filter(e=>(e.name.toLowerCase().includes(q)||e.id.toLowerCase().includes(q))&&(!d||e.dept===d));document.getElementById('employeeRows').innerHTML=employeeRows(list)}
    function lateMinutes(time){if(!time||time==='—')return 0;const [h,m]=time.split(':').map(Number);return Math.max(0,(h*60+m)-480)}
    function attendanceView(){
      return `${heading('Monitoring Absensi','Pantau data masuk dan pulang yang diterima dari mesin fingerprint.',`<button class="btn btn-outline" onclick="toast('Data demo diperbarui')">${icon('refresh-cw',14)} Sinkronisasi</button>`)}
      <div class="stats-grid">${stat('Total Catatan','50','Event absensi hari ini','fingerprint','blue')}${stat('Tepat Waktu','96','85,7% catatan hadir','check-circle','green')}${stat('Terlambat','8','Perlu tindak lanjut','clock-3','orange')}${stat('Data Bermasalah','2','Perlu validasi HRD','alert-triangle','red')}</div>
      <section class="card"><div class="toolbar"><input placeholder="Cari nama karyawan..."><select><option>Semua Status</option><option>Hadir</option><option>Terlambat</option><option>Izin</option></select><select><option>Hari ini</option><option>7 hari terakhir</option><option>Bulan ini</option></select><div class="spacer"></div><button class="btn btn-outline" onclick="exportCSV('attendance')">${icon('download',14)} Ekspor</button></div>
      <div class="table-wrap"><table><thead><tr><th>NAMA KARYAWAN</th><th>ID</th><th>JAM MASUK</th><th>JAM PULANG</th><th>TERLAMBAT</th><th>SUMBER</th><th>STATUS</th></tr></thead><tbody>${attendance.map(a=>`<tr><td><div class="person"><div class="avatar">${a[0].split(' ').map(x=>x[0]).join('')}</div><strong>${a[0]}</strong></div></td><td>${a[1]}</td><td>${a[2]}</td><td>${a[3]}</td><td>${lateMinutes(a[2])?`<span class="late-minutes">${lateMinutes(a[2])} menit</span>`:'—'}</td><td>Fingerprint Kantor</td><td><span class="pill ${a[5]}">${a[4]}</span></td></tr>`).join('')}</tbody></table></div></section>`;
    }
    function recapView(){
      return `${heading('Rekapitulasi Kehadiran','Rekap bulanan mencakup total menit keterlambatan setiap karyawan dan rincian harian.')}
      <section class="card"><div class="toolbar"><select id="recapMonth">${monthNames.map((m,i)=>`<option value="${i}" ${i===selectedMonth?'selected':''}>${m}</option>`).join('')}</select><select id="recapYear"><option>2026</option><option>2025</option></select><select><option>Semua Divisi</option><option>Operasional</option><option>Keuangan</option><option>IT</option></select><div class="spacer"></div><button class="btn btn-primary" onclick="exportMonthlyPDF()">${icon('file-down',14)} Ekspor PDF Bulanan</button><button class="btn btn-outline" onclick="exportCSV('recap')">${icon('download',14)} CSV</button></div>
      <div class="stats-grid">${stat('Hari Kerja','22 hari','Periode terpilih','calendar','blue')}${stat('Rata-rata Hadir','94,2%','Seluruh divisi','users','green')}${stat('Total Terlambat','37 kali','Perlu evaluasi','clock','orange')}${stat('Total Menit Terlambat','426 menit','Akumulasi seluruh karyawan','timer','red')}</div>
      <div class="table-wrap"><table><thead><tr><th>NAMA</th><th>DIVISI</th><th>HADIR</th><th>JUMLAH TERLAMBAT</th><th>TOTAL MENIT</th><th>RATA-RATA / HARI</th></tr></thead><tbody>${employees.map((e,i)=>{const days=monthlyDailyLate(e,i),mins=days.reduce((a,x)=>a+x.mins,0);return `<tr><td>${e.name}</td><td>${e.dept}</td><td>${18+i%5} hari</td><td>${days.length} kali</td><td><strong class="${mins?'late-minutes':''}">${mins} menit</strong></td><td>${days.length?Math.round(mins/days.length):0} menit</td></tr>`}).join('')}</tbody></table></div>
      <p class="small muted" style="margin-top:14px">Ekspor PDF menampilkan rincian keterlambatan harian serta total akumulasi menit per karyawan. Data keterlambatan pada prototype ini adalah data simulasi.</p></section>`;
    }
    function monthlyDailyLate(emp,index){const out=[];for(let day=1;day<=31;day++){const date=new Date(selectedYear,selectedMonth,day);if(date.getMonth()!==selectedMonth||date.getDay()===0||date.getDay()===6)continue;if((index*7+day*3)%5===0)out.push({date:day,mins:((index+day)%4+1)*5});}return out}
    function exportMonthlyPDF(){
      selectedMonth=Number(document.getElementById('recapMonth')?.value??selectedMonth);selectedYear=Number(document.getElementById('recapYear')?.value??selectedYear);
      const rows=employees.map((e,i)=>{const days=monthlyDailyLate(e,i),total=days.reduce((a,x)=>a+x.mins,0);return `<tr><td>${e.name}</td><td>${e.id}</td><td>${days.map(x=>`${String(x.date).padStart(2,'0')}: ${x.mins} menit`).join('<br>')||'Tidak terlambat'}</td><td>${days.length} hari</td><td><b>${total} menit</b></td></tr>`}).join('');
      const w=window.open('','_blank');w.document.write(`<html><head><title>Rekap Keterlambatan</title><style>body{font:12px Arial;padding:28px;color:#18233b}h1{font-size:20px}p{color:#667}table{width:100%;border-collapse:collapse}th,td{border:1px solid #ddd;padding:8px;text-align:left;vertical-align:top}th{background:#eef2ff}td:nth-child(3){font-size:10px;line-height:1.5}</style></head><body><h1>PT Space & Co. — Rekap Keterlambatan Karyawan</h1><p>Periode: ${monthNames[selectedMonth]} ${selectedYear} · Jam masuk kerja: 08.00 WIB</p><p>Rincian menit keterlambatan per hari dan akumulasi bulanan per karyawan.</p><table><thead><tr><th>Nama</th><th>ID</th><th>Rincian Harian</th><th>Hari Terlambat</th><th>Total Menit</th></tr></thead><tbody>${rows}</tbody></table><script>window.onload=()=>window.print()<\/script></body></html>`);w.document.close();
    }
    function overtimeView(){
      return `${heading('Pengelolaan Lembur','Periksa durasi, alasan, dan status persetujuan lembur karyawan.')}
      <div class="stats-grid">${stat('Pengajuan Lembur','12','Periode ini','clock-3','blue')}${stat('Menunggu Persetujuan','4','Butuh pemeriksaan','hourglass','orange')}${stat('Disetujui','7','Siap masuk payroll','check-circle','green')}${stat('Ditolak','1','Periode ini','x-circle','red')}</div>
      <section class="card"><div class="toolbar"><select><option>Semua Status</option><option>Menunggu</option><option>Disetujui</option></select><select><option>Desember 2026</option></select></div><div class="table-wrap"><table><thead><tr><th>KARYAWAN</th><th>DIVISI</th><th>DURASI</th><th>ALASAN</th><th>STATUS</th><th>AKSI</th></tr></thead><tbody>${overtimeData.map((o,i)=>`<tr><td>${o[0]}</td><td>${o[1]}</td><td>${o[2]}</td><td>${o[3]}</td><td><span class="pill ${o[5]}">${o[4]}</span></td><td>${o[4]==='Menunggu'?`<button class="btn btn-primary" onclick="approveOvertime(${i})">Verifikasi</button>`:'—'}</td></tr>`).join('')}</tbody></table></div></section>`;
    }
    function approveOvertime(i){overtimeData[i][4]='Disetujui';overtimeData[i][5]='green';toast('Pengajuan lembur disetujui');navigate('overtime')}
    function payrollView(){
      return `${heading(currentRole==='Manajemen'?'Ringkasan Payroll':'Proses Payroll','Kelola periode penggajian, komponen penghasilan, potongan, dan verifikasi.')}
      <div class="stats-grid">${stat('Periode','Desember 2026','Status: Draft','calendar','blue')}${stat('Karyawan',employees.length,'Dalam periode payroll','users','green')}${stat('Total Penghasilan','Rp 685 jt','Estimasi sementara','wallet','blue')}${stat('Perlu Verifikasi','12','Data belum lengkap','alert-circle','orange')}</div>
      <section class="card"><div class="card-head"><div><h3 class="card-title">Rincian Payroll</h3><div class="card-sub">Contoh data penggajian untuk demonstrasi</div></div><button class="btn btn-primary" onclick="toast('Simulasi payroll berhasil dihitung. Periksa kembali sebelum persetujuan.')">${icon('calculator',14)} Hitung Payroll</button></div>
      <div class="toolbar"><select><option>Desember 2026</option><option>November 2026</option></select><select><option>Semua Divisi</option></select><div class="spacer"></div><button class="btn btn-outline" onclick="exportCSV('payroll')">${icon('download',14)} Ekspor</button></div>
      <div class="table-wrap"><table><thead><tr><th>KARYAWAN</th><th>GAJI POKOK</th><th>LEMBUR</th><th>POTONGAN</th><th>GAJI BERSIH</th><th>STATUS</th></tr></thead><tbody>${payrollData.map(p=>`<tr><td><strong>${p[0]}</strong></td><td>${p[1]}</td><td>${p[2]}</td><td>${p[3]}</td><td><strong>${p[4]}</strong></td><td><span class="pill orange">Draft</span></td></tr>`).join('')}</tbody></table></div>
      <div class="small muted" style="margin-top:15px">Catatan: nominal dan rumus pada tampilan ini merupakan data simulasi. Parameter gaji, tunjangan, lembur, dan potongan harus mengikuti kebijakan resmi PT Space & Co.</div></section>`;
    }
    function payslipView(){
      return `${heading('Slip Gaji Digital','Lihat dan kelola slip gaji yang diterbitkan setelah payroll diverifikasi.')}
      <section class="card"><div class="toolbar"><input placeholder="Cari nama karyawan..."><select><option>Desember 2026</option><option>November 2026</option></select><div class="spacer"></div><button class="btn btn-outline" onclick="toast('Filter diterapkan')">Terapkan Filter</button></div>
      <div class="table-wrap"><table><thead><tr><th>KARYAWAN</th><th>PERIODE</th><th>GAJI BERSIH</th><th>STATUS</th><th>DOKUMEN</th></tr></thead><tbody>${payrollData.map(p=>`<tr><td>${p[0]}</td><td>November 2026</td><td><strong>${p[4]}</strong></td><td><span class="pill green">Diterbitkan</span></td><td><button class="btn btn-light" onclick="printPayslip('${p[0]}','${p[4]}')">${icon('download',13)} Lihat Slip</button></td></tr>`).join('')}</tbody></table></div></section>`;
    }
    function myPayslipView(){return `${heading('Slip Gaji Saya','Dokumen penghasilan pribadi yang dapat dilihat dan dicetak.')}<section class="card" style="max-width:650px;margin:auto"><div class="card-head"><div><h3 class="card-title">PT Space & Co. — SLIP GAJI</h3><div class="card-sub">Periode November 2026</div></div><span class="pill green">Terverifikasi</span></div><h2 style="font-size:23px">Rp 5.200.000</h2><div class="small muted">Andi Pratama · EMP001 · Operasional</div><hr style="border:0;border-top:1px solid var(--line);margin:20px 0"><div class="attendance-row"><span class="meta">Gaji Pokok</span><strong>Rp 5.000.000</strong></div><div class="attendance-row" style="margin-top:13px"><span class="meta">Tunjangan & Lembur</span><strong>Rp 350.000</strong></div><div class="attendance-row" style="margin-top:13px"><span class="meta">Potongan</span><strong>Rp 150.000</strong></div><hr style="border:0;border-top:1px solid var(--line);margin:20px 0"><div class="attendance-row"><strong>Total Gaji Bersih</strong><strong style="color:var(--blue)">Rp 5.200.000</strong></div><button class="btn btn-primary" style="margin-top:22px" onclick="printPayslip('Andi Pratama','Rp 5.200.000')">${icon('printer',14)} Cetak Slip Gaji</button></section>`}
    function devicesView(){
      return `${heading('Perangkat Fingerprint','Pantau status perangkat dan proses sinkronisasi data absensi.',`<button class="btn btn-primary" onclick="toast('Form perangkat akan tersedia setelah backend terhubung')">${icon('plus',14)} Tambah Perangkat</button>`)}
      <div class="stats-grid">${stat('Total Perangkat','3','Terdaftar','scan-face','blue')}${stat('Online','2','Terhubung','wifi','green')}${stat('Offline','1','Perlu pemeriksaan','wifi-off','red')}${stat('Event Hari Ini','50','Data diterima','database','blue')}</div>
      <section class="card"><div class="card-head"><h3 class="card-title">Daftar Perangkat</h3><span class="small muted">Status koneksi terakhir</span></div>
      ${[['Fingerprint Kantor Utama','FP-SPC-001','Area lobi · Sinkronisasi 08:01 WIB','Online','green'],['Fingerprint Gudang','FP-SPC-002','Area gudang · Sinkronisasi 07:58 WIB','Online','green'],['Fingerprint Lantai 2','FP-SPC-003','Lantai 2 · Terakhir aktif kemarin','Offline','red']].map(d=>`<div class="device-card"><div class="device-icon">${icon('scan-face',21)}</div><div class="device-info"><strong>${d[0]}</strong><span>${d[1]} · ${d[2]}</span></div><span class="pill ${d[4]}">${d[3]}</span><button class="btn btn-light" onclick="toast('Status perangkat diperbarui')">Periksa</button></div>`).join('')}
      <div class="small muted" style="margin-top:13px">Integrasi perangkat aktual memerlukan merek, model, dokumentasi API/SDK, dan konfigurasi jaringan mesin fingerprint PT Space & Co.</div></section>`;
    }
    function reportsView(){
      return `${heading('Laporan','Ringkasan dan ekspor data kehadiran maupun penggajian sesuai hak akses.')}
      <div class="dashboard-grid"><section class="card"><div class="card-head"><h3 class="card-title">Laporan Kehadiran</h3>${icon('calendar-check',18)}</div><p class="small muted">Rekapitulasi hadir, terlambat, izin, sakit, dan ketidakhadiran berdasarkan periode dan divisi.</p><button class="btn btn-primary" onclick="exportCSV('recap')">Unduh Laporan</button></section><section class="card"><div class="card-head"><h3 class="card-title">Laporan Payroll</h3>${icon('wallet',18)}</div><p class="small muted">Ringkasan penghasilan, tunjangan, lembur, potongan, dan total gaji bersih.</p><button class="btn btn-primary" onclick="exportCSV('payroll')">Unduh Laporan</button></section></div>
      <section class="card"><h3 class="card-title">Audit Aktivitas</h3><p class="card-sub">Contoh pencatatan aktivitas penting untuk keterlacakan.</p><div class="attendance-list" style="margin-top:15px"><div class="attendance-row"><div class="avatar">${icon('user-check',15)}</div><div class="meta"><strong>HRD memeriksa data absensi</strong><small>Hari ini · 08:15 WIB</small></div><span class="pill blue">Absensi</span></div><div class="attendance-row"><div class="avatar">${icon('file-check',15)}</div><div class="meta"><strong>Payroll melakukan verifikasi periode</strong><small>Kemarin · 16:20 WIB</small></div><span class="pill green">Payroll</span></div></div></section>`;
    }
    function settingsView(){return `${heading('Pengaturan Akun','Pengaturan akun demo PeopleFlow.')}<section class="card"><p>Pengaturan identitas dan keamanan akun dapat diubah melalui menu Profil Saya.</p><button class="btn btn-primary" onclick="navigate('myprofile')">Buka Profil Saya</button></section>`}
    function myAttendanceView(){return `${heading('Riwayat Kehadiran','Riwayat absensi masuk dan pulang milik Anda.')}<section class="card"><div class="toolbar"><select><option>Desember 2026</option><option>November 2026</option></select></div><div class="table-wrap"><table><thead><tr><th>TANGGAL</th><th>JAM MASUK</th><th>JAM PULANG</th><th>STATUS</th></tr></thead><tbody>${attendance.slice(0,5).map((a,i)=>`<tr><td>${String(i+1).padStart(2,'0')} Desember 2026</td><td>${a[2]}</td><td>${a[3]}</td><td><span class="pill ${a[5]}">${a[4]}</span></td></tr>`).join('')}</tbody></table></div></section>`}
    function profileView(){return `${heading('Profil Saya','Informasi dasar akun dan data karyawan.')}<section class="card" style="max-width:600px"><div class="person" style="margin-bottom:20px"><div class="avatar" style="width:52px;height:52px">AP</div><div><strong>Andi Pratama</strong><span>EMP001 · Staff Operasional</span></div></div>${[['Nama Lengkap','Andi Pratama'],['Nomor Induk','EMP001'],['Divisi','Operasional'],['Jabatan','Staff Operasional'],['Email','andi@pta.co.id'],['Status Kerja','Aktif']].map(x=>`<div class="attendance-row" style="padding:12px 0;border-bottom:1px solid var(--line)"><span class="meta muted">${x[0]}</span><strong>${x[1]}</strong></div>`).join('')}</section>`}
    function openEmployeeModal(){
      document.getElementById('modalRoot').innerHTML=`<div class="modal-backdrop" onclick="if(event.target===this)closeModal()"><form class="modal" onsubmit="saveEmployee(event)"><div class="modal-head"><h3>Tambah Karyawan</h3><button type="button" class="close" onclick="closeModal()">×</button></div><div class="field"><label>Nama Lengkap</label><input id="newName" required placeholder="Nama karyawan"></div><div class="field"><label>Divisi</label><select id="newDept"><option>Operasional</option><option>Keuangan</option><option>IT</option><option>HRD</option><option>Marketing</option></select></div><div class="field"><label>Jabatan</label><input id="newPosition" required placeholder="Jabatan"></div><button class="btn btn-primary" style="width:100%;justify-content:center">Simpan Karyawan</button></form></div>`;
    }
    function saveEmployee(e){e.preventDefault();const id='EMP'+String(employees.length+1).padStart(3,'0');employees.push({id,name:document.getElementById('newName').value,dept:document.getElementById('newDept').value,position:document.getElementById('newPosition').value,status:'Aktif'});closeModal();toast('Data karyawan ditambahkan');navigate('employees')}
    function closeModal(){document.getElementById('modalRoot').innerHTML=''}
    function printPayslip(name,total){const w=window.open('','_blank','width=700,height=750');w.document.write(`<html><head><title>Slip Gaji</title><style>body{font-family:Arial;padding:45px;color:#172554}h2{margin-bottom:4px}.muted{color:#777;font-size:13px}.line{border-top:1px solid #ddd;margin:25px 0}.row{display:flex;justify-content:space-between;margin:15px 0}</style></head><body><h2>PT Space & Co.</h2><div class="muted">SLIP GAJI KARYAWAN · NOVEMBER 2026</div><div class="line"></div><h3>${name}</h3><div class="muted">Dokumen simulasi untuk demonstrasi sistem</div><div class="line"></div><div class="row"><span>Gaji Pokok</span><b>Rp 5.000.000</b></div><div class="row"><span>Tunjangan & Lembur</span><b>Rp 350.000</b></div><div class="row"><span>Potongan</span><b>Rp 150.000</b></div><div class="line"></div><div class="row"><b>Gaji Bersih</b><h2>${total}</h2></div><p class="muted">Slip gaji ini merupakan data contoh dan bukan dokumen pembayaran resmi.</p><script>window.print()<\/script></body></html>`);w.document.close()}
    function exportCSV(type){
      let rows=type==='payroll'?[['Nama','Gaji Pokok','Lembur','Potongan','Gaji Bersih'],...payrollData]:[['Nama','ID','Jam Masuk','Jam Pulang','Menit Terlambat','Status'],...attendance.map(a=>[a[0],a[1],a[2],a[3],lateMinutes(a[2]),a[4]])];
      const csv=rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\n');
      const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`laporan-${type}.csv`;a.click();URL.revokeObjectURL(url);toast('File laporan berhasil disiapkan');
    }
    function toast(message){const root=document.getElementById('toastRoot');root.innerHTML=`<div class="toast">${message}</div>`;setTimeout(()=>root.innerHTML='',2600)}
    function toggleSidebar(){document.getElementById('sidebar').classList.toggle('open')}
    document.getElementById('loginForm').addEventListener('submit',login);
    // Delegated navigation keeps every sidebar item clickable after the menu is re-rendered.
    document.getElementById('mainNav').addEventListener('click',event=>{
      const button=event.target.closest('button[data-page]');
      if(!button)return;
      event.preventDefault();
      window.navigate(button.dataset.page);
    });
    document.getElementById('mainNav').addEventListener('keydown',event=>{
      if(event.key!=='Enter'&&event.key!==' ')return;
      const button=event.target.closest('button[data-page]');
      if(!button)return;
      event.preventDefault();
      window.navigate(button.dataset.page);
    });
    renderIcons();
