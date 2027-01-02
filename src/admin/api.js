const MESSAGES = {
  401: 'הכניסה למצב מנהל פגה. צריך להתנתק ולהיכנס שוב. השינויים שלא נשמרו עדיין כאן.',
  translation: 'התרגום האוטומטי לא הצליח, ולכן לא נשמר כלום. אפשר לנסות שוב, או לשמור רק בשפה הזו.',
  other: 'השמירה לא הצליחה, ושום דבר באתר לא השתנה. אפשר לנסות שוב.'
};

// Resolves with the server's answer, or throws an Error whose message can be shown as it is.
export async function adminCall(action, body = {}) {
  let res, data;
  try {
    res = await fetch('/api/admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: localStorage.getItem('adminToken') || '' },
      body: JSON.stringify({ action, ...body })
    });
    data = await res.json();
  } catch {
    throw new Error(MESSAGES.other);
  }
  if (!res.ok) throw new Error(MESSAGES[res.status] || MESSAGES[data.error] || MESSAGES.other);
  return data;
}
