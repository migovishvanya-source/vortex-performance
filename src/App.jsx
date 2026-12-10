import { useState } from 'react';
import { Header } from './widgets/Header/Header';
import { Hero } from './widgets/Hero/Hero';
import { Modal } from './shared/ui/Modal/Modal';
import { Input } from './shared/ui/Input/Input';
import { Button } from './shared/ui/Button/Button';

export function App() {
  const [modalType, setModalType] = useState(null);

  return (
    <>
      <Header onOpenModal={setModalType} />
      <main>
        <Hero onOpenModal={setModalType} />
      </main>

      <Modal
        isOpen={Boolean(modalType)}
        onClose={() => setModalType(null)}
        title={modalType === 'login' ? 'Вхід у кабінет' : 'Залишити заявку'}
      >
        <Input
          id="phone"
          label="Номер телефону"
          placeholder="+38 (0__) ___-__-__"
          type="tel"
        />
        <Button variant="primary" size="md" onClick={() => setModalType(null)}>
          Надіслати
        </Button>
      </Modal>
    </>
  );
}

export default App;