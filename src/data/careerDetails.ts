import { CareerPath, CareerInfo } from '../types';

export const CAREER_DETAILS: Record<CareerPath, CareerInfo> = {
  WEB_DEVELOPER: {
    title: "Web Developer",
    emoji: "💻",
    description: "Kamu adalah seorang pemecah masalah teknis yang handal! Kamu menikmati proses membangun sesuatu dari nol dan senang melihat kode-kodemu menjadi aplikasi yang nyata dan fungsional.",
    skills: ["HTML & CSS", "JavaScript/TypeScript", "React/Vue/Next.js", "Backend logic & Database"],
    recommendations: [
      "Pelajari JavaScript dasar hingga mahir.",
      "Ikuti tutorial React.js di YouTube atau platform belajar.",
      "Coba buat project website sederhana seperti portofolio personal.",
      "Pelajari cara kerja internet dan browser."
    ]
  },
  UIUX_DESIGNER: {
    title: "UI/UX Designer",
    emoji: "🎨",
    description: "Kamu memiliki jiwa seni dan empati yang tinggi! Kamu peduli dengan kenyamanan pengguna dan senang menciptakan tampilan yang tidak hanya cantik, tapi juga mudah digunakan.",
    skills: ["Visual Design", "User Research", "Prototyping (Figma)", "Information Architecture"],
    recommendations: [
      "Pelajari dasar-dasar desain visual (warna, tipografi, tata letak).",
      "Kuasai tools Figma untuk membuat desain antarmuka.",
      "Tiru desain aplikasi populer untuk melatih insting visualmu.",
      "Pelajari cara membedah masalah pengguna melalui riset."
    ]
  },
  DATA_ANALYST: {
    title: "Data Analyst",
    emoji: "📊",
    description: "Kamu adalah detektif data yang tajam! Kamu suka mencari pola di balik angka-angka dan mampu menerjemahkan tumpukan data menjadi kesimpulan yang berharga bagi bisnis.",
    skills: ["Statistika & Matematika", "SQL (Database)", "Python/R", "Data Visualization (Tableau/Power BI)"],
    recommendations: [
      "Pelajari dasar-dasar statistika.",
      "Mulai belajar bahasa pemrograman Python untuk pengolahan data.",
      "Kuasai SQL untuk mengambil data dari database.",
      "Pelajari cara membuat chart yang informatif dan menarik."
    ]
  },
  NETWORKING: {
    title: "Networking Specialist",
    emoji: "🌐",
    description: "Kamu adalah sang arsitek penghubung! Kamu senang memahami bagaimana data berpindah antar perangkat dan memastikan sistem komunikasi berjalan aman serta tanpa hambatan.",
    skills: ["Network Protocol (TCP/IP)", "Cybersecurity Basics", "Cloud Computing (AWS/Azure)", "Cisco/Juniper Configuration"],
    recommendations: [
      "Pelajari dasar-dasar jaringan komputer dan model OSI.",
      "Coba gunakan simulator seperti Cisco Packet Tracer.",
      "Pelajari tentang keamanan siber dan cara melindungi data.",
      "Kejar sertifikasi dasar seperti CCNA atau CompTIA Network+."
    ]
  }
};
