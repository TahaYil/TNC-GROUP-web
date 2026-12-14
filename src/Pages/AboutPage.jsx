import { useState } from 'react'
import { CheckCircle2, Database, FolderTree, Layers, RotateCcw } from 'lucide-react'
import ConfirmModal from '../Components/ConfirmModal'

export default function AboutPage({ onResetDemoData }) {
  const [confirmReset, setConfirmReset] = useState(false)
  const [resetMessage, setResetMessage] = useState('')

  const handleConfirmReset = () => {
    onResetDemoData()
    setConfirmReset(false)
    setResetMessage('Örnek görev ve alışkanlık verileri başlangıç durumuna sıfırlandı.')
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          <Layers className="h-3.5 w-3.5" />
          <span>Proje Hakkında</span>
        </span>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
          RutinPlan — Görev &amp; Alışkanlık Takip Uygulaması
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Bu proje Vite, JavaScript (React), React Router ve Tailwind CSS kullanılarak
          geliştirilmiştir. Günlük görevlerinizi ve tekrar eden alışkanlıklarınızı tek bir
          panelden yönetmenizi sağlar.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>Tam CRUD Desteği</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Yeni kayıt ekleme, arama ve filtrelerle listeleme, kayıtları güncelleme ve
              onay penceresi ile silme işlemleri desteklenir.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <FolderTree className="h-4 w-4 text-indigo-600" />
              <span>Modüler Klasör Mimarisi</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              <code>Components</code>, <code>Pages</code> ve <code>Interfaces</code> klasörleri
              ile arayüz, sayfa yönlendirmeleri ve veri modelleri ayrıştırılmıştır.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Database className="h-4 w-4 text-amber-600" />
              <span>Kalıcı Yerel Depolama</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Tüm görev ve alışkanlık verileriniz tarayıcının <code>localStorage</code> alanında
              saklanır; sayfa yenilendiğinde kaybolmaz.
            </p>
          </div>
        </div>
      </section>

      {/* Folder tree explanation */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-base font-semibold text-slate-900">Klasör Yapısı</h2>
        <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">
{`src/
├── Components/
│   ├── ConfirmModal.jsx   # Silme / sıfırlama onay penceresi
│   ├── Navbar.jsx         # Çoklu sayfa gezinme çubuğu
│   ├── StatCards.jsx      # Özet istatistik kartları ve ilerleme çubuğu
│   ├── TaskCard.jsx       # Görev & alışkanlık kartı (Güncelle / Sil / Seri)
│   ├── TaskFilters.jsx    # Arama, kategori, durum, tür ve sıralama
│   ├── TaskForm.jsx       # Ekleme (Create) ve Güncelleme (Update) formu
│   └── TaskList.jsx       # Listeleme (Read) ve boş durum bileşeni
├── Interfaces/
│   └── taskInterface.js   # JSDoc veri tipleri, sabitler, istatistik & storage
├── Pages/
│   ├── AboutPage.jsx      # Proje bilgileri ve veri sıfırlama
│   ├── HomePage.jsx       # Ana sayfa (istatistikler ve özet görünüm)
│   ├── TaskDetailPage.jsx # Tekil görev/alışkanlık detay ve düzenleme sayfası
│   └── TasksPage.jsx      # Tüm CRUD işlemlerinin yapıldığı yönetim sayfası
└── App.jsx                # React Router yapılandırması ve merkezi durum yönetimi`}
        </pre>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="text-xs text-slate-500">
            İsterseniz mevcut verileri temizleyip başlangıç örnek verilerini tekrar yükleyebilirsiniz.
          </div>
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-indigo-600"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Demo Verilerini Sıfırla</span>
          </button>
        </div>

        {resetMessage && (
          <p className="mt-3 rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-700">
            {resetMessage}
          </p>
        )}
      </section>

      <ConfirmModal
        isOpen={confirmReset}
        title="Demo Verilerini Sıfırla"
        message="Mevcut tüm görev ve alışkanlıklarınız silinip örnek başlangıç verileri yüklenecektir. Devam etmek istiyor musunuz?"
        confirmLabel="Evet, Sıfırla"
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmReset(false)}
      />
    </div>
  )
}
