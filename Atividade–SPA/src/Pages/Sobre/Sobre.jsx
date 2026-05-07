import { FiTarget, FiEye, FiAward } from 'react-icons/fi';
import styles from './Sobre.module.css';

const cards = [
    {
        id: 1,
        icon: FiTarget,
        label: 'Missão',
        text: 'Oferecer os melhores colecionáveis e figurinhas para que cada torcedor complete sua jornada rumo ao Hexa.',
    },
    {
        id: 2,
        icon: FiEye,
        label: 'Visão',
        text: 'Ser a maior loja de souvenirs esportivos, celebrando a grande final em New York 2026.',
    },
    {
        id: 3,
        icon: FiAward,
        label: 'Valores',
        text: 'Autenticidade nos produtos, agilidade na entrega e a mesma garra que vemos dentro de campo.',
    },
];

function Sobre() {
    return (
        <section className={styles.container}>
            <h1>Sobre a NY Field</h1>
            <p className={styles.descricao}>
                A <strong>NY Field</strong> nasceu da paixão de Neilson e Yago pelo futebol e pelo
                colecionismo. Nosso objetivo é conectar torcedores à magia da Copa do Mundo através
                de itens exclusivos e memórias inesquecíveis.
            </p>

            <div className={styles.mvvGrid}>
                {cards.map((card) => {
                    const Icon = card.icon;
                    return (
                        <div key={card.id} className={styles.item}>
                            <h3>
                                <Icon className={styles.icon} aria-label={card.label} />
                            </h3>
                            <p>{card.text}</p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default Sobre;
