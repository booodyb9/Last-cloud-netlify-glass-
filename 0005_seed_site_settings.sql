insert into public.site_settings (id, phone, whatsapp_number, whatsapp_default_message, email, address, working_hours, seo_default_title, seo_default_description, seo_default_keywords, google_site_verification, site_domain) values (
  1, '+966 51 023 3706', '966510233706', 'مرحباً، أود الحصول على تسعيرة لخدمات تركيب الزجاج.', 'info@glassvision-ksa.com',
  'طريق الملك فهد، حي العليا، الرياض، المملكة العربية السعودية', 'الأحد - الخميس: 8 صباحاً - 6 مساءً | الجمعة: مغلق',
  'شركة زجاج الرياض | تركيب زجاج الرياض | واجهات، كبائن شاور، ومرايا',
  'شركة زجاج الرياض لتركيب وتفصيل الزجاج في الرياض. متخصصون في الواجهات الزجاجية (ستركشر)، القواطع المكتبية، كبائن الشاور، المرايا الديكورية، وزجاج السيكوريت بأسعار منافسة وجودة عالية.',
  'زجاج الرياض, شركة زجاج الرياض, تركيب زجاج بالرياض, محلات زجاج في الرياض, زجاج سيكوريت الرياض, كبائن شاور الرياض, واجهات زجاجية الرياض, قواطع زجاجية للمكاتب, مرايا ديكور الرياض',
  'fDAXcSUws--VipnkqaDbj574LpBOVvs-jTNC4wZQW7w', 'https://riyadhglass.com'
) on conflict (id) do nothing;
