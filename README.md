# 🍃 BicoApp — Çay Hasadı Dijital Pazaryeri

Rize ve çevresindeki **çay üreticileri** ile **mevsimlik işçileri** buluşturan güvenilir dijital platform.

---

## 📋 Proje Özeti

BicoApp, çay hasat sezonunda üreticilerin işçi bulma ve işçilerin iş bulma sürecini dijitalleştiren bir platformdur. İlan oluşturma, başvuru yapma, profil yönetimi ve admin paneli içerir.

### Temel Özellikler

| Özellik | Açıklama |
|---------|----------|
| 🔐 **JWT Kimlik Doğrulama** | Güvenli kayıt, giriş ve oturum yönetimi |
| 📋 **İş İlanları** | Üreticiler ilan oluşturur, işçiler başvurur |
| 👤 **Profil Yönetimi** | Şifre değiştirme, profil güncelleme |
| ⭐ **Değerlendirme Sistemi** | Kullanıcı puanlama altyapısı |
| 🛡️ **Admin Paneli** | Kullanıcı ve sistem yönetimi |
| 🌍 **Çoklu Dil** | Türkçe / İngilizce (i18n) |
| 🌙 **Karanlık Mod** | Tema desteği |

---

## 🛠️ Teknoloji

| Katman | Teknoloji |
|--------|-----------|
| **Backend** | Java 21, Spring Boot 3.5, Spring Security, JPA/Hibernate |
| **Frontend** | React 18, Vite, Tailwind CSS, React Router, i18next |
| **Veritabanı** | PostgreSQL 16 (Docker) |
| **Auth** | JWT (HS256) + BCrypt |
| **API** | RESTful, JSON (snake_case) |




## 📁 Proje Yapısı

```
BicoApp/
├── backend/
│   └── src/main/java/com/bicoapp/
│       ├── config/         # Security, JWT, CORS, Exception Handler
│       ├── controller/     # REST API endpoints
│       ├── dto/            # Request/Response DTOs
│       ├── entity/         # JPA Entities (User, Job, Application)
│       ├── repository/     # Spring Data JPA Repositories
│       └── service/        # Business Logic
├── frontend/
│   └── src/
│       ├── components/     # UI bileşenleri (Navbar, Button, Input...)
│       ├── context/        # React Context (Auth, Theme, Toast)
│       ├── hooks/          # Custom Hooks (useFormValidation)
│       ├── pages/          # Sayfa bileşenleri
│       ├── services/       # API servisleri
│       └── i18n/           # Çoklu dil dosyaları
└── docker-compose.yml
```

---

## � API Endpoints

### Public (Auth Gerektirmez)

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| POST | `/api/auth/register` | Yeni kullanıcı kaydı |
| POST | `/api/auth/login` | Giriş yap |
| GET | `/api/jobs` | İlanları listele |
| GET | `/api/health` | Sistem durumu |

### Protected (JWT Gerekli)

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| GET | `/api/users/profile` | Profil bilgisi |
| PUT | `/api/users/profile` | Profil güncelle |
| PUT | `/api/users/change-password` | Şifre değiştir |
| POST | `/api/jobs` | İlan oluştur (MUSTAHSIL) |
| POST | `/api/jobs/{id}/apply` | İlana başvur (ISCI) |

### Admin (ADMIN Rolü Gerekli)

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| GET | `/api/admin/stats` | İstatistikler |
| GET | `/api/admin/users` | Kullanıcı listesi |
| PUT | `/api/admin/users/{id}/status` | Kullanıcı durumu değiştir |

---

## 👥 Kullanıcı Rolleri

| Rol | Açıklama | Yetkiler |
|-----|----------|----------|
| **MUSTAHSIL** | Çay üreticisi | İlan oluşturma, başvuru yönetimi |
| **ISCI** | Çay toplayıcısı | İlanlara başvurma, profil yönetimi |
| **ADMIN** | Sistem yöneticisi | Tüm yetkiler + admin paneli |

---
