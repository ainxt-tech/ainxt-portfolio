'use strict';
document.documentElement.classList.add('js');
const $=(s,p=document)=>p.querySelector(s);
const $$=(s,p=document)=>[...p.querySelectorAll(s)];
const t=(ar,en)=>({ar,en});
const categories={
  all:t('جميع الأعمال','All projects'),
  platforms:t('المنصات الرقمية','Digital platforms'),
  software:t('الحلول البرمجية','Software'),
  innovation:t('الابتكار','Innovation')
};
const projects=[
{
 id:'madar',cat:'platforms',image:'madar.webp?v=20261230-r2',featured:true,
 name:t('مدار المعرفة','Madar Al-Ma’rifa'),
 desc:t('مرصد علمي وتربوي يجمع العلوم والأبحاث والفرص والابتكار في مكان واحد.','A science and education observatory bringing research, opportunities and innovation together.'),
 imageNote:t('لقطة من الواجهة الأصلية للمنصة','Original platform screenshot'),
 problem:t('تشتت الأخبار العلمية والفرص التعليمية بين مصادر عديدة، وصعوبة متابعة الجديد للمعلم والطالب.','Scientific news and educational opportunities are scattered across many sources, making it difficult for teachers and students to keep up.'),
 solution:t('مرصد مفتوح يعتمد على جمع الأخبار وتصنيفها، مع أقسام للأبحاث والابتكار والمختبرات والفرص والمعرفة المحلية في عُمان.','An open observatory that gathers and categorizes news, with sections for research, innovation, laboratories, opportunities and local knowledge in Oman.'),
 role:t('تصور المبادرة، تطوير بنية المنصة وهويتها، وتنظيم آلية الرصد.','Initiative design, platform architecture, visual identity and monitoring workflow.'),
 value:t('تسهيل الوصول إلى المعارف العلمية والأفكار والموارد التي يمكن توظيفها في التعليم.','Make scientific insights, ideas and resources easier to discover and use in education.'),
 tags:['GitHub Pages','HTML','JavaScript','RSS'],
 link:'https://ainxt-tech.github.io/madar-knowledge/'
},
{
 id:'afaaq',cat:'platforms',image:'afaaq.webp?v=20261230-r2',
 name:t('آفاق التقنية','Afaaq Tech Radar'),
 desc:t('بوابة يومية مفتوحة لمتابعة مستجدات التقنية والذكاء الاصطناعي.','An open daily gateway to technology and AI developments.'),
 imageNote:t('لقطة من الواجهة الأصلية للمنصة','Original platform screenshot'),
 problem:t('الحاجة إلى متابعة أخبار التقنية من مصادر متنوعة دون التنقل بين عشرات المواقع.','Keeping up with technology across many sources without visiting dozens of sites.'),
 solution:t('مرصد رقمي يصنف الأخبار التقنية ويجمعها في واجهة عربية يسهل استكشافها.','A digital radar that gathers and categorizes technology news in an approachable Arabic interface.'),
 role:t('تصميم المنصة وتطويرها وتنظيم مصادرها وأقسامها.','Platform design and development, source organization and topic structure.'),
 value:t('اختصار وقت البحث وإتاحة نافذة لمتابعة تقنيات العالم الحديثة.','Save discovery time and provide a window into emerging technology.'),
 tags:['GitHub Pages','JavaScript','HTML','RSS'],
 link:'https://ainxt-tech.github.io/radar/'
},
{
 id:'lock',cat:'software',image:'lock.jpg',
 name:t('بيت القفل','Lock House'),
 desc:t('برنامج لإنشاء خزائن رقمية لملفاتك الخاصة، لكل خزنة كلمة مرور مستقلة.','Create digital vaults for private files, each with its own password.'),
 imageNote:t('لقطة من واجهة البرنامج','Application interface capture'),
 problem:t('الحاجة إلى تنظيم الملفات الشخصية وملفات العمل، وتقييد الوصول إلى كل خزنة بكلمة مرور خاصة.','Organizing personal and work files in separate password-protected vaults.'),
 solution:t('برنامج مكتبي يتيح إدارة الخزائن بكلمات مرور مستقلة، وإنشاءها وحذفها بصلاحية المدير.','A desktop application with individual vault passwords and administrator-controlled creation and deletion.'),
 role:t('مشروع مشترك بين مسعود العبدلي ويونس العامري: تصميم وتطوير البرنامج وتحسين تجربة الاستخدام.','A joint project by Masoud Al Abdali and Younis Al Amri: design, development and user experience improvements.'),
 value:t('تقديم طريقة منظمة لحفظ الملفات الخاصة وإدارة الوصول إليها. لا يُعد ذلك شهادة تدقيق أمني مستقلة.','A structured way to store private files and manage access. This is not an independent security audit.'),
 tags:['Python','Desktop application','Access management']
}
];
