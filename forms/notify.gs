/**
 * お問い合わせのフォームに新しい回答が来たら、中身を本人の Gmail に送る（Google フォームに付けた Apps Script。ここは写し）。
 * そのまま「返信」を押すと、問い合わせた人に届く。
 * 付け方：フォームの ⋮ → Apps Script に貼り、setup を1回実行する（最後の回答を1通、試しに送る）。
 * @OnlyCurrentDoc
 */
function setup() {
  ScriptApp.getProjectTriggers().forEach((t) => ScriptApp.deleteTrigger(t)); // 2回実行しても、2通ずつ届かないように
  const form = FormApp.getActiveForm();
  ScriptApp.newTrigger('notify').forForm(form).onFormSubmit().create();
  const last = form.getResponses().pop();
  if (last) notify({ response: last });
}

function notify(e) {
  const a = {};
  e.response.getItemResponses().forEach((r) => { a[r.getItem().getTitle()] = String(r.getResponse()); });
  const from = a['メールアドレス'].trim(), subject = a['件名'].replace(/\s+/g, ' ');
  const when = Utilities.formatDate(e.response.getTimestamp(), 'Asia/Tokyo', 'yyyy-MM-dd HH:mm');
  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    replyTo: from,
    name: 'こうし議会のみかた お問い合わせ',
    subject: `【こうし議会のみかた】${subject}`,
    body: `${a['本文']}\n\n――――――――\n件名：${a['件名']}\nメール：${from}\n日時：${when}\n\nこのメールに返信すると、${from} に届きます。`,
  });
}
