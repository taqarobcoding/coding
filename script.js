// بيانات اللغات (مع روابط فيديوهات شغالة) - نفس السابق
const languagesData = [
    {
        id: "html",
        name: "🌐 HTML",
        shortDesc: "لغة بناء هيكل صفحات الويب",
        fullDesc: `HTML (HyperText Markup Language) هي لغة الترميز الأساسية لإنشاء صفحات الويب. تستخدم لتحديد العناصر مثل العناوين، الفقرات، الصور، والروابط.
        <br><br>✔ أساس أي موقع ويب
        <br>✔ سهلة التعلم للمبتدئين
        <br>✔ تعمل مع CSS و JavaScript
        <br>✔ جميع المتصفحات تدعمها`,
        videoUrl: "https://www.youtube.com/embed/q3yFo-t1ykw",
        code: `<!-- مثال بسيط على HTML -->
<!DOCTYPE html>
<html>
<head>
    <title>صفحتي الأولى</title>
</head>
<body>
    <h1>مرحباً في عالم HTML</h1>
    <p>هذا أول موقع أقوم ببنائه.</p>
    <a href="https://www.example.com">اضغط هنا</a>
</body>
</html>`
    },
    {
        id: "css",
        name: "🎨 CSS",
        shortDesc: "لغة تصميم وتجميل الواجهات",
        fullDesc: `CSS (Cascading Style Sheets) هي لغة تستخدم لتنسيق وتصميم صفحات HTML. تتحكم بالألوان، الخطوط، التباعد، والتخطيط.
        <br><br>✔ تجعل الموقع جميلاً وجذاباً
        <br>✔ تدعم التصميم المتجاوب (responsive)
        <br>✔ يمكنك عمل حركات وتأثيرات
        <br>✔ تستخدم مع أي موقع ويب`,
        videoUrl: "https://www.youtube.com/embed/Z-5QVutAEW4",
        code: `/* مثال CSS لتنسيق الصفحة */
body {
    background-color: #f0f0f0;
    font-family: Arial, sans-serif;
}

h1 {
    color: #ff5722;
    text-align: center;
}

.card {
    background: white;
    border-radius: 10px;
    padding: 20px;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}`
    },
    {
        id: "flutter",
        name: "📱 Flutter",
        shortDesc: "إطار لتطوير تطبيقات الهواتف (Android & iOS)",
        fullDesc: `Flutter هو إطار عمل من Google لبناء تطبيقات الهواتف المحمولة (Android و iOS) والتطبيقات المكتبية والويب من كود واحد بلغة Dart.
        <br><br>✔ سرعة عالية في التطوير (Hot Reload)
        <br>✔ واجهات مستخدم جميلة وسلسة
        <br>✔ مجتمع كبير ومكتبات غنية
        <br>✔ تستخدمه شركات كبرى مثل Alibaba و Google Pay`,
        videoUrl: "https://www.youtube.com/embed/iQ0ePc7zvOs",
        code: `// تطبيق Flutter بسيط بلغة Dart
import 'package:flutter/material.dart';

void main() {
  runApp(MyApp());
}

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(
        appBar: AppBar(title: Text('تطبيقي الأول')),
        body: Center(
          child: Text('مرحباً في فلاتر!'),
        ),
      ),
    );
  }
}`
    },
    {
        id: "python",
        name: "🐍 Python",
        shortDesc: "لغة سهلة وقوية للذكاء الاصطناعي وعلوم البيانات",
        fullDesc: `Python هي لغة برمجة عالية المستوى، بسيطة وسهلة القراءة. تستخدم على نطاق واسع في الذكاء الاصطناعي، تحليل البيانات، وتطوير الويب.
        <br><br>✔ من أفضل اللغات للمبتدئين
        <br>✔ مكتبات ضخمة (NumPy, Pandas, TensorFlow)
        <br>✔ تستخدم في شركات مثل Google و NASA`,
        videoUrl: "https://www.youtube.com/embed/ij6qQQlGKtE",
        code: `# أول برنامج بايثون
print("أهلاً بك في منصة تقارب!")

name = "Ayham"
age = 17
print(f"أنا {name} وعمري {age} سنة")`
    },
    {
        id: "javascript",
        name: "☕ JavaScript",
        shortDesc: "لغة التفاعل على الويب",
        fullDesc: `JavaScript تجعل المواقع تفاعلية. تستخدم مع HTML و CSS لإنشاء أزرار، خرائط، ألعاب، وتطبيقات كاملة.
        <br><br>✔ تعمل في كل المتصفحات
        <br>✔ تستخدم على الخادم عبر Node.js
        <br>✔ مطلوبة بشدة في سوق العمل`,
        videoUrl: "https://www.youtube.com/embed/gIGGhFlGgLI",
        code: `// تنبيه ترحيبي
alert("مرحباً في دروس JavaScript");

let student = "Ayham";
console.log("مطور المستقبل: " + student);`
    },
    {
        id: "java",
        name: "☕ Java",
        shortDesc: "لغة تطبيقات الأندرويد والأنظمة الكبيرة",
        fullDesc: `Java هي لغة كائنية التوجه، تستخدم في تطبيقات المؤسسات الضخمة وتطبيقات الأندرويد.
        <br><br>✔ تعمل على أي نظام تشغيل (JVM)
        <br>✔ لغة أساسية في الجامعات
        <br>✔ أمان عالي وأداء ممتاز`,
        videoUrl: "https://www.youtube.com/embed/FwxbTGxTcVI",
        code: `public class Main {
    public static void main(String[] args) {
        System.out.println("منصة تقارب - Java");
    }
}`
    },
    {
        id: "cpp",
        name: "⚙️ C++",
        shortDesc: "لغة عالية الأداء للألعاب والأنظمة",
        fullDesc: `C++ قوية وسريعة، تستخدم في محركات الألعاب (Unreal Engine)، أنظمة التشغيل، وبرامج المحاكاة.
        <br><br>✔ تمنحك تحكماً كاملاً بالذاكرة
        <br>✔ أساس البرمجة التنافسية
        <br>✔ تعلم مفاهيم البرمجة بعمق`,
        videoUrl: "https://www.youtube.com/embed/07AC2Syf4Yg",
        code: `#include <iostream>
using namespace std;
int main() {
    cout << "أهلاً Ayham في C++";
    return 0;
}`
    }
];

// عناصر DOM
const homePage = document.getElementById('homePage');
const detailsPage = document.getElementById('detailsPage');
const accountsPage = document.getElementById('accountsPage');
const languagesGrid = document.getElementById('languagesGrid');
const detailsContent = document.getElementById('detailsContent');
const backBtn = document.getElementById('backBtn');
const homeLink = document.getElementById('homeLink');
const languagesLink = document.getElementById('languagesLink');
const accountsLink = document.getElementById('accountsLink');

// عرض البطاقات في الصفحة الرئيسية
function renderHomePage() {
    languagesGrid.innerHTML = '';
    languagesData.forEach(lang => {
        const card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('data-id', lang.id);
        card.innerHTML = `
            <div class="icon">${lang.name.split(' ')[0]}</div>
            <h3>${lang.name}</h3>
            <p>${lang.shortDesc}</p>
        `;
        card.addEventListener('click', () => showLanguageDetails(lang.id));
        languagesGrid.appendChild(card);
    });
}

// عرض صفحة تفاصيل اللغة
function showLanguageDetails(langId) {
    const language = languagesData.find(l => l.id === langId);
    if (!language) return;

    detailsContent.innerHTML = `
        <h1 class="language-title">${language.name}</h1>
        <div class="description">${language.fullDesc}</div>
        <h3>📹 فيديو تعليمي:</h3>
        <div class="video-container">
            <iframe src="${language.videoUrl}" title="فيديو تعليم ${language.name}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
        <h3>💻 مثال كود:</h3>
        <div class="code-example"><pre>${escapeHtml(language.code)}</pre></div>
        <p style="margin-top: 1rem;">⭐ نصيحة من Ayham: اكتب الكود بنفسك وجرب تغييره لفهم أفضل.</p>
    `;
    homePage.style.display = 'none';
    detailsPage.style.display = 'block';
    accountsPage.style.display = 'none';
    window.scrollTo(0, 0);
}

// العودة للرئيسية
function showHomePage() {
    homePage.style.display = 'block';
    detailsPage.style.display = 'none';
    accountsPage.style.display = 'none';
}

// عرض صفحة حسابات المدرسة
function showAccountsPage() {
    homePage.style.display = 'none';
    detailsPage.style.display = 'none';
    accountsPage.style.display = 'block';
    window.scrollTo(0, 0);
}

// دالة لتنظيف النصوص (أمان)
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ربط الأحداث
backBtn.addEventListener('click', showHomePage);
homeLink.addEventListener('click', (e) => { e.preventDefault(); showHomePage(); });
languagesLink.addEventListener('click', (e) => { e.preventDefault(); showHomePage(); });
accountsLink.addEventListener('click', (e) => { e.preventDefault(); showAccountsPage(); });

// تشغيل الموقع
renderHomePage();
showHomePage();