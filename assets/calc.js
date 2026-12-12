(function(){var f=document.getElementById('calc-form');if(!f)return;var o=document.getElementById('calc-out');
function fmt(n){return '<bdi>'+Math.round(n).toLocaleString('he-IL')+' ₪</bdi>';}
f.addEventListener('submit',function(ev){ev.preventDefault();var v=parseFloat(String(document.getElementById('c-cost').value).replace(/[^\d.]/g,''));var s=document.getElementById('c-stage').value;
if(!v||v<=0){o.innerHTML='<p>נא להזין עלות ביצוע משוערת במספרים.</p>';return;}
if(s==='build'){o.innerHTML='<p>בשלב הביצוע הפוטנציאל להנדסת ערך מצומצם יותר. מנהלי פרויקטים בישראל משריינים לרוב 7%–10% לחריגים (מחקר הטכניון למשרד הבינוי והשיכון):</p><p class="big">'+'בין '+fmt(v*0.07)+' ל־'+fmt(v*0.10)+'</p><p>זה התקציב שבקרת חשבונות וחריגים עוזרת לשלוט בו. זה אינו חיסכון מובטח.</p>';return;}
o.innerHTML='<p>טווח ייחוס של 3%–5% לפי הערכת <bdi>GAO</bdi> האמריקאית. בנתוני <bdi>FHWA</bdi> לשנים 2021–2022 נמדד כ־3%–4%. בפרויקט שלכם:</p><p class="big">'+'בין '+fmt(v*0.03)+' ל־'+fmt(v*0.05)+'</p><p>פוטנציאל חיסכון של עד כ־5%, בהתאם לפרויקט. הטווח אינו התחייבות.</p>';});})();
