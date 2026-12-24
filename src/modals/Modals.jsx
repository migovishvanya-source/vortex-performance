import { useState } from 'react';
import { Button, Input, Modal } from '../shared/ui';
import './Modals.css';

const PART_PRICE = 1850;

function OfficeModal({ onClose, onLogin, onSignup }) {
  return (
    <Modal title="Ласкаво просимо до VORTEX PERFOMANCE" onClose={onClose}>
      <div className="modal-actions">
        <Button fullWidth onClick={onLogin}>Увійти</Button>
        <Button fullWidth variant="secondary" onClick={onSignup}>Зареєструватися</Button>
      </div>
    </Modal>
  );
}

function LoginModal({ onClose, onSignup }) {
  return (
    <Modal title="Вхід" onClose={onClose}>
      <form className="modal-form" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
        <Input label="Електронна пошта" type="email" name="email" placeholder="name@example.com" autoComplete="email" required />
        <Input label="Пароль" type="password" name="password" placeholder="••••••••" autoComplete="current-password" required />
        <button type="button" className="modal-link">Забули пароль?</button>
        <Button type="submit" fullWidth>Увійти</Button>
        <button type="button" className="modal-link modal-link--center" onClick={onSignup}>
          Немає облікового запису? Зареєструватися
        </button>
      </form>
    </Modal>
  );
}

function SignupModal({ onClose, onLogin }) {
  return (
    <Modal title="Реєстрація" onClose={onClose}>
      <form className="modal-form" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
        <Input label="Електронна пошта" type="email" name="email" placeholder="name@example.com" autoComplete="email" required />
        <Input label="Створіть пароль" type="password" name="password" placeholder="••••••••" autoComplete="new-password" required />
        <Input label="Підтвердіть пароль" type="password" name="confirm" placeholder="••••••••" autoComplete="new-password" required />
        <Button type="submit" fullWidth>Зареєструватися</Button>
        <button type="button" className="modal-link modal-link--center" onClick={onLogin}>
          Вже є обліковий запис? Увійти
        </button>
      </form>
    </Modal>
  );
}

const BOOKING_ITEMS = [
  { group: 'Тюнінг / Дітейлінг', name: 'Назва: Полірування кузова + Кераміка', qty: 'Кількість: 1 послуга', price: 8500 },
  { group: 'СТО / Шиномонтаж', name: 'Назва: Сезонний шиномонтаж R17', qty: 'Кількість: 1 послуга', price: 1200 },
  { group: 'Зовнішній тюнінг / Автоелектрика', name: 'Назва: Чіп-тюнінг Stage 1', qty: 'Кількість: 1 послуга', price: 11500 },
];

function BookingModal({ onClose }) {
  const [qty, setQty] = useState(1);
  const total = BOOKING_ITEMS.reduce((sum, item) => sum + item.price, 0) + PART_PRICE * qty;

  return (
    <Modal title="Ваш кошик та послуги" onClose={onClose}>
      <div className="booking-form">
        {BOOKING_ITEMS.map((item) => (
          <div className="booking-item" key={item.name}>
            <span className="booking-item__group">{item.group}</span>
            <span className="booking-item__line">{item.name}</span>
            <span className="booking-item__line">{item.qty}</span>
            <span className="booking-item__line">{`Ціна: ${item.price.toLocaleString('uk-UA').replace(/\u00a0/g, ' ')} грн`}</span>
          </div>
        ))}
        <div className="booking-item">
          <span className="booking-item__group">Продаж / Підбір автозапчастин</span>
          <span className="booking-item__line">Назва: Олива Motul 5W-30 (4 л)</span>
          <div className="booking-qty">
            <button type="button" className="booking-qty__btn" aria-label="Зменшити кількість" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
            <span className="booking-qty__value">{qty}</span>
            <button type="button" className="booking-qty__btn" aria-label="Збільшити кількість" onClick={() => setQty((q) => q + 1)}>+</button>
          </div>
          <span className="booking-item__line">{`Ціна: ${(PART_PRICE * qty).toLocaleString('uk-UA').replace(/\u00a0/g, ' ')} грн`}</span>
        </div>
        <div className="booking-total">
          <span className="booking-total__label">Всього до сплати:</span>
          <span className="booking-total__sum">{`${total.toLocaleString('uk-UA').replace(/\u00a0/g, ' ')} грн`}</span>
        </div>
        <Button fullWidth variant="secondary" onClick={onClose}>Потрібна консультація майстра</Button>
        <Button fullWidth onClick={onClose}>Оформити замовлення</Button>
      </div>
    </Modal>
  );
}

export function AppModals({ modal, onClose, onOpen }) {
  if (!modal) return null;
  const modals = {
    office: <OfficeModal onClose={onClose} onLogin={() => onOpen('login')} onSignup={() => onOpen('signup')} />,
    login: <LoginModal onClose={onClose} onSignup={() => onOpen('signup')} />,
    signup: <SignupModal onClose={onClose} onLogin={() => onOpen('login')} />,
    booking: <BookingModal onClose={onClose} />,
  };
  return modals[modal] || null;
}
