import { FiUsers, FiAward, FiStar, FiShield } from 'react-icons/fi';
import styles from './PaginaExtra.module.css';

const equipe = [
    {
        id: 1,
        nome: 'Yago Moura',
        cargo: 'CEO & Fundador',
        descricao:
            'Responsável pela visão estratégica e pelo posicionamento da NY Field no mercado de colecionáveis.',
        destaque: true,
    },
    {
        id: 2,
        nome: 'Neilson Santana',
        cargo: 'Diretor de Operações',
        descricao:
            'Cuidando da logística, parcerias e da experiência dos clientes em todas as etapas de compra.',
    },
];

const valores = [
    {
        icone: FiShield,
        titulo: 'Confiança',
        descricao:
            'Oferecemos transparência, entregas seguras e produtos que os clientes podem comprar com confiança.',
    },
    {
        icone: FiStar,
        titulo: 'Qualidade',
        descricao:
            'Cada item passa por revisão e escolha cuidadosa para chegar ao cliente com acabamento premium.',
    },
    {
        icone: FiAward,
        titulo: 'Excelência',
        descricao:
            'Buscamos o melhor em experiência, apresentação e atendimento em todas as etapas.',
    },
];

function Equipe() {
    return (
        <section className={styles.container}>
            <h2 className={styles.titulo}>Nossa Equipe</h2>
            <p className={styles.subtitulo}>
                Somos um time apaixonado por colecionáveis e por transformar cada lançamento em um
                produto memorável para a Copa 2026.
            </p>

            <div className={styles.introBox}>
                <p>
                    Na NY Field, nossa equipe reúne criatividade, logística e atendimento para
                    oferecer itens exclusivos e experiências completas para fãs, lojistas e
                    colecionadores.
                </p>
            </div>

            <div className={styles.gridEquipe}>
                {equipe.map((membro) => (
                    <div key={membro.id} className={styles.cardEquipe}>
                        <div className={styles.memberAvatar}>{membro.nome.charAt(0)}</div>
                        <h3>{membro.nome}</h3>
                        <span>{membro.cargo}</span>
                        <p>{membro.descricao}</p>
                    </div>
                ))}
            </div>

            <div className={styles.valoresSection}>
                <h3>O que nos guia</h3>
                <div className={styles.valoresGrid}>
                    {valores.map((item) => {
                        const Icon = item.icone;
                        return (
                            <article key={item.titulo} className={styles.valoresCard}>
                                <Icon className={styles.valorIcon} aria-hidden="true" />
                                <h4>{item.titulo}</h4>
                                <p>{item.descricao}</p>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Equipe;
