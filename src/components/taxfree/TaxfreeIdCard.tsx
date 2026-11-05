import { useLayoutEffect, useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import './taxfree-id-card.css';

/** Tax-Free xodimi (public/assets/data/taxfree-workers.json dagi bitta yozuv) */
export interface TaxfreeWorker {
  id: string;
  fullName: string;
  position: string;
  post: string;
  photoUrl: string;
}

const ASSETS = '/assets/images/taxfree-card/';
const asset = (name: string) => ASSETS + name;
const photoSrc = (url: string) => (url.startsWith('http') || url.startsWith('/') ? url : `/${url}`);

/**
 * Tax-Free xodimining guvohnomasi — Figma: Tax-free / Page 1.
 * Kartaning old va orqa tomoni; bosilganda aylanadi. Orqa tomondagi QR shu sahifaga olib keladi.
 */
export function TaxfreeIdCard({ worker }: { worker: TaxfreeWorker }) {
  const [flipped, setFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const qrUrl = `${window.location.origin}/worker/qr-information/${encodeURIComponent(worker.id)}`;

  // Ism yoki lavozim karta eniga sig'masa, shriftini kichraytiramiz
  useLayoutEffect(() => {
    const fit = () => {
      cardRef.current?.querySelectorAll<HTMLElement>('[data-size]').forEach((el) => {
        const base = Number(el.dataset.size);
        el.style.removeProperty('--fit');
        const ratio = el.clientWidth / el.scrollWidth;
        if (ratio < 1) el.style.setProperty('--fit', (base * ratio * 0.97).toFixed(2));
      });
    };
    void document.fonts.ready.then(fit);
  }, [worker]);

  const toggle = () => setFlipped((f) => !f);

  return (
    <div className="taxfree-id-card" ref={cardRef}>
      <div className="tf-page">
        <div className="tf-layout">
          <div className="tf-status">
            <span className="tf-status__dot" aria-hidden>
              <span>✓</span>
            </span>
            <div className="tf-status__text">
              <strong>Сотрудник подтверждён</strong>
              <span>Удостоверение действительно</span>
            </div>
          </div>

          <div className="tf-stage">
            <div
              className={`tf-flip ${flipped ? 'is-flipped' : ''}`}
              role="button"
              tabIndex={0}
              aria-label={flipped ? 'Показать лицевую сторону' : 'Показать оборотную сторону'}
              onClick={toggle}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggle();
                }
              }}
            >
              <div className="tf-flip__inner">
                {/* Old tomoni */}
                <div className="tf-face tf-face--front" aria-hidden={flipped}>
                  <div className="tf-card-wrap">
                    <section className="tf-card" aria-label="Лицевая сторона удостоверения">
                      <img className="bg" src={asset('front-bg.jpg')} alt="" />
                      <img className="logo" src={asset('taxfree-logo.svg')} alt="Tax Free Uzbekistan" />
                      <p className="t org-front">AO «Налог-сервис»</p>
                      <div className="photo">
                        <img className="photo__img" src={photoSrc(worker.photoUrl)} alt={worker.fullName} />
                        <span className="photo__frame">
                          <img src={asset('photo-frame.png')} alt="" />
                        </span>
                      </div>
                      <p className="t name" data-size="20">
                        {worker.fullName}
                      </p>
                      <img className="line line-220" src={asset('line-220.svg')} alt="" />
                      <p className="t position" data-size="18">
                        {worker.position}
                      </p>
                      <img className="line line-166" src={asset('line-166.svg')} alt="" />
                      <img className="pin" src={asset('icon-pin.svg')} alt="" />
                      <p className="t post">{worker.post}</p>
                      <img className="line line-218" src={asset('line-218.svg')} alt="" />
                      <p className="t serial">{worker.id}</p>
                    </section>
                  </div>
                </div>

                {/* Orqa tomoni */}
                <div className="tf-face tf-face--back" aria-hidden={!flipped}>
                  <div className="tf-card-wrap">
                    <section className="tf-card" aria-label="Оборотная сторона удостоверения">
                      <img className="bg bg--back" src={asset('back-bg.jpg')} alt="" />
                      <p className="t org-back">AO «Налог-сервис»</p>
                      <p className="t powers-title">Полномочия сотрудника</p>
                      <img className="line powers-line" src={asset('line-166.svg')} alt="" />
                      <span className="badge badge--1">
                        <img src={asset('icon-consult.png')} alt="" />
                      </span>
                      <span className="badge badge--2">
                        <img src={asset('icon-docs.png')} alt="" />
                      </span>
                      <span className="badge badge--3">
                        <img src={asset('icon-refund.png')} alt="" />
                      </span>
                      <p className="t power power--1">Консультирование по вопросам Tax Free</p>
                      <img className="line sep sep--1" src={asset('line-118.svg')} alt="" />
                      <p className="t power power--2">Проверка документов</p>
                      <img className="line sep sep--2" src={asset('line-118.svg')} alt="" />
                      <p className="t power power--3">Оформление возврата Tax Free</p>
                      <p className="t found-title">В случае обнаружения:</p>
                      <img className="line found-line" src={asset('line-60.svg')} alt="" />
                      <img className="contact-icon contact-icon--1" src={asset('icon-phone.svg')} alt="" />
                      <a className="t contact contact--1" href="tel:+998712023212">
                        +998 71 202 32 12
                      </a>
                      <img className="contact-icon contact-icon--2" src={asset('icon-location.svg')} alt="" />
                      <p className="t contact contact--2">Адрес: г. Ташкент, ул. Мукими, 166</p>
                      <img className="contact-icon contact-icon--3" src={asset('icon-web.svg')} alt="" />
                      <a className="t contact contact--3" href="https://soliq-servis.uz">
                        soliq-servis.uz
                      </a>
                      <div className="contacts-box">
                        <div className="contacts-box__qr">
                          <QRCodeSVG value={qrUrl} level="H" marginSize={0} fgColor="#021945" bgColor="#ffffff" className="size-full" />
                          <span className="qr-logo">
                            <img src={asset('logo-ss.svg')} alt="" />
                          </span>
                        </div>
                        <p className="contacts-box__caption">Проверка сотрудника</p>
                      </div>
                    </section>
                  </div>
                </div>
              </div>
              <span className="tf-sheen" aria-hidden />
            </div>

            <div className="tf-switch" role="group" aria-label="Сторона удостоверения">
              <span className={`tf-switch__thumb ${flipped ? 'is-right' : ''}`} aria-hidden />
              <button type="button" className={!flipped ? 'is-active' : ''} aria-pressed={!flipped} onClick={() => setFlipped(false)}>
                Лицевая сторона
              </button>
              <button type="button" className={flipped ? 'is-active' : ''} aria-pressed={flipped} onClick={() => setFlipped(true)}>
                Оборотная сторона
              </button>
            </div>
            <p className="tf-hint">Нажмите на удостоверение, чтобы перевернуть</p>
          </div>

          <aside className="tf-info">
            <div className="tf-person">
              <img className="tf-person__photo" src={photoSrc(worker.photoUrl)} alt={worker.fullName} />
              <div>
                <h1 className="tf-person__name">{worker.fullName}</h1>
                <p className="tf-person__role">{worker.position}</p>
              </div>
            </div>
            <dl className="tf-details">
              <div>
                <dt>Номер удостоверения</dt>
                <dd className="tf-details__id">{worker.id}</dd>
              </div>
              <div>
                <dt>Место работы</dt>
                <dd>{worker.post}</dd>
              </div>
              <div>
                <dt>Организация</dt>
                <dd>АО «Налог-сервис» · Tax Free Uzbekistan</dd>
              </div>
            </dl>
            <div className="tf-powers">
              <h2>Полномочия сотрудника</h2>
              <ul>
                <li>
                  <span>
                    <img src={asset('icon-consult.png')} alt="" />
                  </span>
                  Консультирование по вопросам Tax Free
                </li>
                <li>
                  <span>
                    <img src={asset('icon-docs.png')} alt="" />
                  </span>
                  Проверка документов
                </li>
                <li>
                  <span>
                    <img src={asset('icon-refund.png')} alt="" />
                  </span>
                  Оформление возврата Tax Free
                </li>
              </ul>
            </div>
            <div className="tf-actions">
              <a className="tf-btn tf-btn--primary" href="tel:+998712023212">
                <img src={asset('icon-phone.svg')} alt="" />
                +998 71 202 32 12
              </a>
              <a
                className="tf-btn"
                href="https://yandex.uz/maps/?text=%D0%A2%D0%B0%D1%88%D0%BA%D0%B5%D0%BD%D1%82%2C%20%D1%83%D0%BB.%20%D0%9C%D1%83%D0%BA%D0%B8%D0%BC%D0%B8%2C%20166"
                target="_blank"
                rel="noopener"
              >
                <img src={asset('icon-location.svg')} alt="" />
                ул. Мукими, 166
              </a>
              <a className="tf-btn" href="https://soliq-servis.uz">
                <img src={asset('icon-web.svg')} alt="" />
                soliq-servis.uz
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
