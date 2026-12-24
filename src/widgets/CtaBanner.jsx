import { useState } from 'react';
import { Button, Input } from '../shared/ui';
import './CtaBanner.css';

const PHONE_PATTERN = /^\+38 \(0\d{2}\) \d{3}-\d{2}-\d{2}$/;

export function CtaBanner() {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!PHONE_PATTERN.test(phone)) {
      setError('Введіть номер у форматі +38 (0XX) XXX-XX-XX');
      setSent(false);
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="cta-wrap">
      <form className="cta" onSubmit={onSubmit} noValidate>
        <p className="cta__title">Залиште свій номер телефону, і наші менеджери зв&apos;яжуться з вами</p>
        <div className="cta__row">
          <Input
            className="cta__input"
            label="Номер телефону"
            placeholder="+38 (0__) ___-__-__"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            error={error}
          />
          <Button type="submit" className="cta__button">
            Надіслати
          </Button>
        </div>
        <p className="cta__status" role="status">
          {sent ? 'Дякуємо! Наш менеджер зв’яжеться з вами.' : ''}
        </p>
      </form>
    </div>
  );
}
