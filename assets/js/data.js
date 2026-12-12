// PeopleFlow — sample data and application state
const demoEmployees = [
      {id:'EMP001',name:'Andi Pratama',dept:'Operasional',position:'Staff Operasional',status:'Aktif'},
      {id:'EMP002',name:'Siti Rahma',dept:'Keuangan',position:'Finance Staff',status:'Aktif'},
      {id:'EMP003',name:'Budi Santoso',dept:'IT',position:'IT Support',status:'Aktif'},
      {id:'EMP004',name:'Dewi Lestari',dept:'HRD',position:'HR Officer',status:'Aktif'},
      {id:'EMP005',name:'Rizky Maulana',dept:'Operasional',position:'Supervisor',status:'Aktif'},
      {id:'EMP006',name:'Nadia Putri',dept:'Marketing',position:'Marketing Staff',status:'Aktif'}
    ];
    const departments=['Operasional','Keuangan','IT','HRD','Marketing'];
    for(let i=7;i<=50;i++){demoEmployees.push({id:'EMP'+String(i).padStart(3,'0'),name:'Karyawan '+String(i).padStart(2,'0'),dept:departments[(i-1)%departments.length],position:'Staff '+departments[(i-1)%departments.length],status:'Aktif'});}
    const attendance = [
      ['Andi Pratama','EMP001','08:02','17:04','Tepat waktu','green'],
      ['Siti Rahma','EMP002','08:17','17:01','Terlambat','orange'],
      ['Budi Santoso','EMP003','07:55','17:10','Tepat waktu','green'],
      ['Dewi Lestari','EMP004','08:05','—','Hadir','blue'],
      ['Rizky Maulana','EMP005','08:32','—','Terlambat','orange'],
      ['Nadia Putri','EMP006','—','—','Izin','blue']
    ];
    const overtimeData = [
      ['Andi Pratama','Operasional','2 jam','Penyelesaian laporan','Menunggu','orange'],
      ['Rizky Maulana','Operasional','3 jam','Pengecekan stok','Disetujui','green'],
      ['Budi Santoso','IT','1,5 jam','Pemeliharaan server','Menunggu','orange']
    ];
    const payrollData = [
      ['Andi Pratama','Rp5.000.000','Rp350.000','Rp150.000','Rp5.200.000'],
      ['Siti Rahma','Rp5.500.000','Rp0','Rp100.000','Rp5.400.000'],
      ['Budi Santoso','Rp6.000.000','Rp250.000','Rp200.000','Rp6.050.000']
    ];
    let currentRole='HRD', currentPage='dashboard';
    let employees=[...demoEmployees];
    const monthNames=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
    let selectedMonth=11, selectedYear=2026;
    let notifications=[
      {id:1,title:'Keterlambatan terdeteksi',body:'Siti Rahma tercatat masuk pukul 08:17 (17 menit terlambat).',time:'Hari ini · 08:17',kind:'late',read:false},
      {id:2,title:'Pengajuan lembur menunggu',body:'Andi Pratama mengajukan lembur selama 2 jam.',time:'Hari ini · 08:05',kind:'overtime',read:false},
      {id:3,title:'Sinkronisasi fingerprint berhasil',body:'Data absensi dari perangkat Kantor Utama berhasil diterima.',time:'Hari ini · 08:01',kind:'device',read:false},
      {id:4,title:'Payroll periode sebelumnya selesai',body:'Slip gaji November 2026 telah diterbitkan.',time:'Kemarin · 16:20',kind:'payroll',read:true}
    ];
    const roleMenus={
      HRD:[['dashboard','layout-dashboard','Dashboard'],['employees','users','Data Karyawan'],['attendance','fingerprint','Monitoring Absensi'],['recap','calendar-check','Rekap Kehadiran'],['overtime','clock-3','Pengelolaan Lembur'],['payroll','wallet','Payroll'],['payslip','file-text','Slip Gaji'],['devices','scan-face','Perangkat Fingerprint'],['reports','chart-no-axes-combined','Laporan'],['notifications','bell','Notifikasi'],['myprofile','user-round','Profil Saya']],
      Manajemen:[['dashboard','layout-dashboard','Dashboard'],['recap','calendar-check','Ringkasan Kehadiran'],['overtime','clock-3','Ringkasan Lembur'],['payroll','wallet','Ringkasan Payroll'],['reports','chart-no-axes-combined','Laporan'],['notifications','bell','Notifikasi'],['myprofile','user-round','Profil Saya']],
      Karyawan:[['dashboard','layout-dashboard','Dashboard Saya'],['myattendance','calendar-check','Riwayat Kehadiran'],['myovertime','clock-3','Pengajuan Lembur'],['leave','calendar-days','Cuti & Izin'],['mypayslip','file-text','Slip Gaji'],['myprofile','user-round','Profil Saya']]
    };
    const roleNames={HRD:'Human Resources',Manajemen:'Master Manager',Karyawan:'Karyawan'};
