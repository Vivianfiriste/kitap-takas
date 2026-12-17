
import { CONDITIONS, sideOf } from './takas.js';

// HTML güvenliği (XSS koruması)
class Safe {
  constructor(s) {
    this.s = s;
  }

  toString() {
    return this.s;
  }
}

const ESC = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

const render = (v) =>
  v instanceof Safe
    ? v.s
    : Array.isArray(v)
      ? v.map(render).join('')
      : v === null || v === undefined || v === false
        ? ''
        : String(v).replace(/[&<>"']/g, (c) => ESC[c]);

const html = (parts, ...values) =>
  new Safe(
    parts.reduce(
      (out, p, i) =>
        out + p + (i < values.length ? render(values[i]) : ''),
      ''
    )
  );

// TAKAS BİNALARI

const BUILDINGS = [
  'Ambar',
  'Fabrika',
  'Lab',
  'Çelik'
];

const buildingInput = (v) => html`
  <label>
    Takas yapmak istediğin bina

    <select name="building" required>
      <option value="">Bina seçin</option>

      ${BUILDINGS.map(
        (b) => html`
          <option
            value="${b}"
            ${v.building === b ? new Safe('selected') : ''}
          >
            ${b}
          </option>
        `
      )}
    </select>
  </label>
`;

// DURUM ETİKETLERİ

const LABEL = {
  open: 'Açık',
  reserved: 'Takasta',
  completed: 'Tamamlandı',
  cancelled: 'İptal',
  pending: 'Bekliyor',
  accepted: 'Kabul edildi',
  rejected: 'Reddedildi',
  withdrawn: 'Geri çekildi',
  active: 'Devam ediyor',
  problem: 'Sorun bildirildi',
};

const badge = (s) =>
  html`<span class="badge ${s}">${LABEL[s]}</span>`;

// GENEL SAYFA TASARIMI

const TRANSLATIONS = {
  'Nasıl Çalışır?':'How it works',
  'İlan açma':'Creating a listing',
  'Hesap oluşturup kitabınız için takas veya bağış ilanı açabilirsiniz.':'Create an account, then list your book for exchange or donation.',
  'Takas nasıl yapılır?':'How does an exchange work?',
  'Bir ilana, kendi kitabınız ve teslimat binasıyla teklif verirsiniz.':'Make an offer on a listing with your book and a drop-off building.',
  'İlan sahibi teklifi 3 gün içinde kabul eder ya da reddeder. Yanıt gelmezse teklif iptal olur.':'The listing owner accepts or rejects the offer within 3 days. With no response, the offer is cancelled.',
  'Kabul edilirse seçilen binada iki kutu ayrılır.':'If accepted, two boxes are reserved in the selected building.',
  'İki taraf da kendi kitabını belirtilen kutuya bırakır.':'Both users drop their own book in the assigned box.',
  'İki kitap da bırakılınca taraflar birbirlerinin kitabını teslim alır.':'Once both books are in, each user collects the other book.',
  'Bağış nasıl yapılır?':'How does a donation work?',
  'Talep eden kişi teslimat binasını seçer. Bağışçı kitabı kutuya bırakır, talep eden de teslim alır.':'The claimer selects a building. The donor drops the book in a box and the claimer collects it.',
  'Sorun yaşarsanız':'If something goes wrong',
  'Takas veya bağış sayfasındaki "Sorun bildir" bölümünden yöneticiye ulaşabilirsiniz.':'You can contact an administrator from the Report a problem section on the exchange or donation page.',
  'Takas teklifi nasıl işler?':'How do exchange offers work?',
  'İlana, takas etmek istediğiniz bir kitapla teklif verirsiniz.':'You make an offer on a listing with a book you want to exchange.',
  'İlan sahibinin teklifi 3 gün içinde kabul etmesi ya da reddetmesi gerekir.':'The listing owner must accept or reject the offer within 3 days.',
  'Teklif kabul edilirse takas süreci başlar.':'If the offer is accepted, the exchange process begins.',
  '3 gün içinde yanıt verilmezse teklif otomatik olarak iptal olur.':'If there is no response within 3 days, the offer is cancelled automatically.',
  'İlanlar':'Listings','İlan aç':'Create listing','Hesabım':'My account','Yönetim':'Admin',
  'Çıkış':'Log out','Giriş':'Log in','Kayıt ol':'Sign up','Abdullah Gül Üniversitesi öğrencileri için kitap takası.':'Book exchange for Abdullah Gül University students.',
  'Üniversitenin resmî uygulaması değildir.':'This is not an official university application.',
  'Takasa açık kitaplar':'Available books','Kitap veya yazar ara':'Search book or author','Ara':'Search',
  'Açık':'Open','Takasta':'Reserved','Tamamlandı':'Completed','İptal':'Cancelled',
  'Bekliyor':'Pending','Kabul edildi':'Accepted','Reddedildi':'Rejected','Geri çekildi':'Withdrawn',
  'Devam ediyor':'In progress','Sorun bildirildi':'Problem reported',
  'Kitap adı':'Book title','Yazar':'Author','Durumu':'Condition','Seçin':'Select',
  'Yeni gibi':'Like new','İyi':'Good','Notlu / çizili':'Annotated / highlighted','Yıpranmış':'Worn',
  'Açıklama (isteğe bağlı)':'Description (optional)',
  'Karşılığında istediğin kitaplar (isteğe bağlı)':'Books wanted in exchange (optional)',
  'İlanı yayınla':'Publish listing','Okuma kitabı':'Reading book','Diğer (ders kitabı, dergi, sözlük vb.)':'Other (textbook, magazine, dictionary, etc.)',
  'Kitabımı karşılıksız bağış olarak sunuyorum.':'I confirm that I am donating this book free of charge.',
  'Bağış':'Donation','Takas':'Exchange','Bağışı talep et':'Claim donation',
  'Teslimat binası':'Drop-off building','Talep et':'Claim','Teklif ver':'Make an offer',
  'Teklif gönder':'Send offer','Tekliflerin':'Your offers','Gelen teklifler':'Received offers',
  'Kabul et':'Accept','Reddet':'Reject','Geri çek':'Withdraw','İlanı kaldır':'Remove listing',
  'Takasların':'Your exchanges','İlanların':'Your listings','Verdiğin teklifler':'Offers sent',
  'Şifre değiştir':'Change password','Mevcut şifre':'Current password','Yeni şifre':'New password',
  'Şifreyi değiştir':'Change password','Kitabımı bıraktım':'I dropped off the book',
  'Kitabı aldım':'I picked up the book','Sorun bildir':'Report a problem',
  'Sıradaki adımın':'Your next step','Kitap türü':'Book category',
  'Koyu / açık tema':'Dark / light theme','Dil':'Language','TR':'TR','EN':'EN',
  'Tema':'Theme','İlan sahibi':'Listing owner',
  'Hesabın oluşturuldu.':'Your account has been created.',
  'İlanın yayınlandı.':'Your listing has been published.',
  'Teklifin gönderildi.':'Your offer has been sent.',
  'Teklif kabul edildi. Kutular ayrıldı.':'Offer accepted. Boxes have been reserved.',
  'İşlem kaydedildi.':'The action has been saved.',
  'Şifren değişti. Yeni şifrenle giriş yap.':'Your password changed. Please log in again.',
  'Henüz açık ilan yok. İlk ilanı sen aç.':'There are no open listings yet. Create the first one.',
  'Aramana uyan açık ilan yok.':'No open listings match your search.',
  'İlan sahibi:':'Listing owner:',
  'İstediği:':'Wants:',
  'Takas yapmak istediğin bina':'Building for the exchange',
  'Bina seçin':'Select a building',
  'İlan aç':'Create a listing',
  'Bağış talebin alındı. Teslimat bilgilerin hazır.':'Your donation claim is registered. Delivery details are ready.',
  'Bağış ilanlarına takas teklifi gönderilemez.':'Exchange offers cannot be sent for donation listings.',
  'Bu ilan artık teklife açık değil.':'This listing is no longer open for offers.',
  'Kendi ilanına teklif veremezsin.':'You cannot make an offer on your own listing.',
  'Bu ilanda zaten bekleyen bir teklifin var.':'You already have a pending offer on this listing.',
  'Henüz teklif gelmedi.':'No offers yet.',
  'Henüz takasın yok.':'You have no exchanges yet.',
  'İlanın yok.':'You have no listings.',
  'Teklif vermek için giriş yap':'Log in to make an offer',
  'Bağışı talep etmek için giriş yap':'Log in to claim this donation',
  'Bağış işlemlerin':'Your donation claims',
  'Henüz bağış işlemin yok.':'You have no donation claims yet.',
  'Bağışı yapan kişi kitabı kutuya bırakmadan teslim alınamaz.':'The book cannot be collected before the donor drops it off.',
  'Bağışı yapan kişinin kitabı kutuya bırakması bekleniyor.':'Waiting for the donor to drop off the book.',
  'Kitap teslim alındı olarak işaretlendiğinde işlem tamamlanacak.':'The process will complete once the book is marked as collected.',
  'Kitabı belirtilen kutuya bırak.':'Drop the book in the assigned box.',
  'Kitap kutuda. Teslim alabilirsin.':'The book is in the box. You can collect it.',
  'Bağış teslimat adımı':'Donation delivery step',
  'Bağışı yapan:':'Donor:',
  'Bağışı talep eden:':'Claimed by:',
  'Kitabı kutuya bıraktım':'I dropped off the book',
  'Bağışı talep et':'Claim donation',
  'Yönetici inceliyor.':'An administrator is reviewing this issue.',
  'Hesap oluştur':'Create account',
  'Giriş yap':'Log in',
  'Şifreni unuttuysan yöneticiye başvur.':'If you forgot your password, contact an administrator.',
  'Hesabın yok mu?':'Don’t have an account?',
  'E-posta adresin yalnızca takas yaptığın kişiye':'Your email address is only shown to the person you exchange with',
  've yöneticilere gösterilir.':'and to administrators.',
  'İlanı kaldır':'Remove listing',
  'Takası iptal et':'Cancel exchange',
  'Sorun açıklaması':'Problem description',
  'Yöneticiye bildir':'Report to administrator',
  'Açık takaslar':'Open exchanges',
  'Açık bağış işlemi yok.':'No open donation claims.',
  'Kullanıcılar':'Users','Kutular':'Boxes'
};
function translateMarkup(markup, lang) {
  if (lang !== 'en') return markup;
  let out = String(markup);
  for (const [tr, en] of Object.entries(TRANSLATIONS)) {
    out = out.split(tr).join(en);
  }
  return out;
}

export function layout({ title, user, lang: cookieLang, body, error, notice }) {
  const lang = user?.language_preference || cookieLang || 'tr';
  const result = '<!doctype html>' + html`
    <html lang="${lang}">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>${title} · Kitap Takas</title>
        <link rel="stylesheet" href="/style.css">
        <script src="/app.js" defer></script>
      </head>
      <body>
        <header>
          <a class="brand" href="/">Kitap<b>Takas</b></a>
          <nav>
            <a href="/">İlanlar</a>
            <a href="/nasil-calisir">Nasıl Çalışır?</a>
            ${user ? html`
              <a href="/ilan/yeni">İlan aç</a>
              <a href="/hesabim">Hesabım</a>
              ${user.is_admin ? html`<a href="/yonetim">Yönetim</a>` : ''}
              <form method="post" action="/cikis">
                <input type="hidden" name="_csrf" value="${user.csrf}">
                <button class="link">Çıkış</button>
              </form>
            ` : html`<a href="/giris">Giriş</a><a href="/kayit">Kayıt ol</a>`}
            <form method="post" action="/dil" class="language-form">
              <input type="hidden" name="_csrf" value="${user?.csrf}">
              <input type="hidden" name="next" value="${typeof body === 'string' ? '/' : '/'}">
              <button class="language-button ${lang === 'tr' ? 'selected' : ''}" name="language" value="tr" aria-label="Türkçe">TR</button>
              <button class="language-button ${lang === 'en' ? 'selected' : ''}" name="language" value="en" aria-label="English">EN</button>
            </form>
            <button type="button" id="theme-toggle" class="theme-toggle" aria-label="Toggle dark mode">◐</button>
          </nav>
        </header>
        <main>
          ${error ? html`<p class="alert error" role="alert">${error}</p>` : ''}
          ${notice ? html`<p class="alert ok" role="status">${notice}</p>` : ''}
          ${body}
        </main>
        <footer>Abdullah Gül Üniversitesi öğrencileri için kitap takası. Üniversitenin resmî uygulaması değildir.</footer>
      </body>
    </html>
  `;
  return new Safe(translateMarkup(String(result), lang));
}

// FORM YARDIMCILARI

const form = (user, action, content, cls = '') => html`
  <form method="post" action="${action}" class="${cls}">
    <input type="hidden" name="_csrf" value="${user?.csrf}">
    ${content}
  </form>
`;

const button = (user, action, label, cls = '') =>
  form(
    user,
    action,
    html`<button class="${cls}">${label}</button>`,
    'inline'
  );

const field = (
  label,
  name,
  v,
  {
    type = 'text',
    max = 150,
    required = true,
    extra = ''
  } = {}
) => html`
  <label>
    ${label}

    <input
      type="${type}"
      name="${name}"
      value="${v[name]}"
      maxlength="${max}"
      ${required ? 'required' : ''}
      ${new Safe(extra)}
    >
  </label>
`;

const area = (label, name, v, max) => html`
  <label>
    ${label}

    <textarea
      name="${name}"
      maxlength="${max}"
      rows="3"
    >${v[name]}</textarea>
  </label>
`;

const bookInputs = (v) => html`
  ${field('Kitap adı', 'title', v)}
  ${field('Yazar', 'author', v, { max: 100 })}

  <label>
    Durumu

    <select name="condition" required>
      <option value="">Seçin</option>

      ${CONDITIONS.map(
        (c) => html`
          <option
            ${v.condition === c ? new Safe('selected') : ''}
          >
            ${c}
          </option>
        `
      )}
    </select>
  </label>
`;

// KAYIT SAYFASI

export const registerPage = (v) => html`
  <section class="narrow">
    <h1>Kayıt ol</h1>

    ${form(null, '/kayit', html`
      ${field('Ad soyad', 'name', v, { max: 80 })}

      ${field('E-posta', 'email', v, {
        type: 'email',
        max: 120
      })}

      ${field('Şifre (en az 8 karakter)', 'password', {}, {
        type: 'password',
        max: 200,
        extra: 'minlength="8" autocomplete="new-password"'
      })}

      <p class="muted">
        E-posta adresin yalnızca takas yaptığın kişiye
        ve yöneticilere gösterilir.
      </p>

      <button>Hesap oluştur</button>
    `)}
  </section>
`;

// GİRİŞ SAYFASI

export const loginPage = (v, next) => html`
  <section class="narrow">
    <h1>Giriş</h1>

    ${form(null, '/giris', html`
      <input type="hidden" name="next" value="${next}">

      ${field('E-posta', 'email', v, {
        type: 'email',
        max: 120
      })}

      ${field('Şifre', 'password', {}, {
        type: 'password',
        max: 200
      })}

      <button>Giriş yap</button>
    `)}

    <p class="muted">
      Hesabın yok mu?
      <a href="/kayit">Kayıt ol</a>.
      Şifreni unuttuysan yöneticiye başvur.
    </p>
  </section>
`;

// ANA SAYFA

export function homePage({ listings, q, page, hasNext }) {
  const link = (p) =>
    `/?${new URLSearchParams({ q, sayfa: p })}`;

  return html`
    <h1>Takasa açık kitaplar</h1>

    <form class="search" method="get" action="/">
      <input
        type="search"
        name="q"
        value="${q}"
        placeholder="Kitap veya yazar ara"
        aria-label="Ara"
      >

      <button>Ara</button>
    </form>

    ${listings.length ? html`
      <ul class="grid">
        ${listings.map((l) => html`
          <li class="card">
            <a href="/ilan/${l.id}">
              <span class="listing-type ${l.listing_type === 'donation' ? 'donation' : 'exchange'}">
                ${l.listing_type === 'donation' ? 'Bağış' : 'Takas'}
              </span>
              <span class="category-tag">${l.book_category === 'other' ? 'Diğer' : 'Okuma kitabı'}</span>
              <h2>${l.title}</h2>

              <p>${l.author}</p>

              <p class="muted">
                ${l.condition} · ${l.owner_name}
              </p>

              ${l.wanted ? html`
                <p class="wanted">
                  İstediği: ${l.wanted}
                </p>
              ` : ''}
            </a>
          </li>
        `)}
      </ul>
    ` : html`
      <p class="empty">
        ${q
          ? 'Aramana uyan açık ilan yok.'
          : 'Henüz açık ilan yok. İlk ilanı sen aç.'}
      </p>
    `}

    <p class="pager">
      ${page > 1
        ? html`<a href="${link(page - 1)}">← Önceki</a>`
        : ''}

      ${hasNext
        ? html`<a href="${link(page + 1)}">Sonraki →</a>`
        : ''}
    </p>
  `;
}

// YENİ İLAN SAYFASI

export const newListingPage = (user, v) => html`
  <section class="narrow">
    <h1>İlan aç</h1>

    ${form(user, '/ilan/yeni', html`
      ${bookInputs(v)}

      <label>Kitap türü
        <select name="book_category" required>
          <option value="reading" ${v.book_category !== 'other' ? new Safe('selected') : ''}>Okuma kitabı</option>
          <option value="other" ${v.book_category === 'other' ? new Safe('selected') : ''}>Diğer (ders kitabı, dergi, sözlük vb.)</option>
        </select>
      </label>

      ${area('Açıklama (isteğe bağlı)', 'description', v, 1000)}

      ${field(
        'Karşılığında istediğin kitaplar (isteğe bağlı)',
        'wanted',
        v,
        {
          max: 300,
          required: false
        }
      )}

      
<label class="donation-confirm">
  <input
    type="checkbox"
    name="donation_confirmed"
    value="1"
    ${v.donation_confirmed === '1' ? new Safe('checked') : ''}
    >
    Kitabımı karşılıksız bağış olarak sunuyorum.
  </label>

  <p class="muted">
    Bu kutuyu işaretlerseniz ilanınız bağış ilanı olur ve takas teklifi alamaz.
  </p>

  <label class="ownership-confirm">
    <input
      type="checkbox"
      name="listing_consent"
      value="1"
      required
    >
    Kitabımı uygulamaya yükleyerek takas veya bağış amacıyla sunmayı, işlem tamamlandığında kitabın mülkiyetini alıcıya devretmeyi ve teslimat koşullarını kabul ediyorum.
  </label>

  <button>İlanı yayınla</button>

    `)}
  </section>
`;

// İLAN DETAYLARI VE TEKLİF VERME

export function listingPage({
  user,
  listing: l,
  offers,
  swapId,
  donationId,
  v
}) {
  const mine = user?.id === l.owner_id;

  const myPending = offers.find(
    (o) =>
      o.user_id === user?.id &&
      o.status === 'pending'
  );

  return html`
    <article>
      <h1>${l.title} ${badge(l.status)}</h1>
      <p><span class="listing-type ${l.listing_type === 'donation' ? 'donation' : 'exchange'}">${l.listing_type === 'donation' ? 'Bağış' : 'Takas'}</span>
      <span class="category-tag">${l.book_category === 'other' ? 'Diğer' : 'Okuma kitabı'}</span></p>

      <p class="lead">${l.author}</p>

      <p class="muted">
        ${l.condition} · İlan sahibi: ${l.owner_name}
      </p>

      ${l.description
        ? html`<p class="pre">${l.description}</p>`
        : ''}

      ${l.wanted
        ? html`<p class="wanted">İstediği: ${l.wanted}</p>`
        : ''}

      ${swapId ? html`
        <p>
          <a class="btn" href="/takas/${swapId}">
            Takas sayfasına git
          </a>
        </p>
      ` : ''}

      ${l.status === 'open' && (mine || user?.is_admin)
        ? button(
            user,
            `/ilan/${l.id}/kaldir`,
            'İlanı kaldır',
            'danger'
          )
        : ''}
    </article>

    ${l.listing_type !== 'donation' && l.status === 'open' ? html`
      <section class="step">
        <h2>Takas teklifi nasıl işler?</h2>
        <ol>
          <li>İlana, takas etmek istediğiniz bir kitapla teklif verirsiniz.</li>
          <li>İlan sahibinin teklifi 3 gün içinde kabul etmesi ya da reddetmesi gerekir.</li>
          <li>Teklif kabul edilirse takas süreci başlar.</li>
          <li>3 gün içinde yanıt verilmezse teklif otomatik olarak iptal olur.</li>
        </ol>
      </section>
    ` : ''}
    ${offers.length ? html`
      <h2>${mine ? 'Gelen teklifler' : 'Tekliflerin'}</h2>

      <ul class="list">
        ${offers.map((o) => html`
          <li>
            <div>
              <strong>${o.title}</strong>
              — ${o.author}
              ${badge(o.status)}

              <br>

              <span class="muted">
                ${o.condition} · ${o.user_name}
              </span>

              ${o.building ? html`
                <p class="wanted">
                  📍 Takas binası: ${o.building}
                </p>
              ` : html`
                <p class="muted">
                  Bina seçilmemiş (eski teklif).
                </p>
              `}

              ${o.message
                ? html`<p class="pre">${o.message}</p>`
                : ''}
            </div>

            <div class="actions">
              ${mine &&
                o.status === 'pending' &&
                l.status === 'open'
                ? html`
                  ${button(
                    user,
                    `/teklif/${o.id}/kabul`,
                    'Kabul et'
                  )}

                  ${button(
                    user,
                    `/teklif/${o.id}/reddet`,
                    'Reddet',
                    'secondary'
                  )}
                `
                : ''}

              ${o.user_id === user?.id &&
                o.status === 'pending'
                ? button(
                    user,
                    `/teklif/${o.id}/geri-cek`,
                    'Geri çek',
                    'secondary'
                  )
                : ''}
            </div>
          </li>
        `)}
      </ul>
    ` : mine ? html`
      <p class="empty">Henüz teklif gelmedi.</p>
    ` : ''}

    ${l.status !== 'open' || mine || myPending || donationId
      ? ''
      : !user
        ? html`<p><a class="btn" href="/giris?next=/ilan/${l.id}">${l.listing_type === 'donation' ? 'Bağışı talep etmek için giriş yap' : 'Teklif vermek için giriş yap'}</a></p>`
        : l.listing_type === 'donation'
          ? html`
            <section class="narrow">
              <h2>Bağışı talep et</h2>
              <p class="muted">Bağış karşılıksızdır. Talebin onaylandığında kitap seçtiğin binadaki kutuya bırakılır.</p>
              ${form(user, `/ilan/${l.id}/bagis-talep`, html`
                ${buildingInput(v)}
                <button class="donation-button">Bağışı talep et</button>
              `)}
            </section>
          `
          : html`
            <section class="narrow">
              <h2>Takas teklifi ver</h2>
              <p class="muted">Karşılığında vereceğin kitabı yaz. İlan sahibi kabul ederse takas başlar.</p>
              ${form(user, `/ilan/${l.id}/teklif`, html`
                ${bookInputs(v)}
                ${buildingInput(v)}
                <p class="muted">Teklif kabul edilirse seçtiğin binada iki uygun kutu ayrılır.</p>
                ${area('Mesaj (isteğe bağlı)', 'message', v, 500)}
                <button>Teklifi gönder</button>
              `)}
            </section>
          `}
  `;
}

// BAĞIŞ TESLİMAT SAYFASI
export function donationPage({ user, donation: d }) {
  const owner = Number(user.id) === Number(d.owner_id);
  const claimant = Number(user.id) === Number(d.claimant_id);
  let step = '';
  if (d.status === 'active' && owner && !d.owner_dropped_at) {
    step = html`<p>Kitabı belirtilen kutuya bırak.</p>
      <p class="wanted">📍 Bina: ${d.box_location} · 📦 Kutu: ${d.box_name}</p>
      ${button(user, `/bagis/${d.id}/biraktim`, 'Kitabı kutuya bıraktım')}`;
  } else if (d.status === 'active' && !d.owner_dropped_at) {
    step = html`Bağışı yapan kişinin kitabı kutuya bırakması bekleniyor.`;
  } else if (d.status === 'active' && claimant && !d.claimant_picked_at) {
    step = html`<p>Kitap kutuda. Teslim alabilirsin.</p>
      <p class="wanted">📍 Bina: ${d.box_location} · 📦 Kutu: ${d.box_name}</p>
      ${button(user, `/bagis/${d.id}/aldim`, 'Kitabı teslim aldım')}`;
  } else if (d.status === 'active') {
    step = html`Kitap teslim alındı olarak işaretlendiğinde işlem tamamlanacak.`;
  }
  return html`
    <h1>Bağış #${d.id} ${badge(d.status)}</h1>
    <section class="narrow">
      <h2>${d.title}</h2><p>${d.author} · ${d.condition}</p>
      <p>Bağışı yapan: ${d.owner_name}</p><p>Bağışı talep eden: ${d.claimant_name}</p>
      <section class="step"><h2>Bağış teslimat adımı</h2>${step}</section>
      ${d.status === 'problem' ? html`<p class="alert error">${d.problem_note}</p>` : ''}
      ${d.status === 'active' ? html`<details><summary>Sorun bildir</summary>
        ${form(user, `/bagis/${d.id}/sorun`, html`${area('Sorun açıklaması','note',{},500)}<button class="danger">Yöneticiye bildir</button>`)}</details>` : ''}
    </section>`;
}

// HESABIM SAYFASI

export function accountPage({
  user,
  swaps,
  listings,
  offers,
  donations = []
}) {
  return html`
    <h1>Merhaba, ${user.name}</h1>

    <h2>Takasların</h2>

    ${swaps.length ? html`
      <ul class="list">
        ${swaps.map((s) => html`
          <li>
            <a href="/takas/${s.id}">
              ${s.owner_title} ⇄ ${s.offerer_title}
            </a>

            ${badge(s.status)}
          </li>
        `)}
      </ul>
    ` : html`
      <p class="empty">Henüz takasın yok.</p>
    `}

    <h2>Bağış işlemlerin</h2>
    ${donations.length ? html`<ul class="list">
      ${donations.map((d) => html`<li>
        <a href="/bagis/${d.id}">${d.title}</a> · ${d.owner_id === user.id ? 'Bağışçı' : 'Talep eden'}
        ${badge(d.status)}
      </li>`)}
    </ul>` : html`<p class="empty">Henüz bağış işlemin yok.</p>`}

    <h2>İlanların</h2>

    ${listings.length ? html`
      <ul class="list">
        ${listings.map((l) => html`
          <li>
            <a href="/ilan/${l.id}">${l.title}</a>

            <span>
              ${l.pending ? html`
                <span class="badge pending">
                  ${l.pending} yeni teklif
                </span>
              ` : ''}

              ${badge(l.status)}
            </span>
          </li>
        `)}
      </ul>
    ` : html`
      <p class="empty">
        İlanın yok.
        <a href="/ilan/yeni">İlan aç</a>
      </p>
    `}

    <h2>Verdiğin teklifler</h2>

    ${offers.length ? html`
      <ul class="list">
        ${offers.map((o) => html`
          <li>
            <a href="/ilan/${o.listing_id}">
              ${o.title} → ${o.listing_title}
            </a>

            ${o.building ? html`
              <span class="wanted">
                📍 ${o.building}
              </span>
            ` : ''}

            ${badge(o.status)}
          </li>
        `)}
      </ul>
    ` : html`
      <p class="empty">Teklif vermedin.</p>
    `}

    <section class="narrow">
      <h2>Şifre değiştir</h2>

      ${form(user, '/hesabim/sifre', html`
        ${field('Mevcut şifre', 'current', {}, {
          type: 'password',
          max: 200
        })}

        ${field('Yeni şifre', 'password', {}, {
          type: 'password',
          max: 200,
          extra: 'minlength="8"'
        })}

        <button>Şifreyi değiştir</button>
      `)}
    </section>
  `;
}

// TAKAS SAYFASI

export function swapPage({ user, swap: s }) {
  const side = sideOf(s, user);

  let actions = '';

  if (side && s.status === 'active') {
    const [me, other] = side;

    const bothIn =
      s.owner_dropped_at &&
      s.offerer_dropped_at;

    let step;

    if (!s[`${me}_dropped_at`]) {
      step = html`
        <p>
          Kendi kitabını
          (<strong>${s[`${me}_title`]}</strong>)
          belirtilen kutuya bırak.
        </p>

        <p class="wanted">
          📍 Bina: ${s[`${me}_box_location`]}
        </p>

        <p>
          📦 Kutu: <strong>${s[`${me}_box_name`]}</strong>
        </p>

        ${button(
          user,
          `/takas/${s.id}/biraktim`,
          'Kitabımı bıraktım'
        )}
      `;

    } else if (!bothIn) {
      step = html`
        <p>
          Kitabını bıraktın.
          ${s[`${other}_name`]} kendi kitabını bırakınca
          bu sayfada teslim alma adımı açılacak.
        </p>
      `;

    } else if (!s[`${me}_picked_at`]) {
      step = html`
        <p>
          <strong>${s[`${other}_title`]}</strong>
          kitabını belirtilen kutudan teslim al.
        </p>

        <p class="wanted">
          📍 Bina: ${s[`${other}_box_location`]}
        </p>

        <p>
          📦 Kutu: <strong>${s[`${other}_box_name`]}</strong>
        </p>

        ${button(
          user,
          `/takas/${s.id}/aldim`,
          'Kitabı aldım'
        )}
      `;

    } else {
      step = html`
        <p>
          Kitabını aldın.
          ${s[`${other}_name`]} de alınca
          takas tamamlanacak.
        </p>
      `;
    }

    actions = html`
      <section class="step">
        <h2>Sıradaki adımın</h2>
        ${step}
      </section>

      ${!s.owner_dropped_at && !s.offerer_dropped_at
        ? button(
            user,
            `/takas/${s.id}/iptal`,
            'Takası iptal et',
            'secondary'
          )
        : ''}

      <details>
        <summary>Sorun bildir</summary>

        ${form(user, `/takas/${s.id}/sorun`, html`
          ${area(
            'Ne oldu? (kutu boş, yanlış kitap vb.)',
            'note',
            {},
            500
          )}

          <button class="danger">
            Yöneticiye bildir
          </button>
        `)}
      </details>
    `;
  }

  const row = (p) => html`
    <li>
      <div>
        <strong>${s[`${p}_title`]}</strong>
        — ${s[`${p}_author`]}

        <br>

        <span class="muted">
          Veren: ${s[`${p}_name`]}

          (
            <a href="mailto:${s[`${p}_email`]}">
              ${s[`${p}_email`]}
            </a>
          )
        </span>

        <p class="wanted">
          📍 Bina: ${s[`${p}_box_location`]}
        </p>

        <p>
          📦 Kutu: ${s[`${p}_box_name`]}
        </p>
      </div>

      <div class="muted">
        Kutuya bırakıldı:
        ${s[`${p}_dropped_at`] ? '✓' : '—'}

        <br>

        Karşı taraf aldı:
        ${s[
          `${p === 'owner' ? 'offerer' : 'owner'}_picked_at`
        ] ? '✓' : '—'}
      </div>
    </li>
  `;

  return html`
    <h1>
      Takas #${s.id}
      ${badge(s.status)}
    </h1>

    ${s.status === 'problem' ? html`
      <p class="alert error">
        Yönetici inceliyor. ${s.problem_note}
      </p>
    ` : ''}

    <ul class="list">
      ${row('owner')}
      ${row('offerer')}
    </ul>

    ${actions}
  `;
}

// YÖNETİCİ PANELİ

export function adminPage({
  user,
  swaps,
  donations = [],
  boxes,
  users
}) {
  const resolve = (s, action, label, cls) =>
    form(
      user,
      `/yonetim/takas/${s.id}`,
      html`
        <input
          type="hidden"
          name="action"
          value="${action}"
        >

        <button class="${cls}">
          ${label}
        </button>
      `,
      'inline'
    );

  return html`
    <h1>Yönetim</h1>

    <h2>Açık takaslar</h2>

    ${swaps.length ? html`
      <p class="muted">
        Takası kapatmadan önce kutuları kontrol edip boşaltın.
      </p>

      <ul class="list">
        ${swaps.map((s) => html`
          <li>
            <div>
              <a href="/takas/${s.id}">
                #${s.id}
                ${s.owner_title} ⇄ ${s.offerer_title}
              </a>

              ${badge(s.status)}

              <br>

              <span class="muted">
                ${s.owner_box_name},
                ${s.offerer_box_name}
                · ${s.created_at} (UTC)
              </span>

              ${s.problem_note
                ? html`<p>${s.problem_note}</p>`
                : ''}
            </div>

            <div class="actions">
              ${s.status === 'problem'
                ? resolve(s, 'resume', 'Devam ettir', '')
                : ''}

              ${resolve(
                s,
                'complete',
                'Tamamlandı say',
                'secondary'
              )}

              ${resolve(
                s,
                'cancel',
                'İptal et',
                'danger'
              )}
            </div>
          </li>
        `)}
      </ul>
    ` : html`
      <p class="empty">Açık takas yok.</p>
    `}

    <h2>Bağış işlemleri</h2>
    ${donations.length ? html`<ul class="list">
      ${donations.map((d) => html`<li>
        <div><strong>${d.title}</strong> · ${d.owner_name} → ${d.claimant_name}
          <p class="muted">${d.box_location} / ${d.box_name} · ${d.status}</p>
          ${d.problem_note || ''}
        </div>
        <div class="actions">
          ${form(user, `/yonetim/bagis/${d.id}`, html`<input type="hidden" name="action" value="complete"><button class="secondary">Tamamlandı</button>`,'inline')}
          ${form(user, `/yonetim/bagis/${d.id}`, html`<input type="hidden" name="action" value="cancel"><button class="danger">İptal</button>`,'inline')}
          ${d.status === 'problem' ? form(user, `/yonetim/bagis/${d.id}`, html`<input type="hidden" name="action" value="resume"><button>Devam ettir</button>`,'inline') : ''}
        </div>
      </li>`)}
    </ul>` : html`<p class="empty">Açık bağış işlemi yok.</p>`}

    <h2>Kutular</h2>

    <ul class="list">
      ${boxes.map((b) => html`
        <li>
          ${form(user, '/yonetim/kutu', html`
            <input
              type="hidden"
              name="id"
              value="${b.id}"
            >

            <input
              name="name"
              value="${b.name}"
              aria-label="Kutu adı"
              maxlength="50"
              required
            >

            <input
              name="location"
              value="${b.location}"
              aria-label="Konum"
              maxlength="150"
              required
            >

            <label class="check">
              <input
                type="checkbox"
                name="active"
                value="1"
                ${b.active ? new Safe('checked') : ''}
              >
              Kullanımda
            </label>

            <button>Kaydet</button>
          `, 'row')}
        </li>
      `)}

      <li>
        ${form(user, '/yonetim/kutu', html`
          <input
            name="name"
            placeholder="Yeni kutu adı"
            aria-label="Yeni kutu adı"
            maxlength="50"
            required
          >

          <input
            name="location"
            placeholder="Konum"
            aria-label="Yeni kutu konumu"
            maxlength="150"
            required
          >

          <button>Kutu ekle</button>
        `, 'row')}
      </li>
    </ul>

    <h2>Kullanıcılar</h2>

    <ul class="list">
      ${users.map((u) => html`
        <li>
          <div>
            ${u.name}

            <span class="muted">
              ${u.email}
              ${u.is_admin ? ' · yönetici' : ''}
              ${u.is_banned ? ' · engelli' : ''}
            </span>
          </div>

          ${u.id === user.id ? '' : form(
            user,
            `/yonetim/kullanici/${u.id}`,
            html`
              <input
                type="hidden"
                name="banned"
                value="${u.is_banned ? '' : '1'}"
              >

              <button class="secondary">
                ${u.is_banned
                  ? 'Engeli kaldır'
                  : 'Engelle'}
              </button>
            `,
            'inline'
          )}
        </li>
      `)}
    </ul>
  `;
}

// HATA SAYFASI

export const messagePage = (message) => html`
  <h1>${message}</h1>

  <p>
    <a href="/">Ana sayfaya dön</a>
  </p>
`;

// NASIL ÇALIŞIR SAYFASI
export const howItWorksPage = () => html`
  <h1>Nasıl Çalışır?</h1>

  <section class="step">
    <h2>İlan açma</h2>
    <p>Hesap oluşturup kitabınız için takas veya bağış ilanı açabilirsiniz.</p>
  </section>

  <section class="step">
    <h2>Takas nasıl yapılır?</h2>
    <ol>
      <li>Bir ilana, kendi kitabınız ve teslimat binasıyla teklif verirsiniz.</li>
      <li>İlan sahibi teklifi 3 gün içinde kabul eder ya da reddeder. Yanıt gelmezse teklif iptal olur.</li>
      <li>Kabul edilirse seçilen binada iki kutu ayrılır.</li>
      <li>İki taraf da kendi kitabını belirtilen kutuya bırakır.</li>
      <li>İki kitap da bırakılınca taraflar birbirlerinin kitabını teslim alır.</li>
    </ol>
  </section>

  <section class="step">
    <h2>Bağış nasıl yapılır?</h2>
    <p>Talep eden kişi teslimat binasını seçer. Bağışçı kitabı kutuya bırakır, talep eden de teslim alır.</p>
  </section>

  <section class="step">
    <h2>Sorun yaşarsanız</h2>
    <p>Takas veya bağış sayfasındaki "Sorun bildir" bölümünden yöneticiye ulaşabilirsiniz.</p>
  </section>
`;
