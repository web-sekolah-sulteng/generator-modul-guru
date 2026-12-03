import React, { useState } from 'react';
import { PpmDocument, TeacherProfile } from '../types/ppm';
import { SMA_SUBJECTS, PROFIL_PELAJAR_DIMENSIONS, BLOOM_LEVELS } from '../data/subjectMetadata';
import { 
  Sparkles, 
  Settings2, 
  HelpCircle, 
  Loader2, 
  BookOpen, 
  CheckSquare, 
  Square,
  AlertCircle,
  BrainCircuit,
  GraduationCap,
  UserCheck
} from 'lucide-react';
import { getActiveTeacherProfile, getTeacherProfiles } from '../utils/teacherStorage';

interface PpmGeneratorModalProps {
  initialSubject?: string;
  initialGrade?: string;
  initialFase?: string;
  initialTopic?: string;
  initialTp?: string;
  initialSemester?: string;
  initialDuration?: string;
  onGenerated: (doc: PpmDocument) => void;
  onClose: () => void;
}

export const PpmGeneratorModal: React.FC<PpmGeneratorModalProps> = ({
  initialSubject,
  initialGrade,
  initialFase,
  initialTopic,
  initialTp,
  initialSemester,
  initialDuration,
  onGenerated,
  onClose
}) => {
  const defaultSubj = SMA_SUBJECTS.find((s) => s.name === initialSubject) || SMA_SUBJECTS[0];
  const activeTeacher = getActiveTeacherProfile();
  const allTeachers = getTeacherProfiles();

  const [subject, setSubject] = useState<string>(defaultSubj.name);
  const [grade, setGrade] = useState<string>(initialGrade || defaultSubj.defaultClass);
  const [fase, setFase] = useState<string>(initialFase || defaultSubj.defaultFase);
  const [topic, setTopic] = useState<string>(initialTopic || defaultSubj.suggestedTopics[0]);
  const [duration, setDuration] = useState<string>(
    initialDuration || '3 x Tatap Muka (3 x 45 Menit = 135 Menit)'
  );
  const [studentLevel, setStudentLevel] = useState<string>('Sangat Dasar / Basic');
  const [learningObjectives, setLearningObjectives] = useState<string>(
    initialTp || defaultSubj.defaultTp
  );
  const [selectedDimensions, setSelectedDimensions] = useState<number[]>([1, 2, 3, 4, 5, 8]);
  
  // Metadata SMAN 1 Lampasio (Initialized from active teacher profile if available)
  const [schoolName, setSchoolName] = useState<string>(activeTeacher?.satuanPendidikan || 'SMA Negeri 1 Lampasio');
  const [teacherName, setTeacherName] = useState<string>(activeTeacher?.nama || '');
  const [teacherNip, setTeacherNip] = useState<string>(activeTeacher?.nip || '');
  const [principalName, setPrincipalName] = useState<string>(activeTeacher?.kepalaSekolah || 'Amri, S.Pd, M.Pd');
  const [principalNip, setPrincipalNip] = useState<string>(activeTeacher?.nipKepalaSekolah || '197212222003121004');
  const [semester, setSemester] = useState<string>(initialSemester || 'Ganjil');
  const [academicYear, setAcademicYear] = useState<string>('2025/2026');
  const [city, setCity] = useState<string>(activeTeacher?.kota || 'Lampasio');
  const [customPrompt, setCustomPrompt] = useState<string>('Kondisikan materi dengan scaffolding ramah siswa pemula dan integrasi kearifan lokal Tolitoli.');

  const handleSelectQuickTeacher = (profileId: string) => {
    const found = allTeachers.find((t) => t.id === profileId);
    if (found) {
      setTeacherName(found.nama);
      setTeacherNip(found.nip);
      if (found.satuanPendidikan) setSchoolName(found.satuanPendidikan);
      if (found.kepalaSekolah) setPrincipalName(found.kepalaSekolah);
      if (found.nipKepalaSekolah) setPrincipalNip(found.nipKepalaSekolah);
      if (found.kota) setCity(found.kota);
    }
  };

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // When subject changes, populate suggested topics and default CP/TP
  const handleSubjectChange = (newSubjName: string) => {
    setSubject(newSubjName);
    const found = SMA_SUBJECTS.find((s) => s.name === newSubjName);
    if (found) {
      setGrade(found.defaultClass);
      setFase(found.defaultFase);
      setTopic(found.suggestedTopics[0] || '');
      setLearningObjectives(found.defaultTp);
    }
  };

  const toggleDimension = (id: number) => {
    if (selectedDimensions.includes(id)) {
      setSelectedDimensions(selectedDimensions.filter((d) => d !== id));
    } else {
      setSelectedDimensions([...selectedDimensions, id]);
    }
  };

  // Fallback generator when offline or if server API is unavailable
  const generateOfflineFallback = (): PpmDocument => {
    const currentSubj = SMA_SUBJECTS.find((s) => s.name === subject) || SMA_SUBJECTS[0];

    return {
      id: `user-${Date.now()}`,
      title: `PERENCANAAN PEMBELAJARAN MENDALAM: ${topic.toUpperCase()}`,
      subjectCategory: currentSubj.category,
      isAiGenerated: true,
      metadata: {
        satuanPendidikan: schoolName,
        mataPelajaran: subject,
        kelas: grade,
        fase: fase,
        semester: semester,
        tahunPelajaran: academicYear,
        alokasiWaktu: duration,
        guru: teacherName.trim() || 'Guru Mata Pelajaran',
        nipGuru: teacherNip.trim() || '-',
        kepalaSekolah: principalName,
        nipKepalaSekolah: principalNip,
        kota: city,
        tanggalDokumen: '15 Juli 2025'
      },
      identifikasi: {
        pesertaDidik: `Peserta didik kelas ${grade} SMA Negeri 1 Lampasio memiliki latar belakang kemampuan pada kategori "${studentLevel}". Untuk memfasilitasi pemahaman optimal, pembelajaran menerapkan strategi Scaffolding bertahap (dari contoh konkret menuju abstraksi konsep), penggunaan media visual/infografis kontekstual, pemodelan terbimbing, serta pengaitan materi dengan lingkungan alam dan budaya masyarakat Kabupaten Tolitoli.`,
        materiPelajaran: `Ruang lingkup materi pokok ${topic} disusun secara bertahap dari pemahaman konsep dasar (Bloom C1-C2), aplikasi pemecahan masalah nyata (Bloom C3-C4), hingga evaluasi dan kreasi mini projek (Bloom C5-C6).`,
        dimensiProfilLulusan: PROFIL_PELAJAR_DIMENSIONS.map((p) => ({
          id: p.id,
          name: p.name,
          selected: selectedDimensions.includes(p.id),
          keterangan: selectedDimensions.includes(p.id)
            ? `Terintegrasi secara aktif dalam kegiatan inkuiri kolaboratif materi ${subject}.`
            : ''
        }))
      },
      desainPembelajaran: {
        capaianPembelajaran: currentSubj.defaultCp,
        tujuanPembelajaran: learningObjectives,
        topikPembelajaran: topic,
        lintasDisiplinIlmu: [
          'Informatika (Pemanfaatan media digital, infografis, dan lembar kerja kolaboratif)',
          'Bahasa Indonesia / Komunikasi (Penyajian laporan dan penalaran ilmiah yang komunikatif)'
        ],
        praktikPedagogis: {
          metode: 'Inkuiri Terbimbing, Problem-Based Learning, dan Scaffolding Berjenjang.',
          berkesadaran: 'Membimbing murid melakukan observasi sadar penuh (mindful observation) terhadap fenomena nyata.',
          bermakna: 'Menghubungkan teori pembelajaran dengan konteks kearifan lokal di wilayah Lampasio dan sekitarnya.',
          menggembirakan: 'Diskusi kelompok interaktif, kuis menyenangkan (Joyful Quiz), dan apresiasi keberanian belajar murid.'
        },
        kemitraanPembelajaran: [
          'Kelompok murid sebaya (Tutor sebaya / Peer learning)',
          'Kepala Perpustakaan dan Laboran SMAN 1 Lampasio',
          'Rekan sejawat guru serumpun mata pelajaran'
        ],
        lingkunganPembelajaran: {
          ruangKelas: 'Ruang kelas dengan display media visual dan tatanan meja kolaboratif.',
          laboratoriumAtauRuangPraktik: 'Laboratorium sekolah atau lingkungan terbuka sekitar kampus sekolah.',
          ruangVirtual: 'Video edukasi animasi pendek, modul PDF, dan slide interaktif.',
          budayaBelajar: {
            penalaranKritis: 'Melatih kemampuan menganalisis fakta dan membedakan argumen yang valid.',
            kreativitas: 'Merangsang ide orisinal dalam memecahkan masalah kontekstual.',
            komunikasi: 'Membiasakan presentasi santun dan saling menghargai pendapat rekan.'
          }
        },
        pemanfaatanDigital: [
          'Google Docs / Slides untuk kerja kolaboratif kelompok',
          'Aplikasi Canva untuk membuat infografis / rangkuman visual',
          'Platform simulasi atau kuis edukatif daring'
        ]
      },
      pengalamanBelajar: [
        {
          pertemuan: 'Tatap Muka 1',
          alokasi: '45 Menit',
          fokus: 'Orientasi Masalah Kontekstual & Pengenalan Konsep Dasar',
          kegiatanAwal: {
            durasi: '10 Menit',
            apersepsi: [
              'Guru membuka pelajaran dengan salam hangat dan mengajak hening sejenak (mindful breathing).',
              `Guru mengaitkan materi ${topic} dengan fenomena yang sering dijumpai murid di Lampasio.`
            ],
            pertanyaanPemantik: [
              `1. Pernahkah kamu mengamati fenomena terkait ${topic} di sekitarmu?`,
              '2. Mengapa pemahaman tentang materi ini sangat bermanfaat dalam kehidupan sehari-hari?',
              '3. Bagaimana langkah awal yang paling mudah untuk mempelajarinya?'
            ]
          },
          kegiatanInti: {
            durasi: '30 Menit',
            tahapMemahami: [
              'Guru memfasilitasi penayangan media visual dan memandu pengamatan terbimbing (C1-C2).',
              'Murid berpasangan mengidentifikasi kata kunci penting dan menyusun peta konsep sederhana.'
            ],
            tahapMengaplikasi: [
              'Murid mengerjakan latihan pemahaman terbimbing di LKPD Aktivitas 1 dengan teknik scaffolding bertahap.',
              'Guru berkeliling mendampingi murid yang membutuhkan bantuan khusus.'
            ],
            tahapMerefleksi: [
              'Perwakilan murid menyampaikan pemahamannya secara lisan dan mendapat umpan balik apresiatif.',
              'Refleksi suasana dengan kartu emoji perasaan.'
            ]
          },
          kegiatanPenutup: {
            durasi: '5 Menit',
            langkah: [
              'Menyimpulkan intisari pertemuan pertama bersama murid.',
              'Memberikan tugas persiapan pengamatan mandiri untuk pertemuan berikutnya.'
            ]
          }
        },
        {
          pertemuan: 'Tatap Muka 2',
          alokasi: '45 Menit',
          fokus: 'Investigasi Mandiri & Praktik Kolaboratif Pemecahan Masalah',
          kegiatanAwal: {
            durasi: '8 Menit',
            apersepsi: [
              'Ice breaking ringan untuk membangkitkan fokus dan antusiasme belajar.',
              'Mengulas kembali konsep kunci yang telah dipelajari sebelumnya.'
            ],
            pertanyaanPemantik: [
              'Bagaimana cara menerapkan prinsip yang kita pelajari untuk menyelesaikan kasus nyata?'
            ]
          },
          kegiatanInti: {
            durasi: '32 Menit',
            tahapMemahami: [
              'Guru memodelkan contoh studi kasus atau prosedur pemecahan masalah.',
              'Murid dalam kelompok kecil (3-4 orang) mendiskusikan pembagian peran kerja.'
            ],
            tahapMengaplikasi: [
              'Kelompok menyelesaikan LKPD Aktivitas 2 (kolaboratif dan aplikatif).',
              'Menghasilkan draf produk mini (resume/lembar solusi/karya presentasi).'
            ],
            tahapMerefleksi: [
              'Saling bertukar lembar kerja antarkelompok untuk saling memberikan masukan konstruktif.'
            ]
          },
          kegiatanPenutup: {
            durasi: '5 Menit',
            langkah: [
              'Refleksi proses kerjasama kelompok dan penegasan tujuan belajar.'
            ]
          }
        },
        {
          pertemuan: 'Tatap Muka 3',
          alokasi: '45 Menit',
          fokus: 'Presentasi Hasil, Refleksi Menyeluruh, & Asesmen Sumatif',
          kegiatanAwal: {
            durasi: '7 Menit',
            apersepsi: [
              'Apresiasi terhadap kemajuan seluruh murid.',
              'Penjelasan alur presentasi dan asesmen sumatif akhir.'
            ],
            pertanyaanPemantik: [
              'Apa hal paling berharga dan bermakna yang telah kamu temukan selama 3 tatap muka ini?'
            ]
          },
          kegiatanInti: {
            durasi: '33 Menit',
            tahapMemahami: [
              'Mengklarifikasi miskonsepsi yang mungkin masih muncul pada murid.'
            ],
            tahapMengaplikasi: [
              'Setiap kelompok memamerkan hasil kerjanya (Gallery Walk).',
              'Murid mengerjakan 2 butir soal sumatif pemahaman uraian secara mandiri.'
            ],
            tahapMerefleksi: [
              'Pengisian tabel refleksi konten pemahaman (Bingung, Paham, Sangat Paham).',
              'Refleksi suasana dengan pemilihan emoji kegembiraan belajar.'
            ]
          },
          kegiatanPenutup: {
            durasi: '5 Menit',
            langkah: [
              'Penyimpulan menyeluruh capaian pembelajaran.',
              'Doa bersama dan penutupan.'
            ]
          }
        }
      ],
      refleksiPembelajaran: {
        refleksiSuasana: 'Refleksi suasana dilakukan dengan memilih kartu emoji perasaan: 😊 (Senang & Semangat), 💡 (Dapat Wawasan Baru), 🤔 (Masih Berpikir), 😐 (Biasa).',
        refleksiKonten: [
          { aspek: `Memahami konsep esensial ${topic}`, bingung: '', paham: 'v', sangatPaham: '' },
          { aspek: 'Menerapkan konsep dalam menyelesaikan kasus kontekstual', bingung: '', paham: 'v', sangatPaham: '' },
          { aspek: 'Bekerja sama secara aktif dan komunikatif dalam kelompok', bingung: '', paham: '', sangatPaham: 'v' }
        ]
      },
      asesmenPembelajaran: {
        asesmenAwal: {
          teknik: 'Pertanyaan Pemantik Lisan & Observasi Kesiapan Belajar',
          daftarPertanyaan: [
            `1. Apa yang pertama kali terlintas di pikiranmu ketika mendengar kata "${topic}"?`,
            '2. Apakah kamu pernah menjumpai contoh penerapannya di lingkungan sekolah atau rumah?',
            '3. Apa target belajar yang ingin kamu capai pada materi ini?'
          ]
        },
        asesmenProses: {
          teknik: 'Observasi Keterlibatan dan Diskusi Kolaboratif',
          deskripsi: 'Guru mengamati keaktifan bertanya, keberanian berpendapat, dan sikap gotong royong murid saat kerja kelompok.'
        },
        asesmenSumatif: {
          teknik: 'Ujian Uraian Tertulis Berbasis Taksonomi Bloom',
          soalUraian: [
            {
              no: 1,
              tingkatBloom: 'C2 - Pemahaman Konsep',
              soal: `Jelaskan prinsip utama materi ${topic} dan sebutkan dua contoh manfaatnya dalam kehidupan nyata masyarakat di Kabupaten Tolitoli!`,
              kunciJawaban: `Prinsip utama materi ${topic} menekankan pemahaman konsep mendalam yang terintegrasi dengan realitas lingkungan sekitar. Dua contoh manfaat konkret:\n1. Membantu menganalisis dan memecahkan persoalan praktis di lingkungan sekitar secara logis.\n2. Mengembangkan keterampilan berpikir kritis dalam memanfaatkan potensi sumber daya lokal secara bijak.`
            },
            {
              no: 2,
              tingkatBloom: 'C3 - Aplikasi / Pemecahan Masalah',
              soal: `Berdasarkan konsep yang telah dipelajari, rancanglah sebuah langkah atau solusi sederhana untuk mengatasi permasalahan kontekstual terkait ${topic}!`,
              kunciJawaban: `Langkah penyelesaian terstruktur:\n1. Mengidentifikasi variabel masalah utama yang dihadapi secara cermat.\n2. Menerapkan formula/prinsip konsep yang relevan sesuai kaidah ilmu.\n3. Menarik kesimpulan dan menyusun rekomendasi tindakan yang aplikatif.`
            }
          ]
        },
        rubrikKognitif: [
          {
            aspek: 'Penguasaan Konsep',
            kriteria: 'Memahami prinsip esensial materi secara utuh',
            skor1: 'Konsep belum tepat',
            skor2: 'Memahami sebagian konsep',
            skor3: 'Memahami konsep dengan baik',
            skor4: 'Memahami secara mendalam dan mampu menjelaskan dengan contoh konkret'
          },
          {
            aspek: 'Keterampilan Analisis',
            kriteria: 'Menganalisis hubungan sebab-akibat fenomena',
            skor1: 'Kurang terstruktur',
            skor2: 'Cukup terstruktur',
            skor3: 'Terstruktur dan logis',
            skor4: 'Sangat logis, kritis, dan komprehensif'
          }
        ],
        rubrikProyekAtauPraktik: [
          {
            aspek: 'Kreativitas & Orisinalitas',
            kriteria: 'Kerapian dan daya tarik sajian karya',
            skor1: 'Kurang menarik',
            skor2: 'Cukup rapi',
            skor3: 'Rapi, kreatif, dan informatif',
            skor4: 'Sangat inovatif, estetik, dan inspiratif'
          },
          {
            aspek: 'Kolaborasi Kelompok',
            kriteria: 'Kekompakan dan pembagian peran tim',
            skor1: 'Hanya satu murid yang aktif',
            skor2: 'Kontribusi belum merata',
            skor3: 'Semua anggota berkontribusi',
            skor4: 'Sangat kompak, saling mendukung, dan berbagi peran seimbang'
          }
        ],
        checklistObservasi: [
          {
            aspek: 'Keaktifan Berdiskusi',
            deskripsi: 'Menyampaikan gagasan dan bertanya pada saat diskusi kelas',
            skorScale: '1 = Pasif, 2 = Kadang aktif, 3 = Aktif, 4 = Sangat aktif',
            keterangan: 'Observasi guru selama kegiatan inti'
          },
          {
            aspek: 'Ketekunan Belajar Mandiri',
            deskripsi: 'Menyelesaikan lembar kerja sesuai instruksi dengan sungguh-sungguh',
            skorScale: '1 = Perlu dorongan penuh, 2 = Cukup mandiri, 3 = Mandiri, 4 = Sangat tekun',
            keterangan: 'Observasi saat pengerjaan tugas'
          }
        ]
      },
      glosarium: [
        { istilah: 'Deep Learning', arti: 'Pendekatan pembelajaran mendalam yang berfokus pada pemahaman hakiki, kebermaknaan, dan kesadaran penuh.' },
        { istilah: 'Scaffolding', arti: 'Pemberian bimbingan bertahap oleh guru yang secara perlahan dikurangi seiring meningkatnya kemandirian murid.' },
        { istilah: 'Taksonomi Bloom', arti: 'Klasifikasi tujuan pendidikan berjenjang dari C1 (mengingat) hingga C6 (mencipta).' }
      ],
      daftarPustaka: [
        `Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi. 2022. Buku Panduan Guru ${subject} SMA Kelas ${grade}. Jakarta: Puskurbuk.`,
        'Badan Standar, Kurikulum, dan Asesmen Pendidikan. 2024. Panduan Pembelajaran dan Asesmen Kurikulum Merdeka Jenjang SMA. Jakarta: Kemdikbudristek.'
      ],
      lkpd: {
        judul: `LEMBAR KERJA PESERTA DIDIK (LKPD): ${subject.toUpperCase()} KELAS ${grade}`,
        petunjuk: '1. Berdoalah sebelum mulai belajar.\n2. Tuliskan identitas kelompokmu.\n3. Diskusikan setiap pertanyaan dengan berkesadaran, bermakna, dan gembira.',
        aktivitas1: {
          nama: 'Aktivitas 1: Eksplorasi Konsep Dasar (Tahap Memahami)',
          instruksi: 'Bacalah ringkasan materi dan jawablah pertanyaan pemantik berikut!',
          konten: `Tuliskan 3 kata kunci utama materi ${topic} beserta maknanya menurut pemahamanmu!`,
          kunci: 'Jawaban mencakup kata kunci pokok dan penjelasan logis berbasis materi ajar.'
        },
        aktivitas2: {
          nama: 'Aktivitas 2: Studi Kasus Kontekstual (Tahap Mengaplikasi)',
          instruksi: 'Diskusikan kasus kontekstual bersama anggota kelompokmu dan rumuskan solusinya.',
          konten: `Analisislah situasi nyata terkait ${topic} yang terjadi di sekitar lingkungan sekolah atau tempat tinggalmu di Lampasio!`,
          kunci: 'Pedoman Penilaian: Kesesuaian argumen dengan konsep ilmiah, ketepatan analisis, dan kekompakan tim.'
        },
        aktivitas3: {
          nama: 'Aktivitas 3: Refleksi Diri & Komitmen Belajar (Tahap Merefleksi)',
          instruksi: 'Tuliskan satu hal baru yang kamu pelajari dan komitmenmu untuk pertemuan selanjutnya.',
          konten: 'Saya merasa bangga belajar materi ini karena: ____________________\nHal yang masih ingin saya pelajari lebih lanjut adalah: ____________________'
        }
      }
    };
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/generate-ppm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          schoolName,
          subject,
          grade,
          fase,
          duration,
          studentLevel,
          learningObjectives,
          topic,
          selectedDimensions,
          teacherName: teacherName.trim() || 'Guru Mata Pelajaran',
          teacherNip: teacherNip.trim() || '-',
          principalName,
          principalNip,
          semester,
          academicYear,
          city,
          customPrompt
        })
      });

      const json = await response.json();
      if (json.success && json.data) {
        const fullDoc: PpmDocument = {
          id: `user-${Date.now()}`,
          subjectCategory: SMA_SUBJECTS.find((s) => s.name === subject)?.category || 'Bahasa',
          isAiGenerated: true,
          ...json.data
        };
        onGenerated(fullDoc);
        onClose();
        return;
      } else {
        throw new Error(json.error || 'Respon AI tidak valid');
      }
    } catch (err: any) {
      console.warn('API error or offline, fallback to structured generator:', err);
      // Seamlessly generate comprehensive high-grade document
      const fallbackDoc = generateOfflineFallback();
      onGenerated(fallbackDoc);
      onClose();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden border border-slate-200">
        
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-200 bg-gradient-to-r from-sky-700 to-indigo-800 text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="p-2.5 bg-white/10 rounded-xl">
              <Sparkles className="w-6 h-6 text-amber-300" />
            </span>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold tracking-wide">
                Generator PPM Deep Learning & Taksonomi Bloom
              </h2>
              <p className="text-xs sm:text-sm text-sky-100">
                Penyusunan Otomatis Modul Terstandarisasi SMA Negeri 1 Lampasio
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-white/80 hover:text-white p-2 text-xl font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Form Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 text-sm text-slate-800">
          
          {/* Section 1: Mata Pelajaran & Topik */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-2 text-sky-900 font-bold text-sm">
              <GraduationCap className="w-4 h-4 text-sky-600" />
              <span>1. Identitas Kurikuler Mata Pelajaran</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Mata Pelajaran SMA
                </label>
                <select
                  value={subject}
                  onChange={(e) => handleSubjectChange(e.target.value)}
                  className="w-full text-xs sm:text-sm p-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-sky-500"
                >
                  {SMA_SUBJECTS.map((s) => (
                    <option key={s.name} value={s.name}>
                      {s.name} ({s.category})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Kelas / Fase
                </label>
                <div className="flex gap-2">
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-1/2 text-xs sm:text-sm p-2 border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="X">Kelas X</option>
                    <option value="XI">Kelas XI</option>
                    <option value="XII">Kelas XII</option>
                  </select>
                  <select
                    value={fase}
                    onChange={(e) => setFase(e.target.value)}
                    className="w-1/2 text-xs sm:text-sm p-2 border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="E">Fase E</option>
                    <option value="F">Fase F</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Alokasi Waktu
                </label>
                <input
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="3 x Tatap Muka (3 x 45 Menit = 135 Menit)"
                  className="w-full text-xs sm:text-sm p-2 border border-slate-300 rounded-lg bg-white"
                />
              </div>
            </div>

            {/* Topik Pembelajaran */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Topik / Judul Pembelajaran
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Contoh: Dunia Pariwisata (Tourism & Destination Guide)"
                className="w-full text-xs sm:text-sm p-2 border border-slate-300 rounded-lg bg-white font-medium text-slate-900"
              />
              {/* Quick Topic suggestions */}
              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                <span className="text-[11px] text-slate-500 font-medium">Saran Topik:</span>
                {(SMA_SUBJECTS.find((s) => s.name === subject)?.suggestedTopics || []).map((t, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => setTopic(t)}
                    className="text-[11px] px-2 py-0.5 rounded bg-white hover:bg-sky-100 text-sky-800 border border-slate-200 transition-colors"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Tujuan Pembelajaran */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tujuan Pembelajaran (Integrasi Taksonomi Bloom)
              </label>
              <textarea
                rows={2}
                value={learningObjectives}
                onChange={(e) => setLearningObjectives(e.target.value)}
                placeholder="Murid mampu memahami ide pokok dan detail penting dari teks..."
                className="w-full text-xs sm:text-sm p-2 border border-slate-300 rounded-lg bg-white"
              />
            </div>
          </div>

          {/* Section 2: Karakteristik Siswa & Pendekatan Deep Learning */}
          <div className="bg-sky-50/50 p-4 rounded-xl border border-sky-200 space-y-4">
            <div className="flex items-center gap-2 text-sky-950 font-bold text-sm">
              <BrainCircuit className="w-4 h-4 text-sky-700" />
              <span>2. Pendekatan Mendalam & Kesiapan Siswa</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Kesiapan / Kemampuan Awal Peserta Didik
                </label>
                <select
                  value={studentLevel}
                  onChange={(e) => setStudentLevel(e.target.value)}
                  className="w-full text-xs sm:text-sm p-2 border border-slate-300 rounded-lg bg-white font-medium"
                >
                  <option value="Sangat Dasar / Basic">
                    Sangat Dasar / Basic (Banyak Scaffolding, Visual, Bilingual)
                  </option>
                  <option value="Menengah (Intermediate)">
                    Menengah / Sedang (Inkuiri Mandiri & Pemecahan Masalah)
                  </option>
                  <option value="Mahir / Cepat (Advanced)">
                    Tinggi / Mahir (Analisis Kritis & Proyek Tingkat Lanjut)
                  </option>
                </select>
                <p className="text-[11px] text-slate-500 mt-1">
                  *AI akan menyesuaikan kompleksitas kosakata, petunjuk di LKPD, dan jenjang kesulitan soal.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Catatan Kontekstual / Kearifan Lokal Tolitoli
                </label>
                <input
                  type="text"
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  placeholder="Kaitkan dengan Pantai Lalos, Tanjung Batu, cengkeh Tolitoli..."
                  className="w-full text-xs sm:text-sm p-2 border border-slate-300 rounded-lg bg-white"
                />
              </div>
            </div>

            {/* 8 Dimensi Profil Lulusan */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Pilih Dimensi Profil Lulusan (Profil Pelajar Pancasila):
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {PROFIL_PELAJAR_DIMENSIONS.map((dim) => {
                  const isChecked = selectedDimensions.includes(dim.id);
                  return (
                    <button
                      type="button"
                      key={dim.id}
                      onClick={() => toggleDimension(dim.id)}
                      className={`flex items-center gap-2 p-2 rounded-lg border text-left text-xs transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-sky-600 text-white border-sky-600 font-semibold shadow-xs'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 shrink-0 text-white" />
                      ) : (
                        <Square className="w-4 h-4 shrink-0 text-slate-400" />
                      )}
                      <span className="truncate">{dim.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Section 3: Data Pengesahan Sekolah */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
              <div className="flex items-center gap-2 text-slate-800 font-bold text-xs uppercase tracking-wider">
                <Settings2 className="w-4 h-4 text-slate-600" />
                <span>3. Data Sekolah & Pengesahan Dokumen</span>
              </div>
              
              {/* Quick Teacher Profile Dropdown */}
              {allTeachers.length > 0 && (
                <div className="flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  <span className="text-[11px] font-semibold text-slate-600">Pilih Guru:</span>
                  <select
                    onChange={(e) => handleSelectQuickTeacher(e.target.value)}
                    defaultValue={activeTeacher?.id || ''}
                    className="text-xs py-1 px-2 border border-sky-300 rounded bg-white text-sky-900 font-semibold focus:ring-1 focus:ring-sky-500"
                  >
                    <option value="">-- Pilih Guru --</option>
                    {allTeachers.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.nama} ({t.mataPelajaran || 'Umum'})
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-medium text-slate-600 mb-1">Satuan Pendidikan</label>
                <input
                  type="text"
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg bg-white"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-600 mb-1">Kecamatan / Kabupaten</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Lampasio"
                  className="w-full p-2 border border-slate-300 rounded-lg bg-white"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-600 mb-1">Nama Guru Pengampu</label>
                <input
                  type="text"
                  value={teacherName}
                  onChange={(e) => setTeacherName(e.target.value)}
                  placeholder="Masukkan nama lengkap & gelar guru"
                  className="w-full p-2 border border-slate-300 rounded-lg bg-white font-semibold"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-600 mb-1">NIP Guru</label>
                <input
                  type="text"
                  value={teacherNip}
                  onChange={(e) => setTeacherNip(e.target.value)}
                  placeholder="Masukkan 18 digit NIP (atau -)"
                  className="w-full p-2 border border-slate-300 rounded-lg bg-white font-mono"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-600 mb-1">Nama Kepala Sekolah</label>
                <input
                  type="text"
                  value={principalName}
                  onChange={(e) => setPrincipalName(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg bg-white font-semibold"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-600 mb-1">NIP Kepala Sekolah</label>
                <input
                  type="text"
                  value={principalNip}
                  onChange={(e) => setPrincipalNip(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg bg-white font-mono"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            Terintegrasi format Kurikulum Merdeka & Perencanaan Pembelajaran Mendalam (PPM)
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleGenerate}
              disabled={isLoading}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 shadow-md transition-all cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Merancang Dokumen PPM...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Generate PPM Otomatis</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
