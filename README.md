# DH 排课系统 — App (PWA) លើ GitHub Pages

រចនាសម្ព័ន្ធ៖ **ទំព័រ app នៅ GitHub Pages** ⇄ **Apps Script (Code.gs) + Google Sheet ជា Server/Database** (Login ដដែល)

## ជំហាន ១ — បន្ថែម doPost ក្នុង Apps Script (ធ្វើមួយដងគត់)
1. បើក Apps Script → ឯកសារ Code.gs → រំកិលទៅ **ចុងបំផុត** → បិទភ្ជាប់ខ្លឹមសារក្នុង `doPost_add_to_Code.gs.txt` (កុំលុបអ្វីចាស់)។
2. **Deploy → Manage deployments → ✏️ (Edit) → Version: New version → Deploy**
   - Execute as: **Me** · Who has access: **Anyone**
   - ត្រូវប្រើ "Edit → New version" (កុំ New deployment) ដើម្បីឱ្យ URL មិនប្តូរ។
   - បើ URL ប្តូរ → កែក្នុង `config.js`។

## ជំហាន ២ — ដាក់ឡើង GitHub
1. github.com → **New repository** (ឧ. `dh-timetable`) → Create។
2. **Add file → Upload files** → អូសឯកសារទាំងអស់ក្នុងថតនេះ (`index.html`, `config.js`, `sw.js`, `manifest.webmanifest`, ថត `icons`) → Commit។
3. **Settings → Pages → Source: Deploy from a branch → main / (root) → Save**
4. រង់ចាំ ១-២ នាទី → បើក `https://USERNAME.github.io/dh-timetable/`

## ជំហាន ៣ — ដំឡើងជា app
- **Android (Chrome)**៖ ម៉ឺនុយ ⋮ → *Install app / Add to Home screen*
- **iPhone (Safari)**៖ Share → *Add to Home Screen*
- **កុំព្យូទ័រ (Chrome/Edge)**៖ ចុចរូប Install ក្នុង address bar

## អាប់ដេតពេលក្រោយ
- ប្តូរ `index.html` នៅ GitHub → ប្តូរ `VERSION = 'v1'` ក្នុង `sw.js` ទៅ `v2`, `v3`… ដើម្បីបង្ខំឱ្យ app យកកំណែថ្មី។
- កែ Code.gs → Deploy → Manage deployments → New version។

## ចំណាំ
- ទិន្នន័យនៅក្នុង Google Sheet ដដែល; ការពារដោយ Login (token) ដែលមានស្រាប់។ ត្រូវមានអ៊ីនធឺណិតដើម្បីប្រើទិន្នន័យ។
- Repo ជា Public នឹងឃើញកូដ HTML (មិនមានលេខសម្ងាត់ទេ) — Pages លើ Private repo ត្រូវការគណនី GitHub បង់ប្រាក់។
- តំណមើលសម្រាប់គ្រូ (`?v=t&n=…`) នៅតែប្រើ URL របស់ Apps Script ដដែល។
- Code.gs ចាស់ និង URL ចាស់ នៅតែដំណើរការធម្មតា។
