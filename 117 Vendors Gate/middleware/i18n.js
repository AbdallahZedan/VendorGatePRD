// update language
// Arabic text for the error and validation messages written in this Node app (e.g. "wrong OTP").
// Messages returned by CPI / SAP are not handled here and are passed on as they are.
// Arabic is returned unless the request's accept-language header starts with "en";
// the English text is the same as before.

// English message (exactly as written in the code) -> Arabic. {0} is a variable part.
const messages = {
    'validation failed.': 'فشل التحقق من صحة البيانات.',
    'Validation failed.': 'فشل التحقق من صحة البيانات.',
    'wrong Password': 'كلمة المرور غير صحيحة',
    'wrong OTP': 'رمز التحقق غير صحيح',
    'Not Authinticated.': 'غير مصرح بالدخول.',
    'No data returned': 'لا توجد بيانات',
    'Invalid input: DocumentName or DocumentBase64 is missing': 'مدخلات غير صالحة: اسم المستند أو محتواه غير موجود',
    'Unable to detect file type from Base64': 'تعذر تحديد نوع الملف',
    'File type not allowed. Detected type: {0}': 'نوع الملف غير مسموح به. النوع المكتشف: {0}',
    'File extension not allowed. Detected extension: {0}': 'امتداد الملف غير مسموح به. الامتداد المكتشف: {0}',
    'Error occurred during file type validation: {0}': 'حدث خطأ أثناء التحقق من نوع الملف: {0}',
    'An error occurred while processing the complaint': 'حدث خطأ أثناء معالجة الشكوى',
    'An error occured while retriving the regions': 'حدث خطأ أثناء استرجاع المناطق',
    'Unexpected error occurred': 'حدث خطأ غير متوقع',

    // validation field messages (middleware/validator.js and express-validator defaults)
    'Invalid value': 'قيمة غير صالحة',
    'Invalid value(s)': 'قيم غير صالحة',
    'Invalid date': 'تاريخ غير صالح',
    'Date cannot be in the past': 'لا يمكن أن يكون التاريخ في الماضي',
    'Please enter a valid email address': 'يرجى إدخال بريد إلكتروني صحيح',
    'Please enter a valid First Name': 'يرجى إدخال الاسم الأول بشكل صحيح',
    'Please enter a valid Last Name': 'يرجى إدخال اسم العائلة بشكل صحيح',
    'Mobile number is required': 'رقم الجوال مطلوب',
    'Mobile number must start with 05 and be exactly 10 digits': 'يجب أن يبدأ رقم الجوال بـ 05 وأن يتكون من 10 أرقام',
    'Language is required': 'اللغة مطلوبة',
    'Language must be either AR or EN': 'يجب أن تكون اللغة AR أو EN',
    'Please send gender equal 1 for Male or 2 for Female': 'يرجى إرسال الجنس 1 للذكر أو 2 للأنثى',
    'Please send region correctly': 'يرجى إرسال المنطقة بشكل صحيح',
    'Please send your complaint in ComplaintText element': 'يرجى إرسال نص الشكوى في الحقل ComplaintText',
    'TaxRegNo is required if Vendor is missing': 'الرقم الضريبي مطلوب في حال عدم إرسال رقم المورد',
    'Vendor is required if TaxRegNo is missing': 'رقم المورد مطلوب في حال عدم إرسال الرقم الضريبي',
    'Either TaxRegNo or Vendor must be provided in query or body.': 'يجب إرسال الرقم الضريبي أو رقم المورد.',
    'Either Tax Regestration No. or Vendor must be provided in the request body.': 'يجب إرسال الرقم الضريبي أو رقم المورد في محتوى الطلب.',
    'Guarantee No. is mandatory': 'رقم الضمان إلزامي',
    'Version is mandatory': 'رقم الإصدار إلزامي',
    'Bank country is mandatory': 'دولة البنك إلزامية',
    'Bank key is mandatory': 'رمز البنك إلزامي',
    'Guarantee No. is required': 'رقم الضمان مطلوب',
    'Version is required': 'رقم الإصدار مطلوب',
    'Bank key is required': 'رمز البنك مطلوب',
    'Bank country is required': 'دولة البنك مطلوبة',
    'Amount is required and must be a valid number': 'المبلغ مطلوب ويجب أن يكون رقماً صحيحاً',
    'Serial must be numeric': 'الرقم التسلسلي يجب أن يكون رقماً',
    'Serial must not exceed 3 digits': 'الرقم التسلسلي يجب ألا يتجاوز 3 أرقام',
    'Category is required': 'الفئة مطلوبة',
    'Category must be text)': 'الفئة يجب أن تكون نصاً',
    'Category must not exceed 4 digits': 'الفئة يجب ألا تتجاوز 4 خانات',
    'ProjectName is required': 'اسم المشروع مطلوب',
    'ProjectName must be a string': 'اسم المشروع يجب أن يكون نصاً',
    'ProjectName must not exceed 60 characters': 'اسم المشروع يجب ألا يتجاوز 60 حرفاً',
    'Begin date is required and cannot be empty': 'تاريخ البداية مطلوب ولا يمكن أن يكون فارغاً',
    'Begin date must be in DD-MM-YYYY format': 'تاريخ البداية يجب أن يكون بصيغة DD-MM-YYYY',
    'Begin date is not a valid calendar date': 'تاريخ البداية غير صحيح',
    'End date is required and cannot be empty': 'تاريخ النهاية مطلوب ولا يمكن أن يكون فارغاً',
    'End date must be in DD-MM-YYYY format': 'تاريخ النهاية يجب أن يكون بصيغة DD-MM-YYYY',
    'End date is not a valid calendar date': 'تاريخ النهاية غير صحيح',
    'GuaranteeAttachSet must be an array and cannot be empty': 'يجب إرفاق المستندات ولا يمكن أن تكون القائمة فارغة',
    'Please upload Bank Guarantee letter': 'يرجى إرفاق خطاب الضمان البنكي',
    'Please upload Bank Guarantee Release letter attachment': 'يرجى إرفاق خطاب الإفراج عن الضمان البنكي',
    'Guarantee type must be a string': 'نوع الضمان يجب أن يكون نصاً',
    'Guarantee type must be "EXTD" ': 'نوع الضمان يجب أن يكون "EXTD"',
    'Notes must be a string': 'الملاحظات يجب أن تكون نصاً',
    'Notes must not exceed 256 characters': 'الملاحظات يجب ألا تتجاوز 256 حرفاً'
};

// 'en' when accept-language starts with "en" (e.g. "en", "en-US,en;q=0.9"), otherwise 'ar'
const getLang = (req) => {
    const header = String(req?.headers?.['accept-language'] || 'ar').trim().toLowerCase();
    return header.startsWith('en') ? 'en' : 'ar';
};

// t('wrong OTP', req) or t('File type not allowed. Detected type: {0}', req, mime)
const t = (message, req, ...args) => {
    let text = message;
    if (getLang(req) === 'ar' && Object.prototype.hasOwnProperty.call(messages, message)) {
        text = messages[message];
    }
    return text.replace(/\{(\d+)\}/g, (match, i) => (args[i] !== undefined ? String(args[i]) : match));
};

// Translate express-validator results (errors.array()), including the nested
// errors of oneOf(). Used only on validation results, never on CPI / SAP data.
const validationErrors = (errors, req) => {
    if (!Array.isArray(errors)) return errors;
    return errors.map(item => {
        if (Array.isArray(item)) return validationErrors(item, req);
        if (!item || typeof item !== 'object') return item;
        const out = { ...item };
        if (typeof item.msg === 'string') out.msg = t(item.msg, req);
        if (Array.isArray(item.nestedErrors)) out.nestedErrors = validationErrors(item.nestedErrors, req);
        return out;
    });
};

module.exports = { getLang, t, validationErrors };
