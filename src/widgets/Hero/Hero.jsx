import heroImg from '../../assets/hero.png';
import detailingImg from '../../assets/detailing.png';
import './Hero.css';

export const Hero = () => {
  return (
    <section className="vp-hero">
      <div className="vp-hero__container">
        <div className="vp-hero__banner">
          <img
            src={heroImg}
            alt="Vortex Performance — три авто біля боксу"
            className="vp-hero__img"
          />
        </div>

        <div className="vp-hero__about">
          <div className="vp-hero__card">
            <h1 className="vp-hero__title">
              Надайте своєму авто вигляду, на який повертаються погляди
            </h1>
            <p className="vp-hero__text">
              У нашому детейлінгу VORTEX PERFORMANCE ми поєднуємо любов до автомобілів із
              передовими технологіями догляду. Від делікатного відновлювального полірування до
              нанесення нанокераміки — ми робимо все, щоб ваше авто виділялося в потоці та
              залишалося захищеним за будь-яких погодних умов.
            </p>
          </div>

          <div className="vp-hero__side-media">
            <img
              src={detailingImg}
              alt="Детейлінг авто в боксі Vortex Performance"
              className="vp-hero__side-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};