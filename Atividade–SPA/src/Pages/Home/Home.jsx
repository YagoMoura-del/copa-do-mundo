import { FiShield, FiDollarSign, FiHeadphones } from 'react-icons/fi';
import Card from '../../components/Card/Card';
import bannerImage from '../../assets/banner.png';
import styles from './Home.module.css';

function Home() {
    const destaques = [
        { id: 1, icon: FiShield, label: 'Qualidade', d: 'Melhores serviços do mercado.' },
        { id: 2, icon: FiDollarSign, label: 'Preço', d: 'Valores que cabem no seu bolso.' },
        { id: 3, icon: FiHeadphones, label: 'Suporte', d: 'Atendimento 24 horas por dia.' },
    ];

    return (
        <section className={styles.homeContainer}>
            <div className={styles.banner}>
                <div className={styles.bannerPreview}>
                    <img
                        src={bannerImage}
                        alt="Banner promocional"
                        className={styles.bannerImage}
                    />
                </div>
            </div>
            <p className={styles.homeDescription}>
                Conheça nossa coleção completa de produtos oficiais: álbuns de capa dura e brochura,
                pacotes de figurinhas exclusivos, kits promocionais e itens colecionáveis criados
                para quem deseja viver a emoção da Copa 2026 com estilo. Cada peça foi pensada para
                entregar qualidade premium, design marcante e opções ideais para presentes, coleções
                e revenda.
            </p>
            <section className={styles.homeInfo}>
                <h2 className={styles.infoTitle}>Mais do que produtos, experiência completa</h2>
                <p className={styles.infoText}>
                    Nossos lançamentos são desenvolvidos para colecionadores, lojistas e fãs que
                    querem algo além da figurinha comum. Com acabamento premium, capas resistentes,
                    embalagens especiais e combinações exclusivas, cada item se transforma em uma
                    peça que agrega valor à sua coleção e ao seu evento.
                </p>
                <div className={styles.infoGrid}>
                    <article className={styles.infoCard}>
                        <h3>Qualidade Premium</h3>
                        <p>
                            Selecionamos materiais superiores, impressão nítida e acabamento que
                            resiste ao uso diário e ao tempo.
                        </p>
                    </article>
                    <article className={styles.infoCard}>
                        <h3>Atualizações Constantes</h3>
                        <p>
                            Novas coleções e promoções chegam regularmente para manter sua vitrine
                            sempre atualizada e competitiva.
                        </p>
                    </article>
                    <article className={styles.infoCard}>
                        <h3>Atendimento Especial</h3>
                        <p>
                            Suporte dedicado para pedidos grandes, tarifas especiais e
                            acompanhamento personalizado em todas as etapas.
                        </p>
                    </article>
                </div>
            </section>
            <div className={styles.grid}>
                {destaques.map((item) => {
                    const Icon = item.icon;
                    return (
                        <Card
                            key={item.id}
                            titulo={<Icon className={styles.homeIcon} aria-label={item.label} />}
                            descricao={item.d}
                        />
                    );
                })}
            </div>
        </section>
    );
}
export default Home;
